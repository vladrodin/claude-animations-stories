// c7_rocks (field_fire), script v2.1: "The winds stirred up earthquakes and dust storms, and the battle began to turn. Now the
// hundred-armed brothers struck. They threw three hundred rocks, one after another. The rocks flew thick and fast and cast the Titans
// into shadow. When the dust cleared, the Titans had lost. After ten years, the war was finally over."
// (Hesiod, Theogony 713-720: Cottus, Briareos and Gyes, never tired of war, stirred up bitter fighting in the front ranks; they threw
// three hundred rocks from their strong hands, one after another, and covered the Titans in shadow with their missiles; they sent them
// under the wide earth and bound them in chains. After ten years the war was over. The Titans are buried, not killed: c8_chains pulls
// them out. No blood, no bodies, nobody shown crushed: the stone and the dust cover them.)
// Round 2 (30 Nov), rebuilt on the v2.1 block. The plain is c6_ten's / c7_battle's / c7_zeus's (the standing stone at x 960, Othrys
// left, Olympus right): everyone starts where c7_zeus [crash] leaves them (the iron wall LEFT, reeling from the glare, arms over their
// eyes, spears dropped; Kronos behind it; the three Hundred-Handers right of the stone with a boulder in every fist; the gods, Styx and
// her children behind them; Zeus in front, the bolt in his RIGHT hand, facing LEFT).
// Views: winds (wide, Hold + Shake on "earthquakes": a gust on "winds stirred", the Titans lower their arms from their eyes and look round;
//   the plain heaves on "earthquakes", everyone staggers; dust storms roll in from the right on "dust storms", the Titans squint behind
//   their shields, Kronos yells at them) | turn (medium on the iron wall: on "began to turn" the wall gives ground; Kronos strides up and
//   shoves Crius on "turn", Crius lurches and looks back; whip pan on "Now" to Zeus and Cottus: Zeus looks up at Cottus and nods, Cottus's
//   main head dips once in answer; the brothers roar on "hundred-armed brothers"; on "struck" Zeus thrusts the bolt at the Titans and every
//   arm winds back) | throw (low-angle wide, TiltUp: on "three" every hand lets go at once, the rocks leave the open hands and rise in a
//   cloud across the red sky; ROCKS rolls to 300; the hands sweep down and come up with new rocks; on "one after another" brother after
//   brother throws a second cloud; Poseidon comes forward to Zeus's side, Victory flies over to her mother) | shadow (high-angle wide over
//   the Titans: the rocks come down out of the sky toward the camera's eye, thick and fast around them; Kronos jumps, shocked; the cloud's
//   shadow sweeps over on "cast", they throw their arms over their heads, the dust and the falling stone cover them; the dust thins over a
//   heap of rocks) | dust (medium-wide, Settle: the dust clears off a hill of dark boulders where the Titans stood; an iron helmet rolls down
//   its LEFT flank and rocks to a stop on "lost"; Cottus lowers his empty hands) | sunset (wide, CraneUp: the red sun sinks behind the
//   hill, the woods smoulder, crows circle; Zeus sighs on "After ten years"; Poseidon's hand on his shoulder on "the war"; Zeus turns to
//   him and lowers the bolt to his shoulder on "finally over").
// The light: storm red and dust (winds, turn, throw), darker under the rocks (shadow), the dust lit orange (dust), a red sunset (sunset).
// Kit: the Hundred-Handers' drawing is c7_zeus's / c7_battle's (c7z_giant / c7b_giant, else this file's copy c7rB_giant); the iron
// Titans, Kronos at war, the small gods are c6_call's kit through c7_zeus / c7_battle (else this file's copies c7rK_*); called
// typeof-guarded. Layout as the pilot c4_first: 1 word times, 2 the worlds as pure functions of t, 3 views, 4 sound, 5 fallbacks.

