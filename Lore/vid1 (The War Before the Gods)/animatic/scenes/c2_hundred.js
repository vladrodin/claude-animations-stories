// c2_hundred (earth_night), script v2.1: "After them came three more sons, stronger than all the rest, each with a hundred arms and
// fifty heads. They were Cottus, Briareos and Gyes, and nobody dared go near them."
// Round 2 (27 Nov), rebuilt on the v2.1 block. The same night as c2_cyclopes: the three Cyclopes at Brontes's flat forge rock (left,
// right of Gaia's face), the hot lump smoking and sparking. Left to right: Steropes (at the rock), Arges, Brontes.
// Views: hh_burst (LowAngle Wide: from c2_cyclopes's last pose (Brontes crouched at his rock), on "After them" the Cyclopes spin round;
// on "three" three humps of turf swell and crack behind them, Arges scurries off his hump, Brontes raises his hammer; on "stronger"
// they burst: three giants heave up through flying rock and dust, the camera jolts, the Cyclopes gasp and throw a forearm up, the
// Titans flinch, Arges drops his hammer on "all the rest"; the giants open their eyes on the world) | hh_arms (Medium on Cottus: on
// "a hundred arms" his arms unfold ring after ring like a tree in the wind against the stars, a calm small smile; his brothers' open
// behind him, soft; on "fifty heads" every head turns a different way, a murmur of deep voices) | hh_heads (Medium, CraneUp from the
// chests to the crowds of heads; a name tag on each giant's chest on his name, and his heads all turn to the front together and
// blink; + beat space on "and nobody dared": out to the Wide: a ring of torn, empty ground round the three; Brontes's arm across
// Arges's chest, the Cyclopes step back; the Titans shrink back murmuring; Gyes looks down at the Cyclopes and they back off further;
// the giants look up at the sky, where Ouranos frowns harder).
// Uses c2_cyclopes's rock, stones and lump (c2c_rock, c2c_stones, c2c_lump, c2c_simmer) and c1's Titan row (C1K_ROW) when loaded,
// typeof-guarded, with the same drawings here as fallbacks. Giants at x 1335 / 1560 / 1785 (s 1.55), inside the place's right edge.
// ---------- 1. word times (never typed by hand) ----------
let c2hh_t = null;
function c2hh_T() {
  if (c2hh_t) return c2hh_t;
  const sh = TL.shots.find(s => s.id === 'c2_hundred'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, after: w('After them'), three: w('three more'), stronger: w('stronger'), all: w('all the rest'),
    hundred: w('a hundred arms'), heads: w('fifty heads'), cottus: w('Cottus'), bri: w('Briareos'), gyes: w('Gyes'), nobody: w('nobody dared'), near: w('near them') };
  T.v_arms = view('hh_arms').t; T.v_heads = view('hh_heads').t; T.b_space = view('hh_heads').beats.find(b => b.v === 'space').t;
  // the forge, the tremble, the spin
  T.spin = [T.after + 0.1, T.after + 0.22, T.after + 0.3];         // by CYCLOPS id: Brontes stands and turns first, then Steropes, Arges
  T.bulge = [T.three + 0.02, T.three + 0.3, T.three + 0.16];       // by HUNDRED id: three humps of turf swell and crack
  // the burst on "stronger"
  T.burst = [T.stronger + 0.04, T.stronger + 0.22, T.stronger + 0.12];
  T.gasp = T.stronger + 0.1;                                       // Brontes's gasp (his O mouth)
  T.drop = T.all + 0.02;                                           // Arges's hammer slips out of his fist on "all the rest"
  T.step1 = T.stronger + 0.6;                                      // the Cyclopes stagger back a step
  // the arms and the heads
  T.spread = [T.hundred + 0.06, T.hundred + 0.34, T.hundred + 0.5];  // each giant's arms unfold ring after ring on "a hundred arms" (Cottus first)
  T.relax = T.b_space + 0.05;                                      // out in the wide the crowns of arms settle a little (calm)
  T.turn = T.heads + 0.05;                                         // every head turns a different way
  T.crane1 = T.cottus + 0.32;                                      // the crane up lands on the heads
  T.name = [T.cottus + 0.06, T.bri + 0.06, T.gyes + 0.06];         // on his name, a giant's heads all turn to the front together
  T.tagA = T.cottus + 0.02; T.tagAEnd = T.tagA + 1.56;             // at most two tags at once: A+B, then B+C (C pops as A has shrunk)
  T.tagB = T.bri + 0.02; T.tagBEnd = T.tagB + 1.52;
  T.tagC = Math.max(T.gyes + 0.02, T.tagAEnd + 0.27); T.tagCEnd = T.tagC + 1.56;
  // "nobody dared"
  T.arm = T.nobody + 0.06;                                         // Brontes throws an arm across Arges's chest
  T.back1 = T.nobody + 0.1;                                        // the Cyclopes step back (three heavy steps)
  T.shrink = T.nobody + 0.14;                                      // the Titans on the ridge shrink back
  T.gyesLook = T.nobody + 0.42;                                    // Gyes looks down at the Cyclopes...
  T.back2 = T.gyesLook + 0.26;                                     // ...and they back off further
  T.up = T.near - 0.06;                                            // the giants' heads tip up to the sky
  return (c2hh_t = T);
}

// ---------- 2. the world ----------
const C2HH_HX = [1560, 1335, 1785], C2HH_HY = 950, C2HH_HS = 1.3;          // Cottus (middle), Briareos (left), Gyes (right): 1.2x a Cyclops, the biggest on screen; s 1.3 keeps the crowns of arms in the wides and off Ouranos's face
const C2HH_FLIP = [true, false, true];                                       // Briareos faces right, toward Cottus; Cottus and Gyes face left
const C2HH_SKIN = ['#b09470', '#9a7060', '#8a948a'];                         // each brother his own stony skin: Cottus ochre-tan, Briareos rust-brown, Gyes slate-green-grey
const C2HH_TUNIC = ['#7a6442', '#6a4232', '#4c5a52'];                        // and tunic (muted, earthy)
// c2_cyclopes's forge, as it ended (its helpers when loaded; else the same rock drawn here)
const C2HH_HAS_C2C = () => typeof c2c_rock === 'function' && typeof c2c_stones === 'function' && typeof c2c_lump === 'function';
const C2HH_ROCK = typeof C2C_ROCK !== 'undefined' ? C2C_ROCK : { x: 660, top: 846, base: 962 };
const c2hh_lumpAt = () => typeof c2c_lumpAt === 'function' ? c2c_lumpAt() : [C2HH_ROCK.x + 22, C2HH_ROCK.top - 20];
const C2HH_RING = { x: 1560, y: 962, rx: 400, ry: 44 };                     // the ring of torn, empty ground round the three
const C2HH_DIM = 0.12, C2HH_RINGS = 9;                                      // night dimming of the figures; rings of arms per side
const c2hh_mixV = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

