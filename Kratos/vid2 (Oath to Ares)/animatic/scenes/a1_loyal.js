// a1_loyal (32.95-40.50, sparta_march): "His tactics were brutal, but they worked. His men would have followed him anywhere,
// and their loyalty carried them through every battle."   {mood: proud, triumphant; no deaths shown: enemies fall over and run}
// Layout copies the pilot (a1_fifty.js): 1. word times  2. world state as pure functions of t  3. crowds in levels (real rig when
// big on screen, a cached sprite of the same rig when small)  4. one VIEW per kept view  5. the SHOT sound plan.
// Staging:
//  wall (Wide)  Kratos leads the Spartan shield wall (bronze shields, facing RIGHT) up into a wall of Greek enemies (navy shields,
//               grey helmets, navy crests, facing LEFT) standing on the hill; they meet on "tactics" (dust, shake) and his wall
//               drives through: the enemy front rank topples over, the rest turn and run up over the hill.
//    beat shove (Medium, push in on "brutal"): Kratos shoulders the enemy captain's shield aside; the captain flies off with stars,
//               his shield spins away; Kratos straightens, chin up, a smirk.
//    beat banner (LowAngle, on "but they worked"): the camera drops back and low; the standard-bearer slams the Spartan banner
//               into the hilltop beside Kratos on "worked"; Kratos punches the sky, the wall cheers behind him.
//  loyal (Medium tracking): home through Sparta's marble gateway: Kratos walks right along the road, the army pours out of the
//               gate behind him; the honour guard along the wall bangs spears on shields in time as he passes; he glances back at
//               his men on "followed him". Reframe on "loyalty": a tighter push on him, fist to his chest.
//    beat march_home (Wide, crash pull-out on "every battle"): the whole column marching through the gate, banners up; Kratos
//               turns his smirk to camera; the counter BATTLES LOST 0 (in on "carried") crash-zooms bigger, and a sparkle "ting".

// ---------- 1. constants and word times ----------
const A1L = { s: 0.6, ky: 1048, gx: 330, ly: 978, lv: 110, lx0: 600 };   // Kratos scale; battle depth; gate x; road depth; walk speed; x at "His men"
let a1l_t = null;
function a1l_T() {
  if (a1l_t) return a1l_t;
  const sh = TL.shots.find(s => s.id === 'a1_loyal'), vw = n => sh.views.find(v => v.v === n), w = p => wordAt(p, 1, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, tactics: w('tactics'), brutal: w('brutal'), worked: w('worked'), shoveB: vw('wall').beats.find(b => b.v === 'shove').t,
    bannerB: vw('wall').beats.find(b => b.v === 'banner').t, loyal: vw('loyal').t, followed: w('followed'), anywhere: w('anywhere'),
    loyalty: w('loyalty'), carried: w('carried'), home: vw('loyal').beats.find(b => b.v === 'march_home').t, battle: w('battle') };
  T.clash = T.tactics + 0.04;            // the two walls meet on "tactics"
  T.drive = T.clash + 0.16;              // ... a beat of shoving, then his wall drives through
  T.shove = T.brutal + 0.1;              // the shoulder lands on "brutal"
  T.raise = T.bannerB + 0.06;            // the bearer lifts the banner as the camera drops low
  T.plant = T.worked + 0.04;             // ... and slams it in on "worked"
  T.back = T.followed + 0.02;            // Kratos glances back at his men
  T.chest = T.loyalty + 0.04;            // fist to his chest on "loyalty"
  T.cIn = T.carried + 0.36;              // BATTLES LOST 0 pops in (1.5 s on screen before the scene ends)
  T.crash = T.home + 0.06;               // the crash zoom on the counter, with the pull-out to the wide
  T.ting = T.battle - 0.02;              // the sparkle on "battle"
  return (a1l_t = T);
}
const a1l_s = y => 0.52 * (y - 640) / 370;                   // soldier scale by depth (feet y), same as a1_fifty
const a1l_bob = t => Math.abs(Math.sin(twos(t) * Math.PI * 2));
const a1l_hill = x => MARCH_HILL(x);
POSES.a1l_chest = [-0.42, 0.2, 'fist'];                       // fist on the chest (Spartan salute), screen-right arm
POSES.a1l_shoulder = [-0.18, 0.1, 'fist'];                    // forearm tucked across the chest for the shoulder charge

