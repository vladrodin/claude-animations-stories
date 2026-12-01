// c2_cyclopes (earth_night), script v2.1: "Earth and Sky kept having children, each one stranger than the last. Next came three sons:
// the Cyclopes. Their name meant round-eyed, because each had one round eye in the middle of his forehead. Their names were Brontes,
// Steropes and Arges: Thunder, Lightning and Bright. Their parents were not subtle. Still, the names fit. These three were strong and
// skilled, and one day they would hand over the thunderbolt itself."
// Round 2 (27 Nov), answering "plain, details missing / more life / characters interact": the hills never stop living (fireflies lift
// off the shaking slopes in a cloud, pebbles hop, stars wheel slowly, grass ripples, sparks drift from the rifts and the forge), every
// story word gets a face change, and every action gets a reaction from someone else on screen.
// Staging: the Titans stand in their row on the ridge as c1 left it (Kronos last, arms folded, never moving); Gaia's face in her hill
// (left), Ouranos's starry face above (frowning, never afraid). Glowing cracks spread on "children"; three rifts burst on "Next / three /
// sons" and the three hill-sized smiths haul themselves out (Brontes 840, Steropes 1110, Arges 1380); a red-hot lump flies out of
// Brontes's rift onto his flat rock (x 660). Each brother has his own rock: Brontes the flat rock, Steropes and Arges a low stone in
// front-left of each (the script's @action "each strikes his rock"), struck on "Thunder", "Lightning", "Bright".
// Views: shake (wide, banner, quake) | ridge_watch (medium on the Titans) | cyc_rise (low wide, crane up) | cyc_tag (close-up on
// Brontes's eye; + beat cyc_blink: Steropes and Arges) | cyc_names (medium, tags, three strikes) | cyc_deadpan (wide between Gaia and
// Ouranos) | anvil (low medium, the blow, the Titans flinch) | bolt_glint (insert: a bolt flashes in the sparks).
// Layout (as the c4_first pilot): 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.
// Kept for c2_hundred / c2_hidden (they call them): c2c_rock(), c2c_lump(t), c2c_simmer(t), C2C_ROCK.

// ---------- 1. word times (never typed by hand) ----------
let c2c_t = null;
function c2c_T() {
  if (c2c_t) return c2c_t;
  const sh = TL.shots.find(s => s.id === 'c2_cyclopes'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, earth: w('Earth and Sky'), sky: w('Sky kept'), children: w('children'), each: w('each one stranger'), stranger: w('stranger'),
    than: w('than the last'), last: w('last'), next: w('Next came'), three: w('three sons'), sons: w('sons'), cyc: w('the Cyclopes'),
    name: w('Their name meant'), round: w('round-eyed'), because: w('because each'), oneEye: w('one round eye'), middle: w('middle'), forehead: w('forehead'),
    names: w('Their names were'), br: w('Brontes'), st: w('Steropes'), ar: w('Arges'), th: w('Thunder'), li: w('Lightning'), bri: w('Bright'),
    par: w('Their parents'), were2: w('were not subtle'), subtle: w('subtle'), still: w('Still'), fit: w('the names fit'), fitw: w('fit'),
    these: w('These three'), strong: w('strong and skilled'), skilled: w('skilled'), oneday: w('one day'), hand: w('hand over'), bolt: w('thunderbolt'), itself: w('itself') };
  T.v = {}; for (const v of sh.views) T.v[v.v] = v; T.cb = view('cyc_tag').beats.find(b => b.v === 'cyc_blink').t;
  // the quake and the cracks
  T.crack0 = T.children + 0.1;                                       // glowing cracks spread on "children"
  T.rise = [T.next + 0.06, T.three + 0.06, T.sons + 0.06];           // each rift bursts; its giant hauls himself out over 1.15 s
  T.up = T.rise.map(r => r + 1.15);
  T.heal = T.up.map(u => u + 0.35);                                   // the torn ground closes behind them
  T.lumpFly = T.rise[0] + 0.12; T.lumpLand = T.lumpFly + 0.5;          // a red-hot lump flies out of Brontes's rift onto his rock
  T.tag = T.sons + 0.1; T.tagEnd = T.v.cyc_rise.t1 - 0.06;          // THE CYCLOPES (1.5 s+: typed as "the Cyclopes" is said)
  T.open = [T.cyc + 0.05, T.cyc + 0.2, T.cyc + 0.36];                 // the eyes open in turn
  T.nudge = T.open[1] + 0.04; T.shove = T.nudge + 0.14;               // Brontes elbows Steropes; Steropes is shoved, looks round
  T.ooh = T.open[0] + 0.12;                                           // the Titans' murmur as the eyes open
  // the eye close-up and the blink beat
  T.dust = T.v.cyc_tag.t + 0.3; T.wide = T.round + 0.04; T.roll = T.oneEye + 0.06;
  T.side = T.cb + 0.08; T.tiltA = T.cb + 0.3; T.blinkTog = T.middle + 0.06; T.front = T.forehead + 0.24;
  // the names
  T.turnB = T.names + 0.08;                                           // Brontes turns to his rock
  T.tagB = T.br + 0.02; T.tagBEnd = T.tagB + 1.52; T.tagS = T.st + 0.02; T.tagSEnd = T.bri + 0.12; T.tagA = T.tagBEnd + 0.2; T.tagAEnd = T.v.cyc_names.t1 - 0.12;
  T.sk = [T.th + 0.08, T.li + 0.08, T.bri + 0.08];                     // each strikes his rock on his meaning
  T.wind = T.sk.map(k => k - 0.55);
  // the deadpan
  T.lookUp = T.par + 0.1; T.lookGaia = T.were2 + 0.06; T.blinkAll = T.subtle + 0.14; T.lookFront = T.subtle + 0.6; T.crouch = T.still + 0.36;
  // the anvil
  T.turn1 = T.fit + 0.12; T.turn2 = T.fitw + 0.06; T.raise = T.these + 0.05; T.blow = T.strong + 0.06; T.flinch = T.blow + 0.07; T.nod = T.skilled + 0.06;
  // the glint
  T.gather = T.hand + 0.02; T.flash = T.bolt + 0.06; T.burst = T.itself + 0.06;
  return (c2c_t = T);
}

// ---------- 2. the world ----------
const C2C_X = [840, 1110, 1380], C2C_Y = 925, C2C_S = 1.1;
const C2C_SKIN = ['#c49a7a', '#b88e6e', '#cfa584'].map(c => mixHex(c, '#0b0b14', 0.12));    // CYCLOPS(i) skins at the cast's dim 0.12
const C2C_ROCK = { x: 660, top: 846, base: 962 };                    // Brontes's flat rock
const C2C_STONES = [{ x: 985, top: 905, base: 986, w: 56, seed: 3 }, { x: 1255, top: 903, base: 988, w: 58, seed: 8 }];   // Steropes's and Arges's stones
const C2C_ROW = typeof C1K_ROW !== 'undefined' ? C1K_ROW : [[9, false], [8, false], [7, false], [6, false], [5, false], [10, false], [0, true], [1, true], [2, true], [3, true], [4, true], [11, true]];
const C2C_R0 = typeof C1K_X0 !== 'undefined' ? [C1K_X0, C1K_DX, C1K_S] : [935, 71, 0.46];
const c2c_bump = (d, dur) => (d <= 0 || d >= dur ? 0 : Math.sin(Math.PI * d / dur));
const c2c_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c2c_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }

function c2c_quake(t) {
  const T = c2c_T(), d = t - T.t0;
  let q = d < 0 ? 0 : 0.2 + 0.4 * clamp(d / 0.8);                                                  // the tremble grows under the banner
  q = Math.max(0, q * (1 - ease((t - T.up[2] - 0.2) / 0.8)));                                    // and settles once they stand
  for (const r of T.rise) if (t > r) q = Math.max(q, 0.95 * Math.exp(-(t - r) * 1.6));
  for (const [h, a] of [[T.sk[0], 0.6], [T.sk[1], 0.3], [T.sk[2], 0.25], [T.blow, 0.6]]) if (t > h) q = Math.max(q, a * Math.exp(-(t - h) * 3.2));
  return clamp(q, 0, 1);
}
function c2c_kick(t) { const T = c2c_T(); let sx = 0, sy = 0;
  for (const [h, a] of [[T.rise[0], 12], [T.rise[1], 10], [T.rise[2], 10], [T.sk[0], 18], [T.sk[1], 9], [T.sk[2], 8], [T.blow, 18]]) { const [x, y] = shake(t - h, a); sx += x; sy += y; }
  return [sx, sy]; }