// ---------- 1. word times (never typed by hand) ----------
let c7r_t = null;
function c7r_T() {
  if (c7r_t) return c7r_t;
  const sh = TL.shots.find(s => s.id === 'c7_rocks'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1,
    winds: w('winds stirred'), stirred: w('stirred up'), quakes: w('earthquakes and'), dustW: w('dust storms'), storms: w('storms and the'),
    battle: w('battle began'), began: w('began to turn'), turn: w('turn Now'), now: w('Now the'), hundred: w('hundred-armed brothers'), brothers: w('brothers struck'), struck: w('struck They'),
    threw: w('threw three'), three: w('three hundred rocks'), hund: w('hundred rocks one'), rocks: w('rocks one after'), one: w('one after another'), after: w('after another'), another: w('another The'),
    flew: w('flew thick'), thick: w('thick and fast'), fast: w('fast and cast'), cast: w('cast the Titans'), titans: w('Titans into'), into: w('into shadow'), shadow: w('shadow When'),
    when: w('When the dust'), dust: w('dust cleared'), cleared: w('cleared the'), titans2: w('Titans had lost'), had: w('had lost'), lost: w('lost After'),
    afterW: w('After ten'), ten: w('ten years'), years: w('years the war'), war: w('war was'), was: w('was finally'), finally: w('finally over'), over: w('over') };
  for (const n of ['winds', 'turn', 'throw', 'shadow', 'dust', 'sunset']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  // winds: the gust on "winds" (the Titans lower their arms from their eyes, k = the order), the quake on "earthquakes", the storm on "dust storms"
  T.gust = T.winds + 0.04; T.see = [0, 1, 2, 3].map(k => T.winds + 0.1 + k * 0.09); T.quake = T.quakes + 0.04; T.storm = T.dustW + 0.02; T.squint = T.storms + 0.04;
  // turn: the wall gives ground on "began"; Kronos strides from "battle" and shoves Crius on "turn"; the whip pan on "Now"; the nods; the roar; the wind-up
  T.give = T.began + 0.02; T.walk0 = T.battle + 0.02; T.walk1 = T.turn - 0.1; T.shove = T.turn + 0.06; T.pan0 = T.now - 0.04; T.pan1 = T.now + 0.36;
  T.znod = T.now + 0.36; T.cnod = T.hundred + 0.16; T.roar = T.brothers - 0.02; T.wind = T.struck + 0.02; T.thrust = T.struck + 0.04;
  // throw: every hand lets go on "three"; the counter; the reload; brother after brother on "one" / "after" / "another"
  T.relA = T.three + 0.08; T.cnt0 = T.three + 0.1; T.roll0 = T.hund; T.roll1 = T.rocks + 0.34; T.down0 = T.relA + 0.34; T.grab = T.relA + 0.66; T.up1 = T.relA + 0.98;
  T.relB = [T.one + 0.06, T.after + 0.06, T.another + 0.06];               // Cottus, Briareos, Gyes
  T.poWalk0 = T.relA + 0.2; T.poWalk1 = T.relB[2] - 0.05; T.viFly0 = T.relA + 0.3; T.viFly1 = T.e_throw - 0.15;
  // shadow: the first rocks down on "flew"; Kronos's jump on "thick"; the cloud's shadow; arms over the heads on "cast"; covered on "Titans"
  T.first = T.flew + 0.1; T.jump = T.thick + 0.04; T.shade0 = T.flew - 0.05; T.shade1 = T.thick + 0.25; T.armsUp = T.cast + 0.04; T.dark = T.cast + 0.1;
  T.cover = T.titans + 0.06; T.hide = T.cover + 0.3; T.thin0 = T.shadow + 0.15;
  // dust: the haze clears from "When"; the helmet rolls down the left flank and stops on "lost"; Cottus lowers his empty arms on "had"
  T.clear0 = T.when; T.clear1 = T.titans2 + 0.2; T.roll = T.cleared - 0.05; T.stop = T.lost + 0.06; T.lower = T.had + 0.02; T.land = T.titans2 + 0.1;
  // sunset: the sigh on "After"; Poseidon's hand on "the war"; Zeus turns on "was"; the bolt down on "finally"; the crows on "finally over"
  T.sigh = T.afterW + 0.06; T.touch = T.war; T.zturn = T.was + 0.02; T.boltDown = T.finally + 0.02; T.caw = T.finally + 0.1;
  T.cntOut = T.e_shadow - 0.05;                                              // the ROCKS counter: from "three" to the end of the rock-fall
  return (c7r_t = T);
}
const c7r_at = h => Math.ceil(h * 12 - 1e-6) / 12;                         // the first twos frame at or after h (a reaction sound sits on the drawn face)
const c7r_ez = (t, a, b) => ease((t - a) / (b - a));
const c7r_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c7r_k = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
function c7r_kick(t, hits, A = 12) { let sx = 0, sy = 0; for (const h of hits) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
const c7r_sD = y => 0.42 + (y - 900) * 0.0013;                              // deeper (lower on screen) = nearer = bigger (as c6_ten / c7_battle / c7_zeus)
const c7r_brow = (flip, v) => (flip ? v : -v);                               // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c7r_mixP = (a, b, u) => { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.12]; };   // on an arc
const c7r_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const c7r_sh = (hex, k) => mixHex(hex, k < 1 ? '#000000' : '#ffffff', k < 1 ? 1 - k : k - 1);
const c7r_slopeG = (x, y) => y + (FIELD_SLOPE_Y(x) - FIELD_PLAIN);
// god()'s arm for pose p: shoulder S, elbow E, hand H; armTo: the pose that puts the hand on (tx, ty)
function c7r_armPts(x, y, s, side, p) {
  const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s, [px, py] = poseOf(p);
  let tx = sx + side * px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2;
  if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
  return { S: [sx, sy], E: [mx + side * nx * h * 0.9, my + side * ny * h * 0.9 + 4], H: [tx, ty] };
}
const c7r_armTo = (x, y, s, side, tx, ty) => { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };
// the kit, typeof-guarded: c7_zeus's chooser, else c7_battle's, else this file's copies (+ the spear lying on the ground)
function c7r_K() {
  if (c7r_K.k) return c7r_K.k;
  const k = typeof c7z_K === 'function' ? { ...c7z_K() } : typeof c7b_K === 'function' ? { ...c7b_K() } : { ...c7rB_K() };
  if (!k.spear) k.spear = typeof c6c_spear === 'function' && typeof c6c_ironTitan === 'function' && k.ironTitan === c6c_ironTitan ? c6c_spear : c7rK_spear;
  if (!k.wings) k.wings = c7rK_wings; if (!k.hand) k.hand = c7rK_handAt;
  return (c7r_K.k = k);
}
const c7r_giantF = () => (typeof c7z_giant === 'function' ? c7z_giant : typeof c7b_giant === 'function' ? c7b_giant : c7rB_giant);
const c7r_boulder = (x, y, r, seed, rot = 0, dim = 0) => (typeof c7z_boulder === 'function' ? c7z_boulder : typeof c7b_boulder === 'function' ? c7b_boulder : c7rB_boulder)(x, y, r, seed, rot, dim);
const c7r_rockFist = (x, y, a, s, col, seed, k, dim = 0) => (typeof c7z_rockFist === 'function' ? c7z_rockFist : typeof c7b_rockFist === 'function' ? c7b_rockFist : c7rB_rockFist)(x, y, a, s, col, seed, k, dim);
function c7r_ucam(z, cx, cy, sx = 0, sy = 0) { Object.assign(CAM, { z, cx, cy }); SHADOW_K = z; X.setTransform(z, 0, 0, z, 960 + OFFX - z * cx + sx, 540 - z * cy + sy); }
function c7r_spear(hx, hy, a, tip, back, s, dim, bronze) {                  // a spear held at (hx, hy) (c7_battle's)
  const ux = Math.cos(a), uy = Math.sin(a), tx = hx + ux * tip, ty = hy + uy * tip, bx = hx - ux * back, by = hy - uy * back, nx = tx - ux * 40 * s, ny = ty - uy * 40 * s, mx = tx - ux * 26 * s, my = ty - uy * 26 * s;
  line(bx, by, nx, ny, 10 * s, c7r_tone('#2a1c12', dim)); line(bx, by, nx, ny, 6.5 * s, c7r_tone('#5a3e24', dim));
  P([[tx, ty], [mx - uy * 11 * s, my + ux * 11 * s], [nx, ny], [mx + uy * 11 * s, my - ux * 11 * s]]); X.fillStyle = c7r_tone(bronze ? '#c8a050' : '#8a8a9c', dim); X.fill();
  X.lineWidth = 3 * s; X.strokeStyle = c7r_tone(bronze ? '#5a4422' : '#16161e', dim); X.stroke();
}
function c7r_fist(hx, hy, s, skin, dim) { const sk = c7r_tone(skin, dim); circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(hx - 9 * s, hy - 4 * s, hx + 9 * s, hy - 4 * s, 2.5 * s, shade(sk, 0.55)); }
function c7r_gshield(x, y, s, dim, rot = 0) { SHIELD(x, y, s, rot); if (dim > 0) { circ(x, y, 63 * s); X.fillStyle = `rgba(11,11,20,${dim * 0.9})`; X.fill(); } }
// a forearm across the eyes (or over the head), drawn over the helmet and face: sleeve, iron bracer, fist (c7_zeus's)
function c7r_overArm(A, s, sleeve, skin, dim, iron) {
  const [sx, sy] = A.S, [ex, ey] = A.E, [hx, hy] = A.H, sl = c7r_tone(sleeve, dim);
  line(sx, sy, ex, ey, 33 * s, shade(sl, 0.6)); line(sx, sy, ex, ey, 28 * s, sl);
  if (iron) { line(ex, ey, hx, hy, 29 * s, c7r_tone('#16161e', dim)); line(ex, ey, hx, hy, 24 * s, c7r_tone('#4a4a58', dim)); line(lerp(ex, hx, 0.2), lerp(ey, hy, 0.2) - 4 * s, lerp(ex, hx, 0.85), lerp(ey, hy, 0.85) - 4 * s, 3.5 * s, c7r_tone('#7a7a8e', dim)); }
  else { line(ex, ey, hx, hy, 29 * s, shade(sl, 0.6)); line(ex, ey, hx, hy, 24 * s, sl); }
  c7r_fist(hx, hy, s, skin, dim);
}
// dust jumping up at (x, y) from t0 (alpha layers, no blur), pebbles kicked up
function c7r_puff(t, x, y, t0, s, n = 7, col = '110,74,58', d0 = 0.9) { const d = t - t0; if (d < 0 || d > d0) return; const e = d / d0;
  for (let k = 0; k < n; k++) { const side = k % 2 ? 1 : -1, dx = side * (20 + 90 * rnd(k * 3 + x) * easeOut(e)) * s, dy = -(10 + 40 * rnd(k * 5 + x)) * easeOut(e) * s;
    ell(x + dx, y + dy, (22 + 40 * e) * s * (0.6 + 0.6 * rnd(k)), (10 + 16 * e) * s); X.fillStyle = `rgba(${col},${0.6 * (1 - e)})`; X.fill(); }
  for (let k = 0; k < 5; k++) { const u = clamp(d / 0.5), side = k % 2 ? 1 : -1, px = x + side * (30 + 60 * rnd(k * 9 + x)) * u * s, py = y - Math.sin(u * Math.PI) * (30 + 40 * rnd(k * 2 + x)) * s;
    if (u < 1) { circ(px, py, 4 * s); X.fillStyle = '#3a2a20'; X.fill(); } } }

// ---------- 2. the plain: everyone where c7_zeus [crash] leaves them (its end marks, copied; see the hand-back) ----------
// the iron wall (c7_battle's diagonal, 30 px back from the glare), Kronos behind it, the host behind the wall and up Othrys's foot
const C7R_TI = [{ key: 'hyperion', x: 530, x0: 560, y: 1062, k: 1 }, { key: 'crius', x: 570, x0: 600, y: 1032, k: 3 },
  { key: 'coeus', x: 610, x0: 640, y: 1002, k: 0 }, { key: 'iapetus', x: 650, x0: 680, y: 972, k: 2 }];
const C7R_KR = { x: 306, y: 1030 }, C7R_KR1 = { x: 395, y: 1080 };            // Kronos strides up behind Hyperion in [turn] (in front of the wall, so the shove shows)
const C7R_TH = (() => { const a = [{ i: 2, x: 700, y: 942, k: 0, wall: 1 }, { i: 3, x: 740, y: 912, k: 1, wall: 1 }, { i: 4, x: 780, y: 882, k: 2, wall: 1 }];
  for (let k = 0; k < 6; k++) a.push({ i: [1, 2, 3, 4][k % 4], x: 20 + k * 50 + 14 * rnd(k * 5), y: 872 + (k % 3) * 6, k: 3 + k, bare: k === 2 }); return a; })();
// the Hundred-Handers right of the stone, facing LEFT: Briareos, Cottus, Gyes
const C7R_GI = [{ i: 1, x: 1150, y: 1040, s: 1.22 }, { i: 0, x: 1000, y: 1054, s: 1.3 }, { i: 2, x: 1300, y: 1068, s: 1.32 }];
// the gods behind them (Hera and Poseidon forward with Zeus), Styx's children; x1/y1: where they stand by [sunset] (they walk up during
// [dust], off its right edge; Poseidon comes to Zeus's side during [throw], seen)
const C7R_GODS = [
  { id: 'hades', f: o => HADES(o), skin: '#c8b8a8', x: 1060, y: 986, j: 6 }, { id: 'demeter', f: o => DEMETER(o), skin: '#e8c09a', x: 1260, y: 980, j: 7 },
  { id: 'hestia', f: o => HESTIA(o), skin: '#e8c09a', x: 1505, y: 986, j: 10 }, { id: 'styx', f: o => STYX(o), skin: '#c8d0d8', x: 1780, y: 990, x1: 1700, y1: 992, j: 11 },
  { id: 'hera', f: o => HERA(o), skin: '#ecc8a4', x: 1551, y: 1066, x1: 1440, y1: 1082, j: 9 }, { id: 'poseidon', f: o => POSEIDON(o), skin: '#d8b090', x: 1466, y: 1058, x1: 1345, y1: 1104, j: 8 }];
const C7R_KIDS = [{ id: 'zeal', i: 0, hair: '#6a2a18', x: 1720, y: 1024, x1: 1645, y1: 1028, j: 13 }, { id: 'power', i: 2, hair: '#1a1a1a', x: 1850, y: 1018, x1: 1760, y1: 1020, j: 15 },
  { id: 'force', i: 3, hair: '#202024', hairLong: '#202024', x: 1905, y: 1026, x1: 1815, y1: 1032, j: 14 },
  { id: 'victory', i: 1, hair: '#8a5a22', hairLong: '#8a5a22', x: 1555, y: 998, x1: 1700, y1: 1006, fly: 1, j: 16 }];
const C7R_SG = (() => { const a = []; for (let k = 0; k < 11; k++) a.push({ sg: [2, 3, 0, 5, 1, 4][k % 6], x: 940 + k * 95 + 30 * rnd(k * 3), y: 900 + (k % 3) * 7, k }); return a; })();
const C7R_Z = { x: 1200, y: 1100 };
// the gods' walk up to the sunset marks (during [dust], off its right edge)
function c7r_gather(t) { const T = c7r_T(); return c7r_ez(t, T.v_dust + 0.3, T.e_dust - 0.2); }

// ---- the light through the scene: 0 storm red .. 1 sunset; the fires and the dust ----
function c7r_sun(t) { const T = c7r_T(); return 0.38 * c7r_ez(t, T.v_dust, T.e_dust) + 0.62 * c7r_ez(t, T.v_sunset - 0.2, T.v_sunset + 1.2); }
function c7r_burn(t) { const T = c7r_T(); return 1 - 0.25 * c7r_ez(t, T.v_dust, T.e_dust) - 0.3 * c7r_ez(t, T.v_sunset, T.e_sunset); }
function c7r_storm(t) { const T = c7r_T(); return c7r_ez(t, T.gust - 0.1, T.gust + 0.5) * (1 - 0.6 * c7r_ez(t, T.v_throw, T.e_throw)) * (1 - c7r_ez(t, T.v_dust - 0.3, T.v_dust + 0.5)); }

// ---- the Titans (iron kit), reeling: arms down from the eyes on "winds", staggering, shields up, giving ground, looking up at the rocks ----
const C7R_SH0 = [-0.8, -0.02], C7R_SHUP = [-0.25, -1.02];
function c7r_quakeJ(t, seed) { const T = c7r_T(), q = c7r_pulse(t, T.quake - 0.04, 0.9); return q > 0 ? Math.sin(twos(t) * 41 + seed) * 7 * q : 0; }
function c7r_titanSt(t, m) {
  const T = c7r_T(), tt = twos(t), see = c7r_ez(t, T.see[m.k], T.see[m.k] + 0.28), sq = c7r_ez(t, T.storm + 0.06 * m.k, T.storm + 0.06 * m.k + 0.35);
  const up = c7r_ez(t, T.relA + 0.3 + 0.07 * m.k, T.relA + 0.62 + 0.07 * m.k), give = c7r_ez(t, T.give + 0.05 * m.k, T.give + 0.05 * m.k + 0.45);
  const crius = m.key === 'hyperion', sh = crius ? c7r_pulse(t, T.shove, 0.5) : 0, look0 = Math.sin(tt * 3.1 + m.k * 1.7);
  const st = { x: m.x - 26 * give + 18 * sh + c7r_quakeJ(t, m.k), y: m.y, over: 1 - see, L: c7r_mixP([-0.3, 0.55], C7R_SH0, sq), R: 'fist',
    eyes: 'closed', mouth: 'frown', brow: -0.8, look: -0.4, lookUp: 0, tilt: -0.12 * (1 - see) };
  if (see > 0) { st.eyes = 'big'; st.mouth = 'O'; st.look = 0.6 * look0; st.tilt = 0; }                                       // blinking, looking round
  if (c7r_pulse(t, T.quake - 0.04, 0.8) > 0.2) { st.eyes = 'big'; st.mouth = 'O'; st.tilt = 0.08 * Math.sin(tt * 23 + m.k); st.brow = -1; }   // the ground heaves under them
  if (sq > 0.3) { st.eyes = 'half'; st.mouth = 'frown'; st.look = 0.3; st.tilt = 0.06; st.brow = -0.9; }                     // squinting into the dust behind their shields
  if (give > 0.1) { st.look = 0.6; st.mouth = give < 0.9 ? 'O' : 'frown'; st.eyes = 'big'; st.tilt = -0.04; }               // giving ground, eyes on the giants
  if (sh > 0.05 || (crius && t > T.shove && t < T.now)) { st.look = -0.7; st.eyes = 'big'; st.mouth = 'O'; st.tilt = 0.1 * sh; } // Hyperion shoved from behind: looks back at Kronos
  if (up > 0) { st.L = c7r_mixP(st.L, C7R_SHUP, up); st.R = c7r_mixP('fist', [0.2, -0.95], up); st.lookUp = 0.8 * up; st.look = 0.35; st.eyes = 'big'; st.mouth = 'O'; st.brow = -1; st.tilt = -0.08 * up; }
  return st;
}
function c7r_titan(t, m, st) {
  const K = c7r_K(), s = c7r_sD(m.y), sE = s * K.WAR[m.key].k, x = st.x, y = st.y;
  const face = c7r_armTo(x, y, sE, 1, x - 26 * sE, y - 362 * sE - 4 * sE), R = st.over > 0 ? c7r_mixP(st.R, face, st.over) : st.R;
  K.spear(m.x0 - 20 * sE, y + 10, sE, 0, Math.PI / 2 + 0.05, 0.7);                                                       // the spear it dropped, lying where it fell
  const g = K.ironTitan(m.key, { t, x, y, s, flip: false, L: st.L, R, tilt: st.tilt, look: st.look, lookUp: st.lookUp, brow: c7r_brow(false, st.brow), eyes: st.eyes, mouth: st.mouth,
    blink: st.eyes === 'closed' ? false : undefined, spear: false });
  if (st.over > 0.45) c7r_overArm(c7r_armPts(x, y, sE, 1, R), sE, TITANS[K.WAR[m.key].i].robe, '#e0b48c', 0, true);
  g.x = x; g.y = y; g.s = s; return g;
}
// Kronos: arm down from his eyes, angry; yells at his men in the dust; strides up and shoves Crius on "turn"; looks up at the rocks
function c7r_kronosSt(t) {
  const T = c7r_T(), tt = twos(t), see = c7r_ez(t, T.see[0] + 0.05, T.see[0] + 0.3), wk = c7r_ez(t, T.walk0, T.walk1), sv = c7r_ez(t, T.shove - 0.1, T.shove + 0.06);
  const up = c7r_ez(t, T.relA + 0.4, T.relA + 0.7), back = c7r_ez(t, T.shove + 0.3, T.shove + 0.7);
  const st = { x: lerp(C7R_KR.x, C7R_KR1.x, wk) + c7r_quakeJ(t, 9), y: lerp(C7R_KR.y, C7R_KR1.y, wk), walk: t > T.walk0 && t < T.walk1 - 0.04 ? 2.4 : 0, over: 1 - see,
    L: [-0.35, 0.5], R: 'fist', eyes: 'closed', mouth: 'frown', brow: -0.8, look: -0.5, lookUp: 0, tilt: -0.14 * (1 - see) };
  if (see > 0) { st.eyes = 'half'; st.brow = 1.3; st.look = 0.5; st.tilt = 0; st.L = 'fist'; }
  if (c7r_pulse(t, T.quake - 0.04, 0.8) > 0.2) { st.eyes = 'big'; st.mouth = 'O'; st.tilt = 0.07 * Math.sin(tt * 21); }
  const beat = (tt * 1.6) % 1;                                                                                                  // yelling his men on into the dust, fist pumping
  if (t > T.storm && t < T.walk0) { st.mouth = beat < 0.5 ? 'yell' : 'frown'; st.R = c7r_mixP('fist', [0.85, -0.55], ease(Math.min(1, beat / 0.2)) * (beat < 0.6 ? 1 : 0)); st.eyes = 'open'; st.brow = 1.4; st.look = 0.6; }
  if (wk > 0) { st.R = 'fist'; st.L = 'fist'; st.mouth = t > T.began - 0.02 && t < T.began + 0.6 ? 'yell' : 'frown'; st.eyes = 'open'; st.brow = 1.5; st.look = 0.6; st.tilt = 0.05; }
  if (sv > 0) { const tg = c7r_armTo(st.x, st.y, c7r_sD(st.y) * 0.9, 1, 470, 905); st.R = c7r_mixP([0.3, -0.1], tg, sv); st.tilt = 0.12 * sv * (1 - back); st.mouth = 'yell'; st.look = 0.7; }
  if (back > 0) { st.R = c7r_mixP(st.R, [1.0, -0.35], back); st.mouth = t < T.shove + 1.0 ? 'yell' : 'frown'; }                // then he points them at the giants
  if (up > 0) { st.R = c7r_mixP([1.0, -0.35], 'fist', up); st.lookUp = 0.75 * up; st.eyes = 'big'; st.mouth = 'O'; st.brow = -0.6; st.look = 0.4; }
  return st;
}
function c7r_kronos(t, st) {
  const K = c7r_K(), s = c7r_sD(st.y) * 0.9, x = st.x, y = st.y;
  const face = c7r_armTo(x, y, s, 1, x - 26 * s, y - 366 * s), R = st.over > 0 ? c7r_mixP(st.R, face, st.over) : st.R;
  const g = K.warKronos({ t, x, y, s, flip: false, L: st.L, R, walk: st.walk, look: st.look, lookUp: st.lookUp, tilt: st.tilt, brow: c7r_brow(false, st.brow), eyes: st.eyes, mouth: st.mouth,
    blink: st.eyes === 'closed' ? false : undefined, crown: 'dark' });
  if (st.over > 0.45) c7r_overArm(c7r_armPts(x, y, s, 1, R), s, '#4a5060', '#c9a27e', 0, true);
  g.x = x; g.y = y; g.s = s; return g;
}
// the host behind the wall and up the slope: dim, shields up, looking up when the rocks come; their spears lie at their feet
function c7r_ironHost(t, m) {
  const T = c7r_T(), K = c7r_K(), s = m.wall ? c7r_sD(m.y) : 0.37 + (m.y - 896) * 0.0015, dim = m.wall ? 0.12 : 0.42, y = c7r_slopeG(m.x, m.y);
  const see = c7r_ez(t, T.see[3] + 0.08 + 0.04 * m.k, T.see[3] + 0.4 + 0.04 * m.k), up = c7r_ez(t, T.relA + 0.35 + 0.03 * m.k, T.relA + 0.7 + 0.03 * m.k), x = m.x + c7r_quakeJ(t, m.k + 20) * 0.6;
  const o = { t, x, y, s, flip: false, L: up > 0 ? c7r_mixP(C7R_SH0, C7R_SHUP, up) : see > 0 ? C7R_SH0 : [-0.3, 0.55], R: see > 0 ? 'fist' : 'block', tilt: see > 0 ? 0 : -0.12, lookUp: 0.7 * up,
    brow: c7r_brow(false, -0.8), eyes: see > 0 ? (up > 0.3 ? 'big' : 'open') : 'closed', mouth: up > 0.3 || see === 0 ? 'O' : 'frown', dim, seed: 40 + m.i };
  K.spear(m.x - 10, y + 6, s, dim, Math.PI / 2 + 0.05, 0.8);
  const geo = K.geo(o, 40 + m.i), g = TITAN(m.i, { beardLow: 1, ...o, robe: undefined, tunic: TITANS[m.i].robe, belt: undefined });
  K.armour(geo, TITANS[m.i].robe, '#e0b48c', dim);
  if (!m.bare) K.helmet(t, g.head, g.R, s, { crest: 'none' }, false, o.tilt, dim);
  const lh = geo.arms[0].H; K.shield(lh[0] - 6 * s, lh[1] - 10 * s, s, { sign: 'none', signCol: '#7a7a8e' }, dim, -0.12);
  return g;
}

// ---- the Hundred-Handers: a fan of arms, a boulder in every fist; the throws; the empty hands lowered ----
// the fan's angle for ring j, side k (0 = straight up, + = out to its side): c7_zeus's raised fan, a sweep down to the ground to reload,
// and a lean of the whole fan: + back (right, they face left), - forward (the throw)
function c7r_relB(G) { return c7r_T().relB[G.i]; }
function c7r_lean(t, G) {
  const T = c7r_T(), rb = c7r_relB(G), o = [0.02, 0, 0.04][G.i];
  return c7r_k(t, [[T.wind - 0.02 + o, 0], [T.wind + 0.3 + o, 0.82], [T.relA - 0.03, 0.92], [T.relA + 0.09, -1.15], [T.relA + 0.3, -0.95], [T.down0 + 0.05, -0.2],
    [rb - 0.3, 0], [rb - 0.05, 0.85], [rb + 0.08, -1.15], [rb + 0.32, -0.95], [rb + 0.85, -0.15], [rb + 1.4, 0]]);
}
function c7r_fanA(t, G, j, k) {
  const T = c7r_T(), tt = twos(t), up = 0.12 + 0.085 * j + 0.045 * Math.sin(tt * 2.1 - j * 0.5 + G.i * 1.3 + (k > 0 ? 0.7 : 0));
  const crash = 0.5 + 0.06 * j + 0.05 * Math.sin(tt * 9 + j + k), low = 0.95 + 0.07 * j + 0.04 * Math.sin(tt * 1.7 + j + k), down = 1.95 + 0.09 * j;
  let a = lerp(crash, up, c7r_ez(t, T.v_winds + 0.05, T.gust + 0.35));
  a = lerp(a, down, c7r_ez(t, T.down0, T.down0 + 0.24) * (1 - c7r_ez(t, T.grab + 0.06, T.up1)));
  const tr = t > T.wind + 0.3 && t < T.relA ? Math.sin(tt * 37 + j + k) * 0.02 : 0;                                       // straining, wound back
  a += k * (c7r_lean(t, G) + tr);
  const lw = G.i === 0 ? c7r_ez(t, T.lower + 0.02 * j, T.lower + 0.5 + 0.02 * j) : c7r_ez(t, T.lower + 0.3 + 0.02 * j, T.lower + 0.9 + 0.02 * j);   // the empty hands lowered on "had lost"
  return lerp(a, low, lw);
}
// has this hand still got its rock? (thrown at relA; new rocks in the fists at grab; thrown again at relB)
function c7r_hasRock(t, G) { const T = c7r_T(); return t < T.relA || (t >= T.grab && t < c7r_relB(G)); }
// a fan hand's end and its rock's centre at t for angle a (c7_zeus's / c7_battle's fan geometry, open hand u = 1)
function c7r_fanEnd(t, G, j, k, a) {
  const s = G.s, i = G.i, tt = twos(t), br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, shY = G.y - 290 * s + br * 0.5, u = 1;
  const ang = -Math.PI / 2 + k * a, L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s, ax = G.x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s;
  const bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
  const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L, mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
  const ha = Math.atan2(ey - my, ex - mx), r = 19 * s; return { x: ex, y: ey, a: ha, rx: ex + Math.cos(ha) * r * 0.95, ry: ey + Math.sin(ha) * r * 0.95, r };
}
// the two main arms (cast HUNDRED's L, R): up with a rock each, wound back, flung forward, down to the ground, lowered empty
function c7r_mainP(t, G, side) {
  const T = c7r_T(), rb = c7r_relB(G), L = side < 0;
  const UP = [0.42, -0.95], WIND = L ? [0.05, -1.08] : [0.78, -0.72], FLING = L ? [1.0, -0.38] : [-0.35, -0.9], DOWN = [0.4, 0.86], REST = [0.18, 0.92];
  const K = [[T.v_winds, [0.6, -0.4]], [T.gust + 0.35, UP], [T.wind + 0.02, UP], [T.wind + 0.32, WIND], [T.relA - 0.03, WIND], [T.relA + 0.09, FLING], [T.down0, FLING], [T.down0 + 0.24, DOWN], [T.grab + 0.06, DOWN], [T.up1, UP],
    [rb - 0.3, UP], [rb - 0.05, WIND], [rb + 0.08, FLING], [rb + 0.7, [0.55, -0.7]]];
  K.sort((a, b) => a[0] - b[0]);
  let p = poseOf(K[0][1]);
  for (let i = 0; i < K.length - 1; i++) { if (t <= K[i][0]) break; const a = poseOf(K[i][1]), b = poseOf(K[i + 1][1]), u = clamp((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]));
    if (t <= K[i + 1][0]) { p = c7r_mixP(a, b, ease(u)); break; } p = b; }
  const lw = G.i === 0 ? c7r_ez(t, T.lower, T.lower + 0.55) : c7r_ez(t, T.lower + 0.3, T.lower + 0.95);
  return lw > 0 ? c7r_mixP(p, REST, lw) : p;
}
function c7r_giantSt(t, G) {
  const T = c7r_T(), tt = twos(t), cot = G.i === 0, rb = c7r_relB(G);
  const roar = Math.max(c7r_pulse(t, T.roar, 0.9), c7r_pulse(t, T.wind + 0.05, 0.5) * 0.6, c7r_pulse(t, T.relA - 0.08, 0.6), c7r_pulse(t, rb - 0.1, 0.55));
  const f = { look: -0.8, lookUp: 0, brow: 1, eyes: 'half', mouth: 'frown', roar: clamp(roar), tilt: 0 };
  if (t < T.gust + 0.3) { f.lookUp = lerp(0.9, 0, c7r_ez(t, T.v_winds, T.gust + 0.3)); f.eyes = 'open'; }                     // from c7_zeus's crash (looking up) back to the foe
  if (c7r_pulse(t, T.quake - 0.04, 0.8) > 0.3) { f.eyes = 'open'; f.brow = 1.3; }
  if (t > T.storm && t < T.walk0) { f.eyes = 'half'; f.brow = 1.2; }
  if (cot && t > T.znod - 0.4 && t < T.roar) { f.look = 0.8; f.lookUp = -0.5; f.eyes = 'open'; f.brow = 0.6; const d = c7r_pulse(t, T.cnod, 0.5); f.tilt = 0.32 * d; f.lookUp = -0.5 - 0.4 * d; if (d > 0.5) f.eyes = 'half'; }   // the nod back to Zeus
  if (t > T.roar - 0.05 && t < T.e_throw) { f.eyes = 'open'; f.brow = 1.4; f.mouth = roar > 0.4 ? 'yell' : 'frown'; }
  if (t > T.relA + 0.12 && t < T.down0) { f.lookUp = 0.45; f.look = -0.8; }
  if (t > T.down0 && t < T.up1) { f.lookUp = -0.4; }
  if (t > rb + 0.12 && t < rb + 0.9) { f.lookUp = 0.4; }
  if (t > T.v_dust) { f.look = -0.8; f.lookUp = -0.1; f.eyes = t > T.cleared ? 'open' : 'half'; f.brow = cot ? 0.9 : 1.1; f.mouth = 'frown'; f.roar = 0; }
  if (cot && t > T.cleared && t < T.lower + 0.3) { f.look = -0.9; f.lookUp = -0.35; f.eyes = 'open'; }                         // Cottus watches the helmet roll
  if (t > T.lower) { f.brow = cot ? 0.4 : 0.7; f.mouth = 'flat'; }
  if (t > T.v_sunset) { f.eyes = 'half'; f.brow = 0.3; f.look = cot ? lerp(-0.8, 0.7, c7r_ez(t, T.zturn, T.zturn + 0.4)) : -0.7; f.lookUp = cot ? -0.4 * c7r_ez(t, T.zturn, T.zturn + 0.4) : 0; }
  return f;
}
function c7r_giant(t, G) {
  const f = c7r_giantSt(t, G), has = c7r_hasRock(t, G);
  return c7r_giantF()(t, G.i, { x: G.x, y: G.y, s: G.s, flip: true, dim: 0, look: f.look, brow: f.brow, eyes: f.eyes, mouth: f.mouth, roar: f.roar, lookUp: f.lookUp, tilt: f.tilt,
    L: c7r_mainP(t, G, -1), R: c7r_mainP(t, G, 1), rockL: has ? 1 : 0, rockR: has ? 1 : 0, fan: (j, k) => ({ a: c7r_fanA(t, G, j, k), rock: has ? 1 : 0, open: 1 }) });
}
// the rocks in the air: every hand's rock leaves it at its release and flies off up-left over the Titans (in the plain's views)
let c7r_rk = null;
function c7r_rocks() {
  if (c7r_rk) return c7r_rk; const T = c7r_T(), a = [];
  for (const G of C7R_GI) for (const [vol, tr] of [[0, T.relA], [1, c7r_relB(G)]]) {
    const t0 = tr - 1e-3;
    for (let j = 0; j < 9; j++) for (const k of [-1, 1]) { const e = c7r_fanEnd(t0, G, j, k, c7r_fanA(t0, G, j, k)), sd = G.i * 101 + j * 7 + (k > 0 ? 3 : 0) + vol * 37;
      a.push({ t0: tr, x: e.rx, y: e.ry, r: e.r, vx: -(560 + 420 * rnd(sd)), vy: -(620 + 460 * rnd(sd * 1.7)) - (900 - e.ry) * 0.4, sp: (rnd(sd * 2.3) - 0.5) * 9, seed: sd }); }
    for (const side of [-1, 1]) { const A = c7r_armPts(G.x, G.y, G.s, side, c7r_mainP(t0, G, side)), sd = G.i * 101 + 90 + side + vol * 37, an = -Math.PI / 2 + side * 0.3, r = 19 * G.s;
      a.push({ t0: tr, x: A.H[0] + Math.cos(an) * r * 0.95, y: A.H[1] + Math.sin(an) * r * 0.95, r, vx: -(700 + 300 * rnd(sd)), vy: -(800 + 300 * rnd(sd * 1.3)), sp: (rnd(sd) - 0.5) * 8, seed: sd }); }
  }
  return (c7r_rk = a);
}
const C7R_G = 520;
function c7r_flying(t) {
  for (const q of c7r_rocks()) { const d = t - q.t0; if (d < 0 || d > 2.6) continue;
    const x = q.x + q.vx * d, y = q.y + q.vy * d + 0.5 * C7R_G * d * d; if (y < -1400 || x < -900) continue;
    for (let k = 1; k <= 3; k++) { const dd = Math.max(0, d - k * 0.035); circ(q.x + q.vx * dd, q.y + q.vy * dd + 0.5 * C7R_G * dd * dd, q.r * (0.85 - k * 0.2)); X.fillStyle = `rgba(60,40,32,${0.22 - k * 0.05})`; X.fill(); }   // a short streak behind it
    c7r_boulder(x, y, q.r, q.seed, q.sp * d, 0); }
}
// dust bursting where new rocks come up into the fists at the reload, at the hands near the ground
function c7r_grabDust(t) {
  const T = c7r_T(); if (t < T.grab - 0.05 || t > T.grab + 0.9) return;
  for (const G of C7R_GI) for (let j = 0; j < 9; j += 2) for (const k of [-1, 1]) { const e = c7r_fanEnd(T.grab, G, j, k, c7r_fanA(T.grab, G, j, k)); c7r_puff(t, e.rx, Math.min(e.ry + 20, G.y + 10), T.grab, 0.7, 4); }
}

// ---- the gods (bronze spears and shields), Styx's children, the small gods; Zeus with the bolt; Poseidon beside him ----
function c7r_jab(t, j0) { const per = 0.95 + 0.4 * rnd(j0 * 1.3), x = ((twos(t) + rnd(j0 * 2.1) * per) / per) % 1; return x < 0.3 ? ease(x / 0.3) : x < 0.42 ? 1 : 1 - ease((x - 0.42) / 0.45); }
function c7r_godPos(t, m) {
  const T = c7r_T(); let x = m.x, y = m.y, walk = 0;
  if (m.id === 'poseidon' || m.id === 'hera') { const u = c7r_ez(t, T.poWalk0, T.poWalk1); x = lerp(m.x, m.x1, u); y = lerp(m.y, m.y1, u); walk = t > T.poWalk0 && t < T.poWalk1 - 0.05 ? 2.2 : 0; }
  else if (m.x1) { const u = c7r_gather(t); x = lerp(m.x, m.x1, u); y = lerp(m.y, m.y1, u); walk = u > 0 && u < 1 ? 2 : 0; }
  return { x, y, walk };
}
function c7r_godSt(t, m) {
  const T = c7r_T(), tt = twos(t), near = m.id === 'hera' || m.id === 'poseidon', j = t < T.v_dust ? c7r_jab(t, m.j) : 0, p = c7r_godPos(t, m);
  const st = { x: p.x + c7r_quakeJ(t, m.j) * 0.7, y: c7r_slopeG(p.x, p.y), walk: p.walk, R: c7r_mixP([-0.2, -0.85], [-0.5, -0.72], j), L: [0.35, -0.9], look: -0.5, lookUp: 0.85, tilt: -0.12, brow: -0.8, eyes: 'big', mouth: 'O', spA: -Math.PI / 2 - 0.35 };
  const low = c7r_ez(t, T.gust + 0.04 * (m.j % 4), T.gust + 0.4 + 0.04 * (m.j % 4));                                                 // shields down, braced in the wind
  if (low > 0) { st.L = c7r_mixP([0.35, -0.9], [0.8, -0.02], low); st.lookUp = 0.85 * (1 - low); st.eyes = 'half'; st.mouth = 'frown'; st.brow = 0.6; st.tilt = -0.05 * low; st.look = -0.4; }
  if (c7r_pulse(t, T.quake - 0.04, 0.8) > 0.25) { st.eyes = 'big'; st.mouth = 'O'; st.brow = -0.6; }
  if (t > T.storm && t < T.walk0) { st.eyes = 'half'; st.tilt = 0.05; st.mouth = 'frown'; }
  if (t > T.znod - 0.3 && t < T.wind) { st.look = m.x > C7R_Z.x ? -0.6 : 0.5; st.eyes = 'open'; st.brow = 0.8; st.tilt = 0; st.mouth = 'frown'; }      // all eyes on Zeus and Cottus
  if (t > T.wind && t < T.relA) { st.brow = 1.1; st.mouth = j > 0.7 ? 'yell' : 'frown'; st.eyes = 'open'; }
  const fl = c7r_ez(t, T.relA + 0.1 + 0.03 * (m.j % 5), T.relA + 0.45 + 0.03 * (m.j % 5));                                          // watching the rocks fly over
  if (fl > 0 && t < T.v_dust) { st.lookUp = 0.75 * fl; st.look = -0.5; st.eyes = 'big'; st.mouth = c7r_pulse(t, T.relA + 0.15, 0.6) > 0.2 ? 'O' : 'frown'; st.brow = 0.3; st.tilt = -0.08 * fl; }
  if ((m.id === 'poseidon' || m.id === 'hera') && t > T.poWalk0 && t < T.v_dust) { st.look = t < T.relB[0] ? -0.5 : -0.4; st.R = [-0.1, -0.7]; }
  if (t > T.v_dust) { st.lookUp = 0.05; st.look = -0.6; st.eyes = t > T.cleared ? 'open' : 'half'; st.mouth = 'frown'; st.brow = 0.5; st.tilt = 0; st.L = [0.55, 0.3]; st.R = [-0.05, -0.62]; st.spA = -Math.PI / 2 - 0.08; }
  if (t > T.lost) { st.mouth = 'flat'; st.brow = 0.2; }
  if (t > T.v_sunset) { st.eyes = 'half'; st.brow = -0.1; st.look = m.x > C7R_Z.x ? -0.6 : 0.6; st.R = [0.3, 0.2]; st.L = [0.35, 0.55]; st.spA = -Math.PI / 2 - 0.05;
    if (m.id === 'hera') { st.look = -0.7; st.eyes = t > T.touch + 0.3 ? 'open' : 'half'; st.mouth = t > T.over ? 'smile' : 'flat'; } }
  return st;
}
function c7r_god(t, m) {
  const st = c7r_godSt(t, m), s = c7r_sD(st.y), T = c7r_T();
  if (m.id === 'poseidon' && t > T.v_sunset) return c7r_poseidonEnd(t, m, st, s);
  const g = m.f({ t, x: st.x, y: st.y, s, flip: true, L: st.L, R: st.R, walk: st.walk, look: st.look, lookUp: st.lookUp, tilt: st.tilt, brow: st.brow, eyes: st.eyes, mouth: st.mouth, seed: 100 + m.j });
  const rh = g.hands[1], lh = g.hands[0];
  c7r_spear(rh[0], rh[1], st.spA, 290 * s, 120 * s, s, 0, true); c7r_fist(rh[0], rh[1], s, m.skin, 0);
  c7r_gshield(lh[0], lh[1] - 8 * s, s, 0, -0.1);
  g.x = st.x; g.y = st.y; g.s = s; return g;
}
// [sunset]: Poseidon's hand on Zeus's right shoulder from "the war" (his left arm reaching left; he stands a step in front, so the hand is
// drawn over Zeus: visible contact)
function c7r_zShoulder() { const s = c7r_sD(C7R_Z.y); return [C7R_Z.x + 58 * s + 6 * s, C7R_Z.y - 290 * s + 2 * s]; }
function c7r_poseidonEnd(t, m, st, s) {
  const T = c7r_T(), u = c7r_ez(t, T.touch - 0.05, T.touch + 0.35), [hx, hy] = c7r_zShoulder(), tg = c7r_armTo(st.x, st.y, s, -1, hx, hy);
  const L = c7r_mixP([0.3, 0.6], tg, u), look = lerp(-0.6, -0.8, u);
  const g = m.f({ t, x: st.x, y: st.y, s, flip: true, L, R: [0.3, 0.2], look, lookUp: 0.08, tilt: 0.04 * u, brow: u > 0.5 ? -0.2 : 0.2, eyes: u > 0.5 ? 'open' : 'half', mouth: 'flat', seed: 100 + m.j });
  const rh = g.hands[1]; c7r_spear(rh[0], rh[1], -Math.PI / 2 - 0.05, 290 * s, 120 * s, s, 0, true); c7r_fist(rh[0], rh[1], s, m.skin, 0);
  if (u > 0.9) { const lh = g.hands[0]; ell(lh[0], lh[1] + 2 * s, 16 * s, 11 * s); X.fillStyle = m.skin; X.fill(); X.lineWidth = 3.5 * s; X.strokeStyle = shade(m.skin, 0.55); X.stroke();   // the palm resting on the shoulder,
    for (let f = 0; f < 4; f++) line(lh[0] - 10 * s + f * 6 * s, lh[1] + 4 * s, lh[0] - 12 * s + f * 6 * s, lh[1] + 14 * s, 4.5 * s, shade(m.skin, 0.8)); }       // its fingers over the front
  g.x = st.x; g.y = st.y; g.s = s; return g;
}
function c7r_kid(t, m) {
  const T = c7r_T(), tt = twos(t), p = c7r_godPos(t, m), yG = c7r_slopeG(p.x, p.y), s = c7r_sD(p.y) * 0.56, K = c7r_K();
  let x = p.x, lift = 0, spread = 0.85;
  if (m.fly) { const u = c7r_ez(t, T.viFly0, T.viFly1); x = lerp(m.x, m.x1, u); lift = (160 + 10 * Math.sin(tt * 3)) * (1 - ease(c7r_ez(t, T.viFly1 - 0.45, T.viFly1))); spread = lerp(0.85, 0.3, c7r_ez(t, T.viFly1 - 0.2, T.viFly1 + 0.3)); }
  const yy = m.fly ? lerp(m.y, m.y1, c7r_ez(t, T.viFly0, T.viFly1)) : p.y, yg = c7r_slopeG(x, yy), ss = c7r_sD(yy) * 0.56;
  if (m.fly) K.wings(x, yg - lift - 290 * ss + 10 * ss, ss, spread, lift > 5 ? Math.max(0, Math.sin(tt * 16)) * 0.7 : 0, true);
  const j = t < T.v_dust ? c7r_jab(t, m.j) : 0, fl = c7r_ez(t, T.relA + 0.15, T.relA + 0.5) * (t < T.v_dust ? 1 : 0), start = 1 - c7r_ez(t, T.gust, T.gust + 0.4);
  let L = m.id === 'power' ? [0.35, -1.0] : m.id === 'force' ? c7r_mixP('fist', [0.95, -0.25], j) : m.id === 'victory' ? 'point' : 'fist';
  let R = m.id === 'zeal' ? c7r_mixP([-0.2, -0.85], [-0.75, -0.7], j) : m.id === 'victory' ? (fl > 0 ? 'cheer' : 'fist') : 'fist';
  if (t > T.v_dust) { L = m.id === 'power' ? [0.4, 0.3] : 'rest'; R = m.id === 'zeal' ? [0.2, 0.2] : 'rest'; }
  const face = { look: -0.5 + 0.3 * start, lookUp: start * 0.8 + fl * 0.7 + (lift > 5 ? -0.2 : 0), brow: c7r_brow(true, fl > 0 ? 0.4 : 0.9), eyes: start > 0.5 || fl > 0.4 ? 'big' : 'open',
    mouth: m.id === 'victory' && fl > 0 ? 'yell' : start > 0.5 ? 'O' : j > 0.7 ? 'yell' : 'frown' };
  if (t > T.v_dust) { face.look = -0.6; face.lookUp = 0; face.eyes = 'open'; face.mouth = t > T.lost ? 'flat' : 'frown'; face.brow = c7r_brow(true, 0.3); }
  const g = STYXCHILD(m.i, { t, x, y: yg - lift, s: ss, flip: true, L, R, walk: p.walk, hair: m.hair, hairLong: m.hairLong, seed: 112 + m.i, ...face });
  if (m.id === 'zeal') { const rh = g.hands[1]; c7r_spear(rh[0], rh[1], t > T.v_dust ? -Math.PI / 2 - 0.1 : Math.PI + 0.55 - 0.2 * j, 210 * ss, 90 * ss, ss, 0, true); }
  if (m.id === 'power') { const lh = g.hands[0]; c7r_gshield(lh[0], lh[1] - 30 * ss, ss, 0); }
  return g;
}
function c7r_smallGod(t, m) {
  const T = c7r_T(), K = c7r_K(), s = 0.37 + (m.y - 896) * 0.0015, j = t < T.v_dust ? c7r_jab(t, 60 + m.k) : 0, fl = c7r_ez(t, T.relA + 0.2, T.relA + 0.6) * (t < T.v_dust ? 1 : 0), x = m.x, y = c7r_slopeG(m.x, m.y);
  const done = t > T.v_sunset ? c7r_pulse(t, T.over - 0.3 + 0.08 * (m.k % 4), 1.2) : 0;                                         // spears up in the sunset: the war is over
  const g = K.small(m.sg, { t, x, y, s, flip: true, dim: 0.4, L: t > T.v_dust ? 'rest' : 'fist', R: done > 0 ? c7r_mixP([-0.05, -0.6], [0.2, -1.0], done) : t > T.v_dust ? [-0.05, -0.62] : c7r_mixP([-0.2, -0.85], [-0.45, -0.75], j),
    staff: false, look: -0.4, lookUp: fl * 0.7, brow: c7r_brow(true, 0.6), eyes: fl > 0.3 ? 'big' : 'open', mouth: done > 0.4 ? 'smile' : fl > 0.3 ? 'O' : j > 0.75 ? 'yell' : 'frown', seed: 170 + m.k });
  const rh = g.hands[1]; c7r_spear(rh[0], rh[1], t > T.v_dust ? -Math.PI / 2 - 0.08 : -Math.PI / 2 - 0.3, 260 * s, 110 * s, s, 0.4, true);
  return g;
}
// Zeus (faces LEFT, the bolt in his RIGHT hand, god()'s R = screen right): from the crash's raised bolt to ready; the nod; the thrust on
// "struck"; watching the rocks; stern at the hill; the sigh, the turn to Poseidon, the bolt lowered to his shoulder on "finally over"
const C7R_HIGH = [0.1, -1.1], C7R_READY = [0.5, -0.66], C7R_FWD = [-0.3, -1.0], C7R_SHLD = [0.26, -0.46];
function c7r_zeusSt(t) {
  const T = c7r_T(), tt = twos(t);
  const R = c7r_k(t, [[T.v_winds, 0], [T.gust + 0.4, 1], [T.thrust - 0.02, 1], [T.thrust + 0.14, 2], [T.relA + 0.5, 2], [T.relA + 0.9, 1], [T.boltDown, 1], [T.boltDown + 0.5, 3]]);
  const P = [C7R_HIGH, C7R_READY, C7R_FWD, C7R_SHLD], Ri = Math.min(2, Math.floor(R)), pose = R >= 3 ? C7R_SHLD : c7r_mixP(P[Ri], P[Ri + 1] || P[Ri], R - Ri);
  const f = { R: pose, L: 'fist', brow: 1.1, eyes: 'open', mouth: 'frown', look: -0.4, lookUp: 0, tilt: 0, flare: 0.55 + 0.1 * Math.sin(tt * 7) };
  if (t < T.gust + 0.3) { f.lookUp = lerp(0.7, 0, c7r_ez(t, T.v_winds, T.gust + 0.3)); f.eyes = 'big'; }
  if (c7r_pulse(t, T.quake - 0.04, 0.8) > 0.3) { f.eyes = 'big'; f.tilt = 0.05 * Math.sin(tt * 19); }
  if (t > T.storm && t < T.walk0) { f.eyes = 'half'; f.brow = 1.3; }
  if (t > T.znod - 0.4 && t < T.thrust) { const d = c7r_pulse(t, T.znod, 0.45); f.look = -0.6; f.lookUp = 0.75 - 0.35 * d; f.tilt = 0.14 * d; f.eyes = d > 0.5 ? 'half' : 'open'; f.brow = 0.9; }   // looks up at Cottus and nods
  if (t > T.thrust - 0.04 && t < T.relA - 0.1) { f.mouth = 'yell'; f.brow = 1.45; f.look = -0.5; f.lookUp = 0.1; f.flare = 1; f.L = [0.95, -0.15]; }          // the bolt at the Titans
  if (t > T.relA - 0.1 && t < T.v_dust) { f.lookUp = 0.55 * c7r_ez(t, T.relA, T.relA + 0.3); f.look = -0.5; f.L = c7r_mixP([0.95, -0.15], 'fist', c7r_ez(t, T.rocks, T.rocks + 0.4)); f.mouth = 'frown'; f.brow = 1.2; }
  if (t > T.v_dust) { f.look = -0.6; f.lookUp = 0.05; f.brow = 1.1; f.eyes = 'open'; f.mouth = 'frown'; }
  if (t > T.lost) { f.mouth = 'flat'; f.brow = 0.8; }
  if (t > T.v_sunset) { f.eyes = 'half'; f.brow = 0.4; f.mouth = 'flat'; f.tilt = 0.03; f.flare = 0.35; }
  const sg = c7r_pulse(t, T.sigh, 0.75); if (sg > 0) { f.eyes = 'closed'; f.tilt = 0.03 + 0.07 * sg; f.lookUp = -0.1 * sg; }                         // the sigh: ten years
  if (t > T.zturn) { const u = c7r_ez(t, T.zturn, T.zturn + 0.35); f.look = lerp(-0.6, 0.7, u); f.eyes = 'open'; f.brow = lerp(0.4, -0.2, u); }       // he turns to Poseidon
  return f;
}
function c7r_zeus(t) {
  const f = c7r_zeusSt(t), { x, y } = C7R_Z, s = c7r_sD(y);
  const g = ZEUS({ t, x: x + c7r_quakeJ(t, 3) * 0.5, y, s, flip: true, L: f.L, R: f.R, brow: f.brow, eyes: f.eyes, mouth: f.mouth, look: f.look, lookUp: f.lookUp, tilt: f.tilt, seed: 21,
    blink: f.eyes === 'open' ? undefined : false, glow: f.flare > 0.8 ? `rgba(255,244,170,${0.3 * f.flare})` : undefined });
  const [hx, hy] = g.hands[1], A = c7r_armPts(x, y, s, 1, f.R), rot = Math.atan2(hy - A.E[1], hx - A.E[0]) + Math.PI / 2;
  BOLT(t, hx, hy + 2 * s, s * 1.15, rot, { flare: Math.min(1, f.flare) }); c7r_fist(hx, hy, s, '#e8c09a', 0);
  g.x = x; g.y = y; g.s = s; return g;
}

// ---- the plain around them: the burning woods (c7_zeus's, guttering toward the sunset), the litter at the stone, the holes the giants'
// rocks came out of, the bolts' scorch marks, the cracks the land seethed through (cooling) ----
const C7R_TREES = (() => { const a = []; let i = 0;
  for (let k = 0; k < 13; k++) { const x = 168 + k * 18.5 + rnd(k * 3.3) * 6; a.push({ x, by: 320 + (x - 150) * 1.5676 + 4, sc: 0.46 + 0.08 * rnd(k * 5.1), h: 92 + 70 * rnd(i * 1.7), w: 26 + 16 * rnd(i * 2.9), k: i % 3, side: -1, i }); i++; }
  for (let k = 0; k < 10; k++) { const x = 150 + k * 22 + rnd(k * 7.7) * 8; a.push({ x, by: 320 + (x - 150) * 1.5676 + 26 + 10 * rnd(k), sc: 0.42 + 0.08 * rnd(k * 2.3), h: 92 + 70 * rnd(i * 1.7), w: 26 + 16 * rnd(i * 2.9), k: i % 3, side: -1, i }); i++; }
  for (let x = 1470; x <= 2420; x += 40) { const row = i % 2; a.push({ x: x + rnd(i * 3.3) * 22, d: row * 26 + rnd(i * 1.7) * 18, sc: 1, h: 92 + 70 * rnd(i * 1.7), w: 26 + 16 * rnd(i * 2.9), k: i % 3, side: 1, i }); i++; }
  return a; })();
function c7r_tree0(tt, tr, burn) {                                            // (a copy of c7_zeus's tree: cypress or oak, burning)
  const sw = Math.sin(tt * 1.3 + tr.i) * 2, h = tr.h, w = tr.w, cy = -h * 0.62, fw = 14 * w / 30;
  line(0, 0, sw * 0.5, -h * 0.55, 9, mixC('#2a1a12', '#140a08', burn));
  const col = mixC(tr.side < 0 ? '#2e3a1c' : '#34401e', '#1a0e0a', burn);
  if (tr.k === 0) { P([[-w * 0.6, -h * 0.3], [sw, -h], [w * 0.6, -h * 0.3]]); X.fillStyle = col; X.fill(); }
  else { ell(sw, cy, w, h * 0.38); X.fillStyle = col; X.fill(); ell(-w * 0.5 + sw, cy + h * 0.12, w * 0.7, h * 0.24); X.fill(); }
  X.save(); X.globalAlpha = 0.5; X.strokeStyle = '#a8401c'; X.lineWidth = 3; X.beginPath(); X.arc(sw, cy, w * 0.9, -2.4, -1.0); X.stroke(); X.restore();
  if (burn <= 0) return;
  for (let j = 0; j < 4; j++) { const fx = (j - 1.5) * w * 0.5 + sw, fb = cy + h * 0.25, fh = h * (0.5 + 0.4 * rnd(j + tr.i * 7)) * burn * (1 + 0.25 * Math.sin(tt * 12 + j * 2 + tr.i));
    P([[fx - fw, fb], [fx - fw * 0.43, fb - fh * 0.6], [fx + 1, fb - fh], [fx + fw * 0.5, fb - fh * 0.5], [fx + fw, fb]]); X.fillStyle = '#ff7a24'; X.fill();
    P([[fx - fw * 0.43, fb], [fx, fb - fh * 0.55], [fx + fw * 0.43, fb]]); X.fillStyle = '#ffd468'; X.fill(); }
  for (let j = 0; j < 3; j++) { const ph = (tt * 0.5 + rnd(j * 7 + tr.i)) % 1; X.fillStyle = `rgba(60,44,40,${0.4 * Math.max(burn, 0.5) * (1 - ph)})`; ell(ph * 30, -h - 20 - ph * 140, 26 + ph * 50, 16 + ph * 26); X.fill(); }
  for (let j = 0; j < 4; j++) { const ph = (tt * 0.9 + rnd(j * 5 + tr.i)) % 1; circ(Math.sin(ph * 6 + j) * 18, -h - ph * 160, 2.5); X.fillStyle = `rgba(255,200,90,${burn * (1 - ph)})`; X.fill(); }
}
function c7r_woods(t) {
  const tt = twos(t), f = typeof c7z_tree === 'function' ? c7z_tree : c7r_tree0, T = c7r_T();
  const burn = tr => clamp(1 - 0.35 * c7r_ez(t, T.v_dust, T.e_dust) - 0.3 * c7r_ez(t, T.v_sunset, T.e_sunset) + 0.12 * Math.sin(tt * 5 + tr.i * 2.3) * c7r_ez(t, T.v_dust, T.e_dust));   // guttering
  layer(0.25, () => { for (const tr of C7R_TREES) if (tr.side < 0) { X.save(); X.translate(tr.x, tr.by); X.scale(tr.sc, tr.sc); f(tt, tr, burn(tr)); X.restore(); } });
  for (const tr of C7R_TREES) if (tr.side > 0) { X.save(); X.translate(tr.x, FIELD_SLOPE_Y(tr.x) + 8 + tr.d); f(tt, tr, burn(tr)); X.restore(); }
}
function c7r_litter(t) {                                                       // broken spears and dented shields at the stone's foot, the lost helmet (c6_ten / c7_zeus)
  const K = c7r_K();
  for (let i = 0; i < 6; i++) { const x = 880 + i * 34 + rnd(i * 3) * 20, y = 872 + rnd(i * 5) * 14, a = (rnd(i * 7) - 0.5) * 1.6, L = 50 + 40 * rnd(i);
    line(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, 5, '#3a2416'); }
  for (const [x, y, r] of [[902, 884, 0.32], [1012, 880, 0.3], [1068, 1030, 0.36]]) { ell(x, y, 60 * r, 22 * r); X.fillStyle = '#6a4a22'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#2a1a0c'; X.stroke(); line(x - 14 * r, y - 4 * r, x + 6 * r, y + 4 * r, 3, '#2a1a0c'); }
  K.helmet(t, [918, 1052], 21, 0.37, { crest: 'none' }, false, 1.25, 0.1);
}
function c7r_holes() { for (const G of C7R_GI) for (let j = 0; j < 9; j++) for (const k of [-1, 1]) {
  const x = G.x + k * (60 + 24 * j) * G.s * 0.55 + (rnd(j * 5 + k + G.i) - 0.5) * 50, y = G.y + 6 + (rnd(j * 3 + k * 7 + G.i) - 0.5) * 30, r = 16 * G.s;
  ell(x, y, r * 1.5, r * 0.42); X.fillStyle = '#1a0c08'; X.fill(); ell(x, y - r * 0.1, r * 1.7, r * 0.55); X.lineWidth = 5; X.strokeStyle = 'rgba(90,52,34,.9)'; X.stroke(); } }
function c7r_scorch(t, b) {                                                    // c7_zeus's bolt marks in front of the wall, their flames dying down (b)
  const tt = twos(t);
  for (const [x, y, k] of [[830, 1000, 1], [800, 1060, 1], [860, 960, 1.4]]) { ell(x, y, 62 * k, 14 * k); X.fillStyle = 'rgba(20,8,6,.75)'; X.fill(); ell(x, y, 30 * k, 6 * k); X.fillStyle = `rgba(255,110,40,${0.6 * b})`; X.fill();
    for (let j = 0; j < 2; j++) { const fx = x + (j ? 26 : -22) * k, fh = (26 + 14 * Math.sin(tt * 11 + j + x)) * k * b; P([[fx - 10, y], [fx - 3, y - fh * 0.6], [fx, y - fh], [fx + 5, y - fh * 0.5], [fx + 10, y]]); X.fillStyle = '#ff8a2a'; X.fill(); } }
}
const C7R_CRACKS = Array.from({ length: 7 }, (_, k) => { const pts = []; let x = 120 + k * 280 + rnd(k) * 80, y = 880 + rnd(k * 3) * 26; for (let j = 0; j < 7; j++) { pts.push([x, y]); x += (rnd(k * 9 + j) - 0.4) * 70; y += 28 + rnd(k + j * 5) * 24; } return pts; });
function c7r_cracks(t, b, q) {                                                 // the land's cracks still glowing (b), new ones torn open by the quake (q 0..1)
  const tt = twos(t); X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (const pts of C7R_CRACKS) { P(pts, false); X.lineWidth = 40; X.strokeStyle = `rgba(255,110,40,${0.22 * b})`; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#1a0a06'; X.stroke();
    X.lineWidth = 6; X.strokeStyle = mixC('#5a200c', '#ffb050', (0.45 + 0.25 * Math.sin(tt * 5 + pts[0][0])) * b); X.stroke(); }
  if (q > 0) for (let k = 0; k < 5; k++) { const x0 = 160 + k * 380 + rnd(k + 50) * 90, y0 = 900 + rnd(k * 7 + 50) * 60, pts = [[x0, y0]];
    for (let j = 1; j < 6; j++) pts.push([x0 + j * 52 * q * (k % 2 ? 1 : -1) + (rnd(k * 11 + j) - 0.5) * 30, y0 + j * 26 * q]);
    P(pts, false); X.lineWidth = 12; X.strokeStyle = '#140806'; X.stroke(); X.lineWidth = 4; X.strokeStyle = `rgba(255,150,60,${0.8 * q})`; X.stroke(); }
  X.restore();
  for (let i = 0; i < 12; i++) { const pts = C7R_CRACKS[i % 7], [px, py] = pts[(i * 2) % 7], ph = (tt * 0.4 + rnd(i * 3)) % 1; X.fillStyle = `rgba(110,96,92,${0.4 * (1 - ph)})`; ell(px + ph * 40, py - 20 - ph * 260, 36 + ph * 80, 18 + ph * 30); X.fill(); }   // smoke off the cracks
}

// ---- the sky: the storm (racing dark cloud), then the red sunset with the sun sinking behind the hill ----
const C7R_SUN = { x: 600, y0: 330, y1: 450, r: 105 };
function c7r_sky(t) {
  const T = c7r_T(), u = c7r_sun(t), st = c7r_storm(t), tt = twos(t);
  if (u > 0) { const g = X.createLinearGradient(0, -900, 0, 900);
    g.addColorStop(0, '#24122c'); g.addColorStop(0.35, '#5a1c3a'); g.addColorStop(0.6, '#b8402e'); g.addColorStop(0.8, '#f08a3a'); g.addColorStop(1, '#ffd08a');
    X.save(); X.globalAlpha = 0.92 * u; X.fillStyle = g; X.fillRect(-1500, -1400, 5000, 2300); X.restore();
    const a = clamp((u - 0.15) / 0.45);
    if (a > 0) layer(0.2, () => { const y = lerp(C7R_SUN.y0, C7R_SUN.y1, c7r_ez(t, T.v_sunset - 0.4, T.e_sunset + 0.4)), r = C7R_SUN.r;     // the sun sinking behind the hill
      const h = X.createRadialGradient(C7R_SUN.x, y, r * 0.6, C7R_SUN.x, y, r * 4.2); h.addColorStop(0, `rgba(255,190,110,${0.55 * a})`); h.addColorStop(1, 'rgba(255,150,80,0)'); X.fillStyle = h; X.fillRect(C7R_SUN.x - r * 4.2, y - r * 4.2, r * 8.4, r * 8.4);
      circ(C7R_SUN.x, y, r); const c = X.createRadialGradient(C7R_SUN.x - r * 0.2, y - r * 0.2, 4, C7R_SUN.x, y, r); c.addColorStop(0, `rgba(255,244,200,${a})`); c.addColorStop(0.7, `rgba(255,170,80,${a})`); c.addColorStop(1, `rgba(236,96,48,${a})`); X.fillStyle = c; X.fill();
      for (let i = 0; i < 4; i++) { X.fillStyle = `rgba(90,30,52,${0.55 * a})`; ell(C7R_SUN.x - 260 + i * 190 + ((t * 8 + i * 60) % 120), y - 60 + i * 38, 230 - i * 30, 9 + 2 * i); X.fill(); }   // thin cloud bars over the sun
    }); }
  if (st > 0) layer(0.14, () => { for (let i = 0; i < 9; i++) { const x = ((((i * 420 - t * 260 * (0.8 + 0.4 * rnd(i))) % 3600) + 3600) % 3600) - 900, y = 60 + rnd(i * 5) * 380;   // storm cloud racing left in the wind
    X.fillStyle = `rgba(26,14,18,${0.55 * st})`; ell(x, y, 320 + 120 * rnd(i * 3), 70 + 30 * rnd(i)); X.fill(); ell(x + 140, y - 30, 170, 50); X.fill(); X.fillStyle = `rgba(200,80,40,${0.25 * st})`; ell(x - 40, y + 40, 220, 14); X.fill(); } });
}
// the wind: streaks blowing left from "winds stirred"; dust storms rolling in from the right on "dust storms" (alpha layers, no blur)
function c7r_wind(t, a) {
  if (a <= 0) return; const tt = t; X.save(); X.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const sp = 1300 + 600 * rnd(i * 3), x = ((((rnd(i) * 3200 - tt * sp) % 3200) + 3200) % 3200) - 600, y = 200 + rnd(i * 7) * 860, L = 120 + 160 * rnd(i * 5);
    X.strokeStyle = `rgba(255,224,190,${0.35 * a})`; X.lineWidth = 3; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + L * 0.5, y - 10, x + L, y + 4 * Math.sin(t * 9 + i)); X.stroke(); }
  X.restore();
}
function c7r_dustStorm(t, a, x0, x1) {                                        // rolls in from the right edge (x1) and streams left past x0
  if (a <= 0) return; const T = c7r_T(), d = Math.max(0, t - T.storm), span = x1 - x0 + 900;
  for (let i = 0; i < 18; i++) { const sp = 420 + 260 * rnd(i * 2); let x = x1 + 320 + rnd(i * 3) * span * 0.7 - d * sp; while (x < x0 - 450) x += span;
    if (x > x1 + 420) continue; const y = 560 + rnd(i * 7) * 520, w = 260 + 200 * rnd(i * 9), h = 90 + 70 * rnd(i * 4);
    X.fillStyle = `rgba(150,96,66,${0.42 * a})`; ell(x, y, w, h); X.fill(); X.fillStyle = `rgba(190,130,90,${0.18 * a})`; ell(x - w * 0.3, y - h * 0.4, w * 0.6, h * 0.6); X.fill(); }
  for (let i = 0; i < 40; i++) { let x = x1 + 200 + rnd(i * 13) * span - d * (900 + 400 * rnd(i)); while (x < x0 - 300) x += span; if (x > x1 + 200) continue;
    const y = 500 + rnd(i * 5) * 600; circ(x, y, 2 + 2 * rnd(i)); X.fillStyle = `rgba(80,50,36,${0.7 * a})`; X.fill(); }   // grit flying
}
// clods jumping all over the plain when it heaves
function c7r_clods(t, t0) { const d = t - t0; if (d < 0 || d > 0.9) return;
  for (let j = 0; j < 30; j++) { const x = -100 + rnd(j * 7 + 3) * 2100, y0 = 880 + rnd(j * 3) * 200, dd = d - rnd(j) * 0.2; if (dd < 0) continue; const h = (60 + 90 * rnd(j * 5)) * Math.sin(Math.min(1, dd / 0.6) * Math.PI);
    circ(x, y0 - h, 4 + 4 * rnd(j)); X.fillStyle = '#3a2216'; X.fill(); } }