// ---------- the enemy: a generic Greek hoplite in navy and iron (not the barbarians of chapter 2) ----------
const A1L_ST_EN = styleOf({ skin: '#cf9f74', red: '#cf9f74', kilt: '#34415a', hem: '#9aa3ad', beard: '#3a2a1e', chain: null, bracer: '#4a4e58', boot: '#3a3430', belt: '#26262c', gold: '#9aa3ad' });
const A1L_NAVY = '#46566f';
function a1l_helmet(r) {
  const c = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.05 + 0.9 * i / 10); c.push([Math.cos(a) * r * 1.2, -r * 0.55 + Math.sin(a) * r * 0.85]); } c.push([r * 0.9, -r * 0.6], [-r * 0.9, -r * 0.6]); shape(c, '#2c3a5a');
  shape([[-r * 1.04, -r * 0.18], [-r * 1.05, -r * 0.6], [-r * 0.6, -r * 1.02], [r * 0.6, -r * 1.02], [r * 1.05, -r * 0.6], [r * 1.04, -r * 0.18], [r * 0.12, -r * 0.24], [r * 0.08, r * 0.12], [-r * 0.08, r * 0.12], [-r * 0.12, -r * 0.24]], '#8f969e');
  for (const k of [-1, 1]) shape([[k * r * 1.04, -r * 0.2], [k * r * 0.62, -r * 0.2], [k * r * 0.56, r * 0.62], [k * r * 0.98, r * 0.5]], '#8f969e');
}
function a1l_shieldAt(x, y, r, ang = 0) {          // navy shield, iron rim, a pale eight-ray sun (sides read at a glance: bronze lambda vs navy sun)
  X.save(); X.translate(x, y); X.rotate(ang); shape(ptsEll(0, 0, r, r, 30), '#7d8590'); shape(ptsEll(0, 0, r * 0.84, r * 0.84, 28), A1L_NAVY, { noCel: true });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; stroke([[Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2], [Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6]], { lw: ST.lw * 1.6, col: '#d5dae0', detail: true }); }
  shape(ptsEll(0, 0, r * 0.18, r * 0.18, 14), '#d5dae0', { detail: true }); X.restore();
}
function a1l_ENEMY(o) {
  const S = baseS({ ...o, brow: o.brow || 'angry' }, o.seed ?? 5);
  const front = (J, S2) => {
    atHead(J, S2, r => a1l_helmet(r));
    if (o.spear) { const h = J.ha[1]; stroke([[h[0], h[1] + 120], [h[0], h[1] - 230]], { lw: ST.lw * 2.6, col: '#4a3a2e' }); shape([[h[0] - 9, h[1] - 226], [h[0], h[1] - 270], [h[0] + 9, h[1] - 226]], '#c9c2b6', { sharp: true }); }
    if (o.shield) { const h = J.ha[0]; a1l_shieldAt(h[0] - 6, h[1] - 6, 70, o.shieldAng || 0); }
  };
  return drawFig(o, A1L_ST_EN, S, { front });
}
// a dropped enemy shield lying on the ground (flat ellipse, navy)
function a1l_shieldFlat(x, y, r, ang) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(1, 0.42); circ(0, 0, r); cel(() => circ(0, 0, r), '#7d8590', 5, 0.78, 3); circ(0, 0, r * 0.82); fl(A1L_NAVY, 2.5); circ(0, 0, r * 0.18); fl('#d5dae0', 0); X.restore(); }