function c2c_rise(t, i) { const T = c2c_T(); return easeOut((t - T.rise[i] - 0.1) / 1.05); }
function c2c_rifts(t) { const T = c2c_T(); return C2C_X.map((x, i) => ({ x, y: C2C_Y - 4, w: 140, open: clamp((t - T.rise[i]) / 0.4) * (1 - ease((t - T.heal[i]) / 0.8)) })); }
// Gaia: proud; eyes on the shaking ground, then on her sons; she meets their look in the deadpan
function c2c_gaia(t) {
  const T = c2c_T();
  if (t < T.earth) return { eyes: 'open', mouth: 'smile', look: 0.7, up: -0.7 };
  if (t < T.earth + 0.55) return { eyes: 'big', mouth: 'smile', look: 0.6, up: -0.3 };                     // "Earth": she lifts her gaze, beaming
  if (t < T.rise[0]) return { eyes: 'open', mouth: 'smile', look: 1, up: -0.9 };                          // down at the cracks in her ground
  if (t < T.up[2] + 0.3) return { eyes: 'big', mouth: 'O', look: 1, up: 0.1 };                            // her sons climb out
  if (t < T.sk[0]) return { eyes: 'open', mouth: 'smile', look: 1, up: 0.1 };
  if (t < T.sk[0] + 0.4) return { eyes: 'big', mouth: 'smile', look: 1, up: -0.1 };                       // the thunder strike
  if (t < T.lookGaia + 0.2) return { eyes: 'open', mouth: 'smile', look: 1, up: 0.2 };
  if (t < T.blinkAll + 0.25) return { eyes: 'half', mouth: 'smile', look: 1, up: 0.3 };                    // she meets their stare, calm and proud
  if (t < T.blow) return { eyes: 'open', mouth: 'smile', look: 1, up: 0 };
  return { eyes: t < T.blow + 0.45 ? 'big' : 'open', mouth: 'smile', look: 1, up: -0.2 };
}
// Ouranos: cold, already disliking them; the frown deepens on "Sky" and as they rise; his eyes narrow when they look up at him
function c2c_sky(t) {
  const T = c2c_T(), fr = -0.4 - 0.4 * ease((t - T.sky) / 0.5) - 0.2 * ease((t - T.rise[0]) / 1.2);
  const glare = t > T.lookUp + 0.35 && t < T.lookFront + 0.4;
  return { brow: glare ? -1 : fr, eyes: glare || (t > T.up[2] && t < T.v.cyc_tag.t) ? 'half' : 'open', mouth: t > T.sky ? 'frown' : 'flat', look: glare ? 0.2 : 0.45, lookDown: 1 };
}

// ---------- the Titans on the ridge (c1's row; Kronos last, arms folded, never moving) ----------
const c2c_titX = k => C2C_R0[0] + k * C2C_R0[1];
function c2c_titLean(t, k) {
  const T = c2c_T(); if (k === 11) return 0;
  const fwd = 0.11 * ease((t - T.each - 0.03 * k) / 0.5);
  const startle = -0.13 * c2c_bump(t - T.rise[0] - 0.1 - 0.02 * k, 0.8);
  const fl = -0.2 * ease((t - T.flinch - 0.01 * k) / 0.14) * (1 - 0.55 * ease((t - T.flinch - 0.45) / 0.9));
  const hop = [T.sk[0], T.sk[1], T.sk[2]].reduce((a, h) => a - 0.05 * c2c_bump(t - h - 0.03, 0.4), 0);
  return fwd + startle + fl + hop;
}
// one Titan's options at t (k = slot in the row): facing, arms, face; extra = what the scene draws over it
function c2c_titO(t, k) {
  const T = c2c_T(), [i, flip0] = C2C_ROW[k], s0 = C2C_R0[2], s = i === 11 ? s0 * 0.9 : s0, x = c2c_titX(k);
  const turn = T.t0 + 0.55 + 0.07 * k, turned = t >= turn;
  let flip = k <= 5 ? turned : true;
  if (k === 10) flip = t >= T.t0 + 0.6;                                                            // Iapetus was turned to Kronos (c1); he turns to the slopes
  const st = T.t0 + 0.55 + 0.07 * k;
  let eyes = 'open', mouth = 'flat', lookUp = -0.5, L = 'rest', R = 'rest', brow = 0, look = 0;
  if (t > st && t < st + 0.7) { eyes = 'big'; mouth = 'O'; lookUp = -0.2; }                        // the ground starts shaking under them
  if (t > T.each) { lookUp = -0.8; }                                                                // leaning in, staring down
  if (t > T.rise[0] + 0.05 + 0.02 * k && t < T.up[2] + 0.3) { eyes = 'big'; mouth = 'O'; lookUp = 0.3; }   // giants climbing out
  if (t > T.ooh && t < T.ooh + 0.9) { mouth = 'O'; }
  if (t > T.up[2] + 0.3) { lookUp = -0.1; mouth = k % 3 === 1 ? 'smile' : 'flat'; }
  if (t > T.flinch && t < T.flinch + 0.7) { eyes = 'big'; mouth = 'O'; }
  // arms: hands to chins while they stare; a startled hand on the rise; the flinch
  const ch = [0, 2, 7, 9].includes(k);
  if (ch) L = poseAt(t, [[0, 'rest'], [T.each + 0.2 + 0.05 * k, 'chin'], [T.rise[0], 'rest']], 0.35);
  if ([1, 3, 8].includes(k)) R = poseAt(t, [[0, 'rest'], [T.rise[0] + 0.1 + 0.03 * k, 'block'], [T.up[2] + 0.4, 'rest']], 0.3);
  if (k !== 11 && k % 2 === 0) R = poseAt(t, [[0, typeof R === 'string' ? R : R], [T.flinch, 'block'], [T.flinch + 0.9, 'rest']], 0.15);
  const o = { t, x, s, flip, eyes, mouth, lookUp, L, R, brow, look, shine: 0.22, dim: 0.14, seed: i, i, k };
  // Oceanus shades his eyes; Rhea grips Theia's arm (Theia turns to her); Iapetus points at the cracks, then turns to Kronos (ignored)
  if (k === 6) o.shade = ease((t - T.each - 0.12) / 0.35) * (1 - ease((t - T.rise[0]) / 0.3));
  if (k === 5) o.grip = ease((t - T.stranger - 0.04) / 0.3) * (1 - ease((t - T.up[2]) / 0.4));
  if (k === 4 && t > T.stranger + 0.22 && t < T.stranger + 0.85) { o.flip = false; o.eyes = 'big'; o.mouth = 'O'; o.lookUp = 0; }
  if (k === 10) { o.point = ease((t - T.than) / 0.25) * (1 - ease((t - T.than - 0.42) / 0.2)) + ease((t - T.than - 1.1) / 0.25) * (1 - ease((t - T.rise[0]) / 0.2));
    if (t > T.than + 0.45 && t < T.than + 1.05) { o.flip = false; o.eyes = 'open'; o.mouth = 'O'; o.lookUp = 0; } }
  if (k === 11) { o.eyes = 'half'; o.brow = 1; o.mouth = 'flat'; o.lookUp = -0.3; o.look = -0.2; o.fold = ease((t - T.t0 - 0.5) / 0.5); o.tilt = -0.18 * (1 - ease((t - T.t0 - 0.2) / 0.5)); }
  return o;
}
function c2c_titans(t, soft = 0) {
  const T = c2c_T(), G = [];
  onRidge(() => { if (soft > 0) X.filter = `blur(${(6 * soft).toFixed(1)}px) brightness(${(1 - 0.35 * soft).toFixed(2)})`;
    const geo = k => { const x = c2c_titX(k); return { x, y: RIDGE_Y(x) + 6 + EARTH_SHAKE.ridge }; };
    for (let k = 0; k < 12; k++) {
      const o = c2c_titO(t, k), { x, y } = geo(k), lean = c2c_titLean(t, k), f = o.flip ? -1 : 1, ang = f * lean;
      const back = k === 11 ? 0 : -f * 8 * Math.max(0, -lean - 0.05) / 0.15;                      // the flinch steps back a little
      const s = o.s, drop = 0, yy = y;
      // arms that reach a point (computed in the leaning figure's own frame)
      const toLocal = (px, py) => { const c = Math.cos(-ang), sn = Math.sin(-ang), dx = px - x, dy = py - yy; return [x + dx * c - dy * sn, yy + dx * sn + dy * c]; };
      let L = o.L, R = o.R;
      if (o.shade > 0) { const hx = x + f * 30 * s, hy = yy - 290 * s - 86 * s; L = c2c_mix(poseOf(L), c2c_arm(x, yy, s, -1, hx, hy), o.shade); if (f > 0) R = c2c_mix(poseOf(R), c2c_arm(x, yy, s, 1, hx, hy), o.shade); }
      if (o.grip > 0 && G[4]) { const [px, py] = toLocal(G[4].elbow[0], G[4].elbow[1]); L = c2c_mix(poseOf(L), c2c_arm(x, yy, s, -1, px, py), o.grip); }
      if (o.point > 0) L = c2c_mix(poseOf(L), [0.95, 0.55], o.point);
      if (o.fold != null) { const fold = o.fold, fistsL = [0.16, 0.9]; L = c2c_mix(fistsL, c2c_arm(x, yy, s, -1, x + 22 * s, yy - 290 * s + 78 * s), fold); R = c2c_mix(fistsL, c2c_arm(x, yy, s, 1, x - 20 * s, yy - 290 * s + 66 * s), fold); }
      X.save(); X.translate(x + back, yy); X.rotate(ang); X.translate(-x, -yy);
      const g = TITAN(o.i, { t, x, y: yy, s, flip: o.flip, L, R, eyes: o.eyes, mouth: o.mouth, lookUp: o.lookUp, brow: o.brow, look: o.look, tilt: o.tilt || 0, shine: o.shine, dim: k === 11 ? 0.24 : o.dim, seed: o.seed });
      if (o.shade > 0.5) { const [hx, hy] = g.hands[0]; ell(hx, hy - 2, 16 * s * 1.6, 7 * s * 1.6, 0); X.fillStyle = mixHex('#c9b29a', '#0b0b14', 0.14); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = shade('#c9b29a', 0.5); X.stroke(); }   // the flat hand over his brow
      X.restore();
      // Theia's elbow in world space (for Rhea's grip): her screen-right arm's elbow, after her lean
      const c = Math.cos(ang), sn = Math.sin(ang), ex = x + 58 * s + 6 * s, ey = yy - 290 * s + 12 * s + 62 * s;
      G[k] = { g, elbow: [x + back + (ex - x) * c - (ey - yy) * sn, yy + (ex - x) * sn + (ey - yy) * c] };
    }
    X.filter = 'none';
  });
  return G;
}