// ---- the hill of stone where the Titans stood (from [dust] on): a heap of dark boulders from Othrys's foot to the plain ----
// SHARED with c8_chains (the next morning on the same hill): C7R_PILE (its numbers), c7r_hillTop(x) (the heap's outline),
// c7r_hillSurf(x) (the top of the stones at world x: stand a figure's feet at c7r_hillSurf(x) + 3), and
// c7r_hill(t, o) which draws exactly this hill: o.light 'sunset' (default, c7_rocks) | 'morning' (pale light from the upper right,
// no fire on the rims), o.helmet true = Iapetus's helmet lying at its left foot where it stopped on "lost".
const C7R_HILL = { xc: 440, hw: 500, H: 540, base: 1092 };
const C7R_PILE = { x: 440, hw: 500, h: 540, base: 1092, crest: [340, 540], top: { x: 425 }, helmet: { x: 316, y: 1056 } };
function c7r_hillTop(x) {
  const { xc, hw, H, base } = C7R_HILL, u = (x - xc) / hw; let y = Math.abs(u) >= 1 ? base : base - H * Math.pow(1 - u * u, 0.6);
  if (x < 380) y = Math.min(y, FIELD_SLOPE_Y(x) - 190 * clamp((400 - x) / 120));                                              // the heap runs up over Othrys's foot (the host there)
  return y + 10 * Math.sin(x * 0.09) + 7 * Math.sin(x * 0.23 + 1);
}
const C7R_HROCKS = (() => { const a = [];
  for (let i = 0; i < 190; i++) { const x = -220 + rnd(i * 3.1 + 7) * 1140, top = c7r_hillTop(x), r = 18 + 26 * rnd(i * 5.3 + 1), y = top + r * 0.6 + rnd(i * 7.7 + 2) * Math.max(0, C7R_HILL.base + 6 - top - r * 0.6);
    if (top < C7R_HILL.base - 8) a.push({ x, y, r: r * (0.75 + 0.5 * (y - top) / Math.max(1, C7R_HILL.base - top)), seed: i * 3 + 11, rot: rnd(i * 9) * 6 }); }
  for (let x = -220; x <= 930; x += 30) { const top = c7r_hillTop(x); if (top < C7R_HILL.base - 12) a.push({ x: x + rnd(x) * 10, y: top + 12, r: 22 + 12 * rnd(x * 1.3), seed: x + 900, rot: rnd(x * 2) * 6, edge: 1 }); }
  return a.sort((p, q) => p.y - q.y); })();