// ---------- crowds in levels: every kind is one rig pose; sprites of it are drawn once at scale 1 (feet at 180, 570) ----------
const A1L_K = {
  sp_charge: { o: { L: 'hold', shield: 'side', spear: true, R: 'hold', mouth: 'yell', look: 0.8 } },
  sp_cheer:  { o: { L: 'hold', shield: 'side', spear: true, R: 'cheer', mouth: 'yell', eyes: 'big', look: 0.4 } },
  sp_bearer: { o: { L: 'hold', shield: 'side', spear: false, R: [0.36, -0.42, 'fist'], mouth: 'yell', look: 0.7 } },
  cl_march:  { o: { L: 'hold', shield: 'side', spear: true, R: 'rest', mouth: 'flat', look: 0.7 } },
  cl_chant:  { o: { L: 'hold', shield: 'side', spear: true, R: 'rest', mouth: 'yell', look: 0.7 } },
  cl_bearer: { o: { L: 'hold', shield: 'side', spear: false, R: [0.36, -0.42, 'fist'], mouth: 'flat', look: 0.7 } },
  gd_rest:   { o: { L: 'hold', shield: 'front', spear: true, R: 'rest', mouth: 'flat', look: -0.6 } },
  gd_up:     { o: { L: 'hold', shield: 'front', spear: true, R: [0.2, -0.75, 'fist'], mouth: 'yell', look: 0.5 } },
  gd_hit:    { o: { L: 'hold', shield: 'front', spear: true, R: [-0.12, 0.05, 'fist'], mouth: 'yell', eyes: 'big', look: 0.5 } },
  en_brace:  { en: true, o: { flip: true, L: 'hold', shield: 'side', spear: true, R: 'hold', mouth: 'flat', look: 0.7 } },
  en_push:   { en: true, o: { flip: true, L: 'hold', shield: 'side', spear: true, R: 'hold', mouth: 'wavy', eyes: 'big', look: 0.7 } },
  en_down:   { en: true, o: { flip: true, L: 'up', R: 'up', shield: null, spear: false, eyes: 'swirl', mouth: 'O', brow: 'up' } },
  en_flee:   { en: true, o: { L: 'up', R: 'up', shield: 'side', spear: false, eyes: 'big', mouth: 'O', brow: 'up', look: 0.8 } },
};
const A1L_SPR = {}, A1L_SPRH = {};
function a1l_sprite(kind) {
  if (A1L_SPR[kind]) return A1L_SPR[kind];
  const snap = document.createElement('canvas'); snap.width = W; snap.height = H; snap.getContext('2d').drawImage(C, 0, 0);
  let tb = 0.05; while (blinking(tb, 7)) tb += 0.01;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, 360, 600);
  const k = A1L_K[kind], R = (k.en ? a1l_ENEMY : SOLDIER)({ ...k.o, t: tb, x: 180, y: 570, s: 1, seed: 7, noShadow: true });
  X.restore();
  A1L_SPRH[kind] = R.hands.map(h => [h[0] - 180, h[1] - 570]);
  const c = document.createElement('canvas'); c.width = 360; c.height = 600; c.getContext('2d').drawImage(C, 0, 0, 360, 600, 0, 0, 360, 600);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H); X.drawImage(snap, 0, 0); X.restore();
  return (A1L_SPR[kind] = c);
}
// make every sprite once, at the very start of a view's frame (never from inside a clipped or translated layer)
function a1l_prep() { for (const k in A1L_K) a1l_sprite(k); }
// one figure of a crowd: the real rig when it is big on screen, else its sprite; returns the hands in world px (no tilt)
function a1l_man(t, kind, x, y, s, o = {}) {
  const sx = (x - CAM.cx) * CAM.z + 960, sy = (y - CAM.cy) * CAM.z + 540, k = s * CAM.z;
  if (sx < -200 * k || sx > 1920 + 200 * k || sy < -40 || sy - 640 * k > 1080) return null;
  const lift = o.lift || 0, tilt = o.tilt || 0, ky = A1L_K[kind];
  const lying = Math.abs(tilt) > 0.6; if (lying && !lift) flatShadow(x + Math.sin(tilt) * 130 * s, y + 2, 300 * s, 0.3);
  if (k > 1.0) { const R = (ky.en ? a1l_ENEMY : SOLDIER)({ ...ky.o, t, x, y, s, seed: o.seed ?? 3, lift, tilt, noShadow: lying }); return R.hands; }
  const img = a1l_sprite(kind); if (!lying) flatShadow(x, y + 2, 120 * s, 0.3);
  X.save(); X.translate(x, y); X.rotate(tilt); X.drawImage(img, -180 * s, -(570 + lift) * s, 360 * s, 600 * s); X.restore();
  return A1L_SPRH[kind].map(h => [x + h[0] * s, y + (h[1] - lift) * s]);
}
// three little stars circling a knocked-out head (gag accent: nobody dies here)
function a1l_stars(t, x, y, s, tilt) {
  const hx = x + Math.sin(tilt) * 262 * s, hy = y - Math.cos(tilt) * 262 * s;
  for (let i = 0; i < 3; i++) { const a = t * 6 + i * 2.1, px = hx + Math.cos(a) * 52 * s, py = hy - 40 * s + Math.sin(a) * 16 * s, r = 11 * s;
    const pts = []; for (let k = 0; k < 10; k++) { const rr2 = k % 2 ? r * 0.45 : r, b = -Math.PI / 2 + k * Math.PI / 5; pts.push([px + Math.cos(b) * rr2, py + Math.sin(b) * rr2]); } P(pts); fl('#ffd23f', 2, 0.55); }
}
// a puff of dust kicked up at (x, y): pops out, then shrinks away
function a1l_dust(t, t0, x, y, k = 1) {
  const d = t - t0; if (d <= 0 || d > 0.7) return;
  for (let i = 0; i < 6; i++) { const a = Math.PI * (0.05 + 0.9 * i / 5), r = (14 + 10 * rnd(i + x)) * k * Math.min(pop(d * 1.4), 1.15) * (d > 0.4 ? 1 - easeIn((d - 0.4) / 0.3) : 1);
    if (r <= 0.5) continue; circ(x - Math.cos(a) * 46 * k * easeOut(d / 0.5), y - 6 * k - Math.sin(a) * 22 * k * easeOut(d / 0.5), r); fl('#dcc596', 2.5, 0.6); }
}
// a Spartan standard: pole from (x, yb) up to yt, a red cloth with a gold lambda streaming toward dir (-1 = screen left)
function a1l_flag(t, x, yb, yt, sc, dir = 1, ph = 0) {
  line(x, yb, x, yt, 7 * sc, '#5a3a22'); circ(x, yt - 6 * sc, 9 * sc); fl('#d9a441', 2.5);
  const L = 170 * sc, Hh = 112 * sc, top = [], bot = [];
  for (let k = 0; k <= 8; k++) { const u = k / 8, wv = Math.sin(t * 6 + ph - k * 0.7) * 9 * sc * u; top.push([x + dir * L * u, yt + 6 * sc + wv]); bot.push([x + dir * L * u * 0.94, yt + 6 * sc + Hh + wv - (k === 8 ? 14 * sc : 0)]); }
  P([...top, ...bot.reverse()]); fl('#a8261e', 3.5 * sc);
  const cx = x + dir * L * 0.48, cy = yt + 6 * sc + Hh * 0.5 + Math.sin(t * 6 + ph - 3.4) * 9 * sc * 0.48;
  X.beginPath(); X.moveTo(cx - 24 * sc, cy + 30 * sc); X.lineTo(cx, cy - 32 * sc); X.lineTo(cx + 24 * sc, cy + 30 * sc); ink(9 * sc, 1, '#e0b048');
}
// a push-in that keeps the target point P sliding straight to its final screen spot while the zoom grows evenly (as a1_fifty)
function a1l_push(t, ta, tb, A, B, Pt, sx = 0, sy = 0) {
  const u = ease((t - ta) / (tb - ta)), z = A[0] * Math.pow(B[0] / A[0], u);
  const s0 = [(Pt[0] - A[1]) * A[0], (Pt[1] - A[2]) * A[0]], s1 = [(Pt[0] - B[1]) * B[0], (Pt[1] - B[2]) * B[0]];
  cam(z, (Pt[0] - lerp(s0[0], s1[0], u) / z) / 1920, (Pt[1] - lerp(s0[1], s1[1], u) / z) / 1080, sx, sy);
}

