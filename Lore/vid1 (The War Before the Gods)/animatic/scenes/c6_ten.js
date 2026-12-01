// c6_ten (field_day), script v2.1: "With the sides chosen, the war began on the ground between the two mountains. It lasted ten full
// years. They fought on and on, in bitter anger. No matter how hard they fought, neither side could break the other. Both sides were
// worn out, and still nobody was winning." (Hesiod, Theogony 629-638: Titans from Othrys, gods from Olympus, ten years, even.)
// Round 2 (30 Nov), answering "add visual cues for the war; fill the space": full ranks on both sides (the four Titans in dark iron +
// Kronos, the Titan host behind them in the dust; the five, Styx, her four children and Zeus, the small gods' host behind them), real
// clashes (spear tips on shield faces, shield on shield), dust, a helmet spinning away, flung stones and spears arcing both ways, the
// counter YEARS 1..10, suns and moons racing, broken spears and dented shields piling at the standing stone. No one dies; no blood.
// Views: down (wide: both armies on their slopes, Kronos points, Zeus's bolt flares, tags; they charge on "the war began") | crash
// (high wide: the front lines smash at the stone, dust bursts, a helmet spins away; + beat years: medium on the press, Crius's spear on
// Poseidon's shield, Hera thrusting past him, Hyperion shoving back, Zeus's bolt crackling, YEARS 1..3) | line (wide from above: the
// line bulges toward Olympus as the Titans shove, Zeus's small bolt flashes over it, then bends toward Othrys on "bitter anger"; whip
// pans; suns race; 4..6) | anger (close: Hyperion and Poseidon lock shields, Kronos snarls and jabs; + beat time: pull out to the whole
// heaving line, days and nights flicker, the line jerks round the stone, the pile grows, 7..10, Zeus lowers his bolt) | worn (medium:
// spears grounded, heads bowed, panting, Poseidon steadies Hera, Victory lands with drooping wings; + beat scale: pull out, the giant
// bronze scale behind the armies swings and settles level).
// Kit: the iron Titans, Kronos at war and the small gods are c6_call's (c6c_ironTitan, c6c_warKronos, c6c_SMALLGOD...), Victory's
// wings c6_styx's (c6s_wings): called typeof-guarded, with copies at the end of this file (c6tnK_*) as fallbacks.
// Layout as the pilot c4_first: 1 word times, 2 the world as pure functions of t (every view draws c6tn_world), 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c6tn_t = null;
function c6tn_T() {
  if (c6tn_t) return c6tn_t;
  const sh = TL.shots.find(s => s.id === 'c6_ten'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, with: w('With the sides'), chosen: w('chosen'), war: w('the war began'), began: w('began on'),
    between: w('between the two'), two: w('two mountains'), it: w('It lasted'), ten: w('ten full'), full: w('full years'), years: w('years They'),
    they: w('They fought on'), onon: w('on and on'), on2: w('on in bitter'), inb: w('in bitter'), bitter: w('bitter anger'),
    no: w('No matter'), matter: w('matter how'), hard: w('hard they'), fought2: w('fought neither'), neither: w('neither side'), side: w('side could'),
    could: w('could break'), brk: w('break the'), other: w('the other Both'), both: w('Both sides'), worn: w('worn out'), out: w('out and still'),
    still: w('still nobody'), nobody: w('nobody was'), winning: w('winning') };
  for (const n of ['down', 'crash', 'line', 'anger', 'worn']) T['v_' + n] = view(n).t;
  T.yb = view('crash').beats.find(b => b.v === 'years').t; T.tb = view('anger').beats.find(b => b.v === 'time').t; T.sb = view('worn').beats.find(b => b.v === 'scale').t;
  T.lv = T.v_line; T.av = T.v_anger; T.wv = T.v_worn;
  // down: the tags on "With the sides chosen", spears up on "chosen", the charge on "the war began"
  T.tagA = T.with + 0.04; T.tagAEnd = T.tagA + 1.72; T.tagB = T.chosen - 0.12; T.tagBEnd = T.tagB + 1.62;
  T.raise = T.chosen + 0.04; T.charge = T.war + 0.04;
  // crash: the front lines smash on "two mountains"; a helmet spins off a Titan's head and lands at the front
  T.smash = T.two - 0.02; T.helm = T.smash + 0.05; T.helmLand = T.helm + 1.0;
  // years (the press): Crius's spear rings on Poseidon's shield, Hera thrusts past him onto Hyperion's shield, Hyperion shoves back
  T.c1 = T.yb + 0.36; T.hera = T.ten + 0.02; T.shove = T.full + 0.06; T.c2 = T.years + 0.04; T.zflash = T.years - 0.2;
  // line: the Titans shove on "They fought on and on" (Zeus's small bolt flashes over the line), the gods shove on "in bitter anger"
  T.tsh = T.they + 0.04; T.zbolt = T.onon + 0.02; T.gsh = T.inb + 0.02;
  // anger: the shields lock on "No matter", Kronos snarls and jabs on "matter how", the Titans growl on "hard"
  T.lock = T.no + 0.12; T.snarl = T.matter + 0.02; T.growl = T.hard + 0.04;
  // time: Kronos's arm drops on "could", Zeus lowers his bolt on "break"
  T.kdrop = T.could; T.zlow = T.brk;
  // worn: arms drop, heads bow, spears grounded on "worn out"; Poseidon steadies Hera on "out"; the scale on "still nobody was winning"
  T.sag = T.worn; T.sigh = T.worn + 0.06; T.sway = T.worn + 0.12; T.steady = T.out + 0.04; T.land = T.worn + 0.05;
  T.scaleIn = T.sb + 0.3; T.creak = T.nobody; T.level = T.winning + 0.06; T.cntOut = T.sb - 0.3; T.glare = T.still + 0.1;
  T.yearsAt = [[T.it + 0.06, 1], [T.full, 2], [T.years + 0.02, 3], [T.they + 0.1, 4], [T.on2, 5], [T.bitter, 6], [T.neither + 0.02, 7], [T.side, 8], [T.could, 9], [T.brk, 10]];
  return (c6tn_t = T);
}
const c6tn_at = h => Math.ceil(h * 12 - 1e-6) / 12;                  // the first twos frame at or after h (sounds sit on the drawn contact)