// ---------- the Cyclopes ----------
// one Cyclops's state at t: where, facing, body, arms [px, py] + hammer angle, eye (gx, gy: gaze -1..1 in world directions, lid 0..1,
// brow -1 frown .. 1 raised, es eye scale), tilt, mouth, rise, dx/dy (nudges, hops), dirt (earth pouring), lit (the blaze on the face)
const C2C_UP = [0.15, -0.95, -1.25], C2C_REST = [0.08, 0.98, Math.PI / 2], C2C_LIFT = [0.05, 0.5, -1.25];   // LIFT: the hammer lifted off the lump, hand low at his belly, the head resting up on his far shoulder (whole arm in view, hand clear of the face)
function c2c_hit(i) { const s = C2C_S, x = C2C_X[i], drop = 88 * s, sh = [x + 58 * s, C2C_Y - 290 * s + drop + 12 * s];   // the arm + hammer angle that lands the head on his rock
  const tgt = i === 0 ? [735, C2C_ROCK.top - 22] : [C2C_STONES[i - 1].x + 6, C2C_STONES[i - 1].top - 22], a = 2.05, L = 150 * s;
  const hx = tgt[0] - Math.cos(a) * 110 * s, hy = tgt[1] - Math.sin(a) * 110 * s; return [(hx - sh[0]) / L, (hy - sh[1]) / L, a - 2 * Math.PI]; }