// ---------- 2a. THE BATTLE (wall view): world state ----------
// the Spartan front line x: charges in, meets the enemy on "tactics", holds a beat, then drives up the hill
function a1l_F(t) {
  const T = a1l_T();
  if (t < T.clash) return 1205 - 330 * (T.clash - t);
  if (t < T.drive) return 1205 - 10 * Math.sin((t - T.clash) / (T.drive - T.clash) * Math.PI);
  if (t < T.shove - 0.12) return lerp(1205, 1385, ease((t - T.drive) / (T.shove - 0.12 - T.drive)));
  return 1385 + 30 * ease((t - T.shove) / 1.2);
}
function a1l_kx(t) { const T = a1l_T(), u = (t - (T.shove - 0.16)) / 0.26; return a1l_F(t) + 55 + (u <= 0 ? 0 : u < 1 ? 46 * Math.sin(u * Math.PI / 2) : 46 - 16 * ease((t - T.shove - 0.1) / 0.5)); }
const A1L_SPROWS = [{ y: 912, f: -40 }, { y: 950, f: -10 }, { y: 988, f: -24 }, { y: 1024, f: -60 }];
const A1L_ENROWS = [{ y: 905, f: 0 }, { y: 945, f: 40 }, { y: 985, f: 20 }, { y: 1022, f: 60 }];
// one enemy (row r, file j): where he is and what he is doing at t
function a1l_enemy(t, r, j) {
  const T = a1l_T(), row = A1L_ENROWS[r], s = a1l_s(row.y), dx = 108 * s, seed = r * 31 + j * 7;
  const x0 = 1280 + row.f + j * dx - (t < T.clash ? 95 * (T.clash - t) : 0);
  const pushed = tt => Math.max(x0, a1l_F(tt) + 78 + j * dx * 0.92);
  if (j === 0) {                                  // the front rank topples backwards, one row after the other
    const tk = T.clash + 0.2 + 0.13 * r, u = (t - tk) / 0.45;
    if (u <= 0) return { kind: t < T.clash ? 'en_brace' : 'en_push', x: pushed(t), y: row.y, s, seed, tilt: t > T.clash ? -0.06 : 0 };
    const xk = pushed(tk), x = xk + 300 * easeOut(u), tilt = 1.48 * easeIn(Math.min(u, 1)) ;
    return { kind: 'en_down', x, y: row.y, s, seed, tilt, lift: u < 1 ? 70 * Math.sin(Math.PI * u) : 0, down: u >= 1, land: tk + 0.45, xk, shieldX: r < 2 ? xk + 40 : null };
  }
  const tf = T.clash + 0.08 + 0.03 * j + 0.12 * rnd(seed);  // the rest turn and run up over the hill
  if (t < tf) return { kind: t < T.clash ? 'en_brace' : 'en_push', x: pushed(t), y: row.y, s, seed };
  const xf = pushed(tf), d = t - tf;
  return { kind: 'en_flee', x: xf + 620 * (d - 0.12 * (1 - Math.exp(-d / 0.12))), y: row.y, s, seed, lift: a1l_bob(t + rnd(seed)) * 14 };
}
// the enemy captain (in front of Kratos, his own depth): pushed back, then shouldered off the hill on "brutal"
function a1l_captain(t) {
  const T = a1l_T(), s = 0.55, y = A1L.ky - 10;      // just behind Kratos's depth, so he is never hidden
  if (t < T.shove) { const x = t < T.clash ? 1290 - 95 * (T.clash - t) : Math.max(1290, a1l_kx(t) + 92);
    return { kind: t < T.clash ? 'en_brace' : 'en_push', x, y, s, seed: 77, tilt: t > T.clash ? -0.1 : 0 }; }
  const xs = a1l_kx(T.shove) + 92, u = (t - T.shove) / 0.7;
  if (u < 1) return { kind: 'en_down', x: xs + 520 * easeOut(u), y, s, seed: 77, lift: 360 * Math.sin(Math.PI * u), tilt: 2.4 * u - 0.9 * u * u, flying: true };
  return { kind: 'en_down', x: xs + 520, y, s, seed: 77, tilt: 1.5, down: true };
}
// the standard-bearer: 2nd in the 950 row; walks up beside Kratos on "but", lifts the banner, slams it down on "worked"
function a1l_bearer(t) {
  const T = a1l_T(), row = A1L_SPROWS[1], s = a1l_s(row.y), dx = 104 * s, xw = a1l_F(t) + row.f - dx;
  const u = ease((t - T.bannerB) / 0.4), xb = lerp(xw, a1l_kx(T.plant) - 150, u), y = t < T.bannerB ? row.y : lerp(row.y, 1032, u);
  return { x: t < T.bannerB ? xw : xb, y, s: a1l_s(y) };
}
// the banner pole bottom (world): carried at the bearer's hand, raised high after T.raise, then driven into the ground
function a1l_banner(t, hand, gy) {
  const T = a1l_T(), up = ease((t - T.raise) / 0.25) * (t < T.plant - 0.08 ? 1 : 1 - ease((t - (T.plant - 0.08)) / 0.1));
  const carried = hand[1] + 40, yb = t < T.plant ? carried - 70 * up : gy + 6;
  return { x: hand[0], yb, yt: yb - 400 };
}
// Kratos in the battle: leads the charge yelling, punches the captain's shield on "tactics", drives; tucks his shoulder and
// shoves on "brutal"; straightens, chin up, smirks; punches the sky as the banner lands on "worked"
function a1l_kratosB(t) {
  const T = a1l_T(), x = a1l_kx(t), y = A1L.ky - a1l_hill(x), sw = Math.sin(twos(t) * Math.PI * 2.4);
  const charging = t < T.clash, after = t >= T.shove + 0.22;
  let R = poseAt(t, 1, [[0, 'hold'], [T.clash - 0.12, 'aim'], [T.clash + 0.25, 'hold'], [T.shove - 0.22, 'a1l_shoulder'], [T.shove + 0.25, 'hips'], [T.plant - 0.02, 'up']], 0.18);
  let L = charging ? [-0.14 + 0.16 * sw, 0.82, 'fist'] : poseAt(t, -1, [[0, 'rest'], [T.clash, 'hold'], [T.shove + 0.25, 'hips']], 0.25);
  const tilt = charging ? 0.1 : t < T.shove - 0.22 ? 0.13 : t < T.shove + 0.2 ? lerp(0.13, 0.3, Math.sin(clamp((t - T.shove + 0.22) / 0.42) * Math.PI)) : 0.13 * (1 - ease((t - T.shove - 0.2) / 0.3));
  const o = { t, x, y, s: A1L.s, seed: 11, R, L, tilt, lift: charging || (t > T.drive && t < T.shove) ? a1l_bob(t) * 10 : 0,
    look: t >= T.bannerB + 0.1 ? 0.35 : 1, headTilt: after ? -0.12 : 0.03, brow: after && t < T.plant ? 'flat' : 'angry',
    eyes: after && t < T.plant ? 'half' : 'open', mouth: after ? (t >= T.plant ? 'yell' : 'smirk') : 'yell' };
  return KRATOS(o);
}
function a1l_battle(t) {
  const T = a1l_T(), F = a1l_F(t), items = [];
  // Spartan wall: rows of bronze shields facing right; they bob as they charge and drive, cheer once the captain flies
  A1L_SPROWS.forEach((row, r) => { const s = a1l_s(row.y), dx = 104 * s;
    for (let j = 0; j < 30; j++) { if (r === 1 && j === 1) continue;                       // the bearer's slot
      const x = F + row.f - j * dx - (r % 2) * dx * 0.5, seed = r * 17 + j * 5; if (x < -250) break;
      const cheer = t > T.shove + 0.25 + 0.3 * rnd(seed), moving = !cheer && (t < T.clash || (t > T.drive && t < T.shove));
      items.push({ y: row.y, draw: () => a1l_man(t, cheer ? 'sp_cheer' : 'sp_charge', x, row.y - a1l_hill(x), s,
        { seed, lift: moving ? a1l_bob(t + 0.1 * rnd(seed)) * 10 : cheer ? Math.abs(Math.sin(twos(t) * 6.5 + seed)) * 10 : 0 }) }); } });
  // the standard-bearer and his banner (drawn just behind Kratos's depth)
  const B = a1l_bearer(t);
  items.push({ y: B.y + 0.5, draw: () => { const gy = B.y - a1l_hill(B.x), mv = t < T.bannerB && (t < T.clash || (t > T.drive && t < T.shove));
    const h = a1l_man(t, 'sp_bearer', B.x, gy, B.s, { seed: 5, lift: mv ? a1l_bob(t) * 10 : 0 }); if (!h) return;
    const bb = a1l_banner(t, h[1], gy); a1l_flag(t, bb.x, bb.yb, bb.yt, 1, 1, 0.4); a1l_dust(t, T.plant, bb.x, gy + 6, 1.1); } });
  // the enemy rows (navy): pushed, toppled, running away
  A1L_ENROWS.forEach((row, r) => { for (let j = 0; j < 8; j++) { const e = a1l_enemy(t, r, j); if (e.x > 2300) continue;
    items.push({ y: row.y + (e.down ? -0.5 : 0), draw: () => {
      if (e.shieldX && t > e.land - 0.3) a1l_shieldFlat(e.shieldX, row.y - a1l_hill(e.shieldX) + 4, 62 * e.s, 0.1);
      a1l_man(t, e.kind, e.x, row.y - a1l_hill(e.x), e.s, { seed: e.seed, tilt: e.tilt, lift: e.lift });
      if (e.down) { a1l_stars(t, e.x, row.y - a1l_hill(e.x), e.s, e.tilt); a1l_dust(t, e.land, e.x + 120 * e.s, row.y - a1l_hill(e.x), 0.45); } } }); } });
  // the captain and his flying shield
  const c = a1l_captain(t);
  items.push({ y: c.y, draw: () => {
    const gy = c.y - a1l_hill(c.x); a1l_man(t, c.kind, c.x, gy, c.s, { seed: c.seed, tilt: c.tilt, lift: c.lift });
    if (c.down) { a1l_stars(t, c.x, gy, c.s, c.tilt); a1l_dust(t, T.shove + 0.7, c.x + 60, gy, 0.7); }
  } });
  // the captain's shield spins up out of his hands and lands flat on the hilltop
  items.push({ y: 1060, draw: () => { if (t < T.shove) return; const u = Math.min((t - T.shove) / 0.8, 1), x0 = a1l_kx(T.shove) + 70, gy0 = A1L.ky - a1l_hill(x0) - 150;
    const x = x0 + 640 * easeOut(u), gy = 1062 - a1l_hill(x);
    if (u < 1) { ST = A1L_ST_EN; a1l_shieldAt(x, lerp(gy0, gy - 20, u) - 330 * Math.sin(Math.PI * u), 32, t * 14); }
    else { a1l_shieldFlat(x, gy, 32, -0.2); a1l_dust(t, T.shove + 0.8, x, gy, 0.7); } } });
  // Kratos
  items.push({ y: A1L.ky, draw: () => a1l_kratosB(t) });
  // the clash: dust along the meeting line
  for (let r = 0; r < 4; r++) items.push({ y: A1L_SPROWS[r].y + 1, draw: () => { const x = 1262 + 25 * r; a1l_dust(t, T.clash + 0.03 * r, x, A1L_SPROWS[r].y - a1l_hill(x) + 6, 0.5); } });
  items.sort((a, b) => a.y - b.y).forEach(i => i.draw());
}
function a1l_worldB(t) { PLACES.sparta_march(t, { hill: true, cast: a1l_battle }); }