function c2hh_quake(t) {
  const T = c2hh_T(); if (t > T.burst[1] + 1.8) return 0;
  let q = t < T.t0 ? 0 : 0.18 + 0.38 * ease((t - T.three) / 1.3);                // the tremble under the forge grows as the humps swell
  q *= 1 - ease((t - T.burst[1] - 0.6) / 1.0);                                     // and settles once all three stand
  for (const b of T.burst) if (t > b) q = Math.max(q, Math.exp(-(t - b) * 1.7));
  return clamp(q, 0, 1);
}
function c2hh_kick(t) { const T = c2hh_T(); let sx = 0, sy = 0; for (const b of T.burst) { const [a, c] = shake(t - b, 15); sx += a; sy += c; } return [sx, sy]; }
function c2hh_rise(t, i) { const T = c2hh_T(); return easeOut((t - T.burst[i] + 0.02) / 0.95); }      // 0 under the ground .. 1 standing
function c2hh_rifts(t) { const T = c2hh_T(); return C2HH_HX.map((x, i) => ({ x, y: C2HH_HY - 4, w: 185, open: clamp((t - T.burst[i] + 0.04) / 0.22) * (1 - ease((t - T.burst[i] - 1.35) / 0.8)) })); }
function c2hh_gaia(t) { const T = c2hh_T(); return { eyes: t > T.burst[0] && t < T.burst[0] + 0.6 ? 'big' : 'open', mouth: 'smile', look: 1, up: t > T.burst[0] + 0.3 ? 0.4 : 0 }; }   // proud: she smiles at her strongest sons
function c2hh_sky(t) { const T = c2hh_T(); return { brow: -0.85 - 0.2 * ease((t - T.burst[0]) / 1.2) - 0.25 * ease((t - T.up) / 0.4), eyes: t < T.burst[0] ? 'half' : 'open', look: 0.7, lookDown: 1 }; }   // Ouranos frowns harder (never afraid)

// ---- the forge: Brontes's flat rock with the hot lump, Steropes's and Arges's low stones; smoke off the lump ----
function c2hh_forge(t) {
  const T = c2hh_T(), tt = twos(t), [lx, ly] = c2hh_lumpAt();
  if (C2HH_HAS_C2C()) {
    c2c_rock();
    X.save(); if (t > T.burst[1] - 0.02) { X.beginPath(); X.rect(-3000, -3000, 4150, 9000); X.clip(); } c2c_stones(t); X.restore();   // Arges's stone (x 1255) is torn away when Briareos bursts up under it
    c2c_lump(t); if (typeof c2c_simmer === 'function') c2c_simmer(t);
  } else {                                                                                             // the same rock and lump, when c2_cyclopes.js is not loaded
    const R = C2HH_ROCK; P([[R.x - 120, R.base], [R.x - 128, R.top + 30], [R.x - 96, R.top + 4], [R.x - 20, R.top], [R.x + 70, R.top + 2], [R.x + 112, R.top + 22], [R.x + 124, R.base]]);
    X.fillStyle = '#4e4c52'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#1e1c22'; X.stroke();
    const g = X.createRadialGradient(lx, ly, 4, lx, ly, 90); g.addColorStop(0, 'rgba(255,150,60,.45)'); g.addColorStop(1, 'rgba(255,120,40,0)'); X.fillStyle = g; circ(lx, ly, 90); X.fill();
    ell(lx, ly, 28, 13); X.fillStyle = '#e0702a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#5a1a0a'; X.stroke();
  }
  for (let i = 0; i < 3; i++) { const u = (tt * 0.35 + i / 3) % 1;                                    // smoke curling up off the lump
    ell(lx + Math.sin(u * 5 + i) * 14 + u * 20, ly - 24 - u * 150, 12 + u * 26, 9 + u * 14); X.fillStyle = `rgba(120,116,126,${0.38 * (1 - u)})`; X.fill(); }
}

// ---- the Cyclopes (by CYCLOPS id 0 Brontes, 1 Steropes, 2 Arges) ----
// x keys: as c2_cyclopes ended (Brontes crouched at his rock, Steropes, Arges, all facing left), backing away from the swelling ground
// (Arges passes behind Steropes to stand by Brontes), the stagger after the burst, "nobody dared", backed off further
const C2HH_CY = 925, C2HH_CS = 1.1, C2HH_CSKIN = ['#c49a7a', '#b88e6e', '#cfa584'];
const C2HH_CX = [[840, 800, 790, 770, 755], [1110, 1100, 1080, 1045, 1015], [1380, 950, 935, 905, 885]];
const C2HH_HIT = typeof C2C_HIT_A !== 'undefined' ? C2C_HIT_A : [-0.72, 0.19, Math.atan2(64, -103) - 2 * Math.PI];   // Brontes's hammer resting on the lump (c2_cyclopes's last pose)
function c2hh_cycKeys(i) { const T = c2hh_T(), dl = i === 0 ? 0 : i === 2 ? 0.06 : 0.12;
  return [[T.spin[i] + 0.25, i === 2 ? 1.35 : 0.6], [T.step1 + dl, 0.45], [T.back1 + dl, 0.45], [T.back2 + dl, 0.42]]; }