const C2C_HIT_A = [-0.72, 0.19, Math.atan2(64, -103) - 2 * Math.PI];                               // Brontes's blow onto the lump (c2_hundred starts from it)
function c2c_cs(t, i) {
  const T = c2c_T(), s = C2C_S, x = C2C_X[i];
  const o = { i, x, flip: i > 0, body: 'stand', arm: null, L: 'rest', gx: 0, gy: 0, lid: 0, brow: 0, es: 1, tilt: 0, mouth: 'flat', rise: c2c_rise(t, i), dx: 0, dy: 0, blink: true, dirt: 0, lit: 0, glow: 0 };
  if (i === 0 && t >= T.turnB) o.flip = true;
  // climbing out: eyes shut, the left hand planted on the rim, the hammer held high; then he shakes off the dirt
  const r = o.rise;
  if (t < T.up[i] + 0.5) {
    const ys = C2C_Y + (1 - r) * 420 * s, plant = c2c_arm(x, ys, s, -1, x - 128, C2C_Y - 2), let_go = ease((t - T.up[i] + 0.25) / 0.4);
    o.L = c2c_mix(plant, POSE.rest, let_go);
    const hold = 1 - ease((t - T.up[i] + 0.1) / 0.45); o.arm = [lerp(C2C_REST[0], 0.35, hold), lerp(C2C_REST[1], -0.95, hold), lerp(C2C_REST[2], -Math.PI / 2 - 0.3, hold)];
    o.tilt = 0.14 * (1 - let_go); o.mouth = r < 0.95 ? 'frown' : 'flat';
  }
  o.dirt = clamp((t - T.rise[i]) / 0.3) * (1 - ease((t - T.up[i] - 0.45) / 0.5));
  if (t > T.up[i] && t < T.up[i] + 0.45) o.dx = Math.sin(twos(t) * 60 + i) * 5;                     // shaking off the dirt
  // the eye opens in turn on "the Cyclopes", then blinks the dust away
  if (t < T.open[i]) { o.lid = 1; o.blink = false; } else if (t < T.open[i] + 0.1) o.lid = 1 - (t - T.open[i]) / 0.1;
  if (t > T.open[i] + 0.32 && t < T.open[i] + 0.46) o.lid = 1;
  o.dust = t < T.open[i] + 0.4 ? 1 : 1 - ease((t - T.open[i] - 0.4) / 0.4);
  if (t >= T.open[i] && t < T.v.cyc_tag.t) { o.gx = i === 0 ? 0.6 : -0.7; o.gy = 0.1; o.brow = 0.3; }
  if (i === 0) {                                                                                   // the elbow nudge
    const nd = c2c_bump(t - T.nudge, 0.4); o.dx += 14 * nd; if (nd > 0) o.arm = [0.55, 0.45, 1.2]; if (t > T.nudge) { o.mouth = t < T.nudge + 1.4 ? 'smile' : o.mouth; o.gx = 0.8; }
  }
  if (i === 1 && t > T.shove) { o.dx += 10 * c2c_bump(t - T.shove, 0.35); o.gx = -0.9; o.brow = t < T.shove + 0.5 ? 0.8 : 0.2; o.mouth = t > T.shove + 0.45 && t < T.v.cyc_tag.t ? 'smile' : o.mouth; }
  if (i === 2 && t > T.shove) { o.gx = -0.9; o.tilt = 0.08 * ease((t - T.shove) / 0.3); }
  // the eye close-up (Brontes) and the blink beat (Steropes and Arges)
  if (t >= T.v.cyc_tag.t && t < T.v.cyc_names.t) {
    if (i === 0) { o.gx = 0.1; o.gy = 0; o.blink = false; if (t > T.dust && t < T.dust + 0.14) o.lid = 1; o.dust = t < T.dust + 0.12 ? 0.6 : 0;
      const wd = c2c_bump(t - T.wide, 1.2); o.es = 1 + 0.14 * wd; o.brow = 0.9 * wd + (t > T.because ? 0.2 : 0);
      if (t > T.because && t < T.roll) { o.gy = -0.25; o.lid = 0.15; }
      const rl = ease((t - T.roll) / 0.5); o.gx = lerp(0.1, 1, rl); o.gy = lerp(o.gy, 0.15, rl); if (t > T.roll + 0.45) o.mouth = 'smile';
    } else {
      o.gx = i === 1 ? -0.4 : -0.6; o.gy = 0.1;
      const sd = ease((t - T.side) / 0.3) * (1 - ease((t - T.front) / 0.35)); o.gx = lerp(o.gx, i === 1 ? 1 : -1, sd);
      if (i === 2) o.tilt = -0.16 * ease((t - T.tiltA) / 0.3) * (1 - ease((t - T.front) / 0.35));
      if (t > T.blinkTog && t < T.blinkTog + 0.18) o.lid = 1;
      if (t > T.side - 0.2 && t < T.front + 0.4) o.blink = false;
      o.lid = Math.max(o.lid, 0.15 * sd);
    }
  }
  // the names: Brontes turns to his rock; each looks proud on his name; each strikes his rock on his meaning
  if (t >= T.v.cyc_names.t && t < T.v.cyc_deadpan.t) {
    const nm = [T.tagB, T.tagS, T.ar][i], pr = c2c_bump(t - nm - 0.05, 1.0);
    o.gx = -0.2; o.gy = 0.05; o.tilt = -0.1 * pr; o.brow = 0.4 * pr; if (pr > 0.2) o.mouth = 'smile';
    if (i === 0) o.dy -= 10 * c2c_bump(t - T.turnB, 0.24);
    if (pr > 0) o.L = c2c_mix(POSE.rest, POSE.fist, pr);                                           // a fist to the chest on his name
    const glance = [[T.tagB, 1, -1], [T.tagS, 2, -1], [T.tagA, 0, 1]];                           // the brothers glance at whoever is named
    for (const [g0, who, gx] of glance) if (who === i && t > g0 + 0.1 && t < g0 + 0.8) o.gx = gx;
    // the strike: wind up, slam on the word (a crouch), hold, back up
    const H = c2c_hit(i), sk = T.sk[i], w0 = T.wind[i];
    if (t > w0) { o.arm = camKeys(t, [[w0, ...C2C_REST], [w0 + 0.32, ...C2C_UP], [sk - 0.11, ...C2C_UP], [sk, ...H], [sk + 0.45, ...H], [sk + 0.85, ...C2C_REST]]);
      if (t > sk - 0.06 && t < sk + 0.55) o.body = 'crouch';
      if (t < sk + 0.5) { o.brow = -0.7; o.lid = 0.3; o.mouth = 'frown'; o.gx = -0.6; o.gy = 0.7; o.tilt = 0.06; } else if (t < sk + 1.3) { o.mouth = 'smile'; o.brow = 0.3; } }
    // reactions: the thunder makes the others hop; the lightning makes them squint; the blaze turns their eyes to Arges and lights the faces
    if (i !== 0) { o.dy -= 12 * c2c_bump(t - T.sk[0] - 0.02, 0.3); if (t > T.sk[0] && t < T.sk[0] + 0.16) o.lid = 0.9; }
    if (i !== 1 && t > T.sk[1] && t < T.sk[1] + 0.4) { o.lid = Math.max(o.lid, 0.7); o.gx = i === 0 ? 1 : -1; }
    if (i !== 2 && t > T.sk[2] + 0.05 && t < T.v.cyc_deadpan.t) { o.gx = 1; o.gy = 0.4; o.brow = 0.8; o.mouth = t < T.sk[2] + 0.5 ? 'O' : 'smile'; }
    o.lit = c2c_blaze(t);
  }
  // the deadpan: up at the sky, over to Gaia, blink together (no random blinks), back to the front; then Brontes turns to his rock
  if (t >= T.v.cyc_deadpan.t && t < T.v.anvil.t) {
    const up = ease((t - T.lookUp) / 0.5), gaia = ease((t - T.lookGaia) / 0.4), fr = ease((t - T.lookFront) / 0.4);
    o.gx = lerp(lerp(lerp(-0.15, 0.05, up), -1, gaia), -0.15, fr); o.gy = lerp(lerp(lerp(0, -1, up), 0.6, gaia), 0, fr); o.lid = 0.18; o.brow = 0; o.mouth = 'flat';
    if (t > T.blinkAll && t < T.blinkAll + 0.2) o.lid = 1;
    if (t > T.v.cyc_deadpan.t - 0.1 && t < T.lookFront + 0.4) o.blink = false;
  }
  // Brontes at his rock from "Still": crouched, the left hand on the hot lump, the right arm swings the blow
  if (i === 0 && t >= T.crouch) {
    o.body = 'crouch'; o.flip = true;
    const tw = Math.sin(Math.PI * clamp((t - T.turn1) / 0.35)) + Math.sin(Math.PI * clamp((t - T.turn2) / 0.35)), set = ease((t - T.crouch) / 0.3);
    o.L = c2c_mix(POSE.rest, poseAt(t, [[0, [0.33 + tw * 0.04, 0.62 - tw * 0.05]], [T.raise, [0.25, 0.9]]], 0.3), set);
    o.arm = camKeys(t, [[T.raise, ...C2C_REST], [T.raise + 0.4, ...C2C_UP], [T.blow - 0.13, ...C2C_UP], [T.blow, ...C2C_HIT_A], [T.nod + 0.1, ...C2C_HIT_A], [T.nod + 0.5, ...C2C_LIFT], [T.burst + 0.1, ...C2C_LIFT], [T.burst + 0.5, C2C_HIT_A[0], C2C_HIT_A[1], C2C_HIT_A[2] + 2 * Math.PI]]);   // back down the low way round (head swings under the hand, never across his face); same end pose
    o.gx = -0.75; o.gy = 0.85; o.lid = 0.35; o.brow = -0.6; o.mouth = 'flat'; o.bigHand = t < T.raise + 0.1 && set > 0.6;
    if (t > T.nod) { o.mouth = 'smile'; o.brow = 0.1; o.lid = 0.25; }
    if (t > T.v.bolt_glint.t) { const up = ease((t - T.v.bolt_glint.t) / 0.5); o.gx = lerp(-0.75, -0.6, up); o.gy = lerp(0.85, -0.2, up); o.lid = 0.1; o.mouth = 'flat'; }   // his eye follows the sparks up
    if (t > T.flash) { const w2 = c2c_bump(t - T.flash, 1.1); o.es = 1 + 0.14 * w2; o.brow = 0.9 * w2; o.gx = -0.9; o.gy = -0.5; o.lid = 0; o.blink = false; if (w2 > 0.3) o.mouth = 'O'; }
  }
  // Steropes and Arges at the anvil: watch, shield their eye from the blow, then a slow nod on "skilled"
  if (i > 0 && t >= T.v.anvil.t) {
    o.gx = -0.9; o.gy = 0.45; o.lid = 0.1;
    const bl = ease((t - T.blow + 0.02) / 0.1) * (1 - ease((t - T.blow - 0.6) / 0.3)); o.L = c2c_mix(POSE.rest, POSE.block, bl); if (bl > 0.5) o.lid = 1;
    o.tilt = 0.13 * c2c_bump(t - T.nod - 0.05 * i, 0.55); if (t > T.nod) o.mouth = 'smile';
    if (t > T.blow - 0.15 && t < T.blow + 0.9) o.blink = false;
  }
  return o;
}
// the blaze of "Bright" (0..1), lighting all three faces
function c2c_blaze(t) { const T = c2c_T(), d = t - T.sk[2]; return d < 0 ? 0 : d < 0.12 ? d / 0.12 : Math.max(0, 1 - (d - 0.12) / 0.9); }
// the one round eye, redrawn over the cast's eye so it can look anywhere, narrow, close and carry a brow
function c2c_eye(t, g, st) {
  const s = C2C_S, f = st.flip ? -1 : 1, tl = (st.tilt || 0) * f, sk = C2C_SKIN[st.i], c = Math.cos(tl), sn = Math.sin(tl);
  const ox = f * 8 * s, oy = -4 * s, ex = g.head[0] + ox * c - oy * sn, ey = g.head[1] + ox * sn + oy * c;
  let lid = st.lid; if (st.blink && blinkAt(t, 60 + st.i)) lid = 1;
  X.save(); X.translate(ex, ey); X.rotate(tl); X.scale(st.es, st.es);
  const a = 24 * s, b = 20 * s;
  ell(0, 0, a + 3 * s, b + 3 * s); X.fillStyle = sk; X.fill();                                      // cover the cast's eye
  if (lid >= 0.96) { X.beginPath(); X.moveTo(-a, 0); X.quadraticCurveTo(0, 8 * s, a, 0); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke(); }
  else {
    ell(0, 0, a, b); X.fillStyle = '#fbf6e8'; X.fill();
    const px = clamp(st.gx, -1, 1) * 13 * s, py = clamp(st.gy, -1, 1) * 9 * s;
    circ(px, py, 9 * s); X.fillStyle = DARK; X.fill(); circ(px - 3 * s, py - 3.2 * s, 2.6 * s); X.fillStyle = '#fff'; X.fill();
    if (lid > 0.02) { X.save(); ell(0, 0, a, b); X.clip(); const ly = -b + 2 * b * lid; X.fillStyle = sk; X.fillRect(-a - 2, -b - 2, 2 * a + 4, ly + b + 2);
      X.beginPath(); X.moveTo(-a, ly + 3 * s); X.quadraticCurveTo(0, ly - 2 * s, a, ly + 3 * s); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); X.restore(); }
    ell(0, 0, a, b); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke();
  }
  const br = st.brow || 0, bc = '#5a2416', by = -b - 9 * s - Math.max(0, br) * 7 * s;               // one heavy red-brown brow: arched when raised, a V when frowning
  X.beginPath(); X.moveTo(-a - 4 * s, by + 6 * s); X.quadraticCurveTo(0, by - 8 * s * Math.max(0, br) + (br < 0 ? -br * 14 * s : -4 * s), a + 4 * s, by + 6 * s);
  X.lineWidth = 7 * s; X.strokeStyle = bc; X.stroke();
  if (st.dust > 0) { X.globalAlpha = st.dust; for (let k = 0; k < 7; k++) { circ((rnd(k * 3.1 + st.i) - 0.5) * 70 * s, -b - (2 + rnd(k * 5) * 26) * s + (1 - st.dust) * 30 * s, (2 + 2 * rnd(k)) * s); X.fillStyle = '#5a4030'; X.fill(); } X.globalAlpha = 1; }
  X.restore();
}
// one Cyclops, drawn at t from his state (clipped below the ground while he climbs out)
function c2c_cyc(t, i, ov = {}) {
  const st = { ...c2c_cs(t, i), ...ov }, s = C2C_S, r = st.rise; if (r <= 0) return null;
  const y = C2C_Y + (1 - r) * 420 * s + EARTH_SHAKE.ground + st.dy, x = st.x + st.dx;
  X.save(); if (r < 1) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + C2C_Y + 4); X.clip(); }
  const arm = st.arm || C2C_REST;
  const g = CYCLOPS(i, { t, x, y, s, flip: st.flip, L: st.L, R: [arm[0], arm[1]], eyes: 'open', blink: false, look: 0, pose: st.body, tilt: st.tilt, mouth: st.mouth, dim: 0.12 });
  const drop = st.body === 'crouch' ? 88 * s : 0, sh = [x + 58 * s, y - 290 * s + drop + 12 * s], hd = g.hands[1];
  const a = st.arm ? arm[2] : Math.atan2(hd[1] - sh[1], hd[0] - sh[0]);
  g.hammer = HAMMER(hd[0], hd[1], a, s, C2C_SKIN[i], st.glow || 0); g.hamA = a;
  c2c_eye(t, g, st);
  const tt = twos(t);                                                                              // sparks in the beard
  for (let k = 0; k < 4; k++) { if (Math.sin(tt * 9 + k * 2.3 + i) <= 0.2) continue;
    circ(g.head[0] + (rnd(k * 3 + i + Math.floor(tt * 3)) - 0.5) * g.R * 1.3, g.head[1] + g.R * (0.7 + 0.7 * rnd(k * 5 + i)), 3.2 * s); X.fillStyle = k % 2 ? '#ffb040' : '#ffe080'; X.fill(); }
  if (st.dirt > 0) {                                                                               // earth pouring off his shoulders and head
    for (let k = 0; k < 16; k++) { const side = k % 2 ? 1 : -1, ph = (tt * (1.2 + rnd(k) * 0.6) + rnd(k * 7)) % 1, x0 = x + side * (40 + 40 * rnd(k * 3)) * s, y0 = y - 300 * s + (k % 3) * 14 * s;
      circ(x0 + side * ph * 26 * s, y0 + ph * ph * 260 * s, (3.5 + 3 * rnd(k * 9)) * s * (1 - ph * 0.4)); X.fillStyle = `rgba(${k % 3 ? '74,52,34' : '96,70,46'},${st.dirt * (1 - ph * 0.6)})`; X.fill(); } }
  if (st.lit > 0) { const [hx, hy] = g.head, lx = C2C_STONES[1].x, ly = C2C_STONES[1].top, an = Math.atan2(ly - hy, lx - hx), R = g.R;   // the blaze lights his face from Arges's stone
    X.save(); circ(hx, hy, R); X.clip(); X.globalCompositeOperation = 'lighter'; const cx = hx + Math.cos(an) * R * 0.8, cy = hy + Math.sin(an) * R * 0.8, gr = X.createRadialGradient(cx, cy, 2, cx, cy, R * 1.6);
    gr.addColorStop(0, `rgba(255,214,140,${0.6 * st.lit})`); gr.addColorStop(1, 'rgba(255,214,140,0)'); X.fillStyle = gr; X.fillRect(hx - R, hy - R, 2 * R, 2 * R); X.restore(); }
  X.restore();
  g.st = st; g.eyeAt = [g.head[0] + (st.flip ? -1 : 1) * 8 * s, g.head[1] - 4 * s];
  return g;
}