// ---------- 2b. HOME THROUGH THE GATE (loyal view): world state ----------
// the road: out of the gate's passage (d < 0), down a short diagonal toward camera (0..240), then right along the road (y 978)
function a1l_path(d) {
  const g = A1L.gx; if (d < 0) return [g, 886 + d * 0.12]; if (d < 240) { const u = d / 240; return [g + 220 * u, 886 + 92 * u]; } return [g + 220 + (d - 240), A1L.ly];
}
const a1l_lkx = t => A1L.lx0 + A1L.lv * (t - a1l_T().loyal);            // Kratos's x on the road
const a1l_dK = t => 240 + a1l_lkx(t) - A1L.gx - 220;                     // ... and his distance along the path
// the honour guard along the far side of the road: bang spears on shields in time once he comes near (a hit every 0.5 s)
// a gap in the line where Kratos ends up (x 1070-1115 in the wide), so he never stands in front of a guard
const A1L_GUARD = []; for (let x = 690; x < 2250; x += 112) if (x < 995 || x > 1195) A1L_GUARD.push(x);
function a1l_guardKind(t, x) {
  const T = a1l_T(); if (a1l_lkx(t) < x - 320) return 'gd_rest';
  const ph = (((twos(t) - T.loyal - 0.12) % 0.5) + 0.5) % 0.5; return ph < 0.17 ? 'gd_hit' : 'gd_up';
}
function a1l_column(t, inside) {
  const T = a1l_T(), dK = a1l_dK(t), items = [];
  for (let r = 0; r < 16; r++) { const d = dK - 120 - 82 * r; if (d < -150) break; if (inside !== d < 0) continue;
    const c = clamp(d / 240), [px, py] = a1l_path(d);
    [-1, 0, 1].forEach(l => { const x = px - 16 * l * c + 30 * (r % 2) * c, y = py + 36 * l * c, s = a1l_s(y), seed = r * 13 + l * 5 + 40;
      const bearer = l === 1 && r % 3 === 1, kind = bearer ? 'cl_bearer' : (t > T.chest && rnd(seed) > 0.5 ? 'cl_chant' : 'cl_march');
      items.push({ y, draw: () => { const h = a1l_man(t, kind, x, y, s, { seed, lift: a1l_bob(t) * 9 });
        if (h && bearer) { const yb = h[1][1] + 110 * s / 0.45; a1l_flag(t, h[1][0], yb, yb - 380 * Math.min(1.2, s / 0.45), 0.8 * Math.min(1.2, s / 0.45), -1, r); } } }); }); }
  return items;
}
// Kratos walking home: arms swing, chin up, a smirk; glances back at his men on "followed"; fist to his chest on "loyalty";
// turns his smirk to the camera on "every battle"
function a1l_kratosL(t) {
  const T = a1l_T(), x = a1l_lkx(t), sw = Math.sin(twos(t) * Math.PI * 2);
  let R = [0.14 + 0.12 * sw, 0.86, 'fist'], L = [-0.14 + 0.12 * sw, 0.86, 'fist'];
  if (t >= T.chest - 0.02) R = poseAt(t, 1, [[0, 'rest'], [T.chest, 'a1l_chest']], 0.3);
  const back = t >= T.back && t < T.back + 0.95, cam0 = t >= T.home + 0.1;
  return KRATOS({ t, x, y: A1L.ly, s: A1L.s, seed: 11, R, L, lift: a1l_bob(t) * 9, tilt: 0.025 * sw,
    look: back ? -1 : cam0 ? 0 : 0.8, headTilt: back ? -0.04 : -0.08, brow: cam0 ? 'angry' : 'flat', eyes: cam0 || back ? 'half' : 'open', mouth: 'smirk' });
}
function a1l_worldL(t) {
  const T = a1l_T();
  PLACES.sparta_march(t, { gate: A1L.gx,
    inGate: t2 => a1l_column(t2, true).sort((a, b) => a.y - b.y).forEach(i => i.draw()),
    cast: t2 => {
      const items = a1l_column(t2, false);
      for (const x of A1L_GUARD) items.push({ y: 905, draw: () => a1l_man(t2, a1l_guardKind(t2, x), x, 905, a1l_s(905), { seed: x }) });
      items.push({ y: A1L.ly + 0.5, draw: () => { const K = a1l_kratosL(t2); a1l_Kl = K; } });
      items.sort((a, b) => a.y - b.y).forEach(i => i.draw());
      // the spear-on-shield hits: a small white burst on each banging guard's shield, on the hit frame
      for (const x of A1L_GUARD) if (a1l_guardKind(t2, x) === 'gd_hit') { const s = a1l_s(905), cx = x + 10 * s, cy = 905 - 130 * s, u = (((twos(t2) - T.loyal - 0.12) % 0.5) + 0.5) % 0.5 / 0.17;
        X.save(); X.globalAlpha = 1 - u; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; line(cx + Math.cos(a) * 30 * s, cy + Math.sin(a) * 30 * s, cx + Math.cos(a) * (52 + 20 * u) * s, cy + Math.sin(a) * (52 + 20 * u) * s, 4 * s, '#fffbe8'); } X.restore(); }
    } });
}
let a1l_Kl = null;                                    // Kratos's joints in the loyal view (for the smirk glint)