function c2hh_cycX(t, i) { let x = C2HH_CX[i][0]; c2hh_cycKeys(i).forEach(([a, d], k) => { x = lerp(x, C2HH_CX[i][k + 1], ease((t - a) / d)); }); return x; }
function c2hh_cycMoving(t, i) { return c2hh_cycKeys(i).some(([a, d]) => t > a && t < a + d - 0.06); }
// a hand position for an arm pose (god()'s arm: shoulder + side * px * L, py * L, kept inside the arm's reach)
function c2hh_hand(x, y, s, side, p, drop = 0) {
  const [px, py] = poseOf(p), L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s;
  let tx = sx + side * px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy);
  if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  return [tx, ty, sx, sy];
}
const c2hh_armTo = (x, y, s, side, tx, ty, drop = 0) => { const sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s, L = 150 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };
// one Cyclops at t: { x, y, flip, pose, L, R, look, lookY, mouth, acc, brow ('calm'|'up'|'worry'), hammer (hand index or -1), ha (fixed hammer angle) }
function c2hh_cycState(t, i) {
  const T = c2hh_T(), s = C2HH_CS, x = c2hh_cycX(t, i), sp = T.spin[i], turned = t >= sp;
  const hop = 30 * s * Math.sin(Math.PI * clamp((t - sp) / 0.3));
  const y = C2HH_CY + EARTH_SHAKE.ground - hop;
  const block = poseAt(t, [[0, 'rest'], [T.burst[0] - 0.06 + i * 0.05, 'block'], [T.burst[0] + 0.95 + i * 0.08, 'rest']], 0.25);   // a forearm over the eye against the flying rock
  let L = 'rest', R = 'rest', hammer = 1, ha, look = 1, lookY = 0.4, mouth = 'flat', acc, brow = 'calm', crouch = false;
  if (!turned) {                                                                                      // as c2_cyclopes left them, facing left
    look = -0.3; lookY = i === 0 ? -0.4 : 0.2; mouth = i ? 'smile' : 'flat';
    if (i === 0) { crouch = true; R = [C2HH_HIT[0], C2HH_HIT[1]]; ha = C2HH_HIT[2]; L = [0.25, 0.9]; }   // hammer on the lump, other hand on the rock (c2_cyclopes's end pose)
  } else {
    L = i === 0 ? 'rest' : block; R = i === 0 ? block : 'rest'; hammer = i === 0 ? 0 : 1;            // Brontes keeps his hammer in his far hand (his near hand free)
    if (t < T.burst[0] + 0.15) { look = 1; lookY = 0.55; brow = 'up'; }                               // staring at the swelling humps
    else { look = 0.9; lookY = -0.75; brow = 'up'; }                                                   // up at the giants
    if (t > T.burst[0] && t < T.burst[0] + 0.6) mouth = 'O';
    if (t > T.v_arms && t < T.v_heads) { lookY = -1; look = 0.6; }
    if (t > T.back1 - 0.05) { brow = 'worry'; mouth = 'frown'; lookY = -0.85; look = 1; }
    if (t > T.gyesLook + 0.05) { lookY = -0.95; look = 1; }                                            // Gyes looks down at them
  }
  if (i === 0 && turned) {                                                                            // Brontes
    L = poseAt(t, [[0, 'rest'], [T.three + 0.45, [0.3, -0.7]], [T.burst[0] + 0.45, 'rest']], 0.35);   // his hammer raised, ready, as the humps swell
    if (t > T.gasp && t < T.gasp + 0.55) mouth = 'O';
    if (t > T.arm - 0.3) {                                                                             // his near arm thrown across Arges's chest, holding him back
      const ax = c2hh_cycX(t, 2), u = ease((t - T.arm) / 0.28), tgt = c2hh_armTo(x, C2HH_CY, s, 1, ax + 26, C2HH_CY - 236 * s);
      R = c2hh_mixV(poseOf(R), tgt, u); }
  }
  if (i === 2) {                                                                                      // Arges: the '!' on the spin, backs off past Steropes; the hammer drops on "all the rest"
    if (turned && t < sp + 0.8) acc = '!';
    if (t > T.drop) { hammer = -1; R = poseAt(t, [[T.drop, [0.12, 0.85]], [T.drop + 0.5, 'rest']], 0.3); }
    if (t > T.back1 + 0.2) acc = 'sweat';
  }
  if (i === 1 && turned) {                                                                            // Steropes
    if (t > T.back2 - 0.05) acc = 'sweat';
    if (t > T.back2) L = poseAt(t, [[T.back2, 'rest'], [T.back2 + 0.05, 'fist']], 0.3);             // his fist pulled to his chest
  }
  return { x, y, flip: !turned, pose: crouch ? 'crouch' : 'stand', L, R, look, lookY, mouth, acc, brow, hammer, ha, moving: c2hh_cycMoving(t, i) };
}
// the one round eye as c2_cyclopes draws it (c2c_eye: a big eye that looks anywhere, one heavy red-brown brow), so the faces match
// across the cut; brow 'calm' (level), 'up' (arched: surprise), 'worry' (the inner end raised, the outer end down)
function c2hh_eye(t, g, st, i) {
  const s = C2HH_CS, f = st.flip ? -1 : 1, sk = mixHex(C2HH_CSKIN[i], '#0b0b14', C2HH_DIM), ex = g.head[0] + f * 8 * s, ey = g.head[1] - 4 * s;
  const lid = st.lid >= 1 || blinkAt(t, 60 + i) ? 1 : st.lid || 0, a = 24 * s, b = 20 * s;
  X.save(); X.translate(ex, ey);
  ell(0, 0, a + 3 * s, b + 3 * s); X.fillStyle = sk; X.fill();                                      // cover the cast's eye
  if (lid >= 0.96) { X.beginPath(); X.moveTo(-a, 0); X.quadraticCurveTo(0, 8 * s, a, 0); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke(); }
  else {
    ell(0, 0, a, b); X.fillStyle = '#fbf6e8'; X.fill();
    const px = clamp(st.look, -1, 1) * 13 * s, py = clamp(st.lookY, -1, 1) * 9 * s;
    circ(px, py, 9 * s); X.fillStyle = DARK; X.fill(); circ(px - 3 * s, py - 3.2 * s, 2.6 * s); X.fillStyle = '#fff'; X.fill();
    if (lid > 0.02) { X.save(); ell(0, 0, a, b); X.clip(); const ly = -b + 2 * b * lid; X.fillStyle = sk; X.fillRect(-a - 2, -b - 2, 2 * a + 4, ly + b + 2); X.restore(); }
    ell(0, 0, a, b); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke();
  }
  const bc = '#5a2416', by = -b - 9 * s; X.lineWidth = 7 * s; X.strokeStyle = bc; X.lineCap = 'round'; X.beginPath();
  if (st.brow === 'worry') { X.moveTo(-a - 4 * s, by + 9 * s); X.quadraticCurveTo(-a * 0.4, by + 2 * s, 0, by - 9 * s); X.quadraticCurveTo(a * 0.4, by + 2 * s, a + 4 * s, by + 9 * s); }   // tented up in the middle: worry
  else { const br = st.brow === 'up' ? 0.85 : 0, yb = by - br * 7 * s; X.moveTo(-a - 4 * s, yb + 6 * s); X.quadraticCurveTo(0, yb - 8 * s * br - 4 * s, a + 4 * s, yb + 6 * s); }
  X.stroke();
  X.restore();
  const tt = twos(t);                                                                              // sparks still caught in the beard (c2_cyclopes)
  for (let k = 0; k < 4; k++) { if (Math.sin(tt * 9 + k * 2.3 + i) <= 0.2) continue;
    circ(g.head[0] + (rnd(k * 3 + i + Math.floor(tt * 3)) - 0.5) * g.R * 1.3, g.head[1] + g.R * (0.7 + 0.7 * rnd(k * 5 + i)), 3.2 * s); X.fillStyle = k % 2 ? '#ffb040' : '#ffe080'; X.fill(); }
}
function c2hh_cyc(t, i) {
  const st = c2hh_cycState(t, i), s = C2HH_CS;
  const g = CYCLOPS(i, { t, x: st.x, y: st.y, s, flip: st.flip, pose: st.pose, L: st.L, R: st.R, eyes: 'open', blink: false, look: st.look, lookY: st.lookY,
    mouth: st.mouth, acc: st.acc, dim: C2HH_DIM, walk: st.moving ? 1.8 : 0 });
  if (st.hammer >= 0) {                                                                               // the hammer in his fist, along his forearm
    const drop = st.pose === 'crouch' ? 88 * s : 0, side = st.hammer === 0 ? -1 : 1, hd = g.hands[st.hammer];
    const sh = [st.x + side * 58 * s, st.y - 290 * s + drop + 12 * s], a = st.ha ?? Math.atan2(hd[1] - sh[1], hd[0] - sh[0]);
    HAMMER(hd[0], hd[1], a, s, mixHex(C2HH_CSKIN[i], '#0b0b14', C2HH_DIM));
  }
  c2hh_eye(t, g, st, i);
  return g;
}
// Arges's dropped hammer: falls out of his fist, tumbles and lies in the grass in front of their feet
function c2hh_dropped(t) {
  const T = c2hh_T(); if (t < T.drop) return; const s = C2HH_CS, d = t - T.drop, x0 = c2hh_cycX(T.drop, 2);
  const [hx, hy] = c2hh_hand(x0, C2HH_CY, s, 1, [0.12, 0.85]), gy = 958, fall = Math.min(1, d / 0.3);
  const x = lerp(hx, hx + 26, fall), y = hy + (gy - hy) * fall * fall, a = lerp(Math.PI / 2, 0.18, easeOut(fall)) + (d > 0.3 ? 0.04 * Math.exp(-(d - 0.3) * 9) * Math.sin((d - 0.3) * 40) : 0);
  X.save(); X.translate(x, y); X.rotate(a); const L = 110 * s;
  line(-L * 0.55, 0, L * 0.45, 0, 13 * s, '#4a3220');
  rr(L * 0.45 - 20 * s, -36 * s, 40 * s, 72 * s, 7 * s); X.fillStyle = '#4c5058'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#1c1e24'; X.stroke();
  X.restore();
  if (d > 0.28 && d < 0.9) { const u = (d - 0.28) / 0.62; for (let k = 0; k < 5; k++) { ell(x + (k - 2) * 22 * (0.5 + u), gy - 6 - u * 20, 16 + u * 14, 6 + u * 5); X.fillStyle = `rgba(110,104,96,${0.45 * (1 - u)})`; X.fill(); } }   // a puff where it lands
}