// the top of the stones at world x (the highest boulder edge over x, or the heap's own outline), sampled every 2 px
const C7R_SURF = (() => { const x0 = -260, n = 611, s = new Float32Array(n);
  for (let k = 0; k < n; k++) { const x = x0 + 2 * k; s[k] = Math.min(C7R_HILL.base, c7r_hillTop(x) + 10); }
  for (const b of C7R_HROCKS) {                                     // each boulder's real outline (the same 9 points c7z_boulder draws, turned by rot)
    const c = Math.cos(b.rot), sn = Math.sin(b.rot), pts = [];
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, rr2 = b.r * (0.82 + 0.26 * rnd(b.seed * 7 + i)), px = Math.cos(a) * rr2, py = Math.sin(a) * rr2 * 0.9; pts.push([b.x + px * c - py * sn, b.y + px * sn + py * c]); }
    for (let i = 0; i < 9; i++) { const p = pts[i], q = pts[(i + 1) % 9];
      for (let j = 0; j <= 16; j++) { const x = lerp(p[0], q[0], j / 16), y = lerp(p[1], q[1], j / 16), k = Math.round((x - x0) / 2); if (k >= 0 && k < n && y < s[k]) s[k] = y; } } }
  return { x0, s }; })();
function c7r_hillSurf(x) { const { x0, s } = C7R_SURF, f = (x - x0) / 2, k = Math.max(0, Math.min(s.length - 2, Math.floor(f))), v = clamp(f - k); return lerp(s[k], s[k + 1], v); }
C7R_PILE.top.y = c7r_hillSurf(C7R_PILE.top.x);
function c7r_mBoulder(x, y, r, seed, rot = 0, dim = 0) {             // the same stone in the next morning's light (pale light on its upper right)
  X.save(); X.translate(x, y); X.rotate(rot); const n = 9, pts = [], k = 1 - 0.5 * dim;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr2 = r * (0.82 + 0.26 * rnd(seed * 7 + i)); pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.9]); }
  P(pts); X.fillStyle = shade('#3c3630', k); X.fill(); X.lineWidth = Math.max(1.5, r * 0.14); X.strokeStyle = '#17130f'; X.stroke();
  P([[pts[5][0] * 0.7, pts[5][1] * 0.7], [pts[6][0] * 0.8, pts[6][1] * 0.8], [pts[7][0] * 0.7, pts[7][1] * 0.7], [0, -r * 0.1]]); X.fillStyle = shade('#5a5046', k); X.fill();
  X.rotate(-rot); X.beginPath(); X.arc(0, 0, r * 0.84, Math.PI * 1.55, Math.PI * 1.98); X.lineWidth = Math.max(1.5, r * 0.12); X.strokeStyle = `rgba(255,236,196,${0.55 * k})`; X.stroke();
  X.restore();
}
// its far west end, off the left of every c7_rocks frame (seen in c8_chains's chapter push-in): the heap thins out over Othrys's foot
const C7R_WROCKS = (() => { const a = []; for (let i = 0; i < 26; i++) { const x = -900 + rnd(i * 4.3 + 2) * 680, r = 16 + 18 * rnd(i * 2.9); a.push({ x, y: c7r_westTop(x) + r * 0.5 + rnd(i * 6.1) * 90, r, seed: i * 5 + 700, rot: rnd(i * 3) * 6 }); } return a.sort((p, q) => p.y - q.y); })();
function c7r_westTop(x) { const u = clamp((-250 - x) / 420); return lerp(c7r_hillTop(-250), FIELD_SLOPE_Y(x) + 30, ease(u)) + 6 * Math.sin(x * 0.11); }
function c7r_hillWest(morning) {
  X.beginPath(); X.moveTo(-920, C7R_HILL.base + 30); for (let x = -920; x <= -248; x += 12) X.lineTo(x, c7r_westTop(x) + 10); X.lineTo(-248, C7R_HILL.base + 30); X.closePath();
  X.fillStyle = morning ? '#2e2924' : '#231b17'; X.fill();
  for (const b of C7R_WROCKS) (morning ? c7r_mBoulder : c7r_boulder)(b.x, b.y, b.r, b.seed, b.rot, 0.25);
}
function c7r_hill(t, o = {}) {
  const morning = o.light === 'morning';
  c7r_hillWest(morning);
  X.beginPath(); X.moveTo(-260, C7R_HILL.base + 30); for (let x = -260; x <= 960; x += 12) X.lineTo(x, Math.min(C7R_HILL.base, c7r_hillTop(x) + 10)); X.lineTo(960, C7R_HILL.base + 30); X.closePath();
  X.fillStyle = morning ? '#2e2924' : '#231b17'; X.fill();
  const u = morning ? 0 : c7r_sun(t), bd = morning ? c7r_mBoulder : c7r_boulder;
  for (const b of C7R_HROCKS) { bd(b.x, b.y, b.r, b.seed, b.rot, 0.1 + 0.2 * (1 - (b.y - 500) / 600));
    if (b.edge && u > 0.3) { X.save(); X.globalAlpha = (u - 0.3) * 0.9; X.beginPath(); X.arc(b.x, b.y, b.r * 0.9, Math.PI * 1.05, Math.PI * 1.6); X.lineWidth = 4; X.strokeStyle = '#ffb060'; X.stroke(); X.restore(); } }   // the low sun on the crest
  X.beginPath(); X.moveTo(-260, C7R_HILL.base + 4); for (let x = -260; x <= 960; x += 20) X.lineTo(x, C7R_HILL.base + 4 + 5 * Math.sin(x * 0.05)); X.lineWidth = 10; X.strokeStyle = 'rgba(20,12,8,.5)'; X.stroke();   // its foot in shadow
  if (o.helmet) c7r_helmetRest(t);
}
// a few last stones sliding down its flanks as the dust clears
function c7r_slides(t) { const T = c7r_T();
  for (const [k, x0, x1, t0] of [[0, 760, 905, T.v_dust + 0.15], [1, 600, 690, T.v_dust + 0.55], [2, 150, 60, T.dust + 0.1]]) { const d = t - t0, D = 0.8; if (d < 0) continue; const u = Math.min(1, d / D), x = lerp(x0, x1, easeIn(u)), y = Math.min(c7r_hillTop(x) + 8, C7R_HILL.base - 8) - (u < 1 ? Math.abs(Math.sin(u * 9)) * 12 : 0);
    c7r_boulder(x, y, 16 + 4 * k, 600 + k, u * 7 * (x1 < x0 ? -1 : 1), 0.1); if (u >= 1) c7r_puff(t, x, y + 10, t0 + D, 0.6, 5); } }