// BATTLES LOST counter: pops in, then the crash zoom (grows from its top-right corner so it stays inside the safe margin),
// then the sparkle "ting" on the 0
function a1l_counter(t) {
  const T = a1l_T(), d = t - T.cIn; if (d <= 0) return; screen();
  const F = STONE(); X.save(); X.font = '30px Anton'; const w = Math.max(X.measureText('BATTLES LOST').width + 60, 280); X.restore();
  const ax = 1920 - SAFE_X - 24, ay = SAFE_Y + 12, c = t - T.crash, z = c <= 0 ? 1 : 1 + 0.32 * easeOut(c / 0.12) * kick(c - 0.12);
  const sc = Math.min(pop(d), 1.2) * z;
  X.save(); X.translate(ax, ay); X.scale(sc, sc); X.translate(-ax, -ay); cueCounter(F, 'BATTLES LOST', '0');
  const g = t - T.ting; if (g > 0 && g < 0.6) { const k = Math.min(pop(g), 1.2) * (g > 0.35 ? 1 - easeIn((g - 0.35) / 0.25) : 1), sx = ax - w / 2 + 46, sy = ay + 58;
    X.translate(sx, sy); X.scale(k, k); X.rotate(g * 2); P([[0, -34], [7, -7], [34, 0], [7, 7], [0, 34], [-7, 7], [-34, 0], [-7, -7]]); fl('#fff6d0', 3, 0.6); }
  X.restore();
}