// ---- the Hundred-Handers: a fan of arms (rings unfolding), a crowd of heads, then the cast body and main head ----
function c2hh_geo(t, i) {
  const s = C2HH_HS, tt = twos(t), x = C2HH_HX[i], rise = c2hh_rise(t, i), y = C2HH_HY + (1 - rise) * 700 * s + EARTH_SHAKE.ground;
  const br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, shY = y - 290 * s + br * 0.5;
  return { s, tt, x, y, rise, br, shY, sk: mixHex(C2HH_SKIN[i], '#0b0b14', C2HH_DIM) };
}
// how far ring j of giant i is open (0 folded up in a tight bundle .. 1 spread like a tree's crown)
function c2hh_open(t, i, j) { const T = c2hh_T(); return easeOut((t - T.spread[i] - j * 0.075) / 0.38) * (i ? 0.8 : 1) * (1 - 0.35 * ease((t - T.relax - j * 0.04) / 0.8)); }   // the brothers open a little less than Cottus; all settle in the wide (inside the place's edge)
// a colour as #rrggbb (callers pass shade() results, which are rgb() strings; shade() itself only reads hex)
const c2hh_hex = c => c[0] === '#' ? c : '#' + c.match(/[\d.]+/g).slice(0, 3).map(v => Math.round(+v).toString(16).padStart(2, '0')).join('');
function c2hh_handAt(x, y, a, s, col, u, k) {                                                         // an open hand at an arm's end: palm, four spread fingers, the thumb out to the side
  const ol = shade(c2hh_hex(col), 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();                               // one dark silhouette outline round the whole hand
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
function c2hh_fan(t, i, G, o = {}) {
  const { s, tt, x, shY, sk } = G, N = C2HH_RINGS, T = c2hh_T();
  for (let j = N - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const u = o.open ? o.open(j) : 0, af = 0.07 + 0.024 * j, ao = 0.36 + (j / (N - 1)) * 0.7;          // radians from straight up: folded / open
    let a = lerp(af, ao, u) + (rnd(j * 5 + i * 3 + k) - 0.5) * 0.12 * u + (0.035 + 0.055 * u) * Math.sin(tt * 2.3 - j * 0.45 + i * 1.3 + (k > 0 ? 0.6 : 0));   // swaying like branches in wind
    for (const r of o.ripple || []) { const ph = (t - r) * 9 - j * 0.75; if (ph > 0 && ph < Math.PI) a += 0.13 * Math.sin(ph); }   // a wave running out through the rings
    const ang = -Math.PI / 2 + k * a, L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s;
    const bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L;
    const mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    const col = shade(sk, 0.84 - 0.012 * j), ol = shade(sk, 0.48);
    X.lineCap = 'round'; X.lineJoin = 'round';
    X.strokeStyle = ol; X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = col; X.lineWidth = 18 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    c2hh_handAt(ex, ey, Math.atan2(ey - my, ex - mx), s, shade(sk, 0.94), u, k);
  }
}
// where giant i's head h (0..7 the crowd, 8 the main head) looks at t: [lx, ly] (-1..1), and whether it blinks
function c2hh_wander(t, seed, d, ax, ay, bx = 0) {
  const k = Math.floor((t + rnd(seed) * d) / d), ph = (t + rnd(seed) * d) / d - k, tg = n => [bx + (rnd(seed * 3.1 + n * 1.7) * 2 - 1) * ax, (rnd(seed * 5.3 + n * 2.9) * 2 - 1) * ay];
  return c2hh_mixV(tg(k - 1), tg(k), ease(ph / 0.22));
}
function c2hh_look(t, i, h) {
  const T = c2hh_T(), seed = 31 + i * 17 + h * 5;
  let v = c2hh_wander(t, seed, 1.7 + rnd(seed) * 0.8, 0.55, 0.3, -0.15);                              // calm: looking around at everything
  v = c2hh_mixV(v, c2hh_wander(t, seed + 9, 0.5 + rnd(seed * 2) * 0.45, 1, 0.75), ease((t - T.turn - h * 0.015) / 0.12));   // on "fifty heads": every head a different way
  if (i !== 0) v = c2hh_mixV(v, [i === 1 ? 1 : -1, -0.35], ease((t - T.spread[0] - 0.1 - h * 0.03) / 0.2) * (1 - ease((t - T.turn + 0.05) / 0.1)));   // his brothers turn to watch Cottus's arms open
  const tn = T.name[i], nm = ease((t - tn - h * 0.02) / 0.12) * (1 - ease((t - tn - 1.0) / 0.25));    // on his name: all to the front together
  v = c2hh_mixV(v, [0, 0.1], nm);
  if (i === 2) v = c2hh_mixV(v, [-0.95, 0.85], ease((t - T.gyesLook - h * 0.015) / 0.2));             // Gyes looks down at the Cyclopes
  v = c2hh_mixV(v, [v[0] * 0.25, -1], ease((t - T.up - h * 0.025) / 0.3));                             // all look up at the sky
  const unison = t > tn + 0.42 && t < tn + 0.55;
  const dusty = t < T.burst[i] + 0.75;                                                                // eyes squeezed shut against the dust as they come up
  const mur = t > T.turn && t < T.turn + 2.3 ? Math.max(0, Math.sin(twos(t) * 8 + h * 1.9 + i * 2.3)) : 0;   // the murmur of the fifty heads
  return { lx: v[0], ly: v[1], mur, shut: dusty || unison || (!(t > tn && t < tn + 1.0) && blinkAt(t, 200 + i * 13 + h * 7)) };
}
function c2hh_crowd(t, i, G, headX, headY, tl) {
  const { s, tt, sk } = G, R = 58 * s, heads = [];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2);
    heads.push([headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), headY + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s, R * 0.62, h]); }
  heads.sort((a, b) => a[1] - b[1]);
  const npx = G.x, npy = G.shY - 20 * s; if (tl) { X.save(); X.translate(npx, npy); X.rotate(tl); X.translate(-npx, -npy); }
  for (const [hx, hy, r, h] of heads) { const lk = c2hh_look(t, i, h), ox = lk.lx * 10 * s, oy = lk.ly * (lk.ly < 0 ? 8.5 : 6) * s;
    circ(hx, hy, r); X.fillStyle = shade(sk, 0.92); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.5); X.stroke();
    X.save(); circ(hx, hy, r); X.clip(); X.fillStyle = mixHex('#4a4038', '#0b0b14', C2HH_DIM); X.fillRect(hx - r, hy - r, 2 * r, r * 0.55 + oy * 0.5); X.restore();   // a cap of hair like the main head's
    for (const k2 of [-1, 1]) { const ex = hx + ox + k2 * 10.5 * s, ey = hy + 3 * s + oy;
      if (lk.shut) line(ex - 4.5 * s, ey, ex + 4.5 * s, ey, 3 * s, DARK); else { ell(ex, ey, 3.8 * s, 5.2 * s); X.fillStyle = DARK; X.fill(); } }
    if (lk.mur > 0.15) { ell(hx + ox * 1.2, hy + 17 * s + oy, 5 * s, (1.5 + 5 * lk.mur) * s); X.fillStyle = '#3a1a18'; X.fill(); }
    else line(hx + ox * 1.2 - 6 * s, hy + 17 * s + oy, hx + ox * 1.2 + 6 * s, hy + 17 * s + oy, 3 * s, DARK);
  }
  if (tl) X.restore();
}
// giant i at t; o = { open(j), ripple: [t0..], L, R, tilt }; layer 'fan' draws the arms behind, 'body' the heads and the cast body
function c2hh_hh(t, i, layerName, o = {}) {
  const G = c2hh_geo(t, i); if (G.rise <= 0) return null;
  const T = c2hh_T(), s = G.s, climbing = G.rise < 1;
  X.save(); if (climbing) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + C2HH_HY + 2); X.clip(); }
  let g = null;
  if (layerName === 'fan') c2hh_fan(t, i, G, o);
  else {
    const main = c2hh_look(t, i, 8), up = ease((t - T.up - 0.05) / 0.35), stood = ease((t - T.burst[i] - 0.85) / 0.6);
    const look = main.lx, lookUp = Math.max(-main.ly, 1.8 * up), tilt = (o.tilt || 0) - 0.32 * up, f = C2HH_FLIP[i] ? -1 : 1;
    const headX = G.x + look * 6 * s, headY = G.shY - 72 * s + G.br;
    c2hh_crowd(t, i, G, headX, headY, tilt * f);
    const wonder = t > T.burst[i] + 0.75 && t < T.burst[i] + 1.5, gy = i === 2 && t > T.gyesLook && t < T.up;
    const face = { eyes: t < T.burst[i] + 0.75 ? 'closed' : wonder ? 'big' : 'open', mouth: wonder ? 'O' : main.mur > 0.4 ? 'O' : t > T.spread[i] + 0.3 && t < T.turn ? 'smile' : 'flat', brow: gy ? 0.45 : undefined };   // a calm small smile as his arms open   // first look at the world; the murmur; Gyes's stern look down
    const out = [0.7, 0.05], lower = c => stood < 0.5 ? c2hh_mixV(c, out, stood * 2) : c2hh_mixV(out, [-0.05, 0.97], stood * 2 - 1);   // arms come down from the climb out to the sides, then hang
    const hang = [-0.05, 0.97], climbL = [0.2, -0.98], climbR = [0.25, -0.95];
    g = HUNDRED(i, { skin: C2HH_SKIN[i], tunic: C2HH_TUNIC[i], t, x: G.x, y: G.y, s, flip: C2HH_FLIP[i], dim: C2HH_DIM, arms: 0, heads: 0, mouth: face.mouth, eyes: face.eyes, brow: face.brow, blink: !main.shut ? undefined : false,
      L: o.L || lower(climbL), R: o.R || lower(climbR), look, lookUp, tilt });
    { const hipY = G.y - 150 * s, sy = G.y - 290 * s + G.br * 0.5;                                    // a rope belt and the earth still on his tunic and shoulders
      rr(G.x - 50 * s, hipY - 46 * s, 100 * s, 13 * s, 6 * s); X.fillStyle = mixHex('#6a5a40', '#0b0b14', C2HH_DIM); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#2a2418'; X.stroke();
      line(G.x + 18 * s, hipY - 40 * s, G.x + 24 * s, hipY - 4 * s, 5 * s, mixHex('#6a5a40', '#0b0b14', C2HH_DIM));
      for (let k = 0; k < 3; k++) { ell(G.x + (rnd(k * 3 + i) - 0.5) * 90 * s, sy + (30 + rnd(k * 7 + i) * 150) * s, (9 + 7 * rnd(k)) * s, (5 + 3 * rnd(k * 2)) * s); X.fillStyle = 'rgba(40,32,24,.3)'; X.fill(); }
      for (const k of [-1, 1]) { ell(G.x + k * 46 * s, sy - 4 * s, 16 * s, 6 * s); X.fillStyle = 'rgba(70,56,40,.8)'; X.fill(); } }
    if (main.shut) { const [hx, hy] = g.head; for (const k of [-1, 1]) { const ex = hx + f * 10 * s + k * 20 * s; ell(ex + f * 3 * s, hy + 2 * s, 8 * s, 11 * s); X.fillStyle = G.sk; X.fill(); line(ex - 8 * s, hy + 2 * s, ex + 8 * s, hy + 2 * s, 4 * s, DARK); } }   // the main head blinks in unison
  }
  X.restore();
  return g;
}