// the iron helmet that rolls down the LEFT flank and rocks to a stop on "lost": Iapetus's (the red horsehair crest)
function c7r_helmetPos(t) {
  const T = c7r_T(), d = t - T.roll, D = T.stop - T.roll, R = 40;
  const pts = [[440, c7r_hillTop(440) + 4], [404, 790], [366, 912], [334, 1000], [316, 1056]];
  if (d <= 0) return { x: pts[0][0], y: pts[0][1] - R * 0.7, rot: 0.25 + 0.04 * Math.sin(twos(t) * 6), R };
  const u = Math.min(1, d / D), seg = Math.min(3, Math.floor(u * 4)), v = u * 4 - seg, a = pts[seg], b = pts[seg + 1], hop = (seg < 3 ? 38 - seg * 8 : 10) * Math.sin(v * Math.PI);
  const x = lerp(a[0], b[0], v), y = lerp(a[1], b[1], easeIn(v) * 0.6 + v * 0.4) - R * 0.7 - hop, rot = 0.25 - (pts[0][0] - x) / R * 2.14;
  if (u < 1) return { x, y, rot, R };
  const e = t - T.stop, rock = 0.45 * Math.exp(-e * 3.2) * Math.sin(e * 13);                                                    // it rocks to a stop, lying on its side
  return { x: b[0], y: b[1] - R * 0.7, rot: 0.25 - (pts[0][0] - b[0]) / R * 2.14 + rock, R };
}
function c7r_helmetHits() { const T = c7r_T(), D = T.stop - T.roll; return [0.25, 0.5, 0.75, 1].map(u => T.roll + u * D); }
function c7r_helmet(t) {
  const K = c7r_K(), p = c7r_helmetPos(t), T = c7r_T();
  ell(p.x, Math.min(c7r_hillTop(p.x), C7R_HILL.base) + 6 - (t > T.stop ? 0 : 8), p.R * 1.2, p.R * 0.3); X.fillStyle = 'rgba(10,6,4,.45)'; X.fill();
  K.helmet(t, [p.x, p.y], p.R, 0.72, K.WAR.iapetus, false, p.rot, 0);
  for (const h of c7r_helmetHits()) c7r_puff(t, ...(() => { const q = c7r_helmetPos(h + 0.001); return [q.x, q.y + p.R * 0.8]; })(), h, 0.45, 4, '130,96,70', 0.6);
}
function c7r_helmetRest(t) {                                         // the helmet as it lies at rest (for the next scenes; c8_chains)
  const K = c7r_K(), H = C7R_PILE.helmet, R = 40, rot = 0.25 - (440 - H.x) / R * 2.14;
  ell(H.x, H.y + 6, R * 1.2, R * 0.3); X.fillStyle = 'rgba(10,6,4,.45)'; X.fill();
  K.helmet(t, [H.x, H.y - R * 0.7], R, 0.72, K.WAR.iapetus, false, rot, 0);
}
// the dust hanging over the heap, thinning from "When the dust cleared" (alpha layers, drifting left and up)
function c7r_haze(t, a) {
  if (a <= 0) return;
  for (let i = 0; i < 14; i++) { const x = ((((rnd(i * 3) * 1800 - t * (26 + 20 * rnd(i))) % 1800) + 1800) % 1800) - 300, y = 560 + rnd(i * 7) * 500 - ((t * 9) % 60), w = 280 + 200 * rnd(i * 5), h = 110 + 80 * rnd(i);
    X.fillStyle = `rgba(176,128,92,${0.34 * a})`; ell(x, y, w, h); X.fill(); }
  screen(); X.fillStyle = `rgba(170,120,86,${0.22 * a})`; X.fillRect(-10, -10, W + 20, H + 20);
}
// crows wheeling over the heap at sunset
function c7r_crowsCircle(t, cx, cy, n, a) { const tt = twos(t); X.save(); X.strokeStyle = '#1a0c10'; X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const an = tt * (0.5 + 0.1 * rnd(i)) + i * 6.28 / n, x = cx + Math.cos(an) * (150 + 50 * rnd(i * 3)), y = cy + Math.sin(an) * (40 + 16 * rnd(i)) + i * 6, f = Math.sin(tt * 9 + i) * 7, sz = 0.8 + 0.3 * rnd(i * 5);
    X.globalAlpha = a; X.lineWidth = 3.2 * sz; X.beginPath(); X.moveTo(x - 14 * sz, y - f); X.quadraticCurveTo(x - 6 * sz, y - 5, x, y); X.quadraticCurveTo(x + 6 * sz, y - 5, x + 14 * sz, y - f); X.stroke(); }
  X.restore(); }

// ---- the plain with everyone as they are at t (winds, turn, throw, dust, sunset) ----
function c7r_plain(t, o = {}) {
  const T = c7r_T(), out = {}, hill = t >= T.v_dust, st = c7r_storm(t), u = c7r_sun(t);
  const q = 7 * c7r_pulse(t, T.quake - 0.04, 0.9) + (st > 0.2 ? 0.8 : 0) + (o.q || 0);
  PLACES.field_fire(t, { fire: 1 - 0.1 * c7r_ez(t, T.v_dust, T.e_dust) - 0.18 * c7r_ez(t, T.v_sunset, T.e_sunset), smoke: 0.6 - 0.25 * u, dust: 0.4 + 0.6 * st, quake: q, sky: () => c7r_sky(t),
    back: () => { c7r_woods(t); c7r_cracks(t, 1 - 0.6 * u, c7r_ez(t, T.quake - 0.04, T.quake + 0.25)); c7r_holes(); c7r_scorch(t, 1 - 0.7 * u); c7r_litter(t);
      if (hill) { c7r_hill(t); c7r_slides(t); } c7r_clods(t, T.quake); },
    cast: () => {
      const all = [];
      if (!hill) { for (const m of C7R_TH) all.push([c7r_slopeG(m.x, m.y), () => c7r_ironHost(t, m)]);
        for (const m of C7R_TI) all.push([m.y, () => (out[m.key] = c7r_titan(t, m, c7r_titanSt(t, m)))]);
        const ks = c7r_kronosSt(t); all.push([ks.y, () => (out.kronos = c7r_kronos(t, ks))]); }
      for (const m of C7R_SG) all.push([c7r_slopeG(m.x, m.y), () => c7r_smallGod(t, m)]);
      for (const G of C7R_GI) all.push([G.y, () => (out['g' + G.i] = c7r_giant(t, G))]);
      for (const m of C7R_GODS) { const p = c7r_godPos(t, m); all.push([c7r_slopeG(p.x, p.y), () => (out[m.id] = c7r_god(t, m))]); }
      for (const m of C7R_KIDS) { const p = c7r_godPos(t, m); all.push([c7r_slopeG(m.fly ? lerp(m.x, m.x1, c7r_ez(t, T.viFly0, T.viFly1)) : p.x, m.fly ? lerp(m.y, m.y1, c7r_ez(t, T.viFly0, T.viFly1)) : p.y) + (m.fly ? 0.5 : 0), () => (out[m.id] = c7r_kid(t, m))]); }
      all.push([C7R_Z.y, () => (out.zeus = c7r_zeus(t))]);
      all.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
    },
    front: () => {
      if (hill) c7r_helmet(t);
      c7r_grabDust(t); c7r_flying(t);
      if (hill && u > 0.4) c7r_crowsCircle(t, 520, 380, 7, clamp((u - 0.4) * 2));
      if (o.front) o.front(out);
    } });
  return out;
}