// ---------- 3. the views ----------
// Wide -> (shove) Medium -> (banner) LowAngle, all one continuous take on the hill
VIEW('wall', (t, V) => {
  a1l_prep(); const T = a1l_T(), [shx, shy] = shake(t - T.clash, 12), [s2x, s2y] = shake(t - T.shove, 16), [s3x, s3y] = shake(t - T.plant, 7);
  const [hx, hy] = t > T.clash && t < T.shoveB ? handheld(t, 3, 2) : [0, 0], ox = shx + s2x + s3x + hx, oy = shy + s2y + s3y + hy;
  const kx = a1l_kx(T.shove), kyF = A1L.ky - a1l_hill(kx);
  const wz = lerp(1.32, 1.38, clamp((t - V.t) / (T.shoveB - V.t))), wide = [wz, lerp(1180, 1215, clamp((t - V.t) / (T.shoveB - V.t))), 760];
  const med = [2.7, kx + 70, kyF - 140], low = [1.9, kx - 30, kyF - 245];
  if (t < T.shoveB) cam(wide[0], wide[1] / 1920, wide[2] / 1080, ox, oy);
  else if (t < T.shoveB + 0.22) a1l_push(t, T.shoveB, T.shoveB + 0.22, [1.38, 1215, 760], med, [kx, kyF - 120], ox, oy);
  else if (t < T.bannerB) cam(lerp(2.7, 2.8, (t - T.shoveB - 0.22) / 0.4), (med[1] + 20 * (t - T.shoveB - 0.22)) / 1920, med[2] / 1080, ox, oy);
  else if (t < T.bannerB + 0.3) a1l_push(t, T.bannerB, T.bannerB + 0.3, [2.8, med[1] + 8, med[2]], low, [kx - 40, kyF - 140], ox, oy);
  else cam(lerp(1.9, 1.96, (t - T.bannerB - 0.3) / 0.8), low[1] / 1920, (low[2] - 13 * ease((t - T.bannerB - 0.3) / 0.8)) / 1080, ox, oy);   // a slow tilt up the pole
  a1l_worldB(t);
});
// Medium tracking -> (on "loyalty") a tighter push -> (march_home, "every battle") crash pull-out to the wide gate
VIEW('loyal', (t, V) => {
  a1l_prep(); const T = a1l_T(), kx = a1l_lkx(t), [hx, hy] = [0, 0];
  const medium = [lerp(2.2, 2.3, clamp((t - V.t) / (T.chest - V.t))), kx + 90, 836];
  const tight = [lerp(3.45, 3.55, clamp((t - T.chest - 0.3) / 1.4)), kx + 30, 876];
  const wide = [lerp(1.55, 1.6, clamp((t - T.home - 0.24) / 0.7)), lerp(815, 840, clamp((t - T.home - 0.24) / 0.7)), 700];
  let k;
  if (t < T.chest) k = medium;
  else if (t < T.chest + 0.3) { const u = ease((t - T.chest) / 0.3); k = [2.3 * Math.pow(3.45 / 2.3, u), lerp(kx + 90, kx + 30, u), lerp(836, 876, u)]; }
  else if (t < T.home) k = tight;
  else if (t < T.home + 0.24) { const u = easeOut((t - T.home) / 0.24); k = [3.55 * Math.pow(1.55 / 3.55, u), lerp(kx + 30, 815, u), lerp(876, 700, u)]; }
  else k = wide;
  cam(k[0], k[1] / 1920, k[2] / 1080, hx, hy);
  a1l_worldL(t);
  // the smirk glint on his teeth as he turns to camera
  const g = t - (T.ting + 0.05); if (g > 0 && g < 0.5 && a1l_Kl) { const [sx, sy] = w2s(a1l_Kl.head[0] + 16, a1l_Kl.head[1] + 26), k2 = Math.min(pop(g), 1.2) * (g > 0.3 ? 1 - easeIn((g - 0.3) / 0.2) : 1);
    screen(); X.save(); X.translate(sx, sy); X.scale(k2, k2); P([[0, -20], [5, -5], [20, 0], [5, 5], [0, 20], [-5, 5], [-20, 0], [-5, -5]]); fl('#fff6d0', 2.5, 0.6); X.restore(); }
  a1l_counter(t);
});