// ---------- 2. the world ----------
const c6tn_sD = y => 0.42 + (y - 900) * 0.0013;                    // deeper (lower on screen) = nearer = bigger
const c6tn_brow = (flip, v) => (flip ? v : -v);                     // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c6tn_mixP = (a, b, u) => { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.12]; };   // on an arc
const c6tn_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
function c6tn_keys(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease((t - K[i][0]) / (K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; }
function c6tn_aLerp(a, b, u) { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * u; }
// the kit (c6_call / c6_styx), typeof-guarded; the copies at the end of this file stand in when those scenes are not loaded
function c6tn_K() {
  if (c6tn_K.k) return c6tn_K.k;
  const live = typeof c6c_ironTitan === 'function' && typeof c6c_geo === 'function' && typeof c6c_armour === 'function' && typeof c6c_helmet === 'function'
    && typeof c6c_shield === 'function' && typeof c6c_SMALLGOD === 'function' && typeof c6c_warKronos === 'function' && typeof C6C_WAR !== 'undefined';
  const k = live ? { ironTitan: c6c_ironTitan, warKronos: c6c_warKronos, geo: c6c_geo, armour: c6c_armour, helmet: c6c_helmet, shield: c6c_shield, WAR: C6C_WAR, small: c6c_SMALLGOD }
    : { ironTitan: c6tnK_ironTitan, warKronos: c6tnK_warKronos, geo: c6tnK_geo, armour: c6tnK_armour, helmet: c6tnK_helmet, shield: c6tnK_shield, WAR: C6TNK_WAR, small: c6tnK_SMALLGOD };
  k.wings = typeof c6s_wings === 'function' ? c6s_wings : c6tnK_wings;
  return (c6tn_K.k = k);
}

// the line of battle (world x where the two front ranks meet): at the stone for the crash and the press; bulges toward Olympus when the
// Titans shove, bends toward Othrys when the gods shove; jerks left and right round the stone while the years race; back at the stone
function c6tn_Lb(t) {
  const T = c6tn_T();
  return c6tn_keys(t, [[T.t0, 960], [T.smash, 960], [T.shove, 972], [T.shove + 0.4, 958], [T.tsh, 960], [T.tsh + 0.62, 1110], [T.gsh, 1096], [T.gsh + 0.62, 812],
    [T.av, 826], [T.tb, 880], [T.tb + 0.2, 1030], [T.tb + 0.42, 874], [T.tb + 0.66, 1024], [T.tb + 0.9, 892], [T.tb + 1.14, 1000], [T.tb + 1.38, 930], [T.tb + 1.62, 960]]);
}
function c6tn_B(t) {                                                // how much the middle of the line bows ahead of its ends
  const T = c6tn_T();
  return c6tn_keys(t, [[T.tsh, 0], [T.tsh + 0.62, 64], [T.gsh, 56], [T.gsh + 0.62, -66], [T.av, -40], [T.tb, 0], [T.tb + 0.2, 36], [T.tb + 0.42, -34], [T.tb + 0.66, 30], [T.tb + 0.9, -26], [T.tb + 1.14, 16], [T.tb + 1.62, 0]]);
}
function c6tn_Lrow(t, w) { const T = c6tn_T(), tt = twos(t); return c6tn_Lb(t) + c6tn_B(t) * w + (t > T.smash && t < T.sag + 0.3 ? 4 * Math.sin(tt * 6.1 + w * 9) : 0); }
function c6tn_lineV(t, w) { return (c6tn_Lrow(t + 0.06, w) - c6tn_Lrow(t - 0.06, w)) / 0.12; }

// who fights: the Titans LEFT facing right (side -1), the gods RIGHT facing left (side +1). y = depth (feet on the plain), dx = place
// from the line, x0 = where they stand on their slope at the start, w = how much the line's bow moves them, foe = whose shield they hit
const C6TN_CAST = [
  { id: 'iapetus', side: -1, kind: 'iron', key: 'iapetus', y: 930, dx: -112, x0: 300, w: 0.45, foe: 'hades', j: 1 },
  { id: 'coeus', side: -1, kind: 'iron', key: 'coeus', y: 966, dx: -122, x0: 340, w: 0.8, foe: 'demeter', j: 2 },
  { id: 'crius', side: -1, kind: 'iron', key: 'crius', y: 1002, dx: -196, x0: 250, w: 1, foe: 'poseidon', j: 3 },
  { id: 'hyperion', side: -1, kind: 'iron', key: 'hyperion', y: 1040, dx: -122, x0: 380, w: 0.85, foe: 'poseidon', j: 4 },
  { id: 'kronos', side: -1, kind: 'kronos', y: 1012, dx: -312, x0: 520, w: 0.8, j: 5 },
  { id: 'hades', side: 1, kind: 'god', f: o => HADES(o), seed: 104, y: 932, dx: 112, x0: 1560, w: 0.45, foe: 'iapetus', j: 6 },
  { id: 'demeter', side: 1, kind: 'god', f: o => DEMETER(o), seed: 102, y: 968, dx: 124, x0: 1610, w: 0.8, foe: 'coeus', j: 7 },
  { id: 'poseidon', side: 1, kind: 'god', f: o => POSEIDON(o), seed: 105, y: 1042, dx: 126, x0: 1530, w: 0.85, foe: 'hyperion', j: 8 },
  { id: 'hera', side: 1, kind: 'god', f: o => HERA(o), seed: 103, y: 1074, dx: 238, x0: 1650, w: 0.7, foe: 'hyperion', j: 9 },
  { id: 'hestia', side: 1, kind: 'god', f: o => HESTIA(o), seed: 101, y: 948, dx: 336, x0: 1730, w: 0.8, rank: 2, j: 10 },
  { id: 'styx', side: 1, kind: 'god', f: o => STYX(o), seed: 111, y: 992, dx: 364, x0: 1770, w: 0.8, rank: 2, j: 11 },
  { id: 'zeus', side: 1, kind: 'zeus', y: 1020, dx: 446, x0: 1444, w: 0.6, j: 12 },
  { id: 'zeal', side: 1, kind: 'kid', i: 0, hair: '#6a2a18', y: 1004, dx: 384, x0: 1520, w: 0.6, j: 13 },
  { id: 'force', side: 1, kind: 'kid', i: 3, hair: '#202024', hairLong: '#202024', y: 1052, dx: 516, x0: 1580, w: 0.6, j: 14 },
  { id: 'power', side: 1, kind: 'kid', i: 2, hair: '#1a1a1a', y: 968, dx: 540, x0: 1620, w: 0.6, j: 15 },
  { id: 'victory', side: 1, kind: 'kid', i: 1, hair: '#8a5a22', hairLong: '#8a5a22', y: 1000, dx: 236, x0: 1500, w: 0.7, fly: 1, j: 16 },
];
// the hosts behind them, in the dust: the Titans' iron ranks and the small gods who came to Olympus (no names, no faces in focus)
const C6TN_HOST = (() => { const a = []; for (const side of [-1, 1]) for (let k = 0; k < 12; k++)
  a.push({ id: `host${side}_${k}`, host: 1, side, k, kind: side < 0 ? 'ironHost' : 'smallHost', i: [1, 2, 3, 4][k % 4], sg: [2, 3, 0, 5, 1, 4][k % 6], y: 896 + (k % 3) * 8,
    dx: side * (206 + k * 47 + 16 * rnd(k * 7 + side * 3)), w: 0.5, j: 40 + k + (side > 0 ? 20 : 0) }); return a; })();
C6TN_HOST.forEach(m => { m.x0 = m.side < 0 ? 236 - m.k * 18 : 1690 + m.k * 18; });   // packed on their slopes at the start, every one inside the wide
const C6TN_ALL = [...C6TN_HOST, ...C6TN_CAST].sort((a, b) => a.y - b.y);
const C6TN_BY = {}; C6TN_ALL.forEach(m => { C6TN_BY[m.id] = m; });
const C6TN_BARE = 'host-1_0';                                        // the Titan whose helmet is knocked off in the crash (he is fine)
function c6tn_s(m) { const s = m.host ? 0.37 + (m.y - 896) * 0.0015 : c6tn_sD(m.y); return m.kind === 'kid' ? s * 0.56 : m.kind === 'kronos' ? s * 0.9 : s; }
function c6tn_sE(m) { return c6tn_s(m) * (m.kind === 'iron' ? c6tn_K().WAR[m.key].k : 1); }   // the scale god() really draws at

// where each one is at t: marching slowly down the slope, the charge, then held at the line (+ the crash's recoil, the press, the lock)
function c6tn_arrive(m) { const T = c6tn_T(); if (m.host) return T.smash + 0.35 + 0.5 * rnd(m.k * 3 + m.side * 5); if (m.id === 'zeus') return T.smash + 0.5;
  if (m.id === 'kronos') return T.smash + 0.4; if (m.rank === 2 || m.kind === 'kid') return T.smash + 0.28 + 0.06 * (m.i || 0); return T.smash; }
function c6tn_home(m, t) { return c6tn_Lrow(t, m.w) + m.dx + (m.host ? 5 * Math.sin(twos(t) * 1.4 + m.k) : 0); }
function c6tn_pre(m, t) { const T = c6tn_T(); return m.x0 - m.side * 24 * clamp(t - T.t0, 0, T.charge - T.t0); }
function c6tn_lockK(t) { const T = c6tn_T(); return ease((t - T.lock + 0.12) / 0.12) * (1 - ease((t - T.tb - 0.15) / 0.4)); }
function c6tn_x(m, t) {
  const T = c6tn_T(), ta = c6tn_arrive(m);
  if (t < T.charge) return c6tn_pre(m, t);
  if (t < ta) { const u = clamp((t - T.charge) / (ta - T.charge)), a = c6tn_pre(m, T.charge), b = c6tn_home(m, ta);
    const k = m.foe ? (u < 0.2 ? u * u / 0.4 : 0.1 + (u - 0.2) * 1.125) : easeOut(u); return lerp(a, b, k); }
  let x = c6tn_home(m, t);
  if (m.foe) x += m.side * 20 * c6tn_pulse(t, T.smash, 0.42);                                        // the recoil of the crash
  if (m.id === 'poseidon') { x += 9 * c6tn_pulse(t, c6tn_at(T.c1), 0.32) + 7 * c6tn_pulse(t, c6tn_at(T.c2), 0.3) + 16 * c6tn_pulse(t, c6tn_at(T.shove), 0.45);   // rocked back by the hits
    const lk = c6tn_lockK(t); if (lk > 0) { const xh = c6tn_x(C6TN_BY.hyperion, t), sH = c6tn_sE(C6TN_BY.hyperion), sP = c6tn_s(m);
      const lockX = xh + (-58 + 0.98 * 150 - 6) * sH + (58 + 0.98 * 150) * sP + 62 * sH + 60 * sP - 10 - 46 * (1 - ease((t - T.av) / Math.max(0.01, T.lock - T.av)));
      x = lerp(x, lockX, lk); } }
  if (m.id === 'hyperion') { x += 14 * c6tn_pulse(t, c6tn_at(T.shove) - 0.12, 0.5);
    if (t > T.av - 0.01 && t < T.tb + 0.5) x += (3 * Math.sin(twos(t) * 37) - 20 * (1 - ease((t - T.av) / Math.max(0.01, T.lock - T.av)))) * c6tn_lockK(t + 0.2); }
  if (m.id === 'victory') x += 66 * ease((t - T.land) / 0.7);                                         // she hovers over Hera, then lands beside her
  if (m.id === 'hera') x += 18 * c6tn_pulse(t, T.sway, 0.7) * (1 - 0.5 * ease((t - T.steady) / 0.3));   // she sways when the war stops
  return x;
}
function c6tn_lift(m, t) {                                          // Victory hovers over the gods' line; she lands when they are worn out
  if (!m.fly) return 0; const T = c6tn_T(), tt = twos(t);
  const up = (t < T.charge ? 150 : 200) + 9 * Math.sin(tt * 3.1);
  return up * (1 - easeOut((t - T.land) / 0.7));
}
function c6tn_speed(m, t) { return Math.abs(c6tn_x(m, t + 0.04) - c6tn_x(m, t - 0.04)) / 0.08; }

// a jab: 0 (cocked) .. 1 (the tip on the shield); each fighter his own rhythm. hits: scripted contacts at the given times
function c6tn_jab(t, m, slow = 0) { const per = (0.95 + 0.4 * rnd(m.j * 1.3)) * (1 + slow), x = ((twos(t) + rnd(m.j * 2.1) * per) / per) % 1;
  return x < 0.2 ? ease(x / 0.2) : x < 0.3 ? 1 : x < 0.75 ? 1 - ease((x - 0.3) / 0.45) : 0; }
function c6tn_hits(t, list, up = 0.16, hold = 0.12, back = 0.45) { const tt = twos(t); let v = 0;
  for (const h0 of list) { const h = c6tn_at(h0), d = tt - h; if (d > -up && d < 0) v = Math.max(v, ease((d + up) / up)); else if (d >= 0 && d < hold) v = 1; else if (d >= hold && d < hold + back) v = Math.max(v, 1 - ease((d - hold) / back)); }
  return v; }

// where god() puts a hand for pose p (breathing ignored: ~1 px)
function c6tn_hand(x, y, s, side, p, t, walk = 0) {
  const tt = twos(t), bob = walk ? Math.abs(Math.sin(tt * walk * Math.PI)) * 9 * s : 0, L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s, [px, py] = poseOf(p);
  let tx = sx + side * px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy);
  if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  return [tx, ty - bob];
}
function c6tn_armTo(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const C6TN_SH = { T: [-0.8, -0.02], G: [0.8, -0.02] };                // the shield arm brought forward
const C6TN_CK = { T: [0.32, -0.8], G: [-0.1, 0.18] }, C6TN_EX = { T: [0.9, -0.42], G: [-0.94, 0.1] };   // the spear arm cocked / thrust (the gods' spear arm is their back arm: held low, so the shaft passes below their faces)

// ---- every one's state at t: place, pose, face, weapon ----
function c6tn_state(m, t) {
  const T = c6tn_T(), tt = twos(t), side = m.side, flip = side > 0, fwd = -side, x = c6tn_x(m, t), lift = c6tn_lift(m, t);
  const yG = m.y + (FIELD_SLOPE_Y(x) - FIELD_PLAIN), s = c6tn_s(m), sE = c6tn_sE(m), sp = c6tn_speed(m, t), ta = c6tn_arrive(m);
  const run = t >= T.charge && t < ta, walk = lift > 2 ? 0 : sp > 14 ? Math.min(3.4, sp / (70 * s)) : 0;
  const wk = ease((t - T.sag) / 0.55), tired = ease((t - T.wv) / 0.6), K = flip ? 'G' : 'T';
  const lv = t > ta ? c6tn_lineV(t, m.w) : 0, push = clamp(lv * fwd / 320, -1, 1);   // > 0: this side shoves forward; < 0: driven back
  const st = { m, x, yG, y: yG - lift, s, sE, flip, walk, lift, tilt: 0, look: fwd * 0.4, lookUp: 0, brow: c6tn_brow(flip, 0.75), mouth: 'frown', eyes: 'open', acc: undefined,
    L: 'rest', R: 'rest', spear: null, shield: m.kind !== 'zeus' && m.kind !== 'kronos' && m.kind !== 'kid' && m.kind !== 'smallHost', dim: m.host ? 0.42 : 0, j: 0 };
  const strain = t > T.av && t < T.tb + 0.3;
  // --- before the charge: on the slope, spears up; on "chosen" spears and shields lift; faces set hard
  if (t < T.charge) {
    const up = ease((t - T.raise) / 0.35);
    st.R = flip ? c6tn_mixP([-0.05, -0.45], [-0.1, -0.85], up) : c6tn_mixP([0.4, -0.45], [0.42, -0.85], up); st.L = flip ? c6tn_mixP('rest', [0.6, -0.1], up) : c6tn_mixP('rest', [-0.55, -0.1], up);
    st.spear = { a: -Math.PI / 2 + fwd * 0.22, tip: 300 * sE, back: 130 * sE };
    st.mouth = t > T.raise ? 'frown' : 'flat'; st.brow = c6tn_brow(flip, lerp(0.4, 0.85, up));
  } else if (run) {                                                  // --- the charge: spears levelled, shields forward, a roar
    st.R = C6TN_EX[K]; st.L = C6TN_SH[K]; st.tilt = 0.14;
    st.spear = { a: fwd > 0 ? -0.2 : Math.PI + 0.2, tip: 300 * sE, back: 130 * sE };
    st.mouth = t < T.charge + 1.0 || t > ta - 0.35 ? 'yell' : 'frown'; st.brow = c6tn_brow(flip, 1);
  } else {                                                           // --- the fight
    const slow = tired * 1.2, j = m.foe ? c6tn_jab(t, m, slow) : c6tn_jab(t, m, slow);
    st.j = j; st.R = c6tn_mixP(C6TN_CK[K], C6TN_EX[K], j); st.L = C6TN_SH[K];
    st.spear = { foe: m.foe, tip: 0, back: 110 * sE };
    st.mouth = j > 0.7 ? 'yell' : 'frown'; st.brow = c6tn_brow(flip, 0.9);
    if (push > 0.22) { st.tilt = 0.16 * push; st.mouth = 'yell'; }
    if (push < -0.22) { st.tilt = -0.08; st.brow = c6tn_brow(flip, -0.55); st.mouth = 'O'; st.eyes = 'big'; }
    if (strain) { st.eyes = 'half'; st.acc = m.foe ? 'sweat' : undefined; }
    if (t > T.tb + 0.6) { st.eyes = 'half'; st.brow = c6tn_brow(flip, 0.5); }
    if (!m.foe) {                                                    // the ranks behind: spears jabbing over the front, or held high
      st.R = flip ? c6tn_mixP([-0.2, -0.85], [-0.6, -0.75], j) : c6tn_mixP([0.35, -0.8], [0.5, -0.95], j);
      st.L = m.host ? (flip ? 'rest' : [-0.45, 0.25]) : C6TN_SH[K];
      st.spear = { a: -Math.PI / 2 + fwd * (0.3 + 0.12 * j), tip: 290 * sE, back: 120 * sE };   // held high, jabbing over the front rank (never across a face)
      st.mouth = j > 0.75 && !m.host ? 'yell' : 'frown';
    }
  }
  // --- the press (years): scripted thrusts and the shove; Poseidon braced behind his shield
  if (t > T.yb - 0.3 && t < T.lv + 0.2) {
    if (m.id === 'crius') { st.j = c6tn_hits(t, [T.c1, T.c2]); st.R = c6tn_mixP(C6TN_CK.T, C6TN_EX.T, st.j); st.mouth = st.j > 0.6 ? 'yell' : 'frown'; }
    if (m.id === 'hera') { st.j = Math.max(c6tn_hits(t, [T.hera]), 0.25 * c6tn_jab(t, m)); st.R = c6tn_mixP(C6TN_CK.G, [-0.98, 0.12], st.j); st.mouth = st.j > 0.6 ? 'yell' : 'frown'; st.tilt = 0.12 * st.j; }
    if (m.id === 'hyperion') { const sv = c6tn_hits(t, [T.shove], 0.14, 0.14, 0.4); st.j = 0.3; st.R = c6tn_mixP(C6TN_CK.T, C6TN_EX.T, 0.3);
      st.L = c6tn_mixP(C6TN_SH.T, [-1.0, -0.12], sv); st.tilt = 0.2 * sv; if (sv > 0.3 || c6tn_hits(t, [T.hera]) > 0.6) st.mouth = 'yell'; }
    if (m.id === 'poseidon') { const hit = Math.max(c6tn_hits(t, [T.c1, T.c2], 0.05, 0.12, 0.3), c6tn_hits(t, [T.shove], 0.05, 0.16, 0.35));
      st.j = 0.15 * c6tn_jab(t, m); st.R = c6tn_mixP(C6TN_CK.G, C6TN_EX.G, st.j); st.L = c6tn_mixP(C6TN_SH.G, [0.92, -0.25], 0.6); st.brow = c6tn_brow(true, 1);
      st.mouth = hit > 0.3 ? 'O' : 'frown'; st.eyes = hit > 0.3 ? 'closed' : 'half'; st.tilt = -0.1 * hit; }
  }
  // --- the lock (anger): Hyperion and Poseidon shield on shield, straining, spears held high
  if ((m.id === 'hyperion' || m.id === 'poseidon') && c6tn_lockK(t) > 0) {
    const lk = c6tn_lockK(t), tr = (rnd(Math.floor(tt * 12) * 3.1 + m.j) - 0.5) * 0.04;
    st.L = c6tn_mixP(st.L, flip ? [0.98 + tr, -0.08] : [-0.98 + tr, -0.08], lk); st.R = c6tn_mixP(st.R, flip ? [-0.05, -0.9] : [0.25, -0.9], lk);
    st.spear = { a: -Math.PI / 2 + fwd * 0.35, tip: 290 * sE, back: 120 * sE, blend: lk };
    st.tilt = lerp(st.tilt, 0.2, lk); st.eyes = 'half'; st.brow = c6tn_brow(flip, 1); st.acc = t > T.growl - 0.4 ? 'sweat' : undefined;
    st.mouth = (m.id === 'hyperion' && t > T.growl && t < T.growl + 0.8) || (t > T.lock && t < T.lock + 0.3) ? 'yell' : 'frown';
  }
  // --- the leaders, the children, the host
  if (m.kind === 'kronos') c6tn_kronosAct(st, t);
  if (m.kind === 'zeus') c6tn_zeusAct(st, t);
  if (m.kind === 'kid') c6tn_kidAct(st, t);
  if (m.id === C6TN_BARE && t > T.helm && t < T.helm + 0.9) { const u = (t - T.helm) / 0.9; st.L = c6tn_mixP(st.L, 'head', c6tn_pulse(u, 0, 1) * 1.4); st.tilt = -0.18 * c6tn_pulse(u, 0, 1); st.eyes = 'big'; }
  // --- worn out: spears grounded and leant on, shields down, heads bowed, panting
  if (wk > 0 && m.kind !== 'kronos' && m.kind !== 'zeus' && m.kind !== 'kid') {
    const hx = st.x + 46 * sE, hy = st.y - 252 * sE, R2 = c6tn_armTo(st.x, st.y, sE, 1, hx, hy);
    st.R = c6tn_mixP(st.R, R2, wk); st.L = c6tn_mixP(st.L, 'rest', wk); st.tilt = lerp(st.tilt, m.host ? 0.24 : 0.3, wk);
    if (st.spear) st.spear = { ...st.spear, worn: wk };
    if (wk > 0.4) { st.eyes = (tt * 1.7 + m.j * 0.37) % 1 < 0.3 ? 'closed' : 'half'; st.mouth = (tt * 2.2 + m.j * 0.21) % 1 < 0.5 ? 'O' : 'flat'; st.brow = c6tn_brow(flip, -0.35); st.acc = m.foe ? 'sweat' : undefined; }
  }
  if (m.id === 'hera' && wk > 0) { st.tilt = lerp(st.tilt, -0.06 + 0.18 * c6tn_pulse(t, T.sway, 0.7), wk); }
  if (m.id === 'poseidon' && t > T.steady - 0.3) {                    // his hand to Hera's shoulder
    const h = c6tn_state(C6TN_BY.hera, t), hs = h.s, tx = h.x - 46 * hs, ty = h.y - 276 * hs, u = ease((t - T.steady + 0.3) / 0.32);
    st.R = c6tn_mixP(st.R, c6tn_armTo(st.x, st.y, st.sE, 1, tx, ty), u); st.look = 0.6; st.steadyU = u; st.brow = c6tn_brow(true, -0.4);
  }
  if (t > T.glare && (m.kind === 'iron' || m.kind === 'god') && !m.host) st.lookUp = 0.1;
  return st;
}
function c6tn_kronosAct(st, t) {                                     // Kronos behind his line: points, roars, commands; snarls and jabs; tired glare
  const T = c6tn_T(), tt = twos(t), wk = ease((t - T.sag) / 0.55);
  st.shield = false; st.spear = null; st.brow = c6tn_brow(false, 1); st.eyes = 'half'; st.look = 0.6;
  if (t < T.charge) { st.R = poseAt(t, [[0, 'rest'], [T.chosen - 0.1, 'point']], 0.35); st.mouth = t > T.chosen ? 'frown' : 'flat'; }
  else if (t < c6tn_arrive(st.m)) { st.R = [0.45, -0.85]; st.mouth = 'yell'; }
  else {
    const c = (tt * 0.8 + 0.3) % 1; st.R = c < 0.5 ? c6tn_mixP('fist', 'point', ease(c / 0.18)) : c6tn_mixP('point', 'fist', ease((c - 0.5) / 0.2)); st.mouth = c < 0.3 ? 'yell' : 'frown';
    if (t > T.snarl - 0.15 && t < T.kdrop) { const u = ease((t - T.snarl + 0.15) / 0.15); st.R = c6tn_mixP('fist', [1.0, -0.22], u * (1 - 0.25 * c6tn_pulse(t, T.snarl + 0.4, 0.5))); st.mouth = t < T.fought2 + 0.2 ? 'yell' : 'frown'; st.tilt = 0.12; }
    if (t >= T.kdrop) { st.R = c6tn_mixP([1.0, -0.22], [0.25, 0.7], ease((t - T.kdrop) / 0.45)); st.mouth = 'frown'; st.brow = c6tn_brow(false, 0.6); }
  }
  st.L = t < T.charge ? 'rest' : 'fist';
  if (wk > 0) { st.L = c6tn_mixP(st.L, 'rest', wk); st.R = c6tn_mixP(st.R, 'rest', wk); st.tilt = 0.1 * wk; st.mouth = (tt * 2 + 0.4) % 1 < 0.5 ? 'O' : 'frown'; st.acc = 'sweat'; }
  if (t > T.glare) { st.mouth = 'frown'; st.brow = c6tn_brow(false, 0.8); st.tilt = 0.04; }
}
function c6tn_zeusAct(st, t) {                                       // Zeus at the back right, his bolt in his RIGHT hand in every frame
  const T = c6tn_T(), tt = twos(t), wk = ease((t - T.sag) / 0.55);
  st.shield = false; st.spear = null; st.brow = c6tn_brow(true, 0.85); st.look = -0.4;
  const UP = [0.3, -0.95], THROW = [-0.5, -0.9], LOW = [0.26, 0.3], HANG = [0.1, 0.96];
  st.R = UP; st.boltRot = -0.12; st.flare = 0.45 + 0.1 * Math.sin(tt * 9);
  if (t < T.charge) { st.L = poseAt(t, [[0, 'rest'], [T.chosen - 0.05, 'point']], 0.35); st.flare = 0.75 + 0.2 * Math.sin(tt * 11); st.mouth = 'frown'; }
  else { st.L = 'fist'; st.mouth = t < T.charge + 0.9 ? 'yell' : 'frown'; }
  if (t > T.zflash - 0.25 && t < T.zflash + 0.6) { st.flare = Math.max(st.flare, 1 - 0.6 * ease((t - T.zflash) / 0.6)); st.R = c6tn_mixP(UP, [0.1, -1.0], c6tn_pulse(t, T.zflash - 0.25, 0.85)); st.mouth = 'yell'; }
  if (t > T.zbolt - 0.25 && t < T.zbolt + 0.8) { const a = ease((t - T.zbolt + 0.25) / 0.25), b = ease((t - T.zbolt - 0.25) / 0.5);
    st.R = c6tn_mixP(c6tn_mixP(UP, THROW, a), UP, b); st.boltRot = lerp(-0.12, -0.95, a * (1 - b)); st.flare = 1; st.mouth = 'yell'; st.tilt = 0.12 * a * (1 - b); }
  if (t > T.av && t < T.tb + 0.4) st.eyes = 'half';
  if (t >= T.zlow) { const u = ease((t - T.zlow) / 0.5); st.R = c6tn_mixP(UP, LOW, u); st.boltRot = lerp(-0.12, -0.3, u); st.flare = lerp(st.flare, 0.22, u);
    st.brow = c6tn_brow(true, lerp(0.85, -0.45, u)); st.eyes = 'half'; st.mouth = 'flat'; st.tilt = 0.06 * u; }
  if (wk > 0) { st.R = c6tn_mixP(LOW, HANG, wk); st.boltRot = lerp(-0.3, Math.PI + 0.35, wk); st.flare = 0.15; st.L = c6tn_mixP('fist', 'rest', wk); st.tilt = 0.14 * wk;
    st.acc = 'sweat'; st.mouth = (tt * 2.1) % 1 < 0.5 ? 'O' : 'flat'; st.eyes = 'half'; st.brow = c6tn_brow(true, -0.5); }
  if (t > T.glare) { st.mouth = 'frown'; st.brow = c6tn_brow(true, 0.6); st.tilt = 0.05; st.look = -0.6; }
}
function c6tn_kidAct(st, t) {                                        // Styx's children beside Zeus: Zeal jabs, Force punches, Power shields, Victory hovers
  const T = c6tn_T(), tt = twos(t), m = st.m, wk = ease((t - T.sag) / 0.55), j = c6tn_jab(t, m, ease((t - T.wv) / 0.6));
  st.shield = m.id === 'power'; st.spear = null; st.brow = c6tn_brow(true, m.id === 'force' ? 1 : 0.7);
  const fight = t > c6tn_arrive(m);
  if (m.id === 'zeal') { st.R = fight ? c6tn_mixP([-0.2, -0.85], [-0.75, -0.7], j) : [-0.2, -0.85]; st.L = 'fist'; st.spear = { a: Math.PI + 0.55 - 0.2 * j, tip: 210 * st.s, back: 90 * st.s }; st.mouth = j > 0.6 ? 'yell' : 'frown'; }
  if (m.id === 'force') { st.L = fight ? c6tn_mixP('fist', [0.95, -0.25], j) : 'fist'; st.R = 'fist'; st.mouth = j > 0.6 ? 'yell' : 'frown'; }
  if (m.id === 'power') { st.L = [0.35, -1.0]; st.R = 'fist'; st.mouth = 'frown'; st.brow = c6tn_brow(true, 0.6); }
  if (m.id === 'victory') { st.L = fight ? 'point' : 'cheer'; st.R = 'cheer'; st.mouth = t > T.charge && t < T.charge + 0.9 ? 'yell' : 'frown'; st.lookUp = -0.3; }
  if (wk > 0) { st.L = c6tn_mixP(st.L, 'rest', wk); st.R = c6tn_mixP(st.R, 'rest', wk); st.tilt = 0.2 * wk; st.mouth = (tt * 2.3 + m.i * 0.3) % 1 < 0.5 ? 'O' : 'flat'; st.eyes = 'half'; st.brow = c6tn_brow(true, -0.4);
    if (st.spear) st.spear = { ...st.spear, worn: wk }; }
}

// ---- drawing ----
function c6tn_tone(c, dim) { return dim > 0 ? mixHex(c, '#0b0b14', dim) : c; }
// a spear held at (hx, hy): blade point at angle a, tip px from the hand, butt back px behind it
function c6tn_spear(hx, hy, a, tip, back, s, dim, bronze) {
  const ux = Math.cos(a), uy = Math.sin(a), tx = hx + ux * tip, ty = hy + uy * tip, bx = hx - ux * back, by = hy - uy * back, nx = tx - ux * 40 * s, ny = ty - uy * 40 * s;
  line(bx, by, nx, ny, 10 * s, c6tn_tone('#2a1c12', dim)); line(bx, by, nx, ny, 6.5 * s, c6tn_tone('#5a3e24', dim));
  c6tn_blade(tx, ty, ux, uy, s, dim, bronze);
  return [tx, ty];
}
function c6tn_blade(tx, ty, ux, uy, s, dim, bronze) {
  const nx = tx - ux * 40 * s, ny = ty - uy * 40 * s, mx = tx - ux * 26 * s, my = ty - uy * 26 * s;
  P([[tx, ty], [mx - uy * 11 * s, my + ux * 11 * s], [nx, ny], [mx + uy * 11 * s, my - ux * 11 * s]]); X.fillStyle = c6tn_tone(bronze ? '#c8a050' : '#8a8a9c', dim); X.fill();
  X.lineWidth = 3 * s; X.strokeStyle = c6tn_tone(bronze ? '#5a4422' : '#16161e', dim); X.stroke();
}
function c6tn_fist(hx, hy, s, skin, dim) { const sk = c6tn_tone(skin, dim); circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(hx - 9 * s, hy - 4 * s, hx + 9 * s, hy - 4 * s, 2.5 * s, shade(sk, 0.55)); }
// the bronze shield of a god, with a dent once the years have worn it
function c6tn_gshield(x, y, s, dim, dent) { SHIELD(x, y, s, 0); if (dim > 0) { circ(x, y, 63 * s); X.fillStyle = `rgba(11,11,20,${dim * 0.9})`; X.fill(); }
  if (dent > 0) { X.save(); X.globalAlpha = dent; line(x - 30 * s, y - 22 * s, x - 12 * s, y - 8 * s, 4 * s, '#6a4a1a'); line(x + 18 * s, y + 14 * s, x + 32 * s, y + 26 * s, 4 * s, '#6a4a1a'); X.restore(); } }
// where each one's shield sits (world), from the arm pose
function c6tn_shieldC(st, t) {
  const sE = st.sE, lh = c6tn_hand(st.x, st.y, sE, -1, st.L, t, st.walk);
  return st.m.kind === 'iron' || st.m.kind === 'ironHost' ? { x: lh[0] - 6 * sE, y: lh[1] - 10 * sE, r: 62 * sE } : st.m.id === 'power' ? { x: lh[0], y: lh[1] - 30 * sE, r: 60 * sE } : { x: lh[0], y: lh[1] - 8 * sE, r: 60 * sE };
}
// the long shadow each body throws as the sun races (and none at night)
function c6tn_longShadow(st, sun) {
  if (sun.night > 0.9) return; const off = clamp((st.x - sun.x) * 0.14, -110, 110) * st.s / 0.55, a = 0.16 * (1 - sun.night);
  X.save(); X.globalAlpha = a; ell(st.x + off * 0.55, st.yG + 3, 66 * st.s + Math.abs(off) * 0.5, 10 * st.s); X.fillStyle = '#2a2418'; X.fill(); X.restore();
}
function c6tn_draw(st, t, ctx) {
  const m = st.m, s = st.s, sE = st.sE, dim = st.dim, o = { t, x: st.x, y: st.y, s, flip: st.flip, L: st.L, R: st.R, walk: st.walk, tilt: st.tilt, look: st.look, lookUp: st.lookUp,
    brow: st.brow, mouth: st.mouth, eyes: st.eyes, acc: st.acc, dim }, Kt = c6tn_K();
  c6tn_longShadow(st, ctx.sun);
  let g;
  if (m.kind === 'iron') g = Kt.ironTitan(m.key, { ...o, spear: false, shield: true });
  else if (m.kind === 'kronos') g = Kt.warKronos(o);
  else if (m.kind === 'ironHost') {
    const seed = 40 + m.i, geo = Kt.geo({ ...o, seed }, seed);
    g = TITAN(m.i, { beardLow: 1, ...o, seed, robe: undefined, tunic: TITANS[m.i].robe, belt: undefined });
    Kt.armour(geo, TITANS[m.i].robe, '#e0b48c', dim);
    if (!(m.id === C6TN_BARE && t > T_helmOff())) Kt.helmet(t, g.head, g.R, s, { crest: 'none' }, false, st.tilt, dim);
    g.hands = [geo.arms[0].H, geo.arms[1].H];
    Kt.shield(g.hands[0][0] - 6 * s, g.hands[0][1] - 10 * s, s, { sign: 'none', signCol: '#7a7a8e' }, dim, -0.12);
  }
  else if (m.kind === 'smallHost') g = Kt.small(m.sg, { ...o, staff: false });
  else if (m.kind === 'zeus') {
    g = ZEUS({ ...o, glow: st.flare > 0.6 ? `rgba(255,244,170,${0.4 * st.flare})` : undefined });
    const [hx, hy] = g.hands[1], rot = st.boltRot; BOLT(t, hx, hy + 2 * s, s * 1.15, rot, { flare: st.flare }); c6tn_fist(hx, hy, s, '#e8c09a', 0);
    g.boltTip = [hx + Math.sin(rot) * 150 * s * 1.15, hy - Math.cos(rot) * 150 * s * 1.15];
  }
  else if (m.kind === 'kid') {
    if (m.id === 'victory') { const sp = st.lift > 2 ? 0.85 : lerp(0.85, 0.05, ease((t - c6tn_T().land) / 0.6)), fl = st.lift > 2 ? Math.max(0, Math.sin(twos(t) * 16)) * 0.7 : -0.6 * ease((t - c6tn_T().land) / 0.6);
      Kt.wings(st.x, st.y - 290 * s + 10 * s, s, sp, fl, true); }
    g = STYXCHILD(m.i, { ...o, hair: m.hair, hairLong: m.hairLong, seed: 112 + m.i });
    if (st.lift > 2) { ell(st.x, st.yG + 4, 26 * s / 0.3 * (1 - clamp(st.lift / 220) * 0.5), 4); X.fillStyle = 'rgba(0,0,0,.14)'; X.fill(); }
  }
  else g = m.f({ ...o, seed: m.seed });
  // the spear (through the right hand) and the shield (on the left)
  const rh = g.hands[1], lh = g.hands[0], bronze = m.side > 0;
  if (st.spear) {
    const sp = st.spear; let a = sp.a, tip = sp.tip, back = sp.back;
    if (sp.foe) { const f = ctx.shields[sp.foe]; if (f) { const dx = rh[0] - f.x, dy = rh[1] - f.y, dd = Math.hypot(dx, dy) || 1, k = ctx.focus && ctx.focus.includes(m.id) ? 0.5 : 0.9;
      const px = f.x + dx / dd * f.r * k, py = f.y + dy / dd * f.r * k, D = Math.hypot(px - rh[0], py - rh[1]); a = Math.atan2(py - rh[1], px - rh[0]); tip = D * lerp(0.62, 1, st.j);
      if (st.j > 0.92 && ctx.focus && ctx.focus.includes(m.id)) ctx.tips.push({ x: px, y: py, ux: Math.cos(a), uy: Math.sin(a), s: sE, dim, bronze }); } }
    if (sp.blend != null && sp.blend < 1 && sp.foe == null) { /* a lock blend from the fight angle: keep the given angle */ }
    if (sp.worn > 0) { const up = -Math.PI / 2 + (m.side < 0 ? 0.04 : -0.04), backW = Math.max(20, (st.yG - rh[1])) ; a = c6tn_aLerp(a, up, sp.worn); tip = lerp(tip, 300 * sE - (st.yG - rh[1]) * 0.15, sp.worn); back = lerp(back, backW, sp.worn); }
    c6tn_spear(rh[0], rh[1], a, tip, back, sE, dim, bronze);
    c6tn_fist(rh[0], rh[1], sE, m.kind === 'iron' || m.kind === 'ironHost' ? '#e0b48c' : m.kind === 'kid' ? '#d8b8a0' : m.id === 'poseidon' ? '#d8b090' : m.id === 'hades' ? '#c8b8a8' : m.id === 'styx' ? '#c8d0d8' : m.kind === 'smallHost' ? '#d4a47c' : '#e8c09a', dim);
  }
  if (st.shield && m.kind !== 'iron' && m.kind !== 'ironHost') { const c = c6tn_shieldC(st, t); c6tn_gshield(c.x, c.y, sE, dim, clamp((ctx.years - 3) / 6) * (m.host ? 0 : 1)); }
  g.st = st; return g;
}
let C6TN_HELM_T = 0; function T_helmOff() { return C6TN_HELM_T || (C6TN_HELM_T = c6tn_T().helm); }

// ---- life on the plain ----
// day and night racing: the phase of the day (0..0.6 sun, 0.6..1 night), integrated from a speed that rises with the years
function c6tn_integ(K, t) { let s = 0; for (let i = 0; i < K.length - 1; i++) { const [a, va] = K[i], [b, vb] = K[i + 1]; if (t <= a) break; const e = Math.min(t, b), u = e - a, ve = va + (vb - va) * (u / (b - a)); s += (va + ve) / 2 * u; } return s; }
let c6tn_dayK = null;
function c6tn_dayP(t) {
  const T = c6tn_T(), P0 = 0.24, END = 0.47;
  if (!c6tn_dayK) { const K = [[T.lv, 0], [T.lv + 0.3, 1.15], [T.tb, 1.15], [T.tb + 0.25, 2.6], [T.wv - 0.15, 2.6]], I = c6tn_integ(K, T.wv - 0.15);
    let D = 2 * ((((END - P0 - I) % 1) + 1) % 1) / 2.6; if (D < 0.3) D += 2 / 2.6; c6tn_dayK = [...K, [T.wv - 0.15 + D, 0]]; }
  return P0 + c6tn_integ(c6tn_dayK, t);
}
function c6tn_sun(p) {
  const q = ((p % 1) + 1) % 1, day = q < 0.6, u = day ? q / 0.6 : (q - 0.6) / 0.4;
  const night = q < 0.585 ? 0 : q < 0.65 ? ease((q - 0.585) / 0.065) : q < 0.955 ? 1 : 1 - ease((q - 0.955) / 0.045);
  return { day, u, x: lerp(2000, -100, u), y: 650 - 280 * Math.sin(Math.PI * u), night, warm: day ? clamp((u - 0.62) / 0.3) * (1 - clamp((u - 0.97) / 0.03)) : 0 };
}
function c6tn_sky(t, p, o) {                                         // in the sky behind the mountains: night, stars, the racing sun and moon, the scale
  const sun = c6tn_sun(p), v = Math.abs(c6tn_dayP(t + 0.02) - c6tn_dayP(t - 0.02)) / 0.04;
  layer(0.1, () => {
    if (sun.night > 0) { X.save(); X.globalAlpha = sun.night * 0.9; const g = X.createLinearGradient(0, -100, 0, 900); g.addColorStop(0, '#0c1230'); g.addColorStop(1, '#2a3260'); X.fillStyle = g; X.fillRect(-800, -400, 3600, 1400);
      X.fillStyle = '#f4f2e0'; for (let i = 0; i < 70; i++) { circ(-300 + rnd(i * 3.3) * 2600, -60 + rnd(i * 7.1) * 640, 1.4 + 1.8 * rnd(i)); X.fill(); } X.restore(); }
    const disc = (x, y, r, col, a) => { circ(x, y, r); X.fillStyle = col; X.globalAlpha = a; X.fill(); X.globalAlpha = 1; };
    for (let k = v > 0.3 ? 5 : 0; k >= 0; k--) {                    // the disc and, while racing, a trail of fading discs behind it
      const pk = p - k * 0.012 * Math.min(1, v), sk = c6tn_sun(pk), a = k ? 0.16 * (1 - k / 6) : 1;
      if (sk.day) { if (!k) { const g = X.createRadialGradient(sk.x, sk.y, 8, sk.x, sk.y, 260); g.addColorStop(0, `rgba(255,244,200,${0.6 * (1 - sk.night)})`); g.addColorStop(1, 'rgba(255,244,200,0)'); X.fillStyle = g; X.fillRect(sk.x - 260, sk.y - 260, 520, 520); }
        disc(sk.x, sk.y, 44, sk.warm > 0.3 ? '#ffd890' : '#fff6d4', a * (1 - sk.night)); }
      else { disc(sk.x, sk.y, 34, '#eef0f6', a * sk.night); if (!k) { circ(sk.x + 12, sk.y - 6, 30); X.fillStyle = `rgba(12,18,48,${0.85 * sk.night})`; X.fill(); } }
    }
  });
  if (o && o.scale) c6tn_scaleWorld(t, o.scale);
}
// broken spears and dented shields piling up at the stone's foot (behind everyone) and lying in front, year by year
const C6TN_LIT = (() => { const a = []; for (let i = 0; i < 26; i++) { const back = i < 16, n = 1 + Math.floor(i * 9 / 26);
  a.push({ back, n, x: back ? 884 + rnd(i * 3.7) * 156 : 560 + rnd(i * 5.3) * 560, y: back ? 860 + rnd(i * 2.9) * 22 : 1060 + rnd(i * 6.1) * 18, a: (rnd(i * 1.7) - 0.5) * 1.6,
    kind: i % 3 === 2 ? 'shield' : 'spear', bronze: rnd(i * 4.4) > 0.5, len: 50 + 40 * rnd(i * 8.1), seed: i }); } return a.filter(o => o.back || o.x < 1120); })();
function c6tn_yearAt(n) { const T = c6tn_T(), e = T.yearsAt.find(([, k]) => k === n); return e ? e[0] : 1e9; }
function c6tn_litter(t, back) {
  for (const L of C6TN_LIT) { if (L.back !== back) continue; const t0 = c6tn_yearAt(L.n) + 0.25 * rnd(L.seed * 3), d = t - t0; if (d < 0) continue;
    const drop = (1 - easeOut(d / 0.22)) * 40, s = back ? 0.5 : 0.62;
    X.save(); X.translate(L.x, L.y - drop); X.rotate(L.kind === 'spear' ? L.a : 0);
    if (L.kind === 'spear') { line(-L.len * s, 0, L.len * s, 0, 9 * s, '#2a1c12'); line(-L.len * s, 0, L.len * s, 0, 6 * s, '#6a4a2a');
      if (L.seed % 2) c6tn_blade(L.len * s + 34 * s, 0, 1, 0, s, 0, L.bronze); else { P([[L.len * s, -5 * s], [L.len * s + 12 * s, -1 * s], [L.len * s + 6 * s, 4 * s]]); X.fillStyle = '#c8a878'; X.fill(); } }   // a head, or the splintered break
    else { ell(0, 0, 44 * s, 14 * s); X.fillStyle = L.bronze ? '#a8823e' : '#4a4a58'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = L.bronze ? '#5a4422' : '#16161e'; X.stroke();
      ell(4 * s, -2 * s, 30 * s, 8 * s); X.lineWidth = 2.5 * s; X.strokeStyle = L.bronze ? '#d8b060' : '#7a7a8e'; X.stroke(); line(-18 * s, -4 * s, -4 * s, 6 * s, 3 * s, L.bronze ? '#5a4422' : '#16161e'); }   // a dented rim
    X.restore(); }
}
// the knocked-off helmet: spins up off the Titan's head, falls, lies at the front
function c6tn_helmet(t) {
  const T = c6tn_T(), d = t - T.helm; if (d < 0) return; const m = C6TN_BY[C6TN_BARE], x0 = c6tn_x(m, T.helm), y0 = m.y - 360 * c6tn_s(m), x1 = 918, y1 = 1066, u = clamp(d / (T.helmLand - T.helm));
  const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - Math.sin(Math.PI * u) * 300, rot = u < 1 ? u * 9 : 0.4, s = c6tn_s(m) * (1 + 0.5 * u);
  X.save(); X.translate(x, y); X.rotate(rot); const R = 58 * s, ink = '#16161e';
  X.beginPath(); X.arc(0, 0, R * 1.08, Math.PI, Math.PI * 2); X.lineTo(R * 1.08, R * 0.2); X.lineTo(-R * 1.08, R * 0.2); X.closePath(); X.fillStyle = '#4a4a58'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();
  rr(-R * 1.12, -R * 0.3, R * 2.24, R * 0.22, R * 0.08); X.fillStyle = '#7a7a8e'; X.fill(); X.stroke();
  X.beginPath(); X.arc(0, 0, R * 0.86, -2.4, -1.7); X.lineWidth = R * 0.1; X.strokeStyle = '#a8a8bc'; X.stroke();
  X.restore();
  if (u < 1) for (let k = 1; k < 4; k++) { const v = Math.max(0, u - k * 0.04); line(lerp(x0, x1, v) - 10, lerp(y0, y1, v) - Math.sin(Math.PI * v) * 300, lerp(x0, x1, v) + 10, lerp(y0, y1, v) - Math.sin(Math.PI * v) * 300, 3, `rgba(255,255,255,${0.4 - k * 0.1})`); }
  const dl = t - T.helmLand; if (dl > 0 && dl < 0.5) for (let k = 0; k < 6; k++) { const a = Math.PI * (1.05 + k * 0.18); circ(x1 + Math.cos(a) * (12 + 70 * dl), y1 + Math.sin(a) * 26 * dl, 7 * (1 - dl / 0.5)); X.fillStyle = 'rgba(210,196,160,.8)'; X.fill(); }
}
// dust: kicked up by the runners, bursting along the line at the crash, rolling at the front while they fight
function c6tn_dust(t, sts) {
  const T = c6tn_T(), tt = twos(t);
  for (const st of sts) { if (st.walk < 1 || st.lift > 2) continue; for (let k = 0; k < 2; k++) { const ph = (tt * 2.2 + rnd(st.m.j * 3 + k)) % 1; ell(st.x - st.m.side * -1 * (20 + ph * 60) * st.s * 2, st.yG - ph * 30 * st.s, (30 + ph * 50) * st.s * 1.6, (10 + ph * 14) * st.s * 1.6);
    X.fillStyle = `rgba(214,198,160,${0.5 * (1 - ph) * (st.m.host ? 0.6 : 1)})`; X.fill(); } }
  const d = t - T.smash;
  if (d > 0 && d < 1.6) for (let k = 0; k < 18; k++) { const a = -Math.PI * (0.08 + 0.84 * rnd(k * 2.3)), v = 180 + 260 * rnd(k * 1.7), y0 = 900 + rnd(k * 4) * 160, x0 = c6tn_Lrow(t, 0.8) + (rnd(k * 5) - 0.5) * 120;
    const px = x0 + Math.cos(a) * v * Math.min(d, 1) * (k % 2 ? 1 : -1), py = y0 + Math.sin(a) * v * Math.min(d, 1) * 0.6; ell(px, py, 40 + 110 * d, 20 + 46 * d); X.fillStyle = `rgba(222,206,168,${0.72 * (1 - d / 1.6)})`; X.fill(); }
  if (t > T.smash && t < T.sag + 0.8) { const L = c6tn_Lb(t), fade = 1 - ease((t - T.sag) / 0.8);
    for (let k = 0; k < 12; k++) { const ph = (tt * 0.8 + rnd(k * 3)) % 1, y = 910 + rnd(k * 7) * 160, x = L + (rnd(k * 5) - 0.5) * 300 + (ph - 0.5) * 70;
      ell(x, y - ph * 50, 40 + ph * 56, 14 + ph * 14); X.fillStyle = `rgba(214,198,160,${0.4 * (1 - ph) * fade})`; X.fill(); } }
}
// sparks where a spear tip rings on a shield
function c6tn_sparks(t, x, y, t0, n = 8, r = 1) { const d = t - t0; if (d < 0 || d > 0.35) return;
  for (let k = 0; k < n; k++) { const a = -Math.PI * rnd(k * 2.1 + t0) - 0.2, v = (220 + 200 * rnd(k + t0)) * r, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 380 * d * d; line(px, py, px - Math.cos(a) * 12 * r, py - Math.sin(a) * 12 * r, 3 * r, '#ffe8a0', 1 - d / 0.35); } }
// flung stones (from the Titans) and spears (from the gods) arcing both ways over the line; they land in the dust behind it
let c6tn_throwList = null;
function c6tn_throws() { if (c6tn_throwList) return c6tn_throwList; const T = c6tn_T(), a = [];
  for (let k = 0, tq = T.lv + 0.1; tq < T.wv - 0.6; k++, tq += 0.32 + 0.22 * rnd(k * 3.3)) a.push({ t0: tq, side: k % 2 ? -1 : 1, k, dur: 0.9 + 0.2 * rnd(k * 1.9) });
  return (c6tn_throwList = a); }
function c6tn_flung(t) {
  for (const f of c6tn_throws()) { const d = t - f.t0; if (d < 0 || d > f.dur + 0.45) continue; const L0 = c6tn_Lb(f.t0);
    const x0 = L0 + f.side * (380 + 160 * rnd(f.k)), y0 = 790, x1 = L0 - f.side * (300 + 300 * rnd(f.k * 2.7)), y1 = 900 + 14 * rnd(f.k), u = clamp(d / f.dur), H = 300 + 120 * rnd(f.k * 5);
    const px = lerp(x0, x1, u), py = lerp(y0, y1, u) - Math.sin(Math.PI * u) * H;
    if (u < 1) { const vx = (x1 - x0), vy = (y1 - y0) - Math.cos(Math.PI * u) * Math.PI * H, a = Math.atan2(vy, vx);
      if (f.side < 0) { X.save(); X.translate(px, py); X.rotate(u * 8); P([[-13, -5], [-6, -12], [8, -10], [13, 2], [5, 11], [-10, 8]]); X.fillStyle = '#7a7266'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#3a342c'; X.stroke(); X.restore(); }
      else { const ux = Math.cos(a), uy = Math.sin(a); line(px - ux * 70, py - uy * 70, px - ux * 14, py - uy * 14, 4, '#5a3e24'); c6tn_blade(px, py, ux, uy, 0.42, 0, true); } }
    else { const e = (d - f.dur) / 0.45; for (let k = 0; k < 5; k++) { const a = Math.PI * (1.1 + k * 0.2); ell(x1 + Math.cos(a) * (10 + 60 * e), y1 + Math.sin(a) * 30 * e, 16 * (1 - e) + 4, 8 * (1 - e) + 2); X.fillStyle = `rgba(210,196,160,${0.7 * (1 - e)})`; X.fill(); } } }
}
// Zeus's lightning: a jagged white arc from his bolt (small: it flashes, it barely moves the line)
function c6tn_streak(t, x0, y0, x1, y1, a, w = 6) {
  if (a <= 0) return; const tt = twos(t); X.save(); X.globalCompositeOperation = 'lighter'; X.lineCap = 'round'; X.lineJoin = 'round';
  const pts = [[x0, y0]]; for (let k = 1; k < 12; k++) { const u = k / 12; pts.push([lerp(x0, x1, u) + (rnd(k * 3 + Math.floor(tt * 24)) - 0.5) * 70, lerp(y0, y1, u) - Math.sin(Math.PI * u) * 90 + (k % 2 ? -1 : 1) * 34 + (rnd(k * 7 + Math.floor(tt * 24)) - 0.5) * 40]); } pts.push([x1, y1]);
  for (const [lw, col] of [[w * 6, `rgba(255,214,90,${0.3 * a})`], [w * 2.2, `rgba(255,236,150,${0.8 * a})`], [w, `rgba(255,255,240,${a})`]]) { X.lineWidth = lw; X.strokeStyle = col; X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke(); }
  X.restore();
}
function c6tn_crackle(t, x, y, a, s) {                              // short white-gold forks jumping off the bolt's tip
  if (a <= 0) return; const f = Math.floor(twos(t) * 12); X.save(); X.globalCompositeOperation = 'lighter'; X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < 4; k++) { const an = -Math.PI / 2 + (rnd(k * 3.1 + f) - 0.5) * 2.4, L = (50 + 60 * rnd(k * 5.7 + f)) * s / 0.6; let px = x, py = y; const pts = [[px, py]];
    for (let q = 1; q <= 4; q++) { px = x + Math.cos(an) * L * q / 4 + (rnd(k * 9 + q + f) - 0.5) * 24 * s; py = y + Math.sin(an) * L * q / 4 + (rnd(k * 7 + q * 3 + f) - 0.5) * 24 * s; pts.push([px, py]); }
    for (const [lw, col] of [[10 * s, `rgba(255,230,120,${0.35 * a})`], [3.5 * s, `rgba(255,252,230,${a})`]]) { X.lineWidth = lw; X.strokeStyle = col; X.beginPath(); pts.forEach(([u, v], i) => i ? X.lineTo(u, v) : X.moveTo(u, v)); X.stroke(); } }
  X.restore(); c6tn_glowAt(x, y, 90 * s / 0.6, 0.6 * a);
}
function c6tn_glowAt(x, y, r, a) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(255,250,214,${a})`); g.addColorStop(1, 'rgba(255,250,214,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }

// the giant bronze scale (a symbol, behind the armies, rising from behind the far hills): one pan over each front line; it swings and
// settles exactly level on "winning". Drawn in the sky layer, so the hills, the clouds and everyone stand in front of it.
function c6tn_scaleWorld(t, sc) {
  const T = c6tn_T(), d = t - T.scaleIn; if (d <= 0) return; const k = Math.min(spring(d * 0.8), 1.08), a = 0.16 * Math.exp(-d * 3.6) * Math.cos(d * 2 * Math.PI / 0.72) * (1 - ease((t - T.level + 0.12) / 0.12));
  layer(0.7, () => {
    const cx = 960, py = 236, half = 330, BR = '#b8873a', DK = '#4a3214', HI = '#e8c070';
    X.save(); X.translate(cx, 800); X.scale(k, k); X.translate(-cx, -800);
    { const g = X.createRadialGradient(cx, py + 120, 20, cx, py + 120, 560); g.addColorStop(0, 'rgba(255,226,150,.38)'); g.addColorStop(1, 'rgba(255,226,150,0)'); X.fillStyle = g; X.fillRect(cx - 600, py - 440, 1200, 1100); }
    { const g = X.createLinearGradient(0, py, 0, 820); g.addColorStop(0, BR); g.addColorStop(0.7, 'rgba(184,135,58,.85)'); g.addColorStop(1, 'rgba(184,135,58,0)'); rr(cx - 14, py, 28, 600, 10); X.fillStyle = g; X.fill(); X.fillStyle = 'rgba(232,192,112,.7)'; X.fillRect(cx - 8, py + 20, 5, 420); }   // the post fades into the dust
    X.save(); X.translate(cx, py); X.rotate(a);
    rr(-half, -10, half * 2, 20, 10); X.fillStyle = BR; X.fill(); X.lineWidth = 6; X.strokeStyle = DK; X.stroke(); X.fillStyle = HI; X.fillRect(-half + 14, -5, half * 2 - 28, 4);
    for (const s2 of [-1, 1]) { circ(s2 * half, 0, 14); X.fillStyle = BR; X.fill(); X.stroke(); }
    P([[0, -14], [-10, -82], [0, -102], [10, -82]]); X.fillStyle = BR; X.fill(); X.stroke(); X.restore();
    circ(cx, py, 20); X.fillStyle = HI; X.fill(); X.lineWidth = 6; X.strokeStyle = DK; X.stroke();
    for (const s2 of [-1, 1]) { const hx = cx + Math.cos(a) * half * s2, hy = py + Math.sin(a) * half * s2 + 6, by = hy + 230;
      for (const dx of [-84, 0, 84]) line(hx, hy, hx + dx, by - 6, 3.5, '#6a5028');
      X.beginPath(); X.ellipse(hx, by, 100, 32, 0, 0, Math.PI); X.closePath(); X.fillStyle = BR; X.fill(); X.lineWidth = 6; X.strokeStyle = DK; X.stroke();
      ell(hx, by, 100, 11); X.fillStyle = '#d8a850'; X.fill(); X.stroke(); }
    const gl = t - T.level; if (gl > 0 && gl < 0.9) { const al = Math.sin(Math.PI * gl / 0.9), gx = cx, gy = py - 102; c6tn_glowAt(gx, gy, 80, al);
      for (let r = 0; r < 4; r++) { const an = r * Math.PI / 2 + gl; line(gx + Math.cos(an) * 12, gy + Math.sin(an) * 12, gx + Math.cos(an) * 50 * al, gy + Math.sin(an) * 50 * al, 4, `rgba(255,250,220,${al})`); } }
    X.restore();
  });
}

// the whole plain with both armies at time t (every view draws this one world). o.focus: ids whose spear tips are drawn on top in contact
function c6tn_world(t, o = {}) {
  const T = c6tn_T(), p = c6tn_dayP(t), sun = c6tn_sun(p), out = { sun };
  const years = (() => { let v = 0; for (const [ts, n] of T.yearsAt) if (t >= ts) v = n; return v; })();
  PLACES.field_day(t, { dust: t > T.smash ? 0.75 : 0.35, lapse: (p - 0.24) * 40, sky: () => c6tn_sky(t, p, { scale: t > T.sb }),
    back: () => { c6tn_litter(t, true); c6tn_flung(t); },   // flung stones and spears land among the far ranks, so they go behind the people
    cast: () => {
      const sts = C6TN_ALL.map(m => c6tn_state(m, t)), ctx = { sun, shields: {}, tips: [], focus: o.focus, years };
      for (const st of sts) if (st.shield) ctx.shields[st.m.id] = c6tn_shieldC(st, t);
      let hazed = false;
      for (const st of sts) {
        if (!hazed && !st.m.host) { hazed = true; const g = X.createLinearGradient(0, 520, 0, 960); g.addColorStop(0, 'rgba(226,214,186,0)'); g.addColorStop(0.55, 'rgba(226,214,186,.34)'); g.addColorStop(1, 'rgba(226,214,186,.16)'); X.fillStyle = g; X.fillRect(-600, 520, 3200, 440); }
        out[st.m.id] = c6tn_draw(st, t, ctx);
      }
      for (const tp of ctx.tips) c6tn_blade(tp.x, tp.y, tp.ux, tp.uy, tp.s, tp.dim, tp.bronze);   // the contact: the blade on the shield's face
      if (out.poseidon && out.hera && out.poseidon.st.steadyU > 0) c6tn_steadyArm(out.poseidon, out.poseidon.st);
      c6tn_dust(t, sts);
      c6tn_litter(t, false); c6tn_helmet(t);
      // sparks and light: the scripted contacts in the press, the slam of the crash and the lock, Zeus's lightning
      const sh = ctx.shields;
      if (sh.poseidon) { for (const h of [T.c1, T.c2]) c6tn_sparks(t, sh.poseidon.x - sh.poseidon.r * 0.5, sh.poseidon.y - sh.poseidon.r * 0.3, c6tn_at(h), 10, 1.2); c6tn_sparks(t, (sh.poseidon.x + (sh.hyperion || sh.poseidon).x) / 2, sh.poseidon.y, c6tn_at(T.shove), 8, 1.2); }
      if (sh.hyperion) c6tn_sparks(t, sh.hyperion.x + sh.hyperion.r * 0.5, sh.hyperion.y - sh.hyperion.r * 0.2, c6tn_at(T.hera), 10, 1.2);
      if (sh.poseidon && sh.hyperion) c6tn_sparks(t, (sh.poseidon.x + sh.hyperion.x) / 2, (sh.poseidon.y + sh.hyperion.y) / 2, c6tn_at(T.lock), 14, 1.5);
      const z = out.zeus;
      if (z && z.boltTip) { const L = c6tn_Lb(t);
        c6tn_crackle(t, z.boltTip[0], z.boltTip[1], c6tn_pulse(t, T.zflash - 0.1, 0.7), z.st.s);                                         // his bolt crackles in his fist (years)
        const bt = t - T.zbolt - 0.05, tgt = [c6tn_Lb(T.zbolt) - 470, 860];
        if (bt > 0 && bt < 0.4) { c6tn_streak(t, z.boltTip[0], z.boltTip[1], tgt[0], tgt[1], 1 - bt / 0.4, 6); c6tn_glowAt(tgt[0], tgt[1], 240, 0.9 * (1 - bt / 0.4)); }
        if (bt > 0 && bt < 0.8) for (let k = 0; k < 7; k++) { const e = bt / 0.8; ell(tgt[0] + (rnd(k * 3) - 0.5) * 220 * (0.4 + e), tgt[1] + 40 - e * 60 * rnd(k * 9), 40 + 60 * e, 16 + 20 * e); X.fillStyle = `rgba(200,186,150,${0.6 * (1 - e)})`; X.fill(); } }
      out.ctx = ctx;
    } });
  // night falls over everything; a warm low sun late in the day
  screen();
  if (sun.night > 0) { X.fillStyle = `rgba(14,18,46,${0.48 * sun.night})`; X.fillRect(-10, -10, W + 20, H + 20); }
  if (sun.warm > 0) { X.fillStyle = `rgba(255,170,90,${0.1 * sun.warm})`; X.fillRect(-10, -10, W + 20, H + 20); }
  return out;
}
// Poseidon's forearm and hand drawn again over Hera's shoulder (she stands nearer than he does)
function c6tn_steadyArm(g, st) {
  const s = st.sE, L = 150 * s, sx = st.x + 58 * s, sy = st.y - 290 * s + 12 * s, [tx, ty] = g.hands[1], dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy) || 1, mm = Math.min(dd, L * 0.98) / 2;
  const h = Math.sqrt(Math.max(0, (L / 2) ** 2 - mm * mm)), nx = -dy / dd, ny = dx / dd, ex = (sx + tx) / 2 + nx * h * 0.9, ey = (sy + ty) / 2 + ny * h * 0.9 + 4, sl = shade('#2a7a72', 0.9);
  X.save(); X.globalAlpha = clamp(st.steadyU * 1.5); line(ex, ey, tx, ty, 26 * s, sl); circ(tx, ty, 17 * s); X.fillStyle = '#d8b090'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade('#d8b090', 0.55); X.stroke();
  for (let f = 0; f < 3; f++) line(tx - 10 * s + f * 9 * s, ty + 6 * s, tx - 12 * s + f * 9 * s, ty + 16 * s, 6 * s, '#d8b090'); X.restore();   // fingers over her shoulder
}
// the counter YEARS, from the press to the scale
function c6tn_counter(t, t0) {
  const T = c6tn_T(); t0 = t0 ?? T.yearsAt[0][0]; if (t < t0) return; let v = 1, kAt = T.yearsAt[0][0];
  for (const [ts, n] of T.yearsAt) if (t >= ts) { v = n; kAt = ts; }
  counterCue(t, t0, T.cntOut, 'YEARS', String(v), { kickAt: kAt });
}
// a name tag whose box sits in empty sky (dx, dy from the head on screen) and whose line stops at the head's edge
function c6tn_tag(t, g, t0, t1, text, dx, dy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c6tn_f = (z, x, y) => [z, x / 1920, y / 1080];
const c6tn_k = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c6_ten.down', (t, V) => {                                      // wide: both armies on their slopes, the tags; the charge
  const T = c6tn_T(), hh = handheld(t, 1.8 * ease((t - T.charge) / 0.4), 11);
  camPath(t, [c6tn_k(V.t, c6tn_f(1.0, 960, 540)), c6tn_k(V.t1, c6tn_f(1.04, 960, 556))], hh[0], hh[1]);
  const w = c6tn_world(t);
  c6tn_tag(t, w.kronos, T.tagA, T.tagAEnd, 'TITANS · OTHRYS', 150, -400);
  c6tn_tag(t, w.zeus, T.tagB, T.tagBEnd, 'GODS · OLYMPUS', -250, -420);
});
VIEW('c6_ten.crash', (t, V) => {                                     // high wide: the smash at the stone; + beat years: the press (medium)
  const T = c6tn_T(), yb = V.beat('years'), [kx, ky] = shake(t - T.smash, 24), [kx2, ky2] = shake(t - c6tn_at(T.shove), 7), hh = t > yb ? handheld(t, 1.6, 3) : [0, 0];
  camPath(t, [c6tn_k(V.t, c6tn_f(1.42, 960, 770)), c6tn_k(yb - 0.02, c6tn_f(1.47, 958, 776)), c6tn_k(yb + 0.5, c6tn_f(1.85, 1016, 800)), c6tn_k(V.t1, c6tn_f(1.9, 1012, 802))], kx + kx2 + hh[0], ky + ky2 + hh[1]);
  c6tn_world(t, { focus: ['crius', 'hera', 'hyperion', 'poseidon'] });
  const d = t - T.smash; if (d > 0 && d < 0.3) { screen(); X.fillStyle = `rgba(255,248,224,${0.45 * (1 - d / 0.3)})`; X.fillRect(-10, -10, W + 20, H + 20); }
  c6tn_counter(t);
});
let C6TN_BLUR = 0;
VIEW('c6_ten.line', (t, V) => {                                      // wide from above: the line bulges and bends; whip pans with it; suns race
  const T = c6tn_T(), keys = [c6tn_k(V.t, c6tn_f(1.25, 960, 735)), c6tn_k(T.tsh + 0.12, c6tn_f(1.25, 966, 735)), c6tn_k(T.tsh + 0.42, c6tn_f(1.27, 1110, 738)),
    c6tn_k(T.gsh + 0.02, c6tn_f(1.27, 1104, 738)), c6tn_k(T.gsh + 0.3, c6tn_f(1.29, 824, 740)), c6tn_k(V.t1, c6tn_f(1.3, 806, 740))];
  const ka = camKeys(t - 0.02, keys), b = camKeys(t + 0.02, keys), a0 = () => ka[1], vx = Math.abs(b[1] - ka[1]) * 1920 / 0.04, [kx, ky] = shake(t - T.zbolt - 0.05, 9), hh = handheld(t, 1.4, 6);
  C6TN_BLUR = clamp((vx - 200) / 120, 0, 9);
  camPath(t, keys, kx + hh[0], ky + hh[1]);
  c6tn_world(t);
  if (C6TN_BLUR > 0.5) { screen(); const a = C6TN_BLUR / 9, dir = b[1] > a0() ? -1 : 1, tt = twos(t);   // the whip: speed streaks across the frame (no canvas filter)
    for (let k = 0; k < 22; k++) { const y = 60 + rnd(k * 3.7 + Math.floor(tt * 12)) * 960, x = rnd(k * 5.3 + Math.floor(tt * 12)) * 1920, l = 160 + 260 * rnd(k * 1.9);
      line(x, y, x + dir * l, y, 3 + 5 * rnd(k), 'rgba(240,232,210,1)', 0.35 * a); } }
  C6TN_BLUR = 0;
  c6tn_counter(t);
});
VIEW('c6_ten.anger', (t, V) => {                                     // close: the shields locked, Kronos snarls; + beat time: pull out wide
  const T = c6tn_T(), tb = V.beat('time'), Lc = c6tn_Lb(Math.min(t, tb)) - 80, [kx, ky] = shake(t - c6tn_at(T.lock), 12), [kx2, ky2] = shake(t - T.zlow, 0);
  const hh = t < tb ? handheld(t, 2.4, 8) : handheld(t, 1.2, 9);
  camPath(t, [c6tn_k(V.t, c6tn_f(2.45, Lc, 858)), c6tn_k(tb - 0.02, c6tn_f(2.54, Lc, 856)), c6tn_k(tb + 0.62, c6tn_f(1.0, 960, 586)), c6tn_k(V.t1, c6tn_f(1.04, 960, 590))], kx + kx2 + hh[0], ky + ky2 + hh[1]);
  c6tn_world(t, { focus: ['hyperion', 'poseidon'] });
  c6tn_counter(t, tb + 0.04);
});
VIEW('c6_ten.worn', (t, V) => {                                      // medium at the stone: worn out; + beat scale: pull out, the scale settles level
  const T = c6tn_T(), sb = V.beat('scale');
  camPath(t, [c6tn_k(V.t, c6tn_f(1.62, 985, 820)), c6tn_k(sb - 0.02, c6tn_f(1.68, 990, 822)), c6tn_k(sb + 0.5, c6tn_f(1.0, 960, 596)), c6tn_k(V.t1, c6tn_f(1.025, 960, 592))]);
  c6tn_world(t, { focus: [] });
  c6tn_counter(t);
});

// ---------- 5. sound (the @sound line; reaction sounds on the frame of the face that makes them) ----------
SHOT('c6_ten', {
  plan(S) {
    const T = c6tn_T();
    sfx(T.t0 + 0.05, 'army-march', 0.45);                                                              // both armies march down their slopes
    sfx(T.tagA + 0.02, 'pop-explainer', 0.28); typeTicks('TITANS · OTHRYS', T.tagA + 0.2, 34, 0.2);
    sfx(T.tagB + 0.02, 'pop-explainer', 0.28); typeTicks('GODS · OLYMPUS', T.tagB + 0.2, 34, 0.2);
    sfx(T.raise, 'shields-raise', 0.55);                                                               // spears and shields come up on "chosen"
    sfx(T.charge, 'horde-roar', 0.8); sfx(T.charge + 0.03, 'army-march', 0.6); sfx(T.charge + 0.1, 'running-forest', 0.45);   // "the war began": the charge
    sfx(T.smash - 0.14, 'whoosh-air', 0.3);
    sfx(T.smash, 'shield-clash', 0.95); sfx(T.smash, 'god-fist', 0.7); sfx(T.smash + 0.02, 'impact-cinematic-big', 0.4);   // the lines smash at the stone
    sfx(T.smash + 0.12, 'debris-fall', 0.2);
    sfx(T.helm + 0.04, 'whoosh-fast', 0.25); sfx(T.helm + 0.06, 'metal-tap-pin', 0.35); sfx(T.helmLand, 'metal-plate-drop', 0.4);   // the helmet spins off and lands
    // the press
    sfx(c6tn_at(T.c1) - 0.14, 'spear-thrust', 0.6); sfx(c6tn_at(T.c1), 'steel-clang', 0.7); sfx(c6tn_at(T.c1) + 0.03, 'vox-hmph', 0.55);   // Crius's spear on Poseidon's shield; Poseidon grunts
    sfx(c6tn_at(T.hera) - 0.14, 'spear-thrust', 0.6); sfx(c6tn_at(T.hera), 'steel-clang', 0.6);        // Hera thrusts past him onto Hyperion's shield
    sfx(c6tn_at(T.shove), 'shield-clash', 0.7); sfx(c6tn_at(T.shove) - 0.06, 'vox-groan', 0.45);       // Hyperion shoves back (his yell)
    sfx(c6tn_at(T.c2) - 0.14, 'spear-thrust', 0.5); sfx(c6tn_at(T.c2), 'steel-clang', 0.55); sfx(c6tn_at(T.c2) + 0.03, 'vox-hmph', 0.45);
    sfx(T.zflash, 'radio-static', 0.14); sfx(T.zflash + 0.02, 'sparkle-magic', 0.14);                // Zeus's bolt crackles over the line
    T.yearsAt.forEach(([ts, n]) => sfx(ts, n === 10 ? 'stamp-thud' : 'poke-tap', n === 10 ? 0.5 : 0.65));   // the counter
    // the line
    sfx(T.tsh, 'army-march', 0.55); sfx(T.tsh + 0.05, 'spartan-shout', 0.35);                          // the Titans shove
    sfx(T.zbolt + 0.05, 'thunder-crack', 0.3);                                                          // Zeus's small bolt
    // the whip pans ride the shoves
    sfx(T.gsh, 'army-march', 0.55); sfx(T.gsh + 0.04, 'horde-roar', 0.35);                              // the gods shove
    for (const f of c6tn_throws()) if (f.k % 3 === 0) sfx(f.t0 + f.dur * 0.35, 'whoosh-air', 0.14);     // stones and spears whistle over the line (seen in the air; they land out of sight behind the ranks)
    for (let ts = T.lv + 0.35; ts < T.av - 0.1; ts += 0.62) sfx(ts, 'shield-clash', 0.18);              // the clash all along the line
    // anger
    sfx(c6tn_at(T.lock), 'shield-clash', 0.8); sfx(c6tn_at(T.lock) + 0.1, 'blade-grind', 0.7);          // the shields lock
    sfx(T.snarl, 'vox-grumble', 0.8);                                                                   // Kronos snarls
    sfx(T.growl, 'vox-grumble', 0.55); sfx(T.growl + 0.05, 'blade-grind', 0.5);                        // the Titans' growl, the shields grind
    // time
    for (let k = 0; k < 6; k++) sfx(T.tb + 0.2 + k * 0.235, 'shield-clash', 0.22);                      // the line jerks round the stone
    sfx(T.tb + 0.1, 'army-march', 0.35);
    // worn
    sfx(T.sag + 0.05, 'body-fall-sand', 0.3); sfx(T.sag + 0.1, 'shield-drop', 0.3);                     // spears grounded, shields down
    sfx(T.sag, 'breathing-strong', 0.6); sfx(T.sigh, 'vox-sigh', 0.8);                                  // panting; Zeus's sigh
    sfx(T.steady, 'robes-rustle', 0.9);                                                                 // Poseidon's hand on Hera's shoulder
    sfx(T.wv + 0.4, 'crow-caw', 0.3);                                                                   // a crow over the quiet plain
    sfx(T.creak, 'scale-creak-rest', 0.85);                                                             // the bronze scale creaks to rest
  },
  amb: [{ name: 'wind-blowing', gain: 0.14 }, { name: 'after-battle', gain: 0.4, get t0() { return c6tn_T().sag; } }],
});

// ---------- fallbacks: copies of c6_call's war kit and c6_styx's wings (used only when those scenes are not loaded) ----------
const c6tnK_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const C6TNK_SG = [
  { robe: '#4a7896', belt: '#2e5068', skin: '#c8ac8c', hair: '#5a7a8a', beard: '#7a9aa8', beardLen: 1.3, beardLow: 1, seed: 171 },               // 0 a river god (reeds in his hair, water off his beard)
  { robe: '#5e6e34', belt: '#6a4a2a', skin: '#dcbc94', hair: '#4a3a1e', hairLong: '#4a3a1e', seed: 172 },                             // 1 an oak nymph (oak leaves in her hair)
  { tunic: '#c8b48c', skin: '#d4a47c', hair: '#3a2618', seed: 173 },                                                                 // 2 a plain young god (undyed wool)
  { robe: '#a6977e', belt: '#7a6a52', skin: '#e2ba94', hair: '#2a1a12', hairLong: '#2a1a12', seed: 174 },                             // 3 a plain goddess (grey-brown wool)
  { tunic: '#9a8a68', skin: '#c49a7a', hair: '#d8d2c8', beard: '#d8d2c8', beardLen: 0.8, beardLow: 1, seed: 175 },                                 // 4 a plain old god with a staff
  { robe: '#c8a0b8', belt: '#8a6a8a', skin: '#ecc6a2', hair: '#8a5226', hairLong: '#8a5226', seed: 176 } ];                           // 5 a meadow nymph (flowers in her hair)
function c6tnK_leaf(x, y, sz, rot, col) { X.save(); X.translate(x, y); X.rotate(rot); X.fillStyle = col; for (const k of [-1, 0, 1]) { ell(k * sz * 0.5, -Math.abs(k) * sz * 0.1, sz * 0.42, sz * 0.32); X.fill(); } ell(0, sz * 0.25, sz * 0.3, sz * 0.5); X.fill(); X.restore(); }
function c6tnK_SMALLGOD(i, o) {
  const d = C6TNK_SG[i], g = god({ ...d, ...o }), [hx, hy] = g.head, R = g.R, s = o.s, tt = twos(o.t), dim = o.dim || 0, tn = c => c6tnK_tone(c, dim);
  if (i === 0) { X.lineCap = 'round'; X.strokeStyle = tn('#4a8a3a'); X.lineWidth = 6 * s;                                           // reeds in his hair
    for (let k = -2; k <= 2; k++) { const bx = hx + k * R * 0.34, by = hy - R * 0.78 + Math.abs(k) * R * 0.14, sw = Math.sin(tt * 2 + k) * 3 * s; X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx + k * 6 * s, by - 34 * s, bx + k * 16 * s + sw, by - 58 * s); X.stroke(); }
    const wet = o.wet ?? 0.6; if (wet > 0) for (let k = 0; k < 6; k++) { const u = (tt * 1.3 + k * 0.17) % 1, dx = hx + (k - 2.5) * R * 0.28, dy = hy + R * (1.3 + 0.5 * (k % 2)) + u * 90 * s;   // water dripping off his beard
      ell(dx, dy, 4 * s, 7 * s); X.fillStyle = `rgba(150,200,236,${wet * (1 - u)})`; X.fill(); } }
  if (i === 1) for (const k of [-0.75, -0.28, 0.22, 0.7]) c6tnK_leaf(hx + k * R, hy - R * 0.84 + Math.abs(k) * R * 0.3, 16 * s, k * 0.9, tn(k > 0 ? '#3e6a26' : '#4e7a2e'));   // oak leaves in her hair
  if (i === 5) for (const [k, c] of [[-0.62, '#f4c8d8'], [0, '#ffffff'], [0.62, '#f4c8d8']]) { const fx = hx + k * R, fy = hy - R * 0.9 + Math.abs(k) * R * 0.25;   // flowers in her hair
    for (let p = 0; p < 5; p++) { circ(fx + Math.cos(p * 1.26) * 6 * s, fy + Math.sin(p * 1.26) * 6 * s, 5 * s); X.fillStyle = tn(c); X.fill(); } circ(fx, fy, 4 * s); X.fillStyle = tn('#f4d860'); X.fill(); }
  if (i === 4 && o.staff !== false) { const [px, py] = g.hands[1], sk = tn(d.skin); line(px + 2 * s, py - 46 * s, px + 8 * s, o.y + 2, 10 * s, tn('#6a4a2a'));   // his staff, planted on the ground
    circ(px, py, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  return g;
}

const C6TNK_IRON = '#4a4a58', C6TNK_IRON_LT = '#7a7a8e', C6TNK_IRON_INK = '#16161e';
const C6TNK_WAR = {
  iapetus: { i: 4, crest: 'horse', col: '#8a2a22', sign: 'spiral', signCol: '#c84a3a', k: 1.0 },     // olive tunic, red horsehair crest, a red spiral
  hyperion: { i: 3, crest: 'sun', col: '#e2b444', sign: 'sun', signCol: '#e8b840', k: 1.04 },        // gold tunic, a crown of gold sun-rays, a gold sun (the Titan of light)
  coeus: { i: 1, crest: 'plume', col: '#141218', sign: 'star', signCol: '#d8dcf0', k: 0.95 },        // violet tunic, a tall black plume, a pale star; slim
  crius: { i: 2, crest: 'ram', col: '#d8c8a0', sign: 'ram', signCol: '#d8c8a0', k: 1.08 } };         // rust tunic, ram's horns on the helmet and the shield; broad
// god()'s standing body lines (it draws the arms and legs from these), so armour can be laid exactly over them
function c6tnK_geo(o, seed) {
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
function c6tnK_ironGrad(x0, x1, dim) { const g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c6tnK_tone('#2e2e3a', dim)); g.addColorStop(0.55, c6tnK_tone(C6TNK_IRON, dim)); g.addColorStop(1, c6tnK_tone(C6TNK_IRON_LT, dim)); return g; }
// the muscled iron cuirass, pteruges and pauldrons over a body (geo), then the arms again on top: sleeve, iron bracer, hand
function c6tnK_armour(geo, sleeve, skin, dim, o = {}) {
  const { x, s, shY } = geo, ink = c6tnK_tone(C6TNK_IRON_INK, dim);
  if (!o.robe) for (const lg of geo.legs) { const [kx, ky] = lg.knee, [fx, fy] = lg.foot, a = [lerp(kx, fx, 0.04), lerp(ky, fy, 0.04)], b = [lerp(kx, fx, 0.8), lerp(ky, fy, 0.8)];   // greaves
    line(a[0], a[1], b[0], b[1], 38 * s, ink); line(a[0], a[1], b[0], b[1], 31 * s, c6tnK_tone(C6TNK_IRON, dim)); line(a[0] + 7 * s, a[1] + 4 * s, b[0] + 7 * s, b[1] - 4 * s, 4 * s, c6tnK_tone(C6TNK_IRON_LT, dim)); }
  if (!o.robe) for (let q = 0; q < 7; q++) { const px = x - 56 * s + q * 16 * s; rr(px, shY + 112 * s, 14 * s, 66 * s, 4 * s); X.fillStyle = c6tnK_tone('#3a2e30', dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = ink; X.stroke();   // pteruges
    circ(px + 7 * s, shY + 168 * s, 3.4 * s); X.fillStyle = c6tnK_tone(C6TNK_IRON_LT, dim); X.fill(); }
  const path = () => P([[x - 62 * s, shY - 8 * s], [x - 22 * s, shY - 12 * s], [x, shY - 2 * s], [x + 22 * s, shY - 12 * s], [x + 62 * s, shY - 8 * s], [x + 58 * s, shY + 70 * s], [x + 50 * s, shY + 122 * s], [x, shY + 130 * s], [x - 50 * s, shY + 122 * s], [x - 58 * s, shY + 70 * s]]);
  path(); X.fillStyle = c6tnK_ironGrad(x - 62 * s, x + 62 * s, dim); X.fill(); X.lineWidth = 4.5 * s; X.strokeStyle = ink; X.stroke();
  X.save(); path(); X.clip(); X.lineWidth = 3.2 * s; X.strokeStyle = c6tnK_tone('#24242e', dim); X.beginPath();                    // chest and belly modelled in the iron
  X.moveTo(x - 50 * s, shY + 34 * s); X.quadraticCurveTo(x - 26 * s, shY + 64 * s, x - 3 * s, shY + 48 * s); X.moveTo(x + 50 * s, shY + 34 * s); X.quadraticCurveTo(x + 26 * s, shY + 64 * s, x + 3 * s, shY + 48 * s);
  X.moveTo(x, shY + 6 * s); X.lineTo(x, shY + 118 * s); X.moveTo(x - 30 * s, shY + 92 * s); X.quadraticCurveTo(x, shY + 102 * s, x + 30 * s, shY + 92 * s); X.stroke();
  X.fillStyle = c6tnK_tone('#9a9ab0', dim); X.globalAlpha = 0.45; P([[x + 28 * s, shY - 14 * s], [x + 40 * s, shY - 14 * s], [x + 34 * s, shY + 132 * s], [x + 22 * s, shY + 132 * s]]); X.fill(); X.restore();   // a light band
  line(x - 50 * s, shY + 122 * s, x + 50 * s, shY + 122 * s, 7 * s, c6tnK_tone('#5c5c6c', dim));
  for (const a of geo.arms) { const sl = c6tnK_tone(sleeve, dim);                                                                      // the arms over the cuirass
    line(a.S[0], a.S[1], a.E[0], a.E[1], 33 * s, shade(sl, 0.6)); line(a.S[0], a.S[1], a.E[0], a.E[1], 28 * s, sl);
    line(a.E[0], a.E[1], a.H[0], a.H[1], 29 * s, ink); line(a.E[0], a.E[1], a.H[0], a.H[1], 24 * s, c6tnK_tone(C6TNK_IRON, dim)); line(lerp(a.E[0], a.H[0], 0.2), lerp(a.E[1], a.H[1], 0.2) - 5 * s, lerp(a.E[0], a.H[0], 0.85), lerp(a.E[1], a.H[1], 0.85) - 5 * s, 3.5 * s, c6tnK_tone(C6TNK_IRON_LT, dim));
    const sk = c6tnK_tone(skin, dim); circ(a.H[0], a.H[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  for (const a of geo.arms) { const [sx, sy] = a.S; X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 26 * s, 0, Math.PI, Math.PI * 2); X.closePath(); X.fillStyle = c6tnK_ironGrad(sx - 33 * s, sx + 33 * s, dim); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // pauldrons
    X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 13 * s, 0, Math.PI, Math.PI * 2); X.lineWidth = 2.5 * s; X.stroke(); }
}
// an iron helmet over the head: dome, brow band, cheek guards (the face stays open), and the Titan's own crest
function c6tnK_helmet(t, head, R, s, d, flip, tilt, dim) {
  const [hx, hy] = head, f = flip ? -1 : 1, tt = twos(t), ink = c6tnK_tone(C6TNK_IRON_INK, dim), iron = c6tnK_ironGrad(hx - R, hx + R, dim);
  X.save(); X.translate(hx, hy); X.rotate((tilt || 0) * f); X.lineJoin = 'round';
  if (d.crest === 'plume') { const sw = Math.sin(tt * 2.2) * 0.08; X.save(); X.rotate(sw - f * 0.12); P([[-R * 0.22, -R * 1.0], [-R * 0.36, -R * 1.7], [-R * 0.1, -R * 2.35], [R * 0.16, -R * 2.2], [R * 0.3, -R * 1.6], [R * 0.2, -R * 1.0]]); X.fillStyle = c6tnK_tone(d.col, dim); X.fill();
    X.strokeStyle = c6tnK_tone('#3a3644', dim); X.lineWidth = 2.5 * s; for (const k of [-0.1, 0.05, 0.18]) { X.beginPath(); X.moveTo(k * R, -R * 1.05); X.quadraticCurveTo(k * R - R * 0.1, -R * 1.6, k * R, -R * 2.1); X.stroke(); } X.restore(); }
  if (d.crest === 'horse') { P([[f * R * 0.55, -R * 0.95], [f * R * 0.2, -R * 1.5], [-f * R * 0.4, -R * 1.62], [-f * R * 1.05, -R * 1.3], [-f * R * 1.3, -R * 0.6], [-f * R * 1.0, -R * 0.75], [-f * R * 0.5, -R * 1.05]]); X.fillStyle = c6tnK_tone(d.col, dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c6tnK_tone('#4a120e', dim); X.stroke();
    for (const k of [0, 0.3, 0.6]) { X.beginPath(); X.moveTo(f * R * (0.3 - k), -R * (1.42 - k * 0.1)); X.quadraticCurveTo(-f * R * (0.4 + k), -R * (1.4 - k * 0.4), -f * R * (0.9 + k * 0.3), -R * (0.85 - k * 0.2)); X.stroke(); } }
  if (d.crest === 'sun') for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * 0.3, b0 = [Math.cos(an) * R * 0.98, Math.sin(an) * R * 0.98], l = (i % 2 ? 0.45 : 0.7) * R;   // a crown of gold rays
    P([[b0[0] - Math.sin(an) * 7 * s, b0[1] + Math.cos(an) * 7 * s], [b0[0] + Math.cos(an) * l, b0[1] + Math.sin(an) * l], [b0[0] + Math.sin(an) * 7 * s, b0[1] - Math.cos(an) * 7 * s]]); X.fillStyle = c6tnK_tone(d.col, dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = c6tnK_tone('#7a5a10', dim); X.stroke(); }
  X.beginPath(); X.arc(0, 0, R * 1.08, Math.PI, Math.PI * 2); X.lineTo(R * 1.08, -R * 0.36); X.lineTo(-R * 1.08, -R * 0.36); X.closePath(); X.fillStyle = iron; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // dome
  for (const k of [-1, 1]) { P([[k * R * 1.08, -R * 0.42], [k * R * 1.12, R * 0.5], [k * R * 0.86, R * 0.78], [k * R * 0.7, R * 0.14], [k * R * 0.74, -R * 0.4]]); X.fillStyle = iron; X.fill(); X.stroke(); }   // cheek guards
  rr(-R * 1.12, -R * 0.56, R * 2.24, R * 0.22, R * 0.08); X.fillStyle = c6tnK_tone(C6TNK_IRON_LT, dim); X.fill(); X.lineWidth = 3 * s; X.stroke();   // brow band
  for (const k of [-0.7, -0.25, 0.25, 0.7]) { circ(k * R, -R * 0.45, 2.6 * s); X.fillStyle = ink; X.fill(); }   // rivets
  X.beginPath(); X.arc(0, 0, R * 0.86, -2.4, -1.7); X.lineWidth = R * 0.1; X.lineCap = 'round'; X.strokeStyle = c6tnK_tone('#a8a8bc', dim); X.stroke();   // a highlight on the dome
  if (d.crest === 'ram') for (const k of [-1, 1]) { X.lineCap = 'round'; X.strokeStyle = c6tnK_tone(d.col, dim); X.lineWidth = 15 * s; X.beginPath();   // ram's horns curling round the ears
    X.moveTo(k * R * 0.55, -R * 0.9); X.quadraticCurveTo(k * R * 1.5, -R * 1.25, k * R * 1.55, -R * 0.35); X.quadraticCurveTo(k * R * 1.5, R * 0.2, k * R * 1.08, R * 0.05); X.quadraticCurveTo(k * R * 0.9, -R * 0.2, k * R * 1.18, -R * 0.35); X.stroke();
    X.strokeStyle = c6tnK_tone('#8a7a58', dim); X.lineWidth = 2.5 * s; for (let q = 0; q < 4; q++) { const an = -1.2 + q * 0.6; X.beginPath(); X.moveTo(k * R * (1.15 + 0.3 * Math.cos(an)), -R * (0.55 - 0.45 * Math.sin(an))); X.lineTo(k * R * (1.3 + 0.32 * Math.cos(an)), -R * (0.6 - 0.48 * Math.sin(an))); X.stroke(); } }
  X.restore();
}
// a round iron shield on the arm at (x, y) with the Titan's sign; a spear held upright in a fist at (x, y) (tip up, raise lifts it)
function c6tnK_shield(x, y, s, d, dim, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const r = 62 * s, ink = c6tnK_tone(C6TNK_IRON_INK, dim);
  circ(0, 0, r); X.fillStyle = c6tnK_ironGrad(-r, r, dim); X.fill(); X.lineWidth = 5 * s; X.strokeStyle = ink; X.stroke(); circ(0, 0, r * 0.84); X.lineWidth = 3 * s; X.strokeStyle = c6tnK_tone(C6TNK_IRON_LT, dim); X.stroke();
  const c = c6tnK_tone(d.signCol, dim); X.fillStyle = c; X.strokeStyle = c; X.lineCap = 'round';
  if (d.sign === 'sun') { circ(0, 0, r * 0.26); X.fill(); X.lineWidth = 6 * s; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; line(Math.cos(an) * r * 0.36, Math.sin(an) * r * 0.36, Math.cos(an) * r * 0.62, Math.sin(an) * r * 0.62, 6 * s, c); } }
  if (d.sign === 'star') { P([...Array(10)].map((_, i) => { const an = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.26 : r * 0.62; return [Math.cos(an) * rr2, Math.sin(an) * rr2]; })); X.fill(); }
  if (d.sign === 'spiral') { X.lineWidth = 7 * s; X.beginPath(); for (let i = 0; i <= 60; i++) { const an = i * 0.22, rr2 = r * 0.06 + i * r * 0.0095; i ? X.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2) : X.moveTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } X.stroke(); }
  if (d.sign === 'ram') { X.lineWidth = 8 * s; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * r * 0.1, -r * 0.2); X.quadraticCurveTo(k * r * 0.6, -r * 0.55, k * r * 0.55, -r * 0.05); X.quadraticCurveTo(k * r * 0.45, r * 0.25, k * r * 0.25, r * 0.05); X.stroke(); } ell(0, r * 0.12, r * 0.12, r * 0.28); X.fill(); }
  circ(0, 0, 7 * s); X.fillStyle = ink; X.fill(); X.restore();
}
function c6tnK_spear(x, y, s, dim, lean = 0, len = 1) {
  const up = [Math.sin(lean), -Math.cos(lean)], L0 = 150 * s, L1 = 420 * s * len, bx = x - up[0] * L0, by = y - up[1] * L0, tx = x + up[0] * L1, ty = y + up[1] * L1;
  line(bx, by, tx, ty, 10 * s, c6tnK_tone('#2a1c12', dim)); line(bx, by, tx, ty, 6.5 * s, c6tnK_tone('#5a3e24', dim));
  X.save(); X.translate(tx, ty); X.rotate(lean); P([[0, -46 * s], [12 * s, -4 * s], [0, 14 * s], [-12 * s, -4 * s]]); X.fillStyle = c6tnK_tone('#8a8a9c', dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c6tnK_tone(C6TNK_IRON_INK, dim); X.stroke(); X.restore();
  return [tx, ty - 46 * s];
}
// an armoured Titan: o = god() options (t, x, y, s, flip, L, R, walk, look, tilt, lookUp, brow, mouth, eyes, dim) + spear {lean, len}, shield (true)
function c6tnK_ironTitan(key, o) {
  const d = C6TNK_WAR[key], s = o.s * d.k, seed = 40 + d.i, dim = o.dim || 0, tun = TITANS[d.i].robe, oo = { ...o, s, seed };
  const geo = c6tnK_geo(oo, seed);
  const g = TITAN(d.i, { beardLow: 1, ...oo, robe: undefined, tunic: tun, belt: undefined, spear: undefined, shield: undefined });
  c6tnK_armour(geo, tun, '#e0b48c', dim);
  c6tnK_helmet(o.t, g.head, g.R, s, d, o.flip, o.tilt, dim);
  const [lh, rh] = [geo.arms[0].H, geo.arms[1].H];
  if (o.spear !== false) { const sp = o.spear || {}; g.tip = c6tnK_spear(rh[0], rh[1], s, dim, sp.lean || 0, sp.len || 1); const sk = c6tnK_tone('#e0b48c', dim);
    circ(rh[0], rh[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(rh[0] - 9 * s, rh[1] - 4 * s, rh[0] + 9 * s, rh[1] - 4 * s, 2.5 * s, shade(sk, 0.55)); }   // the fist round the shaft
  if (o.shield !== false) c6tnK_shield(lh[0] - 6 * s, lh[1] - 10 * s, s, d, dim, o.flip ? 0.12 : -0.12);
  g.hands = [lh, rh]; g.key = key;
  return g;
}
// Kronos at war: KRONOS (slate robe, dark crown, no helmet) with an iron cuirass and pauldrons over the robe; o as god()
function c6tnK_warKronos(o) {
  const seed = 11, geo = c6tnK_geo({ ...o, seed }, seed), g = KRONOS({ crown: 'dark', beardLow: 1, ...o, seed });
  c6tnK_armour(geo, '#4a5060', '#c9a27e', o.dim || 0, { robe: true });
  return g;
}
function c6tnK_wings(x, sy, s, spread, flap, flip) {
  const f = flip ? -1 : 1; X.save(); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const L = (130 + 120 * spread) * s;
    X.save(); X.translate(x + k * 22 * s, sy + 18 * s); X.rotate(-k * (0.62 - 0.5 * spread + flap * 0.4)); X.scale(k, 1);
    P([[0, 0], [L * 0.35, -L * 0.42], [L * 0.75, -L * 0.62], [L, -L * 0.58], [L * 0.86, -L * 0.36], [L * 0.94, -L * 0.24], [L * 0.7, -L * 0.1], [L * 0.76, L * 0.02], [L * 0.45, L * 0.06], [L * 0.2, L * 0.16]]);
    X.fillStyle = '#f6e9b8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#b8963a'; X.stroke();
    for (const u of [0.45, 0.65, 0.82]) line(L * u * 0.6, -L * u * 0.2, L * u, -L * u * 0.48, 3 * s, '#d8bc6a');
    X.restore(); }
  X.restore();
}