// ---------- 2e. [shadow]: high angle over the Titans (looking down on them: the scorched ground fills the frame, they look up) ----------
const C7R_STI = [{ key: 'coeus', x: 1250, y: 600, k: 0 }, { key: 'iapetus', x: 1460, y: 672, k: 2 }, { key: 'crius', x: 1060, y: 724, k: 3 }, { key: 'hyperion', x: 1300, y: 812, k: 1 }];
const C7R_SKR = { x: 840, y: 660 }, C7R_SC = { x: 1170, y: 700 };
const C7R_STH = [{ i: 2, x: 700, y: 520, k: 0 }, { i: 3, x: 960, y: 480, k: 1 }, { i: 1, x: 1580, y: 610, k: 2 }, { i: 4, x: 1700, y: 790, k: 3 }, { i: 2, x: 620, y: 820, k: 4 }];
const c7r_hiS = y => 0.86 + (y - 600) * 0.001;
const C7R_SQ = 0.84;                                                          // the high angle's squash (seen from above)
function c7r_squash(x, y, fn) { X.save(); X.translate(x, y); X.scale(1, C7R_SQ); X.translate(-x, -y); const r = fn(); X.restore(); return r; }
// the rocks coming down: first all round them (thick and fast, nobody hit), then into the dust over them
let c7r_dr = null;
function c7r_drops() {
  if (c7r_dr) return c7r_dr; const T = c7r_T(), a = [], ppl = [...C7R_STI, C7R_SKR, ...C7R_STH];
  const free = (x, y, d) => ppl.every(p => Math.hypot(p.x - x, (p.y + 10 - y) * 1.5) > d);
  let i = 0, n = 0; const N = 34, tA = T.first, tB = T.cover - 0.05;
  while (n < N && i < 900) { i++; const x = 300 + rnd(i * 3.3 + 1) * 1380, y = 380 + rnd(i * 5.1 + 2) * 600; if (!free(x, y, n > 24 ? 95 : 130)) continue;
    a.push({ tl: tA + (tB - tA) * Math.pow(n / N, 0.85) + rnd(i) * 0.05, x, y, r: 18 + 24 * rnd(i * 7), seed: i + 40 }); n++; }
  for (let k = 0; k < 22; k++) { const an = rnd(k * 9 + 3) * 6.28, rr = Math.sqrt(rnd(k * 4 + 5)); a.push({ tl: T.hide - 0.08 + k * 0.025, x: C7R_SC.x + Math.cos(an) * 340 * rr, y: C7R_SC.y + Math.sin(an) * 150 * rr, r: 26 + 22 * rnd(k * 3), seed: 500 + k, under: 1 }); }
  return (c7r_dr = a.sort((p, q) => p.tl - q.tl));
}
const C7R_FALL = 0.55;
function c7r_falling(t) {                                                      // out of the sky toward the camera's eye: big, shrinking to where it lands
  for (const d of c7r_drops()) { const e = d.tl - t; if (e <= 0 || e > C7R_FALL) continue; const f = e / C7R_FALL, ff = f * f;
    const x = d.x + (d.x - 960) * 1.1 * ff, y = d.y + (d.y - 540) * 1.1 * ff - 140 * f, r = d.r * (1 + 3.2 * ff);
    c7r_boulder(x, y, r, d.seed, f * 4, 0.35 * (1 - f)); }
}
function c7r_dropShadows(t) {                                                  // each rock's shadow on the ground, darker and smaller as it comes
  for (const d of c7r_drops()) { const e = d.tl - t; if (e <= 0 || e > C7R_FALL) continue; const f = e / C7R_FALL;
    ell(d.x, d.y + 4, d.r * (1.2 + 1.8 * f), d.r * (0.45 + 0.6 * f)); X.fillStyle = `rgba(10,4,4,${0.55 * (1 - f)})`; X.fill(); }
}
function c7r_landed(t, all) {                                                  // the rocks that have landed lie where they fell (sorted with the people)
  const T = c7r_T();
  for (const d of c7r_drops()) { if (t < d.tl || d.under) continue; const e = t - d.tl, b = e < 0.25 ? Math.abs(Math.sin(e / 0.25 * Math.PI)) * 10 * (1 - e / 0.25) : 0;
    all.push([d.y, () => { ell(d.x, d.y + 3, d.r * 1.2, d.r * 0.4); X.fillStyle = 'rgba(10,4,4,.5)'; X.fill(); c7r_boulder(d.x, d.y - d.r * 0.55 - b, d.r, d.seed, d.seed * 0.3, 0.15); }]); }
}
// the scorched ground seen from above: cracks, scorch, spears and shields dropped, small fires (all well inside the frame), embers
const C7R_GCR = Array.from({ length: 5 }, (_, k) => { const pts = []; let x = 260 + k * 330 + rnd(k + 70) * 80, y = 180 + rnd(k * 3 + 70) * 80; for (let j = 0; j < 8; j++) { pts.push([x, y]); x += (rnd(k * 9 + j + 70) - 0.5) * 110; y += 70 + rnd(k + j * 5 + 70) * 30; } return pts.filter(p => p[1] < 930); });
function c7r_shGround(t) {
  const tt = twos(t), g = X.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#3a1a10'); g.addColorStop(1, '#4e2616'); X.fillStyle = g; X.fillRect(-400, -400, 2720, 1900);
  for (let i = 0; i < 70; i++) { const x = -150 + rnd(i * 3 + 1) * 2220, y = -60 + rnd(i * 5 + 2) * 1220, r = 30 + 60 * rnd(i * 7); ell(x, y, r, r * 0.55); X.fillStyle = i % 3 ? 'rgba(30,12,8,.35)' : 'rgba(110,60,36,.25)'; X.fill(); }
  for (let i = 0; i < 90; i++) { const x = -150 + rnd(i * 11 + 4) * 2220, y = -60 + rnd(i * 13 + 5) * 1220; ell(x, y, 5 + 6 * rnd(i), 3 + 3 * rnd(i * 2)); X.fillStyle = '#6a3a24'; X.fill(); }   // pebbles
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (const pts of C7R_GCR) { P(pts, false); X.lineWidth = 34; X.strokeStyle = 'rgba(255,110,40,.18)'; X.stroke(); X.lineWidth = 12; X.strokeStyle = '#160806'; X.stroke(); X.lineWidth = 5; X.strokeStyle = mixC('#6a2410', '#ffa040', 0.5 + 0.3 * Math.sin(tt * 5 + pts[0][0])); X.stroke(); }
  X.restore();
  for (const [x, y, k] of [[560, 300, 1], [1500, 330, 0.8], [400, 700, 0.9], [1760, 640, 0.7]]) { ell(x, y, 80 * k, 34 * k); X.fillStyle = 'rgba(14,6,4,.7)'; X.fill(); }   // old bolt scorch
  const K = c7r_K();
  for (let i = 0; i < 9; i++) { const x = 560 + rnd(i * 17 + 3) * 1050, y = 430 + rnd(i * 19 + 4) * 470; K.spear(x, y, 0.62, 0.1, Math.PI / 2 + (rnd(i * 23) - 0.5) * 2.4, 0.75); }   // the spears they dropped
  for (const [x, y] of [[760, 860], [1560, 450]]) { ell(x, y, 34, 14); X.fillStyle = '#3a3a48'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#16161e'; X.stroke(); }   // a fallen shield
  for (const [x, y, h] of [[330, 470, 50], [1640, 260, 40], [520, 930, 44], [1820, 900, 38], [240, 200, 36]]) { for (let j = 0; j < 3; j++) { const fx = x + (j - 1) * 18, fh = h * (0.7 + 0.3 * Math.sin(tt * 11 + j + x)) * (j === 1 ? 1 : 0.65);   // small fires
      P([[fx - 12, y], [fx - 4, y - fh * 0.6], [fx, y - fh], [fx + 6, y - fh * 0.5], [fx + 12, y]]); X.fillStyle = '#ff8a2a'; X.fill(); }
    const gl = X.createRadialGradient(x, y - 10, 4, x, y - 10, 90); gl.addColorStop(0, 'rgba(255,140,60,.35)'); gl.addColorStop(1, 'rgba(255,140,60,0)'); X.fillStyle = gl; X.fillRect(x - 90, y - 100, 180, 180); }
  for (let i = 0; i < 30; i++) { const ph = (t * 0.3 + rnd(i * 3)) % 1, x = 100 + rnd(i * 7) * 1720 + Math.sin(t + i) * 20, y = 1000 - ph * 900; circ(x, y, 2.5); X.fillStyle = `rgba(255,190,90,${0.8 * (1 - ph)})`; X.fill(); }   // embers
}
// the Titans from above: shields over their heads, looking up; flinching as the rocks land round them; arms over their heads on "cast"
function c7r_shTitanSt(t, m) {
  const T = c7r_T(), tt = twos(t), up = c7r_ez(t, T.armsUp + 0.06 * m.k, T.armsUp + 0.06 * m.k + 0.3);
  let fl = 0; for (const d of c7r_drops()) { if (d.under) continue; const e = t - d.tl; if (e > 0 && e < 0.4 && Math.hypot(d.x - m.x, d.y - m.y) < 330) fl = Math.max(fl, Math.sin(e / 0.4 * Math.PI)); }
  const st = { x: m.x + Math.sin(tt * 31 + m.k) * 3 * fl, y: m.y - 9 * fl, L: C7R_SHUP, R: [0.2, -0.95], over: 0, lookUp: 1, look: 0.45 * Math.sin(tt * 2.3 + m.k * 2), eyes: 'big', mouth: 'O', brow: -1, tilt: -0.06 + 0.06 * fl };
  if (fl > 0.4) { st.eyes = 'half'; st.mouth = 'frown'; }
  if (up > 0) { st.over = up; st.eyes = up > 0.5 ? 'closed' : 'big'; st.mouth = 'frown'; st.tilt = 0.1 * up; st.lookUp = 1 - 0.6 * up; st.look = 0; }
  return st;
}
function c7r_shTitan(t, m) {
  const K = c7r_K(), st = c7r_shTitanSt(t, m), s = c7r_hiS(m.y), sE = s * K.WAR[m.key].k, x = st.x, y = st.y;
  const head = c7r_armTo(x, y, sE, 1, x - 6 * sE, y - 404 * sE), R = st.over > 0 ? c7r_mixP(st.R, head, st.over) : st.R;
  ell(x, m.y + 4, 70 * sE, 18 * sE); X.fillStyle = 'rgba(10,4,4,.45)'; X.fill();
  return c7r_squash(x, y, () => { const g = K.ironTitan(m.key, { t, x, y, s, flip: false, L: st.L, R, tilt: st.tilt, look: st.look, lookUp: st.lookUp, brow: c7r_brow(false, st.brow), eyes: st.eyes, mouth: st.mouth, blink: st.eyes === 'closed' ? false : undefined, spear: false });
    if (st.over > 0.45) c7r_overArm(c7r_armPts(x, y, sE, 1, R), sE, TITANS[K.WAR[m.key].i].robe, '#e0b48c', 0, true); return g; });
}
function c7r_shKronos(t) {
  const T = c7r_T(), K = c7r_K(), tt = twos(t), m = C7R_SKR, s = c7r_hiS(m.y) * 0.9, jp = c7r_pulse(t, T.jump, 0.38), shock = c7r_ez(t, T.jump, T.jump + 0.12), up = c7r_ez(t, T.armsUp + 0.1, T.armsUp + 0.4);
  const x = m.x, y = m.y - 30 * jp, face = c7r_armTo(x, y, s, 1, x - 6 * s, y - 404 * s);
  let L = [-0.3, 0.5], R = [0.85, -0.45], mouth = 'yell', eyes = 'open', brow = 1.3, lookUp = 0.6, look = 0.5, tilt = 0;
  if (t < T.jump) { mouth = ((tt * 1.6) % 1) < 0.5 ? 'yell' : 'frown'; }                                                        // still yelling his men on, angry
  if (shock > 0) { L = c7r_mixP(L, [0.75, -0.55], shock); R = c7r_mixP(R, [0.75, -0.6], shock); mouth = 'O'; eyes = 'big'; brow = -1; lookUp = 1; look = 0.2; tilt = -0.08; }   // shocked: arms flung out
  if (up > 0) { R = c7r_mixP([0.75, -0.6], face, up); L = c7r_mixP([0.75, -0.55], [-0.2, -0.95], up); eyes = 'closed'; mouth = 'frown'; tilt = 0.1 * up; lookUp = 0.4; }
  ell(x, m.y + 4, 70 * s, 18 * s); X.fillStyle = `rgba(10,4,4,${0.45 * (1 - jp * 0.5)})`; X.fill();
  const g = c7r_squash(x, y, () => { const g = K.warKronos({ t, x, y, s, flip: false, L, R, look, lookUp, tilt, brow: c7r_brow(false, brow), eyes, mouth, blink: eyes === 'closed' ? false : undefined, crown: 'dark' });
    if (up > 0.45) c7r_overArm(c7r_armPts(x, y, s, 1, R), s, '#4a5060', '#c9a27e', 0, true); return g; });
  g.x = x; g.y = y; g.s = s; return g;
}
function c7r_shHost(t, m) {
  const T = c7r_T(), K = c7r_K(), s = c7r_hiS(m.y) * 0.9, dim = 0.25, up = c7r_ez(t, T.armsUp + 0.1 + 0.05 * m.k, T.armsUp + 0.4 + 0.05 * m.k), x = m.x, y = m.y;
  const o = { t, x, y, s, flip: false, L: C7R_SHUP, R: up > 0 ? c7r_mixP([0.2, -0.95], [-0.15, -0.8], up) : [0.2, -0.95], tilt: 0.08 * up, lookUp: 1 - 0.5 * up, look: 0.2, brow: c7r_brow(false, -0.9), eyes: up > 0.5 ? 'closed' : 'big', mouth: 'O', dim, seed: 40 + m.i };
  ell(x, y + 4, 60 * s, 16 * s); X.fillStyle = 'rgba(10,4,4,.4)'; X.fill();
  c7r_squash(x, y, () => { const geo = K.geo(o, 40 + m.i), g = TITAN(m.i, { beardLow: 1, ...o, robe: undefined, tunic: TITANS[m.i].robe, belt: undefined });
    K.armour(geo, TITANS[m.i].robe, '#e0b48c', dim); K.helmet(t, g.head, g.R, s, { crest: 'none' }, false, o.tilt, dim);
    const lh = geo.arms[0].H; K.shield(lh[0] - 6 * s, lh[1] - 10 * s, s, { sign: 'none', signCol: '#7a7a8e' }, dim, -0.12); });
}
// the heap that is left where they stood (seen from above), drawn once the dust hides them
const C7R_SMOUND = (() => { const a = []; for (let i = 0; i < 80; i++) { const an = rnd(i * 3 + 9) * 6.28, rr = Math.sqrt(rnd(i * 5 + 8)), x = C7R_SC.x + Math.cos(an) * 400 * rr, y = C7R_SC.y + Math.sin(an) * 190 * rr;
  a.push({ x, y: y - 120 * (1 - rr * rr), r: 26 + 22 * rnd(i * 7) * (1.2 - rr * 0.5), seed: 700 + i }); } return a.sort((p, q) => p.y - q.y); })();
function c7r_mound(t) { ell(C7R_SC.x, C7R_SC.y + 10, 430, 200); X.fillStyle = '#1e1612'; X.fill(); for (const b of C7R_SMOUND) c7r_boulder(b.x, b.y, b.r, b.seed, b.seed * 0.7, 0.2); }
// the cloud of rocks overhead: its shadow sweeps over them from the right, then closes on "cast" (alpha layers)
function c7r_cloudShadow(t) {
  const T = c7r_T(), sw = c7r_ez(t, T.shade0, T.shade1), dk = (0.22 * sw + 0.22 * c7r_ez(t, T.cast, T.cast + 0.35)) * (1 - 0.6 * c7r_ez(t, T.hide, T.e_shadow)), tt = t;
  if (sw <= 0) return; screen(); const ex = lerp(2400, -500, sw), g = X.createLinearGradient(ex - 300, 0, ex + 300, 0);
  g.addColorStop(0, 'rgba(14,6,8,0)'); g.addColorStop(1, `rgba(14,6,8,${dk})`); X.fillStyle = g; X.fillRect(ex - 300, -10, W + 600, H + 20);
  if (ex + 300 < W + 10) { X.fillStyle = `rgba(14,6,8,${dk})`; X.fillRect(ex + 300, -10, W + 900, H + 20); }
  for (let i = 0; i < 16; i++) { const x = ((((rnd(i * 3) * 2400 - tt * 340) % 2400) + 2400) % 2400) - 240, y = rnd(i * 7) * 1080, r = 50 + 70 * rnd(i * 5);   // rock shadows racing over
    if (x > ex) { ell(x, y, r, r * 0.6); X.fillStyle = `rgba(10,4,6,${0.22 * sw})`; X.fill(); } }
}
// the dust: a puff where each rock lands; then a great cloud boiling up over them on "Titans" that hides them; it thins over the heap
function c7r_shDust(t) {
  const T = c7r_T();
  for (const d of c7r_drops()) c7r_puff(t, d.x, d.y, d.tl, 1.3 + d.r / 40, 8, '128,92,70', 1.0);
  const a = c7r_ez(t, T.cover - 0.1, T.hide) * (1 - 0.78 * c7r_ez(t, T.hide + 0.1, T.e_shadow - 0.1)), g = c7r_ez(t, T.cover - 0.1, T.hide + 0.5);
  if (a <= 0) return;
  for (let i = 0; i < 22; i++) { const an = i / 22 * 6.28 + rnd(i) * 0.4, rr = (220 + 180 * rnd(i * 3)) * (0.5 + 0.7 * g), x = C7R_SC.x + Math.cos(an) * rr * 1.3, y = C7R_SC.y - 60 + Math.sin(an) * rr * 0.6, r = (150 + 90 * rnd(i * 5)) * (0.6 + 0.6 * g);
    X.fillStyle = `rgba(178,138,108,${0.55 * a})`; ell(x, y, r, r * 0.7); X.fill(); }
  X.fillStyle = `rgba(184,146,114,${0.96 * a})`; ell(C7R_SC.x, C7R_SC.y - 120, 520 * (0.7 + 0.3 * g), 330 * (0.7 + 0.3 * g)); X.fill();
  X.fillStyle = `rgba(176,134,104,${0.6 * a})`; ell(C7R_SC.x - 80, C7R_SC.y - 200, 300, 150); X.fill();
}
function c7r_shadowSet(t) {
  const T = c7r_T(), hid = t >= T.hide, M = X.getTransform();
  c7r_shGround(t); c7r_dropShadows(t);
  const all = [];
  if (!hid) { for (const m of C7R_STH) all.push([m.y, () => c7r_shHost(t, m)]); for (const m of C7R_STI) all.push([m.y, () => c7r_shTitan(t, m)]); all.push([C7R_SKR.y, () => c7r_shKronos(t)]); }
  else all.push([C7R_SC.y, () => c7r_mound(t)]);
  c7r_landed(t, all);
  all.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  c7r_shDust(t);
  c7r_cloudShadow(t);
  // Kronos's shock: a "!" beside his head (not over it), popped in and shrunk out
  const e = t - T.jump; if (e > 0 && e < 0.9 && !hid) { const [sx, sy] = w2s(C7R_SKR.x + 70, C7R_SKR.y - 340 * c7r_hiS(C7R_SKR.y) * 0.9 * C7R_SQ - 20), k = e < 0.15 ? pop(e) : e > 0.7 ? 1 - (e - 0.7) / 0.2 : 1;
    screen(); X.save(); X.translate(sx, sy); X.scale(k, k); circ(0, -4, 40); X.fillStyle = '#1a0a08'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#ffe070'; X.stroke(); txt('!', 0, 22, PL.font, 64, '#ffe070', 'center'); X.restore(); }
  X.setTransform(M); c7r_falling(t);                                          // the falling rocks over everything, in the world (the camera's push and shake apply)
}

// the ROCKS counter (c6_ten's YEARS counter style): pops on "three hundred rocks", rolls to 300, shrinks out as the rocks finish falling
function c7r_counter(t) { const T = c7r_T(); if (t < T.cnt0) return; counterCue(t, T.cnt0, T.cntOut, 'ROCKS', '300', { roll: [0, 300, T.roll0, T.roll1], kickAt: T.roll1 }); }

// ---------- 3. views ----------
VIEW('c7_rocks.winds', (t, V) => {                                           // wide, Hold + Shake on "earthquakes": the gust, the quake, the dust storm
  const T = c7r_T(), st = c7r_storm(t), hh = handheld(t, 1.4 + 1.8 * st, 21), [kx, ky] = c7r_kick(t, [T.quake], 16);
  camPath(t, [[V.t, 1.33, 950 / 1920, 712 / 1080], [V.t1, 1.37, 958 / 1920, 716 / 1080]], kx + hh[0], ky + hh[1]);
  const ds = c7r_ez(t, T.storm - 0.1, T.storm + 0.6);
  c7r_plain(t, { front: () => { c7r_wind(t, st); c7r_dustStorm(t, 1.5 * ds, 200, 1800); } });
  if (ds > 0) { screen(); const g = X.createLinearGradient(W, 0, 0, 0); g.addColorStop(0, `rgba(150,100,70,${0.42 * ds})`); g.addColorStop(1, `rgba(150,100,70,${0.12 * ds})`); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20); }   // the storm's brown light, thickest on the right where it rolls in
  const w = 1 - c7r_ez(t, V.t, V.t + 0.5); if (w > 0) { screen(); X.fillStyle = `rgba(255,248,232,${0.14 * w})`; X.fillRect(-10, -10, W + 20, H + 20); }   // the last of c7_zeus's white flash
});
VIEW('c7_rocks.turn', (t, V) => {                                            // medium on the iron wall; whip pan on "Now" to Zeus and Cottus (the nod); the wind-up on "struck"
  const T = c7r_T(), st = c7r_storm(t), hh = handheld(t, 1.4, 22), [kx, ky] = c7r_kick(t, [T.shove + 0.04, T.thrust + 0.05], 5);
  camPath(t, [[V.t, 2.26, 392 / 1920, 860 / 1080], [T.pan0, 2.3, 402 / 1920, 862 / 1080], [T.pan1, 1.42, 1100 / 1920, 730 / 1080], [T.struck, 1.44, 1090 / 1920, 726 / 1080], [V.t1, 1.47, 1080 / 1920, 722 / 1080]], kx + hh[0], ky + hh[1]);
  const calm = 1 - 0.75 * c7r_ez(t, T.pan0, T.pan1);
  c7r_plain(t, { front: () => { c7r_wind(t, st * 0.6 * calm); c7r_dustStorm(t, st * 0.5 * calm, -200, 1900);
    for (const tw of [T.walk0 + 0.3, T.walk0 + 0.62]) { const u = c7r_ez(tw, T.walk0, T.walk1); c7r_puff(t, lerp(C7R_KR.x, C7R_KR1.x, u), lerp(C7R_KR.y, C7R_KR1.y, u) + 4, tw, 0.5, 4); } } });
});
VIEW('c7_rocks.throw', (t, V) => {                                           // low-angle wide, TiltUp: every hand lets go on "three"; the second cloud "one after another"
  const T = c7r_T(), [kx, ky] = c7r_kick(t, [T.relA, ...T.relB], 7), hh = handheld(t, 1.2, 23);
  const [z, cx, cy] = camKeys(t, [[V.t, 1.15, 990, 640], [T.relA + 0.08, 1.15, 985, 634], [T.relA + 0.85, 1.09, 930, 478], [T.relB[0], 1.09, 925, 474], [V.t1, 1.07, 900, 446]]);
  c7r_ucam(z, cx, cy, kx + hh[0], ky + hh[1]);
  c7r_plain(t, { front: () => c7r_dustStorm(t, c7r_storm(t) * 0.35, -200, 1900) });
  c7r_counter(t);
});
VIEW('c7_rocks.shadow', (t, V) => {                                          // high-angle wide over the Titans: the rocks come down, the shadow, the dust covers them
  const T = c7r_T(), big = c7r_drops().filter(d => d.r > 36 && !d.under).map(d => d.tl), hh = handheld(t, 1.4 + 2.4 * c7r_ez(t, T.cast, T.cover), 24), [kx, ky] = c7r_kick(t, [...big, T.cover + 0.1], 6);
  camPath(t, [[V.t, 1.0, 1000 / 1920, 560 / 1080], [T.cover, 1.04, 1060 / 1920, 590 / 1080], [V.t1, 1.06, 1080 / 1920, 600 / 1080]], kx + hh[0], ky + hh[1]);
  c7r_shadowSet(t);
  c7r_counter(t);
});
VIEW('c7_rocks.dust', (t, V) => {                                            // medium-wide, Settle: the dust clears off the heap; the helmet rolls; Cottus lowers his empty hands
  const T = c7r_T(), hh = handheld(t, 0.6 + 2.0 * (1 - c7r_ez(t, V.t, T.had)), 25), [kx, ky] = c7r_kick(t, c7r_helmetHits(), 2);
  camPath(t, [[V.t, 1.34, 880 / 1920, 724 / 1080], [T.had, 1.31, 876 / 1920, 730 / 1080], [V.t1, 1.30, 875 / 1920, 732 / 1080]], kx + hh[0], ky + hh[1]);
  c7r_plain(t, { front: () => c7r_haze(t, lerp(0.75, 0.15, c7r_ez(t, T.clear0, T.clear1))) });
});
VIEW('c7_rocks.sunset', (t, V) => {                                          // wide, CraneUp: the sun sinks behind the heap; the sigh; Poseidon's hand; the bolt lowered
  const T = c7r_T(), hh = handheld(t, 0.7, 26);
  const [z, cx, cy] = camKeys(t, [[V.t, 1.03, 950, 640], [V.t1, 0.95, 940, 540]]);
  c7r_ucam(z, cx, cy, hh[0], hh[1]);
  c7r_plain(t);
  screen(); const g = X.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(255,140,60,.13)'); g.addColorStop(1, 'rgba(70,20,60,.12)'); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20);   // the dusk light
});

// ---------- 4. sound (SHOT plan): a sound for what is seen, on its frame ----------
SHOT('c7_rocks', {
  plan(S) {
    const T = c7r_T(), A = c7r_at;
    // winds: the gust; the plain heaving; the dust storm rolling in
    sfx(A(T.gust), 'air-blast', 0.55); sfx(A(T.gust) + 0.12, 'short-wind-swoosh', 0.3);
    sfx(A(T.quake), 'rock-crack', 0.7); sfx(A(T.quake) + 0.08, 'lore-quake-c', 0.6); 
    sfx(A(T.storm), 'short-wind-swoosh', 0.35);
    // turn: Kronos's yell as he strides up, his steps, the shove; the brothers' roar; the wind-up and Zeus's bolt flaring
    sfx(A(T.began), 'vox-grumble', 0.6); sfx(A(T.walk0 + 0.3), 'step-warrior', 0.3); sfx(A(T.walk0 + 0.62), 'step-warrior', 0.3); sfx(A(T.shove), 'karate-hit-whoosh', 0.3);
    sfx(A(T.roar), 'giant-war-roar', 0.7); sfx(A(T.wind), 'short-wind-swoosh', 0.3); 
    // throw: every arm swinging on "three", the volley; the counter; the new rocks torn from the ground; brother after brother
    [0, 0.04, 0.08].forEach((d, i) => sfx(A(T.relA) + d, 'hammer-swing', 0.55 - 0.08 * i)); sfx(A(T.relA) + 0.02, 'god-fist', 0.5); sfx(A(T.relA) + 0.12, 'short-wind-swoosh', 0.3);
    sfx(T.cnt0 + 0.02, 'pop-explainer', 0.28); sfx(T.roll1, 'stamp-thud', 0.45);
    
    T.relB.forEach(r => sfx(A(r), 'hammer-swing', 0.45)); sfx(A(T.one), 'debris-fall', 0.45);
    // shadow: Kronos's gasp on his shocked face; rocks landing thick and fast; the cloud over them; the stone coming down
    sfx(A(T.jump), 'gasp-male', 0.6); sfx(A(T.first) + 0.3, 'debris-fall', 0.35);
    c7r_drops().filter(d => d.r > 36 && !d.under).slice(0, 6).forEach(d => sfx(A(d.tl), 'landing-stone', 0.25));
    sfx(A(T.cover), 'stone-ceiling-burst', 0.8); 
    // dust: stones sliding; the helmet clanking down the flank, stopping on "had lost"
    
    c7r_helmetHits().slice(0, 3).forEach((h, i) => sfx(A(h), 'shield-drop', 0.18 + 0.03 * i)); sfx(A(T.stop), 'landing-stone', 0.55);
    // sunset: Zeus's sigh on his closed eyes; a crow far off
    sfx(A(T.sigh), 'vox-sigh', 0.6); sfx(A(T.caw), 'crow-caw', 0.35);
  },
  amb: [{ name: 'fire-crackle', gain: 0.2 }, { name: 'wind-blowing', gain: 0.22, get t1() { return c7r_T().v_dust; } },
    { name: 'after-battle', gain: 0.3, get t0() { return c7r_T().dust; } }],
});

// ---------- 5. fallbacks: c7_battle's giant drawing and c6_call's war kit (copied); used only when c7_zeus / c7_battle are not loaded ----------
// ---------- 6. fallbacks: copies of c7_battle's drawing (c7rB_*) and its war kit (c7rK_*: c6_call's iron Titans and small gods, c6_styx's wings, c2_hundred's open hand), used only when those scenes are not loaded ----------
const c7rB_sD = y => 0.42 + (y - 900) * 0.0013;                      // deeper (lower on screen) = nearer = bigger (as c6_ten)
const c7rB_brow = (flip, v) => (flip ? v : -v);                       // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c7rB_mixP = (a, b, u) => { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.12]; };   // on an arc
const c7rB_k = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
const c7rB_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c7rB_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const c7rB_sh = (hex, k) => mixHex(hex, k < 1 ? '#000000' : '#ffffff', k < 1 ? 1 - k : k - 1);   // shade() that stays a hex (the hands shade their own outline from it)
// god()'s arm for pose p: shoulder S, elbow E, hand H (breathing ignored, ~1 px); armTo: the pose that puts the hand on (tx, ty)
function c7rB_armPts(x, y, s, side, p, drop = 0) {
  const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s, [px, py] = poseOf(p);
  let tx = sx + side * px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2;
  if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
  return { S: [sx, sy], E: [mx + side * nx * h * 0.9, my + side * ny * h * 0.9 + 4], H: [tx, ty] };
}
const c7rB_armTo = (x, y, s, side, tx, ty, drop = 0) => { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };
// the kit (c6_call / c6_styx / c2_hundred), typeof-guarded; the copies at the end of this file stand in when those scenes are not loaded
function c7rB_K() {
  if (c7rB_K.k) return c7rB_K.k;
  const live = typeof c6c_ironTitan === 'function' && typeof c6c_geo === 'function' && typeof c6c_armour === 'function' && typeof c6c_helmet === 'function'
    && typeof c6c_shield === 'function' && typeof c6c_SMALLGOD === 'function' && typeof c6c_warKronos === 'function' && typeof C6C_WAR !== 'undefined';
  const k = live ? { ironTitan: c6c_ironTitan, warKronos: c6c_warKronos, geo: c6c_geo, armour: c6c_armour, helmet: c6c_helmet, shield: c6c_shield, WAR: C6C_WAR, small: c6c_SMALLGOD }
    : { ironTitan: c7rK_ironTitan, warKronos: c7rK_warKronos, geo: c7rK_geo, armour: c7rK_armour, helmet: c7rK_helmet, shield: c7rK_shield, WAR: C7RK_WAR, small: c7rK_SMALLGOD };
  k.wings = typeof c6s_wings === 'function' ? c6s_wings : c7rK_wings;
  k.hand = typeof c2hh_handAt === 'function' ? c2hh_handAt : c7rK_handAt;
  return (c7rB_K.k = k);
}
// a spear held at (hx, hy): blade point at angle a, tip px ahead of the hand, butt back px behind it (c6_ten's spear)
function c7rB_spear(hx, hy, a, tip, back, s, dim, bronze) {
  const ux = Math.cos(a), uy = Math.sin(a), tx = hx + ux * tip, ty = hy + uy * tip, bx = hx - ux * back, by = hy - uy * back, nx = tx - ux * 40 * s, ny = ty - uy * 40 * s, mx = tx - ux * 26 * s, my = ty - uy * 26 * s;
  line(bx, by, nx, ny, 10 * s, c7rB_tone('#2a1c12', dim)); line(bx, by, nx, ny, 6.5 * s, c7rB_tone('#5a3e24', dim));
  P([[tx, ty], [mx - uy * 11 * s, my + ux * 11 * s], [nx, ny], [mx + uy * 11 * s, my - ux * 11 * s]]); X.fillStyle = c7rB_tone(bronze ? '#c8a050' : '#8a8a9c', dim); X.fill();
  X.lineWidth = 3 * s; X.strokeStyle = c7rB_tone(bronze ? '#5a4422' : '#16161e', dim); X.stroke();
  return [tx, ty];
}
function c7rB_fist(hx, hy, s, skin, dim) { const sk = c7rB_tone(skin, dim); circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(hx - 9 * s, hy - 4 * s, hx + 9 * s, hy - 4 * s, 2.5 * s, shade(sk, 0.55)); }
function c7rB_gshield(x, y, s, dim) { SHIELD(x, y, s, 0); if (dim > 0) { circ(x, y, 63 * s); X.fillStyle = `rgba(11,11,20,${dim * 0.9})`; X.fill(); }
  X.save(); X.globalAlpha = 0.8; line(x - 30 * s, y - 22 * s, x - 12 * s, y - 8 * s, 4 * s, '#6a4a1a'); line(x + 18 * s, y + 14 * s, x + 32 * s, y + 26 * s, 4 * s, '#6a4a1a'); X.restore(); }   // dented by ten years
// Zeus's lightning crackling off the bolt's tip; a soft light
function c7rB_crackle(t, x, y, a, s) { if (a <= 0) return; const tt = twos(t); X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < 4; k++) { const an = rnd(Math.floor(tt * 12) * 3.1 + k) * Math.PI * 2, L = (40 + 50 * rnd(k * 7 + Math.floor(tt * 12))) * s * 1.4; X.beginPath(); X.moveTo(x, y);
    for (let q = 1; q <= 3; q++) X.lineTo(x + Math.cos(an) * L * q / 3 + (rnd(k + q * 5 + tt) - 0.5) * 18 * s, y + Math.sin(an) * L * q / 3 + (rnd(k * 3 + q + tt) - 0.5) * 18 * s);
    X.strokeStyle = `rgba(255,250,214,${a})`; X.lineWidth = 4 * s; X.stroke(); X.strokeStyle = `rgba(255,255,255,${a})`; X.lineWidth = 1.6 * s; X.stroke(); } X.restore(); }