// ---- the ground: humps swelling before the burst, the torn ring after ----
function c2hh_bulges(t) {
  const T = c2hh_T(), tt = twos(t), dk = '#1a2a24', lt = '#2c4034', ol = '#0c1612';
  C2HH_HX.forEach((x, i) => {
    if (t > T.burst[i] + 0.03) return; const b = ease((t - T.bulge[i]) / 1.25) + 0.15 * clamp((t - T.t0) / 0.6); if (b <= 0) return;
    const jx = Math.sin(tt * 47 + i) * 4 * b, w = 165 * (0.55 + 0.45 * b), h = 18 + 92 * b, y = C2HH_HY + 6;
    X.beginPath(); X.ellipse(x + jx, y, w, h, 0, Math.PI, 0); X.closePath(); const g = X.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, lt); g.addColorStop(1, dk); X.fillStyle = g; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
    X.strokeStyle = '#3e5a2a'; X.lineWidth = 3; X.beginPath(); for (let k = 0; k < 9; k++) { const gx = x + jx - w * 0.8 + k * w * 0.2, gy = y - h * Math.sqrt(Math.max(0, 1 - ((gx - x - jx) / w) ** 2)); X.moveTo(gx, gy + 2); X.lineTo(gx + Math.sin(tt * 3 + k) * 3, gy - 10); } X.stroke();   // grass on the hump
    const cr = clamp((b - 0.3) / 0.6); if (cr > 0) {                                                       // cracks spreading over it, lit orange from below (as c2_cyclopes's rifts)
      const gl = X.createRadialGradient(x + jx, y - h * 0.5, 4, x + jx, y - h * 0.5, w * 1.1); gl.addColorStop(0, `rgba(255,150,60,${0.35 * cr})`); gl.addColorStop(1, 'rgba(255,120,40,0)'); X.fillStyle = gl; X.fillRect(x + jx - w * 1.1, y - h - w * 0.6, w * 2.2, h + w * 0.7);
      for (const [lw, col] of [[9, `rgba(255,150,60,${0.55 * cr})`], [4, '#ffcf7a']]) { X.strokeStyle = col; X.lineWidth = lw;
        for (let k = 0; k < 6; k++) { const sd = i * 13 + k, u0 = (rnd(sd) - 0.5) * 1.3, px = x + jx + u0 * w * 0.6, py = y - h * Math.sqrt(Math.max(0, 1 - (u0 * 0.6) ** 2)) + 6;   // jagged cracks running down from near the top
          X.beginPath(); X.moveTo(px, py); let cx = px, cy = py; const dir = u0 < 0 ? -1 : 1;
          for (let q = 1; q <= 3; q++) { const f = Math.min(1, cr * 3 - (q - 1)); if (f <= 0) break; cx += dir * (10 + 22 * rnd(sd * 3 + q)) * f; cy += (12 + 16 * rnd(sd * 5 + q)) * f * h / 100; X.lineTo(cx + (q % 2 ? 7 : -7), cy); }
          X.stroke(); } } }
    for (let k = 0; k < 4; k++) { const u = (tt * 1.3 + k / 4 + i * 0.3) % 1;                          // dust and pebbles spurting from the cracks
      ell(x + jx + (rnd(k + i * 5) - 0.5) * w, y - h - u * 70 * b, 10 + u * 22, 6 + u * 9); X.fillStyle = `rgba(110,104,96,${0.5 * b * (1 - u)})`; X.fill();
      circ(x + jx + (rnd(k * 3 + i) - 0.5) * w * 1.2, y - h * 0.6 - Math.abs(Math.sin(u * Math.PI)) * 30 * b, 4); X.fillStyle = '#5a5248'; X.fill(); }
  });
}
function c2hh_ring(t) {
  const T = c2hh_T(), a = ease((t - T.burst[0] - 0.05) / 1.6); if (a <= 0) return;
  const r = C2HH_RING, k = 0.4 + 0.6 * a; X.save(); X.lineCap = 'round';
  for (let j = 0; j < 52; j++) { const an = j / 52 * Math.PI * 2, x = r.x + Math.cos(an) * r.rx * k, y = r.y + Math.sin(an) * r.ry * k, sz = 10 + 14 * rnd(j * 3.1);
    ell(x, y, sz * 1.7, sz * 0.45); X.fillStyle = `rgba(78,62,46,${0.9 * a})`; X.fill();                       // churned earth, paler than the night grass
    if (j % 3 === 0) { circ(x + (rnd(j) - 0.5) * 30, y - 6, 5 + 4 * rnd(j * 7)); X.fillStyle = `rgba(104,86,64,${a})`; X.fill(); } }
  for (let i = 0; i < 3; i++) {                                                                         // torn patches where each one came up, cracks running out
    ell(C2HH_HX[i], C2HH_HY + 6, 150 * a, 20 * a); X.fillStyle = `rgba(52,40,30,${0.9 * a})`; X.fill();
    for (let j = 0; j < 5; j++) { const sx = C2HH_HX[i] + (j - 2) * 55, side = j < 2 ? -1 : j > 2 ? 1 : (i - 1 || 1), L = (70 + 80 * rnd(i + j * 5)) * a;
      X.strokeStyle = `rgba(36,28,20,${0.9 * a})`; X.lineWidth = 4; X.beginPath(); X.moveTo(sx, C2HH_HY + 12); X.lineTo(sx + side * L * 0.5, C2HH_HY + 12 + L * 0.08); X.lineTo(sx + side * L, C2HH_HY + 14 + L * 0.16); X.stroke(); } }
  X.restore();
}
// ---- the burst: flying rock and dust; then dust and pebbles still raining off the giants ----
function c2hh_rocks(t) {
  const T = c2hh_T();
  C2HH_HX.forEach((x0, i) => { for (let k = 0; k < 15; k++) {
    const sd = i * 31 + k, t0 = T.burst[i] + rnd(sd) * 0.1, d = t - t0; if (d <= 0) continue;
    let vx = (rnd(sd * 3.3) - 0.5) * 700; const vy = -(620 + 760 * rnd(sd * 5.1)), gY = 925 + 80 * rnd(sd * 7.7), px = x0 + (rnd(sd * 2.2) - 0.5) * 200;
    const tl = (-vy + Math.sqrt(vy * vy + 2 * 1900 * (gY - C2HH_HY + 10))) / 1900, dd = Math.min(d, tl);    // flight time until it lands
    if (px + vx * tl > 1960) vx = -vx;                                                                 // nothing lands past the frame's right edge
    const x = px + vx * dd, y = C2HH_HY - 10 + vy * dd + 950 * dd * dd, r = (9 + 15 * rnd(sd * 9)) * (k % 4 ? 1 : 1.6), rot = (rnd(sd) - 0.5) * 14 * dd;
    X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let q = 0; q < 6; q++) { const a = q / 6 * Math.PI * 2, rr2 = r * (0.7 + 0.4 * rnd(sd + q)); X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.8); }
    X.closePath(); X.fillStyle = k % 3 ? '#4c4842' : '#3a3026'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#18160f'; X.stroke(); X.restore(); } });
}
function c2hh_dust(t) {
  const T = c2hh_T();
  C2HH_HX.forEach((x0, i) => { for (let k = 0; k < 9; k++) {
    const sd = i * 17 + k, d = t - T.burst[i] - rnd(sd) * 0.15; if (d <= 0 || d > 2.6) continue; const u = d / 2.6;
    const x = x0 + (rnd(sd * 3) - 0.5) * 300 + (rnd(sd * 5) - 0.5) * 160 * easeOut(u), y = C2HH_HY - 10 - 190 * easeOut(u) * (0.5 + rnd(sd * 7) * 0.5), r = 50 + 120 * easeOut(u);
    ell(x, y, r, r * 0.55); X.fillStyle = `rgba(104,98,92,${0.5 * (1 - u) * (1 - u)})`; X.fill(); } });
}
function c2hh_rain(t) {                                                                               // loose earth still falling off their arms and shoulders
  const T = c2hh_T();
  C2HH_HX.forEach((x0, i) => { const st = T.burst[i] + 0.6; if (t < st) return; const dens = 0.45 + 0.55 * Math.exp(-(t - st) / 2.5);
    for (let k = 0; k < 12; k++) { const sd = i * 41 + k, per = 1.1 + rnd(sd) * 0.6, ph = ((t - st) / per + rnd(sd * 3)) % 1, cyc = Math.floor((t - st) / per + rnd(sd * 3));
      if (rnd(sd * 7 + cyc) > dens) continue; const x = x0 + (rnd(sd * 11 + cyc) - 0.5) * 520, y0 = 300 + rnd(sd * 13 + cyc) * 280, y = y0 + (C2HH_HY - y0) * ph * ph;
      if (ph * ph > 0.96) continue; circ(x, y, 2.5 + 3 * rnd(sd)); X.fillStyle = '#5a5248'; X.fill(); line(x, y - 14 * ph, x, y - 2, 2, 'rgba(110,104,96,.45)'); } });
}
// ---- the Titans on the ridge (right, behind Gyes): they flinch at the burst, shrink back on "nobody dared"; Kronos unmoved ----
// the Titans on the ridge, in c1's row as c2_cyclopes left them (facing left; Kronos last, arms folded, never moving):
// they flinch back from the burst, the near ones turn to stare at the giants, and on "nobody dared" they all shrink back murmuring
const C2HH_TROW = typeof C1K_ROW !== 'undefined' ? C1K_ROW : [[9, false], [8, false], [7, false], [6, false], [5, false], [10, false], [0, true], [1, true], [2, true], [3, true], [4, true], [11, true]];
const C2HH_TX0 = typeof C1K_X0 !== 'undefined' ? C1K_X0 : 935, C2HH_TDX = typeof C1K_DX !== 'undefined' ? C1K_DX : 71, C2HH_TS = typeof C1K_S !== 'undefined' ? C1K_S : 0.46;
function c2hh_titans(t) {
  const T = c2hh_T();
  onRidge(() => { for (let k = 0; k < 12; k++) {
    const [i] = C2HH_TROW[k], x = C2HH_TX0 + k * C2HH_TDX, yy = RIDGE_Y(x) + 6 + EARTH_SHAKE.ridge, kr = i === 11, s = kr ? C2HH_TS * 0.9 : C2HH_TS;
    const fl = T.burst[0] + 0.06 + 0.02 * k, sh = T.shrink + rnd(k * 3) * 0.18, turnT = T.burst[1] + 0.35 + 0.06 * k;
    const flip = kr || k > 6 || t < turnT;                                                          // the near six turn round to stare at the giants
    const f = flip ? -1 : 1;
    let lean = 0, L = 'rest', R = 'rest', eyes = 'open', mouth = 'flat', lookUp = -0.1, brow = 0, look = 0, tilt = 0;
    if (!kr) {
      lean = -0.2 * ease((t - fl) / 0.14) * (1 - 0.6 * ease((t - fl - 0.5) / 0.9)) - 0.13 * ease((t - sh) / 0.35);
      if (t > fl && t < fl + 0.8) { eyes = 'big'; mouth = 'O'; }
      if (t > fl + 0.8) { lookUp = 0.45; mouth = 'frown'; brow = -0.3; }                              // up at the giants, uneasy
      if (t > T.spread[0] && t < T.spread[0] + 0.7 && k % 3 === 0) { eyes = 'big'; mouth = 'O'; }
      if (t > sh) { brow = 0.6; eyes = 'open'; lookUp = 0.5; mouth = t < sh + 1.1 && (k + Math.floor(twos(t) * 6)) % 2 ? 'O' : 'frown'; }   // their uneasy murmur
      R = poseAt(t, [[0, 'rest'], [fl, k % 2 ? 'block' : 'rest'], [fl + 1.1, 'rest'], [sh, k % 3 === 1 ? 'block' : 'rest'], [sh + 1.3, 'rest']], 0.15);
      L = poseAt(t, [[0, 'rest'], [fl, k % 3 === 0 ? 'shrug' : 'rest'], [fl + 1.0, 'rest'], [sh, k % 2 ? 'rest' : 'fist']], 0.2);
    } else { eyes = 'half'; brow = 1; lookUp = -0.3; look = -0.2; }                                    // Kronos: unmoved, arms folded, half-lidded
    if (kr) { const fistsL = [0.16, 0.9]; L = c2hh_armTo(x, yy, s, -1, x + 22 * s, yy - 290 * s + 78 * s); R = c2hh_armTo(x, yy, s, 1, x - 20 * s, yy - 290 * s + 66 * s); void fistsL; }
    const ang = f * lean, back = kr ? 0 : -f * 9 * Math.max(0, -lean - 0.05) / 0.15;               // leaning back, a small step away
    X.save(); X.translate(x + back, yy); X.rotate(ang); X.translate(-x, -yy);
    TITAN(i, { t, x, y: yy, s, flip, L, R, eyes, mouth, lookUp, brow, look, tilt, shine: 0.22, dim: kr ? 0.24 : 0.14, seed: i });
    X.restore();
  } });
}

// the stars keep wheeling as they did through c2_cyclopes (the same slow turn, counted from that shot's start)
const C2HH_STAR0 = () => { const sh = TL.shots.find(s => s.id === 'c2_cyclopes'); return sh ? sh.t0 : c2hh_T().t0; };
// fireflies drifting low over the grass, scattered by the burst (they lift and swirl away from the three)
function c2hh_flies(t) {
  const T = c2hh_T(), tt = twos(t);
  for (let k = 0; k < 28; k++) { const x0 = -80 + rnd(k * 4.3 + 1) * 2300, y0 = 760 + rnd(k * 6.1) * 200, d = Math.max(0, t - T.burst[0] - rnd(k) * 0.3);
    const away = Math.sign(x0 - 1600) || 1, sc = 1 - Math.exp(-d * 1.4);
    const x = x0 + Math.sin(tt * 1.1 + k * 1.7) * 22 + away * sc * (60 + 90 * rnd(k * 3)), y = y0 + Math.cos(tt * 1.4 + k) * 14 - sc * (90 + 160 * rnd(k * 5));
    const a = 0.3 + 0.65 * Math.abs(Math.sin(tt * 2.1 + k * 1.3));
    const g = X.createRadialGradient(x, y, 1, x, y, 14); g.addColorStop(0, `rgba(220,255,150,${0.5 * a})`); g.addColorStop(1, 'rgba(220,255,150,0)'); X.fillStyle = g; circ(x, y, 14); X.fill();
    circ(x, y, 3); X.fillStyle = `rgba(236,255,170,${a})`; X.fill(); }
}
// grass tufts combed by the night wind (as c2_cyclopes's), flattened outward by the burst
function c2hh_grass(t, y0, y1, n, seed) {
  const T = c2hh_T(), tt = twos(t);
  X.lineCap = 'round'; X.lineWidth = 4; X.strokeStyle = '#122019'; X.beginPath();
  for (let k = 0; k < n; k++) { const x = -150 + rnd(k * 3.1 + seed) * 2400, y = y0 + rnd(k * 5.3 + seed) * (y1 - y0), h = 16 + 14 * rnd(k * 7 + seed);
    let bend = Math.sin(tt * 1.6 + x * 0.008) * 5 + Math.sin(tt * 3.1 + k) * 1.5;
    for (const [i, h0] of T.burst.entries()) { const d = t - h0; if (d < 0 || d > 1.4) continue; const R = 80 + d * 900, dx = x - C2HH_HX[i]; bend += Math.sign(dx) * 22 * Math.exp(-((Math.abs(dx) - R) ** 2) / 9000) * (1 - d / 1.4); }
    for (const j of [-1, 0, 1]) { X.moveTo(x + j * 5, y); X.lineTo(x + j * 5 + bend + j * 4, y - h * (j ? 0.75 : 1)); } }
  X.stroke();
}

// the place with everyone as they are at t (every view draws this same world); o.hh(i) passes per-view changes to a giant
function c2hh_place(t, o = {}) {
  const T = c2hh_T(), out = { hh: [], cyc: [] };
  PLACES.earth_night(t, { gaia: c2hh_gaia(t), skyFace: c2hh_sky(t), quake: c2hh_quake(t), rifts: c2hh_rifts(t), starTurn: 0.0016 * (t - C2HH_STAR0()),
    back: () => { c2hh_flies(t); const bl = o.focus !== undefined || o.bgBlur; if (bl) { X.save(); X.filter = 'blur(6px)'; } c2hh_titans(t); if (bl) X.restore(); c2hh_grass(t, 902, 930, 120, 2); },   // out of focus behind the giants in the mediums
    cast: () => {
      c2hh_ring(t); c2hh_bulges(t); c2hh_forge(t);
      for (const i of [2, 1, 0]) out.cyc[i] = c2hh_cyc(t, i);                                            // Arges (passing behind Steropes), Steropes, Brontes (his arm over Arges's chest)
      c2hh_dropped(t);
      const opt = i => ({ open: j => c2hh_open(t, i, j), ripple: [T.name[i]], ...(o.hh ? o.hh(i) : {}) });
      if (o.focus === undefined) {
        for (const i of [1, 2, 0]) c2hh_hh(t, i, 'fan', opt(i));                                          // all the fans behind all the bodies (Cottus's on top)
        for (const i of [0, 1, 2]) out.hh[i] = c2hh_hh(t, i, 'body', opt(i));
      } else {                                                                                             // a medium on one giant: his brothers out of focus behind him
        const f = o.focus, rest = [0, 1, 2].filter(i => i !== f);
        X.save(); X.filter = 'blur(7px) brightness(0.32) saturate(0.5)'; for (const i of rest) c2hh_hh(t, i, 'fan', opt(i)); for (const i of rest) out.hh[i] = c2hh_hh(t, i, 'body', opt(i)); X.restore();
        c2hh_hh(t, f, 'fan', opt(f)); out.hh[f] = c2hh_hh(t, f, 'body', opt(f));
      }
    },
    front: () => { c2hh_rocks(t); c2hh_dust(t); c2hh_rain(t); c2hh_grass(t, 990, 1080, 150, 5); } });
  return out;
}

// a name tag on its giant's broad plain chest (the sky above is full of arms and heads): the box sits under the main head, its line
// runs straight up from the box and stops at the bottom of the main head; the box follows him through the camera moves
function c2hh_tag(t, g, t0, tEnd, text) {
  if (!g || t < t0 || t > tEnd + 0.3) return; screen();
  const s = C2HH_HS, [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, [, cy] = w2s(g.head[0], g.head[1] + 150 * s);
  const w = txtW(text, PL.font, 52) + PAD.l + PAD.r, bx = clamp(hx - w / 2, SAFE_X, 1920 - SAFE_X - w), by = clamp(cy, SAFE_Y, 1080 - SAFE_Y - 98);
  const ex = clamp(hx, bx + 20, bx + w - 20), ey = hy + Math.sqrt(Math.max(0, R * R - (ex - hx) ** 2)) + 4;
  cueIn(t, t0, tEnd, ex, ey, () => { if (by > ey + 6) { line(ex, by, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill(); }
    box(bx, by, w, 98); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c2hh_k = (t, z, x, y) => [t, z, x / 1920, y / 1080];

// ---------- 4. views ----------
VIEW('hh_burst', (t, V) => {                                       // LowAngle Wide: the forge, the humps, the burst
  const T = c2hh_T(), q = c2hh_quake(t), hh = handheld(t, 1.2 + 5 * q, 5), [kx, ky] = c2hh_kick(t);
  camPath(t, [c2hh_k(V.t, 1.0, 1080, 560), c2hh_k(T.burst[0], 1.02, 1110, 552), c2hh_k(V.t1, 1.05, 1160, 540)], hh[0] + kx, hh[1] + ky);
  c2hh_place(t);
});
VIEW('hh_arms', (t, V) => {                                        // Medium on Cottus: his arms open ring after ring against the stars
  const T = c2hh_T();
  camPath(t, [c2hh_k(V.t, 2.5, 1600, 500), c2hh_k(T.spread[0] + 0.3, 2.5, 1600, 494), c2hh_k(V.t1, 2.56, 1600, 482)]);   // a slow tilt up with the opening arms
  c2hh_place(t, { focus: 0 });
});
VIEW('hh_heads', (t, V) => {                                       // CraneUp to the heads, a tag on each name; + beat space ("and nobody dared")
  const T = c2hh_T();
  camPath(t, [c2hh_k(V.t, 1.3, 1332, 760), c2hh_k(T.cottus - 0.05, 1.3, 1332, 720), c2hh_k(T.crane1, 1.3, 1332, 630), c2hh_k(T.b_space - 0.02, 1.31, 1330, 626),
    c2hh_k(T.b_space + 0.5, 1.0, 1110, 596), c2hh_k(V.t1, 1.015, 1135, 604)]);
  const w = c2hh_place(t, { bgBlur: t < T.b_space + 0.15 });
  c2hh_tag(t, w.hh[0], T.tagA, T.tagAEnd, 'COTTUS'); c2hh_tag(t, w.hh[1], T.tagB, T.tagBEnd, 'BRIAREOS'); c2hh_tag(t, w.hh[2], T.tagC, T.tagCEnd, 'GYES');
});

SHOT('c2_hundred', {
  plan(S) {
    const T = c2hh_T();
    // the hills heave under the forge
    sfx(T.spin[0] + 0.3, 'step-warrior', 0.45); sfx(T.spin[1] + 0.3, 'step-warrior', 0.35);           // they land from their spin
    [0.55, 0.85, 1.15].forEach(d => sfx(T.spin[2] + d, 'step-warrior', 0.25));                        // Arges scurries off the swelling ground
    T.bulge.forEach(b => sfx(b + 0.7, 'rock-crack', 0.2));                                           // the humps crack
    sfx(T.burst[0], 'stone-ceiling-burst', 1.0); sfx(T.burst[0] + 0.03, 'rock-crack', 0.8);           // the ground bursts on "stronger"
    sfx(T.gasp, 'gasp-male', 0.8);                                                                   // Brontes's gasp (his O mouth)
    sfx(T.burst[0] + 0.55, 'debris-fall', 0.6);                                                      // the rock comes down
    sfx(T.drop + 0.3, 'stamp-thud', 0.5);                                                            // Arges's hammer hits the grass
    sfx(T.step1 + 0.2, 'step-warrior', 0.45);                                                        // they stagger back
    sfx(T.spread[0], 'lore-hundred-handers-a', 0.6); sfx(T.spread[0] + 0.3, 'whoosh-air', 0.35); // the arms ripple open
    EV.push({ t: +(T.turn).toFixed(3), name: 'bed-giants-murmur', gain: 0.7, len: 2.6 });              // many deep voices at once: the fifty heads
    [[T.tagA, 'COTTUS'], [T.tagB, 'BRIAREOS'], [T.tagC, 'GYES']].forEach(([t0, s]) => { sfx(t0 + 0.02, 'pop-explainer', 0.28); typeTicks(s, t0 + 0.2, 34, 0.2); });
    // out to the wide
    [0, 0.2, 0.4].forEach(d => sfx(T.back1 + 0.12 + d, 'step-warrior', 0.6));                        // three heavy steps back
    sfx(T.shrink + 0.1, 'vox-hmm', 0.3);                                                             // the Titans' low uneasy murmur
    [0, 0.22].forEach(d => sfx(T.back2 + 0.14 + d, 'step-warrior', 0.45));                           // and further back
  },
  amb: [{ name: 'bed-night-crickets', gain: 0.22 }, { name: 'wind-hills', gain: 0.14 }],
});