// ---------- 4. sound ----------
SHOT('a1_loyal', {
  plan(S) {
    const T = a1l_T();
    sfx(T.t0 + 0.05, 'running-forest', 0.35);                            // the charge
    sfx(T.clash, 'impact-big', 0.55);                                    // the walls meet
    sfx(T.clash + 0.02, 'metal-plate-drop', 0.3);                        // shields clang
    for (let r = 0; r < 3; r++) sfx(T.clash + 0.2 + 0.13 * r + 0.42, 'body-fall-sand', 0.22);   // the front rank topples
    sfx(T.clash + 0.4, 'quick-swoosh-accent', 0.2);                      // the rest turn and run
    sfx(T.shoveB, 'whoosh-air', 0.3);                                    // push in to the medium
    sfx(T.shove, 'impact-blow', 0.6);                                    // the shoulder
    sfx(T.shove + 0.03, 'whoosh-fast', 0.3);                             // the captain flies
    sfx(T.shove + 0.7, 'body-fall-heavy', 0.3);                          // ... and lands
    sfx(T.shove + 0.8, 'metal-tool-drop', 0.25);                         // his shield lands
    sfx(T.bannerB, 'short-wind-swoosh', 0.25);                           // the camera drops low, the banner goes up
    sfx(T.plant, 'stamp-thud', 0.6);                                     // the banner slams in
    sfx(T.plant + 0.02, 'drum-impact-subtle', 0.35);
    // home: the march on every step, the honour guard's spear-on-shield hits in time
    for (let k = Math.ceil(T.loyal * 2); k / 2 < T.t1 - 0.05; k++) sfx(k / 2, k % 2 ? 'heavy-grass-step' : 'grass-step', 0.2);
    for (let tb = T.loyal + 0.12; tb < T.t1 - 0.05; tb += 0.5) { const tq = Math.ceil(tb * 12 - 1e-6) / 12; sfx(tq, 'drum-impact-subtle', 0.4); sfx(tq, 'metal-tap-pin', 0.16); }
    sfx(T.back, 'quick-swoosh-accent', 0.15);                            // he glances back
    sfx(T.chest + 0.22, 'drum-impact-subtle', 0.45);                     // fist to his chest
    sfx(T.cIn, 'pop-explainer', 0.45);                                   // BATTLES LOST pops in
    sfx(T.home, 'whoosh-fast', 0.4);                                     // crash pull-out
    sfx(T.crash + 0.1, 'stamp-thud', 0.35);                              // the counter crash-zooms
    sfx(T.ting, 'sparkle-arcade', 0.3);                                  // the "ting"
  },
  amb: [{ name: 'wind-blowing', gain: 0.12 }, { name: 'fair-crowd', gain: 0.2 }],
});