// ---------- rocks, the lump, sparks and light ----------
function c2c_rock() {
  const r = C2C_ROCK; P([[r.x - 120, r.base], [r.x - 128, r.top + 30], [r.x - 96, r.top + 4], [r.x - 20, r.top], [r.x + 70, r.top + 2], [r.x + 112, r.top + 22], [r.x + 124, r.base]]);
  X.fillStyle = '#4e4c52'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#1e1c22'; X.stroke();
  line(r.x - 90, r.top + 10, r.x + 80, r.top + 12, 4, '#6e6c74');                                 // the flat top catches the light
}
function c2c_stones(t) {                                                                           // Steropes's and Arges's low stones (struck on their meanings)
  const T = c2c_T();
  C2C_STONES.forEach((st, k) => { const scorch = clamp((t - T.sk[k + 1]) / 0.2), w = st.w;
    P([[st.x - w - 6, st.base], [st.x - w, st.top + 22], [st.x - w * 0.5, st.top + 2], [st.x + w * 0.3, st.top], [st.x + w * 0.9, st.top + 14], [st.x + w + 6, st.base]]);
    X.fillStyle = k ? '#5a5650' : '#55525a'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1c22'; X.stroke();
    line(st.x - w * 0.6, st.top + 9, st.x + w * 0.5, st.top + 8, 3, '#76727a');
    if (scorch > 0) { ell(st.x + 6, st.top + 8, 22 * scorch, 6 * scorch); X.fillStyle = k ? 'rgba(255,200,110,.55)' : 'rgba(220,235,255,.5)'; X.fill(); } });   // the struck spot stays bright
}
function c2c_hot(t) { const T = c2c_T(); return t < T.blow ? 1 : clamp(1 - (t - T.blow - 0.3) / 2.5, 0.55, 1); }   // the lump's glow (cools a little after the blow)
function c2c_lumpAt() { return [C2C_ROCK.x + 22, C2C_ROCK.top - 20]; }
function c2c_lump(t) {
  const T = c2c_T(); if (t < T.lumpFly) return;
  let [x, y] = c2c_lumpAt();
  if (t < T.lumpLand) { const u = (t - T.lumpFly) / (T.lumpLand - T.lumpFly); x = lerp(C2C_X[0], x, u); y = lerp(C2C_Y - 20, y, u) - Math.sin(u * Math.PI) * 220; }   // flung out of Brontes's rift
  const turn = ease((t - T.turn1) / 0.35) + ease((t - T.turn2) / 0.35), flat = t > T.blow ? 0.72 : 1, h = c2c_hot(t) + (t > T.blow && t < T.blow + 0.4 ? 0.3 * (1 - (t - T.blow) / 0.4) : 0);
  const g = X.createRadialGradient(x, y, 4, x, y, 90); g.addColorStop(0, `rgba(255,150,60,${0.55 * Math.min(1, h)})`); g.addColorStop(1, 'rgba(255,120,40,0)'); X.fillStyle = g; circ(x, y, 90); X.fill();
  X.save(); X.translate(x, y + (1 - flat) * 8); X.rotate(turn * Math.PI / 2 + (t < T.lumpLand ? t * 9 : 0)); X.scale(1 / flat, flat);
  P([[-30, -2], [-18, -22], [12, -21], [30, -6], [26, 16], [-4, 20], [-26, 14]]); X.fillStyle = mixHex('#a83a1a', '#ff8a2a', clamp(h)); X.fill(); X.lineWidth = 3; X.strokeStyle = '#5a1a0a'; X.stroke();
  P([[-12, -6], [2, -12], [14, -2], [2, 6]]); X.fillStyle = mixHex('#ff9a3a', '#ffe8a0', clamp(h)); X.fill();
  X.restore();
}
function c2c_simmer(t) {                                                                          // small sparks rising off the hot lump all the time
  const T = c2c_T(); if (t < T.lumpLand) return; const [x, y] = c2c_lumpAt(), tt = twos(t);
  for (let k = 0; k < 6; k++) { const ph = (tt * (0.9 + rnd(k) * 0.5) + rnd(k * 4)) % 1; circ(x + (rnd(k * 9) - 0.5) * 40 + Math.sin(ph * 6 + k) * 10, y - 10 - ph * 90, 3 * (1 - ph) + 0.5); X.fillStyle = `rgba(255,200,90,${1 - ph})`; X.fill(); }
}
function c2c_crawl(t) {                                                                           // sparks crawling over the lump while his fingers turn it
  const T = c2c_T(), [x, y] = c2c_lumpAt(), tt = twos(t), a = clamp((t - T.crouch - 0.3) / 0.3) * (1 - clamp((t - T.raise) / 0.3)); if (a <= 0) return;
  for (let k = 0; k < 8; k++) { const ph = (tt * 1.6 + rnd(k * 2.2)) % 1, an = ph * Math.PI * 2 + k; circ(x + Math.cos(an) * 26, y + Math.sin(an) * 14 - 4, 2.6); X.fillStyle = `rgba(255,236,160,${a * (0.5 + 0.5 * Math.sin(tt * 20 + k))})`; X.fill(); }
}
function c2c_sparks(t, x, y, t0, n = 14, sp = 1, dur = 0.7, col = ['#ffc050', '#fff0b0']) {      // a burst of sparks from (x, y) at t0
  const d = t - t0; if (d < 0 || d > dur) return;
  for (let k = 0; k < n; k++) { const a = -Math.PI * (0.05 + 0.9 * rnd(k * 2.7 + t0)), v = (220 + 260 * rnd(k * 1.3 + t0)) * sp, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 300 * d * d;
    line(px, py, px - Math.cos(a) * 14, py - Math.sin(a) * 14 + 6, 4, k % 3 ? col[0] : col[1], 1 - d / dur); }
}
function c2c_flash(t, t0, a = 0.5, col = '255,240,210', dur = 0.35) { const d = t - t0; if (d < 0 || d > dur) return; X.save(); screen(); X.fillStyle = `rgba(${col},${a * (1 - d / dur)})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
// glowing cracks spreading through the near ground from "children" until the rifts burst
function c2c_cracks(t) {
  const T = c2c_T(), tt = twos(t);
  X.save(); X.globalCompositeOperation = 'lighter'; X.lineCap = 'round'; X.lineJoin = 'round';
  for (let i = 0; i < 3; i++) {
    const g = ease((t - T.crack0 - i * 0.3) / 1.8), fade = 1 - ease((t - T.rise[i] - 0.2) / 0.5); if (g <= 0 || fade <= 0) continue;
    const x = C2C_X[i], y = C2C_Y + 2, pulse = (0.65 + 0.35 * Math.sin(tt * 8 + i * 2)) * fade, Lm = 230 * g;
    const pts = []; for (let k = -6; k <= 6; k++) pts.push([x + k / 6 * Lm, y + (rnd(k * 3.3 + i) - 0.5) * 12 + Math.abs(k) * 0.6]);
    const br = [[-3, 1], [-1, -1], [2, 1], [4, -1], [0, 1]].map(([k, dir], j) => { const [bx, by] = pts[k + 6]; return [[bx, by], [bx + (rnd(j + i * 5) - 0.5) * 50 * g, by + dir * (18 + 20 * rnd(j * 2 + i)) * g]]; });
    for (const [lw, col] of [[16, `rgba(255,110,30,${0.22 * pulse})`], [7, `rgba(255,160,60,${0.55 * pulse})`], [2.5, `rgba(255,240,180,${0.9 * pulse})`]]) {
      X.lineWidth = lw; X.strokeStyle = col; P(pts, false); X.stroke(); for (const b of br) { P(b, false); X.stroke(); } }
  }
  X.restore();
}
// the rifts' glow from below and the sparks drifting up out of them
function c2c_riftGlow(t) {
  const T = c2c_T(), tt = twos(t);
  X.save(); X.globalCompositeOperation = 'lighter';
  c2c_rifts(t).forEach((r, i) => { const a = r.open; if (a <= 0) return; const g = X.createRadialGradient(r.x, r.y, 4, r.x, r.y - 30, 240); g.addColorStop(0, `rgba(255,120,40,${0.55 * a})`); g.addColorStop(1, 'rgba(255,100,30,0)'); X.fillStyle = g; X.fillRect(r.x - 260, r.y - 280, 520, 360); });
  X.restore();
}
function c2c_riftSparks(t) {
  const T = c2c_T(), tt = twos(t);
  for (let i = 0; i < 3; i++) { const a = clamp((t - T.rise[i]) / 0.2) * (1 - ease((t - T.heal[i] - 0.6) / 1.0)); if (a <= 0) continue;
    for (let k = 0; k < 12; k++) { const ph = (tt * (0.5 + 0.35 * rnd(k + i)) + rnd(k * 4.7 + i)) % 1, x = C2C_X[i] + (rnd(k * 2.9 + i) - 0.5) * 220 + Math.sin(ph * 7 + k) * 16, y = C2C_Y - ph * 360;
      circ(x, y, 3.2 * (1 - ph) + 1); X.fillStyle = `rgba(255,${180 + 60 * rnd(k)},90,${a * (1 - ph)})`; X.fill(); } }
}
// fireflies lifting off the shaking slopes in a cloud (they rise slowly into the sky for the rest of the scene)
function c2c_flies(t) {
  const T = c2c_T(), tt = twos(t);
  for (let k = 0; k < 36; k++) { const x0 = -60 + rnd(k * 3.7) * 2050, y0 = 860 + rnd(k * 5.1) * 110, lift = T.t0 + 0.2 + rnd(k * 2.3) * 1.8, d = Math.max(0, t - lift);
    const x = x0 + Math.sin(tt * 1.3 + k) * (d > 0 ? 16 : 4) + d * (rnd(k) * 24 - 12), y = y0 - d * (34 + 40 * rnd(k * 7)) - Math.sin(Math.min(d, 1) * Math.PI / 2) * 40;
    if (y < -300) continue; const a = (0.35 + 0.6 * Math.abs(Math.sin(tt * 2.2 + k * 1.7))) * (1 - clamp((d - 12) / 5));
    const g = X.createRadialGradient(x, y, 1, x, y, 14); g.addColorStop(0, `rgba(220,255,150,${0.5 * a})`); g.addColorStop(1, 'rgba(220,255,150,0)'); X.fillStyle = g; circ(x, y, 14); X.fill();
    circ(x, y, 3); X.fillStyle = `rgba(236,255,170,${a})`; X.fill(); }
}
// grass tufts near the camera, combed by the wind and flattened outward by the shock rings of the blows
function c2c_grass(t, y0, y1, n, seed) {
  const T = c2c_T(), tt = twos(t), hits = [[735, T.sk[0], 1], [690, T.blow, 0.8]];
  X.lineCap = 'round'; X.lineWidth = 4; X.strokeStyle = '#122019'; X.beginPath();
  for (let k = 0; k < n; k++) { const x = -150 + rnd(k * 3.1 + seed) * 2220, y = y0 + rnd(k * 5.3 + seed) * (y1 - y0), h = 16 + 14 * rnd(k * 7 + seed);
    let bend = Math.sin(tt * 1.6 + x * 0.008) * 5 + Math.sin(tt * 3.1 + k) * 1.5;
    for (const [hx, h0, A] of hits) { const d = t - h0; if (d < 0 || d > 1.4) continue; const R = 60 + d * 900, dx = x - hx, dist = Math.abs(dx); bend += Math.sign(dx) * A * 22 * Math.exp(-((dist - R) ** 2) / 9000) * (1 - d / 1.4); }
    for (const j of [-1, 0, 1]) { X.moveTo(x + j * 5, y); X.lineTo(x + j * 5 + bend + j * 4, y - h * (j ? 0.75 : 1)); } }
  X.stroke();
}
// the shock rings of a blow running out across the ground
function c2c_rings(t, x, y, t0, col = '255,224,160', big = 1, rMax = 330) {   // rMax (world px): the rings fade out before they reach the frame edge
  const d = t - t0; if (d < 0 || d > 1.0) return;
  for (let k = 0; k < 3; k++) { const dd = d - k * 0.12; if (dd < 0 || dd > 0.75) continue; const u = 1 - (1 - dd / 0.75) ** 2, rx = 60 * big + (rMax - 60 * big) * u, ry = rx * 0.2;
    X.save(); X.globalAlpha = 0.75 * (1 - dd / 0.75); X.strokeStyle = `rgb(${col})`; X.lineWidth = (7 - k * 1.8) * big;
    X.beginPath(); X.ellipse(x, y, rx, ry, 0, Math.PI * 1.02, Math.PI * 1.98); X.stroke(); X.beginPath(); X.ellipse(x, y, rx, ry, 0, 0.05, Math.PI - 0.05); X.globalAlpha *= 0.5; X.stroke(); X.restore(); }
}
// Lightning: white bolts crackle out of Steropes's stone; Bright: a blaze of gold light from Arges's stone
function c2c_zap(t, x, y, t0) {
  const d = t - t0; if (d < 0 || d > 0.6) return; const tt = twos(t);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (let b = 0; b < 5; b++) { const pts = [[x, y]]; let px = x, py = y; const a0 = -Math.PI * (0.15 + 0.7 * b / 4);
    for (let k = 0; k < 5; k++) { px += Math.cos(a0) * 34 + (rnd(k + b * 7 + Math.floor(tt * 12)) - 0.5) * 34; py += Math.sin(a0) * 30 + (rnd(k * 3 + b + Math.floor(tt * 12)) - 0.5) * 20; pts.push([px, py]); }
    for (const [lw, col] of [[12, 'rgba(150,190,255,.35)'], [4.5, '#f4f8ff']]) { X.lineWidth = lw; X.strokeStyle = col; X.globalAlpha = 1 - d / 0.6; P(pts, false); X.stroke(); } }
  X.restore();
}
function c2c_blazeFx(t, x, y) {
  const a = c2c_blaze(t); if (a <= 0) return; const d = t - c2c_T().sk[2];
  X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createRadialGradient(x, y, 6, x, y, 430); g.addColorStop(0, `rgba(255,236,170,${0.75 * a})`); g.addColorStop(0.3, `rgba(255,190,90,${0.22 * a})`); g.addColorStop(1, 'rgba(255,170,60,0)'); X.fillStyle = g; circ(x, y, 430); X.fill();
  X.strokeStyle = `rgba(255,240,190,${0.8 * a})`; X.lineWidth = 5; X.lineCap = 'round';
  for (let k = 0; k < 12; k++) { const an = -Math.PI * (k + 0.5) / 12 + d * 0.3, r0 = 36, r1 = 70 + 110 * a; X.beginPath(); X.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); X.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); X.stroke(); }
  X.restore();
}
// the anvil blow's light across the hills (a band of warm light that runs out and fades)
function c2c_blowLight(t) {
  const T = c2c_T(), d = t - T.blow; if (d < 0 || d > 1.1) return; const [x, y] = c2c_lumpAt();
  X.save(); X.globalCompositeOperation = 'lighter'; const R = 120 + 280 * (1 - (1 - d / 1.1) ** 2), g = X.createRadialGradient(x, y, R * 0.6, x, y, R); g.addColorStop(0, 'rgba(255,210,140,0)'); g.addColorStop(0.8, `rgba(255,210,140,${0.3 * (1 - d / 1.1)})`); g.addColorStop(1, 'rgba(255,210,140,0)');
  X.fillStyle = g; X.save(); X.translate(x, y); X.scale(1, 0.3); X.translate(-x, -y); circ(x, y, R); X.fill(); X.restore();
  const g2 = X.createRadialGradient(x, y, 4, x, y, 260); g2.addColorStop(0, `rgba(255,240,200,${0.8 * (1 - d / 0.5)})`); g2.addColorStop(1, 'rgba(255,220,160,0)'); if (d < 0.5) { X.fillStyle = g2; circ(x, y, 260); X.fill(); }
  X.restore();
}
// the insert: sparks rise and wheel over the rock, gather on "hand over", flash into a jagged bolt on "thunderbolt", then scatter
function c2c_boltSparks(t) {
  const T = c2c_T(), tt = twos(t), [lx, ly] = c2c_lumpAt(), cx = lx + 6, cy = ly - 112;
  const gather = ease((t - T.gather) / 0.55) * (1 - ease((t - T.flash) / 0.12)), scatter = clamp((t - T.burst) / 0.8);
  const bolt = [[-27, -77], [6, -32], [-11, -26], [24, 21], [5, 26], [32, 80]];                  // the bolt's zigzag around (cx, cy)
  const along = u => { const n = bolt.length - 1, k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k; return [lerp(bolt[k][0], bolt[k + 1][0], f), lerp(bolt[k][1], bolt[k + 1][1], f)]; };
  X.save(); X.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 46; k++) {
    const ph = (tt * (0.35 + 0.25 * rnd(k)) + rnd(k * 3.3)) % 1, an = tt * (1.2 + rnd(k * 2) * 0.8) + k * 2.4;
    let x = lx + Math.cos(an) * (20 + 50 * ph) + (rnd(k * 5) - 0.5) * 40, y = ly - 10 - ph * 220;
    const [bx, by] = along(rnd(k * 7.7)); x = lerp(x, cx + bx, gather); y = lerp(y, cy + by, gather);
    if (scatter > 0) { const a2 = rnd(k * 1.9) * Math.PI * 2; x += Math.cos(a2) * 160 * scatter; y += Math.sin(a2) * 120 * scatter - 60 * scatter; }
    const a = (1 - ph * 0.7) * (1 - scatter * 0.85); circ(x, y, 3 + 1.5 * rnd(k)); X.fillStyle = `rgba(255,${190 + 60 * rnd(k * 4)},110,${a})`; X.fill(); }
  const fl = t < T.flash ? 0 : t < T.flash + 0.08 ? (t - T.flash) / 0.08 : Math.max(0, 1 - (t - T.flash - 0.08) / 0.75);
  if (fl > 0) { const pts = bolt.map(([bx, by]) => [cx + bx, cy + by]);
    const g = X.createRadialGradient(cx, cy, 10, cx, cy, 240); g.addColorStop(0, `rgba(255,240,190,${0.6 * fl})`); g.addColorStop(1, 'rgba(255,220,150,0)'); X.fillStyle = g; circ(cx, cy, 240); X.fill();
    X.lineCap = 'round'; X.lineJoin = 'round'; for (const [lw, col] of [[26, `rgba(255,200,90,${0.35 * fl})`], [12, `rgba(255,236,170,${0.8 * fl})`], [4, `rgba(255,255,240,${fl})`]]) { X.lineWidth = lw; X.strokeStyle = col; P(pts, false); X.stroke(); } }
  X.restore();
}
// a name tag whose box is centred on screen at (cx, cy) (clear of faces) and whose line leaves the box's nearest edge and stops at the head
function c2c_tag(t, g, t0, t1, text, cx, cy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(cx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(cy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// the whole place at time t (every view draws this same world); o.only: which Cyclopes to draw; o.anvil: the forge effects
function c2c_place(t, o = {}) {
  const T = c2c_T(), G = { cyc: [], tit: null };
  PLACES.earth_night(t, { gaia: c2c_gaia(t), skyFace: c2c_sky(t), quake: c2c_quake(t), rifts: c2c_rifts(t), starTurn: 0.0016 * (t - T.t0),
    back: () => {
      c2c_flies(t); c2c_riftGlow(t);
      G.tit = c2c_titans(t, o.soft || 0);
      if (o.scrim) { X.save(); screen(); X.fillStyle = `rgba(6,8,18,${o.scrim})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
      c2c_grass(t, 902, 930, 120, 2);                                                              // grass behind the giants' feet
      c2c_cracks(t);
    },
    cast: () => { for (let i = 0; i < 3; i++) G.cyc[i] = c2c_cyc(t, i); },
    front: () => {                                                                                 // nearer than the giants' feet: the rocks (over the rifts' torn lips)
      c2c_rock(); c2c_stones(t);
      c2c_lump(t); c2c_simmer(t); c2c_crawl(t);
      const b = G.cyc[0]; if (b && b.st.bigHand) c2c_bigHand(t, b);
      if (b && b.st.body === 'crouch') HAMMER(b.hands[1][0], b.hands[1][1], b.hamA, C2C_S, C2C_SKIN[0]);   // his hammer lies over the rock and the lump
      c2c_riftSparks(t);
      c2c_grass(t, 990, 1080, 150, 5);                                                             // grass near the camera
      const [lx, ly] = c2c_lumpAt();
      // Thunder (Brontes's rock), Lightning (Steropes's stone), Bright (Arges's stone)
      c2c_rings(t, 735, C2C_ROCK.top + 40, T.sk[0], '200,210,240', 1, 300); c2c_sparks(t, 735, C2C_ROCK.top - 6, T.sk[0], 14, 0.9);
      c2c_zap(t, C2C_STONES[0].x + 6, C2C_STONES[0].top - 4, T.sk[1]); c2c_sparks(t, C2C_STONES[0].x + 6, C2C_STONES[0].top - 6, T.sk[1], 22, 1.1, 0.6, ['#e8f2ff', '#ffffff']);
      c2c_blazeFx(t, C2C_STONES[1].x + 6, C2C_STONES[1].top - 6); c2c_sparks(t, C2C_STONES[1].x + 6, C2C_STONES[1].top - 6, T.sk[2], 16, 1.0, 0.8);
      // the anvil: the turns crackle; the blow bursts sparks and a ring of light across the hills
      c2c_sparks(t, lx, ly - 8, T.turn1, 8, 0.5, 0.5); c2c_sparks(t, lx, ly - 8, T.turn2, 8, 0.5, 0.5);
      c2c_sparks(t, lx, ly - 10, T.blow, 30, 1.3, 0.9); c2c_rings(t, lx, ly + 24, T.blow, '255,224,160', 1.3, 360); c2c_blowLight(t);
      if (o.bolt) c2c_boltSparks(t);
    } });
  return G;
}
// the giant hand of the forge: a palm and fingers wrapped round the lump (drawn over the cast's round hand)
function c2c_bigHand(t, g) {
  const T = c2c_T(), [hx, hy] = g.hands[0], sk = C2C_SKIN[0], ln = shade(sk, 0.55);
  const tw = Math.sin(Math.PI * clamp((t - T.turn1) / 0.35)) + Math.sin(Math.PI * clamp((t - T.turn2) / 0.35));   // the wrist twists as it turns the lump
  X.save(); X.translate(hx, hy); X.rotate(-0.15 - tw * 0.3); X.lineWidth = 3; X.strokeStyle = ln; X.fillStyle = sk;
  ell(4, 0, 22, 19); X.fill(); X.stroke();
  rr(-34, -24, 40, 11, 5.5); X.fill(); X.stroke(); rr(-30, -13, 34, 10, 5); X.fill(); X.stroke();
  rr(-30, 12, 32, 11, 5.5); X.fill(); X.stroke();
  X.restore();
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c2c_f = (z, x, y) => [z, x / 1920, y / 1080];
const c2c_r = (z, xr, yr) => [z, (xr - 384) / 0.6 / 1920, (yr - 129.6) / 0.76 / 1080];               // framed on a ridge-layer point
const C2C_F = {
  shake: [c2c_f(1.0, 960, 540), c2c_f(1.035, 975, 566)],
  ridge_watch: [c2c_r(1.86, 1330, 628), c2c_r(1.98, 1326, 660)],             // settle on the Titans' row
  cyc_tag: [c2c_f(5.0, 851, 545), c2c_f(5.3, 853, 542)],                     // Brontes's round eye
  cyc_blink: [c2c_f(2.5, 1322, 600), c2c_f(2.56, 1318, 598)],                // Steropes and Arges (Brontes just out of frame)
  cyc_names: [c2c_f(1.6, 1000, 640), c2c_f(1.66, 1010, 642)],
  cyc_deadpan: [c2c_f(1.02, 930, 520), c2c_f(1.06, 926, 514)],
  anvil: [c2c_f(1.9, 760, 668), c2c_f(1.96, 752, 674)],                   // high enough that the raised hammer stays in frame
  bolt_glint: [c2c_f(3.3, 720, 715), c2c_f(3.5, 722, 705)],             // Brontes's face (right) and his rock (bottom); the sparks between
};

// ---------- 4. views ----------
VIEW('shake', (t, V) => {                                         // the banner over the trembling hills; cracks begin to glow on "children"
  const T = c2c_T(), q = c2c_quake(t), hh = handheld(t, 1.5 + 6 * q, 3);
  camPath(t, [[V.t, ...C2C_F.shake[0]], [T.t0 + 2.3, ...C2C_F.shake[0]], [V.t1, ...C2C_F.shake[1]]], hh[0], hh[1]);
  c2c_place(t);
});
VIEW('ridge_watch', (t, V) => {
  const T = c2c_T(), q = c2c_quake(t), hh = handheld(t, 1 + 3 * q, 5), mx = CAM.MX; CAM.MX = 640;
  viewCam(t, V, C2C_F, hh[0], hh[1], 0.5); CAM.MX = mx;
  c2c_place(t);
});
VIEW('cyc_rise', (t, V) => {                                      // low and wide, a short crane up with the rising giants
  const T = c2c_T(), [kx, ky] = c2c_kick(t), hh = handheld(t, 2.5 * c2c_quake(t), 7);
  camPath(t, [[V.t, ...c2c_f(1.12, 1110, 690)], [T.rise[0] + 0.1, ...c2c_f(1.12, 1110, 690)], [T.up[2], ...c2c_f(1.16, 1110, 566)], [V.t1, ...c2c_f(1.17, 1110, 560)]], kx + hh[0], ky + hh[1]);
  const G = c2c_place(t);
  if (G.cyc[1]) c2c_tag(t, G.cyc[1], T.tag, T.tagEnd, 'THE CYCLOPES', 1450, 300);
});
VIEW('cyc_tag', (t, V) => {                                       // + beat cyc_blink ("in the middle of his forehead")
  const T = c2c_T(); viewCam(t, V, C2C_F, 0, 0, 0.5);
  c2c_place(t, { soft: 1 - ease((t - T.cb) / 0.4) });
  placeCue(t, V.t + 0.1, T.cb - 0.15, 'CYCLOPES', '"ROUND-EYED"');
});
VIEW('cyc_names', (t, V) => {
  const T = c2c_T(), [kx, ky] = c2c_kick(t); viewCam(t, V, C2C_F, kx, ky);
  const G = c2c_place(t);
  c2c_tag(t, G.cyc[0], T.tagB, T.tagBEnd, 'BRONTES', 500, 170); c2c_tag(t, G.cyc[1], T.tagS, T.tagSEnd, 'STEROPES', 1370, 162); c2c_tag(t, G.cyc[2], T.tagA, T.tagAEnd, 'ARGES', 1710, 176);
  c2c_flash(t, T.sk[0], 0.18); c2c_flash(t, T.sk[1], 0.45, '236,244,255', 0.3);
});
VIEW('cyc_deadpan', (t, V) => {
  viewCam(t, V, C2C_F); c2c_place(t);
});
VIEW('anvil', (t, V) => {
  const T = c2c_T(), [kx, ky] = c2c_kick(t); viewCam(t, V, C2C_F, kx, ky);
  c2c_place(t); c2c_flash(t, T.blow, 0.32);
});
VIEW('bolt_glint', (t, V) => {
  viewCam(t, V, C2C_F); c2c_place(t, { bolt: true, soft: 1, scrim: 0.5 });
});

SHOT('c2_cyclopes', {
  plan(S) {
    const T = c2c_T(), ev = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, len });
                                                      // the earth rumbles under the banner
    T.rise.forEach((r, i) => ev(r, 'rock-crack', i ? 0.6 : 0.75, 1.0));                            // each rift bursts open
    ev(T.rise[0] + 0.05, 'debris-fall', 0.55, 1.4); ev(T.rise[2] + 0.05, 'debris-fall', 0.45, 1.4); // earth pours off them
    sfx(T.ooh, 'vox-ooh', 0.6); ev(T.ooh + 0.05, 'bed-giants-murmur', 0.35, 1.3);                   // the Titans' murmur as the eyes open
    sfx(T.tag + 0.02, 'pop-explainer', 0.3); typeTicks('THE CYCLOPES', T.tag + 0.2, 34, 0.22);
    sfx(T.v.cyc_tag.t + 0.12, 'pop-explainer', 0.3); typeTicks('"ROUND-EYED"', T.v.cyc_tag.t + 0.42, 28, 0.22);
    sfx(T.blinkTog + 0.02, 'pop-bubble', 0.16);                                                    // the two blink at once
    [[T.tagB, 'BRONTES'], [T.tagS, 'STEROPES'], [T.tagA, 'ARGES']].forEach(([t0, s]) => { sfx(t0 + 0.02, 'pop-explainer', 0.28); typeTicks(s, t0 + 0.2, 34, 0.2); });
    ev(T.sk[0], 'hammer-slam', 0.9, 1.6); ev(T.sk[0] + 0.03, 'thunder-far', 0.55, 2.4);            // Thunder
    ev(T.sk[1], 'stone-lightning-crack', 0.8, 0.6);                                                // Lightning
    ev(T.sk[2], 'sparkle-magic', 0.6, 1.4);                                                        // Bright
    // "Their parents were not subtle": wind only
    ev(T.turn1 - 0.04, 'metal-sizzle', 1.0, 2.2);                                                  // the hot lump under his bare fingers
    ev(T.raise + 0.05, 'hammer-swing', 0.5, 0.9);
    ev(T.blow, 'hammer-slam', 0.95, 1.6); ev(T.blow + 0.01, 'steel-clang', 0.8, 0.5);              // the blow on "strong"
    ev(T.flinch + 0.03, 'gasp-male', 0.45, 1.0); ev(T.flinch + 0.06, 'gasp-female-surprised', 0.3, 1.0);   // the Titans flinch
    ev(T.flash, 'eyes-activate', 0.45, 1.2);                                                       // the bolt flashes in the sparks
  },
  amb: [{ name: 'wind-hills', gain: 0.14 }],
});
// the crickets stop under the deadpan aside (wind only), then come back
(function () { const sh = TL.shots.find(s => s.id === 'c2_cyclopes'); if (!sh) return; const dv = sh.views.find(v => v.v === 'cyc_deadpan');
  SHOTS.c2_cyclopes.amb.push({ name: 'bed-night-crickets', gain: 0.12, t0: sh.t0, t1: dv.t }, { name: 'bed-night-crickets', gain: 0.12, t0: dv.t1, t1: sh.t1 }); })();