function c7rB_glow(x, y, r, a, col = '255,250,214') { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }
// a dark boulder (lit red by the fires on its upper rim), radius r
function c7rB_boulder(x, y, r, seed, rot = 0, dim = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const n = 9, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr2 = r * (0.82 + 0.26 * rnd(seed * 7 + i)); pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.9]); }
  P(pts); X.fillStyle = c7rB_tone('#3c322a', dim); X.fill(); X.lineWidth = Math.max(1.5, r * 0.16); X.strokeStyle = c7rB_tone('#140f0b', dim); X.stroke();
  P([[pts[5][0] * 0.7, pts[5][1] * 0.7], [pts[6][0] * 0.8, pts[6][1] * 0.8], [pts[7][0] * 0.7, pts[7][1] * 0.7], [0, -r * 0.1]]); X.fillStyle = c7rB_tone('#5a463a', dim); X.fill();   // a lit facet
  X.rotate(-rot); X.beginPath(); X.arc(0, 0, r * 0.86, Math.PI * 1.1, Math.PI * 1.75); X.lineWidth = Math.max(1.5, r * 0.14); X.strokeStyle = c7rB_tone('#d0703a', dim); X.globalAlpha = 0.75; X.stroke();   // fire on its rim
  X.restore();
}
// a giant's fist round a boulder: the rock sits IN the hand, the palm against it, four fingers curled over its near face, the thumb round
// its far side. (x, y) = the wrist (the arm's end), a = the arm's direction, u 0 (still open) .. 1 (closed)
function c7rB_rockFist(x, y, a, s, col, seed, k, dim = 0) {
  const ol = shade(col, 0.32), r = 25 * s, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, cx = x + ux * r * 1.05, cy = y + uy * r * 1.05;
  c7rB_boulder(cx, cy, r, seed, seed * 0.7, dim);                                                                 // the rock, bigger than the hand: its top shows
  X.lineCap = 'round';
  const th = [x + ux * 6 * s - nx * k * 10 * s, y + uy * 6 * s - ny * k * 10 * s], te = [cx - nx * k * r * 0.85 + ux * r * 0.2, cy - ny * k * r * 0.85 + uy * r * 0.2];   // the thumb round its far side
  line(th[0], th[1], te[0], te[1], 8.5 * s, ol); line(th[0], th[1], te[0], te[1], 5.5 * s, col);
  ell(x + ux * 5 * s, y + uy * 5 * s, 13 * s, 10 * s, a); X.fillStyle = col; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = ol; X.stroke();   // the palm cupped under it
  for (let f = 0; f < 4; f++) { const off = (f - 1.5) * 6 * s, p0 = [x + ux * 9 * s + nx * off * 1.1, y + uy * 9 * s + ny * off * 1.1], p1 = [x + ux * (r * 0.75 + 6 * s) + nx * off * 1.25, y + uy * (r * 0.75 + 6 * s) + ny * off * 1.25];   // four short fingers curled over its lower half
    line(p0[0], p0[1], p1[0], p1[1], 7.6 * s, ol); line(p0[0], p0[1], p1[0], p1[1], 4.8 * s, col); }
}
// ---- the Hundred-Handers (cast HUNDRED tints; c2_hundred's crowd of heads and fan of open hands; real legs that plant step by step) ----
const C7RB_HSK = ['#b09470', '#9a7060', '#8a948a'], C7RB_HTU = ['#7a6442', '#6a4232', '#4c5a52'];   // Cottus ochre-tan, Briareos rust-brown, Gyes slate-green-grey
const C7RB_RINGS = 9;
// IK for one leg: hip H, foot F, two bones of length Lg; the knee bends toward the facing side f
function c7rB_knee(H, F, Lg, f) { const dx = F[0] - H[0], dy = F[1] - H[1], d = Math.min(Math.hypot(dx, dy), Lg * 1.998), h = Math.sqrt(Math.max(0, Lg * Lg - d * d / 4)), n = [-dy / (Math.hypot(dx, dy) || 1), dx / (Math.hypot(dx, dy) || 1)];
  const sg = -f; return [(H[0] + F[0]) / 2 + n[0] * h * sg, (H[1] + F[1]) / 2 + n[1] * h * sg]; }
// o: { x (hip x), y (ground), s, flip, lift (hip rise), feet [[x, y], [x, y]] (0 near, 1 far; default standing), fan(j, k) -> {a (radians from
// straight up), rock (0 none .. 1 in the fist), open (0..1 how spread an open hand is)}, L, R (main arms), rockL, rockR (0/1), eyes, mouth, brow
// (angry 0..1), lookUp, look, roar (0..1 the crowd's mouths), dim, hands (an array: filled with every fan hand's place)}
function c7rB_giant(t, i, o) {
  const s = o.s, f = o.flip ? -1 : 1, tt = twos(t), dim = o.dim || 0, tone = c => c7rB_tone(c, dim), sk = tone(C7RB_HSK[i]), tu = tone(C7RB_HTU[i]), K = c7rB_K();
  const yb = o.y - (o.lift || 0), x = o.x, br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, shY = yb - 290 * s + br * 0.5, hipY = yb - 150 * s;
  // 1 the fan of arms behind the body (c2_hundred's geometry): open hands, or fists closed round boulders
  X.lineCap = 'round'; X.lineJoin = 'round';
  for (let j = C7RB_RINGS - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const fo = o.fan(j, k), u = fo.open ?? 0.6, a = fo.a, ang = -Math.PI / 2 + k * a, L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s, bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L, mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    X.strokeStyle = shade(sk, 0.48); X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = shade(sk, 0.84 - 0.012 * j); X.lineWidth = 18 * s; X.stroke();
    const ha = Math.atan2(ey - my, ex - mx);
    if (fo.rock >= 1) c7rB_rockFist(ex, ey, ha, s, c7rB_sh(sk, 0.94), j * 13 + k * 5 + i * 31, k, dim);
    else K.hand(ex, ey, ha, s * 1.18, c7rB_sh(sk, 0.94), u, k);
    if (o.hands) o.hands.push({ j, k, x: ex, y: ey, a: ha });
  }
  // 2 the legs, side-on: the far one darker, then the near one; feet flat on the ground (planted feet never slide)
  const Lg = 82 * s, feet = o.feet || [[x - f * 14 * s, o.y], [x + f * 14 * s, o.y]], lg = tone('#3a3a48'), rim = tone('#6a6a7c');
  for (const q of [1, 0]) { const H = [x + (q ? f * 16 : -f * 6) * s, hipY + 10 * s], F = feet[q], Kn = c7rB_knee(H, F, Lg, f), c = q ? shade(lg, 0.78) : lg;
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
  const g = HUNDRED(i, { skin: C7RB_HSK[i], tunic: C7RB_HTU[i], t, x, y: yb, s, flip: o.flip, dim, arms: 0, heads: 0, L: o.L || 'rest', R: o.R || 'rest',
    eyes: o.eyes || 'open', mouth: o.mouth || 'frown', brow: c7rB_brow(o.flip, 1.2 * (o.brow ?? 1)), lookUp: lu, look: o.look || 0, tilt: o.tilt || 0 });
  X.restore();
  { rr(x - 50 * s, hipY - 46 * s, 100 * s, 13 * s, 6 * s); X.fillStyle = tone('#6a5a40'); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#2a2418'; X.stroke(); }   // the rope belt (c2_hundred)
  if (o.rockL) c7rB_rockFist(g.hands[0][0], g.hands[0][1], -Math.PI / 2 - 0.3, s, c7rB_sh(sk, 0.98), 401 + i, -1, dim);
  if (o.rockR) c7rB_rockFist(g.hands[1][0], g.hands[1][1], -Math.PI / 2 + 0.3, s, c7rB_sh(sk, 0.98), 409 + i, 1, dim);
  g.shY = shY; g.hipY = hipY;
  return g;
}
// dust jumping where a giant's foot lands, and pebbles kicked up
function c7rB_puff(t, x, y, t0, s, n = 7) { const d = t - t0; if (d < 0 || d > 0.9) return; const e = d / 0.9;
  for (let k = 0; k < n; k++) { const side = k % 2 ? 1 : -1, dx = side * (20 + 90 * rnd(k * 3 + x) * easeOut(e)) * s, dy = -(10 + 40 * rnd(k * 5 + x)) * easeOut(e) * s;
    ell(x + dx, y + dy, (22 + 40 * e) * s * (0.6 + 0.6 * rnd(k)), (10 + 16 * e) * s); X.fillStyle = `rgba(110,74,58,${0.6 * (1 - e)})`; X.fill(); }
  for (let k = 0; k < 5; k++) { const u = clamp(d / 0.5), side = k % 2 ? 1 : -1, px = x + side * (30 + 60 * rnd(k * 9 + x)) * u * s, py = y - Math.sin(u * Math.PI) * (30 + 40 * rnd(k * 2 + x)) * s;
    if (u < 1) { circ(px, py, 4 * s); X.fillStyle = '#3a2a20'; X.fill(); } } }
// a flock of crows bursting up off the plain at t0 from (x, y)
function c7rB_crows(t, x, y, t0, n = 7, seed = 1) { const d = t - t0; if (d < 0 || d > 2.2) return; const tt = twos(t);
  X.save(); X.strokeStyle = '#1a0e0c'; X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const dd = d - k * 0.05; if (dd < 0) continue; const dir = rnd(k * 3 + seed) > 0.5 ? 1 : -1, sp = 0.8 + 0.5 * rnd(k * 5 + seed);
    const cx = x + (rnd(k * 7 + seed) - 0.5) * 220 + dir * 160 * dd * sp, cy = y - 10 - 330 * dd * sp + 40 * dd * dd, fl = Math.sin(tt * 18 + k * 2) * 9, sz = 1 + 0.25 * rnd(k);
    X.lineWidth = 3.5 * sz; X.beginPath(); X.moveTo(cx - 15 * sz, cy - fl); X.quadraticCurveTo(cx - 6 * sz, cy - 5, cx, cy); X.quadraticCurveTo(cx + 6 * sz, cy - 5, cx + 15 * sz, cy - fl); X.stroke(); ell(cx, cy + 1, 4 * sz, 3 * sz); X.fillStyle = '#1a0e0c'; X.fill(); }
  X.restore(); }
// the camera with no clamp, for the sets taller than the plate (zoom z on world (cx, cy); rot = a Dutch tilt about the screen centre)
function c7rB_ucam(z, cx, cy, sx = 0, sy = 0, rot = 0) {
  Object.assign(CAM, { z, cx, cy }); SHADOW_K = z;
  X.setTransform(1, 0, 0, 1, 960 + OFFX + sx, 540 + sy); if (rot) X.rotate(rot); X.scale(z, z); X.translate(-cx, -cy);
}
function c7rB_upath(t, keys, sx = 0, sy = 0, rot = 0) { const [z, cx, cy] = camKeys(t, keys); c7rB_ucam(z, cx, cy, sx, sy, rot); return [z, cx, cy]; }

function c7rB_sE(st) { return st.kind === 'iron' ? st.s * c7rB_K().WAR[st.key].k : st.s; }
function c7rB_draw(st, t) {
  const Kt = c7rB_K(), s = st.s, sE = c7rB_sE(st), dim = st.dim || 0, o = { t, x: st.x, y: st.y, s, flip: st.flip, L: st.L || 'rest', R: st.R || 'rest', walk: st.walk || 0, tilt: st.tilt || 0,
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
    const [hx, hy] = g.hands[1]; BOLT(t, hx, hy + 2 * s, s * 1.15, b.rot, { flare: b.flare }); c7rB_fist(hx, hy, s, '#e8c09a', 0);
    g.boltTip = [hx + Math.sin(b.rot) * 150 * s * 1.15, hy - Math.cos(b.rot) * 150 * s * 1.15];
  }
  else if (st.kind === 'kid') {
    if (st.i === 1) { const w = st.wings || { spread: 0.85, flap: 0 }; Kt.wings(st.x, st.y - 290 * s + 10 * s, s, w.spread, w.flap, st.flip); }   // Victory's small gold wings
    g = STYXCHILD(st.i, { ...o, hair: st.hair, hairLong: st.hairLong, seed: 112 + st.i });
  }
  else g = st.f({ ...o, seed: st.seed });
  if (st.spear) { const rh = g.hands[1], sp = st.spear; c7rB_spear(rh[0], rh[1], sp.a, sp.tip, sp.back, sE, dim, st.flip); c7rB_fist(rh[0], rh[1], sE, st.skin || '#e0b48c', dim); }
  if (st.gshield) { const lh = g.hands[0]; c7rB_gshield(lh[0], lh[1] - (st.i === 2 && st.kind === 'kid' ? 30 : 8) * sE, sE, dim); }
  g.st = st; return g;
}
// where a fighter's shield sits (world), from his arm pose
function c7rB_shieldC(st) {
  const sE = c7rB_sE(st), lh = c7rB_armPts(st.x, st.y, sE, -1, st.L || 'rest').H;
  if (st.kind === 'iron' || st.kind === 'ironHost') return { x: lh[0] - 6 * sE, y: lh[1] - 10 * sE, r: 62 * sE };
  return { x: lh[0], y: lh[1] - (st.kind === 'kid' ? 30 : 8) * sE, r: 60 * sE };
}
// a spear aimed at a foe's shield face: the tip lands on it when the jab is full (j = 1)
function c7rB_aim(st, f, j) {
  const sE = c7rB_sE(st), rh = c7rB_armPts(st.x, st.y, sE, 1, st.R).H, dx = rh[0] - f.x, dy = rh[1] - f.y, dd = Math.hypot(dx, dy) || 1;
  const px = f.x + dx / dd * f.r * 0.9, py = f.y + dy / dd * f.r * 0.9, D = Math.hypot(px - rh[0], py - rh[1]);
  return { a: Math.atan2(py - rh[1], px - rh[0]), tip: D * lerp(0.62, 1, j), back: 110 * sE, hit: j > 0.92 ? [px, py] : null };
}
const c7rK_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const C7RK_SG = [
  { robe: '#4a7896', belt: '#2e5068', skin: '#c8ac8c', hair: '#5a7a8a', beard: '#7a9aa8', beardLen: 1.3, beardLow: 1, seed: 171 },               // 0 a river god (reeds in his hair, water off his beard)
  { robe: '#5e6e34', belt: '#6a4a2a', skin: '#dcbc94', hair: '#4a3a1e', hairLong: '#4a3a1e', seed: 172 },                             // 1 an oak nymph (oak leaves in her hair)
  { tunic: '#c8b48c', skin: '#d4a47c', hair: '#3a2618', seed: 173 },                                                                 // 2 a plain young god (undyed wool)
  { robe: '#a6977e', belt: '#7a6a52', skin: '#e2ba94', hair: '#2a1a12', hairLong: '#2a1a12', seed: 174 },                             // 3 a plain goddess (grey-brown wool)
  { tunic: '#9a8a68', skin: '#c49a7a', hair: '#d8d2c8', beard: '#d8d2c8', beardLen: 0.8, beardLow: 1, seed: 175 },                                 // 4 a plain old god with a staff
  { robe: '#c8a0b8', belt: '#8a6a8a', skin: '#ecc6a2', hair: '#8a5226', hairLong: '#8a5226', seed: 176 } ];                           // 5 a meadow nymph (flowers in her hair)
function c7rK_leaf(x, y, sz, rot, col) { X.save(); X.translate(x, y); X.rotate(rot); X.fillStyle = col; for (const k of [-1, 0, 1]) { ell(k * sz * 0.5, -Math.abs(k) * sz * 0.1, sz * 0.42, sz * 0.32); X.fill(); } ell(0, sz * 0.25, sz * 0.3, sz * 0.5); X.fill(); X.restore(); }
function c7rK_SMALLGOD(i, o) {
  const d = C7RK_SG[i], g = god({ ...d, ...o }), [hx, hy] = g.head, R = g.R, s = o.s, tt = twos(o.t), dim = o.dim || 0, tn = c => c7rK_tone(c, dim);
  if (i === 0) { X.lineCap = 'round'; X.strokeStyle = tn('#4a8a3a'); X.lineWidth = 6 * s;                                           // reeds in his hair
    for (let k = -2; k <= 2; k++) { const bx = hx + k * R * 0.34, by = hy - R * 0.78 + Math.abs(k) * R * 0.14, sw = Math.sin(tt * 2 + k) * 3 * s; X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx + k * 6 * s, by - 34 * s, bx + k * 16 * s + sw, by - 58 * s); X.stroke(); }
    const wet = o.wet ?? 0.6; if (wet > 0) for (let k = 0; k < 6; k++) { const u = (tt * 1.3 + k * 0.17) % 1, dx = hx + (k - 2.5) * R * 0.28, dy = hy + R * (1.3 + 0.5 * (k % 2)) + u * 90 * s;   // water dripping off his beard
      ell(dx, dy, 4 * s, 7 * s); X.fillStyle = `rgba(150,200,236,${wet * (1 - u)})`; X.fill(); } }
  if (i === 1) for (const k of [-0.75, -0.28, 0.22, 0.7]) c7rK_leaf(hx + k * R, hy - R * 0.84 + Math.abs(k) * R * 0.3, 16 * s, k * 0.9, tn(k > 0 ? '#3e6a26' : '#4e7a2e'));   // oak leaves in her hair
  if (i === 5) for (const [k, c] of [[-0.62, '#f4c8d8'], [0, '#ffffff'], [0.62, '#f4c8d8']]) { const fx = hx + k * R, fy = hy - R * 0.9 + Math.abs(k) * R * 0.25;   // flowers in her hair
    for (let p = 0; p < 5; p++) { circ(fx + Math.cos(p * 1.26) * 6 * s, fy + Math.sin(p * 1.26) * 6 * s, 5 * s); X.fillStyle = tn(c); X.fill(); } circ(fx, fy, 4 * s); X.fillStyle = tn('#f4d860'); X.fill(); }
  if (i === 4 && o.staff !== false) { const [px, py] = g.hands[1], sk = tn(d.skin); line(px + 2 * s, py - 46 * s, px + 8 * s, o.y + 2, 10 * s, tn('#6a4a2a'));   // his staff, planted on the ground
    circ(px, py, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  return g;
}

const C7RK_IRON = '#4a4a58', C7RK_IRON_LT = '#7a7a8e', C7RK_IRON_INK = '#16161e';
const C7RK_WAR = {
  iapetus: { i: 4, crest: 'horse', col: '#8a2a22', sign: 'spiral', signCol: '#c84a3a', k: 1.0 },     // olive tunic, red horsehair crest, a red spiral
  hyperion: { i: 3, crest: 'sun', col: '#e2b444', sign: 'sun', signCol: '#e8b840', k: 1.04 },        // gold tunic, a crown of gold sun-rays, a gold sun (the Titan of light)
  coeus: { i: 1, crest: 'plume', col: '#141218', sign: 'star', signCol: '#d8dcf0', k: 0.95 },        // violet tunic, a tall black plume, a pale star; slim
  crius: { i: 2, crest: 'ram', col: '#d8c8a0', sign: 'ram', signCol: '#d8c8a0', k: 1.08 } };         // rust tunic, ram's horns on the helmet and the shield; broad
// god()'s standing body lines (it draws the arms and legs from these), so armour can be laid exactly over them
function c7rK_geo(o, seed) {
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
function c7rK_ironGrad(x0, x1, dim) { const g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c7rK_tone('#2e2e3a', dim)); g.addColorStop(0.55, c7rK_tone(C7RK_IRON, dim)); g.addColorStop(1, c7rK_tone(C7RK_IRON_LT, dim)); return g; }
// the muscled iron cuirass, pteruges and pauldrons over a body (geo), then the arms again on top: sleeve, iron bracer, hand
function c7rK_armour(geo, sleeve, skin, dim, o = {}) {
  const { x, s, shY } = geo, ink = c7rK_tone(C7RK_IRON_INK, dim);
  if (!o.robe) for (const lg of geo.legs) { const [kx, ky] = lg.knee, [fx, fy] = lg.foot, a = [lerp(kx, fx, 0.04), lerp(ky, fy, 0.04)], b = [lerp(kx, fx, 0.8), lerp(ky, fy, 0.8)];   // greaves
    line(a[0], a[1], b[0], b[1], 38 * s, ink); line(a[0], a[1], b[0], b[1], 31 * s, c7rK_tone(C7RK_IRON, dim)); line(a[0] + 7 * s, a[1] + 4 * s, b[0] + 7 * s, b[1] - 4 * s, 4 * s, c7rK_tone(C7RK_IRON_LT, dim)); }
  if (!o.robe) for (let q = 0; q < 7; q++) { const px = x - 56 * s + q * 16 * s; rr(px, shY + 112 * s, 14 * s, 66 * s, 4 * s); X.fillStyle = c7rK_tone('#3a2e30', dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = ink; X.stroke();   // pteruges
    circ(px + 7 * s, shY + 168 * s, 3.4 * s); X.fillStyle = c7rK_tone(C7RK_IRON_LT, dim); X.fill(); }
  const path = () => P([[x - 62 * s, shY - 8 * s], [x - 22 * s, shY - 12 * s], [x, shY - 2 * s], [x + 22 * s, shY - 12 * s], [x + 62 * s, shY - 8 * s], [x + 58 * s, shY + 70 * s], [x + 50 * s, shY + 122 * s], [x, shY + 130 * s], [x - 50 * s, shY + 122 * s], [x - 58 * s, shY + 70 * s]]);
  path(); X.fillStyle = c7rK_ironGrad(x - 62 * s, x + 62 * s, dim); X.fill(); X.lineWidth = 4.5 * s; X.strokeStyle = ink; X.stroke();
  X.save(); path(); X.clip(); X.lineWidth = 3.2 * s; X.strokeStyle = c7rK_tone('#24242e', dim); X.beginPath();                    // chest and belly modelled in the iron
  X.moveTo(x - 50 * s, shY + 34 * s); X.quadraticCurveTo(x - 26 * s, shY + 64 * s, x - 3 * s, shY + 48 * s); X.moveTo(x + 50 * s, shY + 34 * s); X.quadraticCurveTo(x + 26 * s, shY + 64 * s, x + 3 * s, shY + 48 * s);
  X.moveTo(x, shY + 6 * s); X.lineTo(x, shY + 118 * s); X.moveTo(x - 30 * s, shY + 92 * s); X.quadraticCurveTo(x, shY + 102 * s, x + 30 * s, shY + 92 * s); X.stroke();
  X.fillStyle = c7rK_tone('#9a9ab0', dim); X.globalAlpha = 0.45; P([[x + 28 * s, shY - 14 * s], [x + 40 * s, shY - 14 * s], [x + 34 * s, shY + 132 * s], [x + 22 * s, shY + 132 * s]]); X.fill(); X.restore();   // a light band
  line(x - 50 * s, shY + 122 * s, x + 50 * s, shY + 122 * s, 7 * s, c7rK_tone('#5c5c6c', dim));
  for (const a of geo.arms) { const sl = c7rK_tone(sleeve, dim);                                                                      // the arms over the cuirass
    line(a.S[0], a.S[1], a.E[0], a.E[1], 33 * s, shade(sl, 0.6)); line(a.S[0], a.S[1], a.E[0], a.E[1], 28 * s, sl);
    line(a.E[0], a.E[1], a.H[0], a.H[1], 29 * s, ink); line(a.E[0], a.E[1], a.H[0], a.H[1], 24 * s, c7rK_tone(C7RK_IRON, dim)); line(lerp(a.E[0], a.H[0], 0.2), lerp(a.E[1], a.H[1], 0.2) - 5 * s, lerp(a.E[0], a.H[0], 0.85), lerp(a.E[1], a.H[1], 0.85) - 5 * s, 3.5 * s, c7rK_tone(C7RK_IRON_LT, dim));
    const sk = c7rK_tone(skin, dim); circ(a.H[0], a.H[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  for (const a of geo.arms) { const [sx, sy] = a.S; X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 26 * s, 0, Math.PI, Math.PI * 2); X.closePath(); X.fillStyle = c7rK_ironGrad(sx - 33 * s, sx + 33 * s, dim); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // pauldrons
    X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 13 * s, 0, Math.PI, Math.PI * 2); X.lineWidth = 2.5 * s; X.stroke(); }
}
// an iron helmet over the head: dome, brow band, cheek guards (the face stays open), and the Titan's own crest
function c7rK_helmet(t, head, R, s, d, flip, tilt, dim) {
  const [hx, hy] = head, f = flip ? -1 : 1, tt = twos(t), ink = c7rK_tone(C7RK_IRON_INK, dim), iron = c7rK_ironGrad(hx - R, hx + R, dim);
  X.save(); X.translate(hx, hy); X.rotate((tilt || 0) * f); X.lineJoin = 'round';
  if (d.crest === 'plume') { const sw = Math.sin(tt * 2.2) * 0.08; X.save(); X.rotate(sw - f * 0.12); P([[-R * 0.22, -R * 1.0], [-R * 0.36, -R * 1.7], [-R * 0.1, -R * 2.35], [R * 0.16, -R * 2.2], [R * 0.3, -R * 1.6], [R * 0.2, -R * 1.0]]); X.fillStyle = c7rK_tone(d.col, dim); X.fill();
    X.strokeStyle = c7rK_tone('#3a3644', dim); X.lineWidth = 2.5 * s; for (const k of [-0.1, 0.05, 0.18]) { X.beginPath(); X.moveTo(k * R, -R * 1.05); X.quadraticCurveTo(k * R - R * 0.1, -R * 1.6, k * R, -R * 2.1); X.stroke(); } X.restore(); }
  if (d.crest === 'horse') { P([[f * R * 0.55, -R * 0.95], [f * R * 0.2, -R * 1.5], [-f * R * 0.4, -R * 1.62], [-f * R * 1.05, -R * 1.3], [-f * R * 1.3, -R * 0.6], [-f * R * 1.0, -R * 0.75], [-f * R * 0.5, -R * 1.05]]); X.fillStyle = c7rK_tone(d.col, dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c7rK_tone('#4a120e', dim); X.stroke();
    for (const k of [0, 0.3, 0.6]) { X.beginPath(); X.moveTo(f * R * (0.3 - k), -R * (1.42 - k * 0.1)); X.quadraticCurveTo(-f * R * (0.4 + k), -R * (1.4 - k * 0.4), -f * R * (0.9 + k * 0.3), -R * (0.85 - k * 0.2)); X.stroke(); } }
  if (d.crest === 'sun') for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * 0.3, b0 = [Math.cos(an) * R * 0.98, Math.sin(an) * R * 0.98], l = (i % 2 ? 0.45 : 0.7) * R;   // a crown of gold rays
    P([[b0[0] - Math.sin(an) * 7 * s, b0[1] + Math.cos(an) * 7 * s], [b0[0] + Math.cos(an) * l, b0[1] + Math.sin(an) * l], [b0[0] + Math.sin(an) * 7 * s, b0[1] - Math.cos(an) * 7 * s]]); X.fillStyle = c7rK_tone(d.col, dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = c7rK_tone('#7a5a10', dim); X.stroke(); }
  X.beginPath(); X.arc(0, 0, R * 1.08, Math.PI, Math.PI * 2); X.lineTo(R * 1.08, -R * 0.36); X.lineTo(-R * 1.08, -R * 0.36); X.closePath(); X.fillStyle = iron; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // dome
  for (const k of [-1, 1]) { P([[k * R * 1.08, -R * 0.42], [k * R * 1.12, R * 0.5], [k * R * 0.86, R * 0.78], [k * R * 0.7, R * 0.14], [k * R * 0.74, -R * 0.4]]); X.fillStyle = iron; X.fill(); X.stroke(); }   // cheek guards
  rr(-R * 1.12, -R * 0.56, R * 2.24, R * 0.22, R * 0.08); X.fillStyle = c7rK_tone(C7RK_IRON_LT, dim); X.fill(); X.lineWidth = 3 * s; X.stroke();   // brow band
  for (const k of [-0.7, -0.25, 0.25, 0.7]) { circ(k * R, -R * 0.45, 2.6 * s); X.fillStyle = ink; X.fill(); }   // rivets
  X.beginPath(); X.arc(0, 0, R * 0.86, -2.4, -1.7); X.lineWidth = R * 0.1; X.lineCap = 'round'; X.strokeStyle = c7rK_tone('#a8a8bc', dim); X.stroke();   // a highlight on the dome
  if (d.crest === 'ram') for (const k of [-1, 1]) { X.lineCap = 'round'; X.strokeStyle = c7rK_tone(d.col, dim); X.lineWidth = 15 * s; X.beginPath();   // ram's horns curling round the ears
    X.moveTo(k * R * 0.55, -R * 0.9); X.quadraticCurveTo(k * R * 1.5, -R * 1.25, k * R * 1.55, -R * 0.35); X.quadraticCurveTo(k * R * 1.5, R * 0.2, k * R * 1.08, R * 0.05); X.quadraticCurveTo(k * R * 0.9, -R * 0.2, k * R * 1.18, -R * 0.35); X.stroke();
    X.strokeStyle = c7rK_tone('#8a7a58', dim); X.lineWidth = 2.5 * s; for (let q = 0; q < 4; q++) { const an = -1.2 + q * 0.6; X.beginPath(); X.moveTo(k * R * (1.15 + 0.3 * Math.cos(an)), -R * (0.55 - 0.45 * Math.sin(an))); X.lineTo(k * R * (1.3 + 0.32 * Math.cos(an)), -R * (0.6 - 0.48 * Math.sin(an))); X.stroke(); } }
  X.restore();
}
// a round iron shield on the arm at (x, y) with the Titan's sign; a spear held upright in a fist at (x, y) (tip up, raise lifts it)
function c7rK_shield(x, y, s, d, dim, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const r = 62 * s, ink = c7rK_tone(C7RK_IRON_INK, dim);
  circ(0, 0, r); X.fillStyle = c7rK_ironGrad(-r, r, dim); X.fill(); X.lineWidth = 5 * s; X.strokeStyle = ink; X.stroke(); circ(0, 0, r * 0.84); X.lineWidth = 3 * s; X.strokeStyle = c7rK_tone(C7RK_IRON_LT, dim); X.stroke();
  const c = c7rK_tone(d.signCol, dim); X.fillStyle = c; X.strokeStyle = c; X.lineCap = 'round';
  if (d.sign === 'sun') { circ(0, 0, r * 0.26); X.fill(); X.lineWidth = 6 * s; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; line(Math.cos(an) * r * 0.36, Math.sin(an) * r * 0.36, Math.cos(an) * r * 0.62, Math.sin(an) * r * 0.62, 6 * s, c); } }
  if (d.sign === 'star') { P([...Array(10)].map((_, i) => { const an = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.26 : r * 0.62; return [Math.cos(an) * rr2, Math.sin(an) * rr2]; })); X.fill(); }
  if (d.sign === 'spiral') { X.lineWidth = 7 * s; X.beginPath(); for (let i = 0; i <= 60; i++) { const an = i * 0.22, rr2 = r * 0.06 + i * r * 0.0095; i ? X.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2) : X.moveTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } X.stroke(); }
  if (d.sign === 'ram') { X.lineWidth = 8 * s; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * r * 0.1, -r * 0.2); X.quadraticCurveTo(k * r * 0.6, -r * 0.55, k * r * 0.55, -r * 0.05); X.quadraticCurveTo(k * r * 0.45, r * 0.25, k * r * 0.25, r * 0.05); X.stroke(); } ell(0, r * 0.12, r * 0.12, r * 0.28); X.fill(); }
  circ(0, 0, 7 * s); X.fillStyle = ink; X.fill(); X.restore();
}
function c7rK_spear(x, y, s, dim, lean = 0, len = 1) {
  const up = [Math.sin(lean), -Math.cos(lean)], L0 = 150 * s, L1 = 420 * s * len, bx = x - up[0] * L0, by = y - up[1] * L0, tx = x + up[0] * L1, ty = y + up[1] * L1;
  line(bx, by, tx, ty, 10 * s, c7rK_tone('#2a1c12', dim)); line(bx, by, tx, ty, 6.5 * s, c7rK_tone('#5a3e24', dim));
  X.save(); X.translate(tx, ty); X.rotate(lean); P([[0, -46 * s], [12 * s, -4 * s], [0, 14 * s], [-12 * s, -4 * s]]); X.fillStyle = c7rK_tone('#8a8a9c', dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c7rK_tone(C7RK_IRON_INK, dim); X.stroke(); X.restore();
  return [tx, ty - 46 * s];
}
// an armoured Titan: o = god() options (t, x, y, s, flip, L, R, walk, look, tilt, lookUp, brow, mouth, eyes, dim) + spear {lean, len}, shield (true)
function c7rK_ironTitan(key, o) {
  const d = C7RK_WAR[key], s = o.s * d.k, seed = 40 + d.i, dim = o.dim || 0, tun = TITANS[d.i].robe, oo = { ...o, s, seed };
  const geo = c7rK_geo(oo, seed);
  const g = TITAN(d.i, { beardLow: 1, ...oo, robe: undefined, tunic: tun, belt: undefined, spear: undefined, shield: undefined });
  c7rK_armour(geo, tun, '#e0b48c', dim);
  c7rK_helmet(o.t, g.head, g.R, s, d, o.flip, o.tilt, dim);
  const [lh, rh] = [geo.arms[0].H, geo.arms[1].H];
  if (o.spear !== false) { const sp = o.spear || {}; g.tip = c7rK_spear(rh[0], rh[1], s, dim, sp.lean || 0, sp.len || 1); const sk = c7rK_tone('#e0b48c', dim);
    circ(rh[0], rh[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(rh[0] - 9 * s, rh[1] - 4 * s, rh[0] + 9 * s, rh[1] - 4 * s, 2.5 * s, shade(sk, 0.55)); }   // the fist round the shaft
  if (o.shield !== false) c7rK_shield(lh[0] - 6 * s, lh[1] - 10 * s, s, d, dim, o.flip ? 0.12 : -0.12);
  g.hands = [lh, rh]; g.key = key;
  return g;
}
// Kronos at war: KRONOS (slate robe, dark crown, no helmet) with an iron cuirass and pauldrons over the robe; o as god()
function c7rK_warKronos(o) {
  const seed = 11, geo = c7rK_geo({ ...o, seed }, seed), g = KRONOS({ crown: 'dark', beardLow: 1, ...o, seed });
  c7rK_armour(geo, '#4a5060', '#c9a27e', o.dim || 0, { robe: true });
  return g;
}
function c7rK_wings(x, sy, s, spread, flap, flip) {
  const f = flip ? -1 : 1; X.save(); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const L = (130 + 120 * spread) * s;
    X.save(); X.translate(x + k * 22 * s, sy + 18 * s); X.rotate(-k * (0.62 - 0.5 * spread + flap * 0.4)); X.scale(k, 1);
    P([[0, 0], [L * 0.35, -L * 0.42], [L * 0.75, -L * 0.62], [L, -L * 0.58], [L * 0.86, -L * 0.36], [L * 0.94, -L * 0.24], [L * 0.7, -L * 0.1], [L * 0.76, L * 0.02], [L * 0.45, L * 0.06], [L * 0.2, L * 0.16]]);
    X.fillStyle = '#f6e9b8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#b8963a'; X.stroke();
    for (const u of [0.45, 0.65, 0.82]) line(L * u * 0.6, -L * u * 0.2, L * u, -L * u * 0.48, 3 * s, '#d8bc6a');
    X.restore(); }
  X.restore();
}
function c7rK_handAt(x, y, a, s, col, u, k) {                                                         // an open hand at an arm's end: palm, four spread fingers, the thumb out to the side
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();                               // one dark silhouette outline round the whole hand
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
