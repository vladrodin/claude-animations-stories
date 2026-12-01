// c1_sky (earth_dawn), script v2.1: "But nothing lay over the Earth yet. To shelter herself, she gave birth to Ouranos, the Sky. He was
// as wide as she was, and covered her on every side. She raised long hills for the nymphs, and made Pontus, the restless sea. She did
// all of it alone, without a partner. Only then did she take a partner: Ouranos, the Sky she had made herself."
// Round 2 (27 Nov), answering the owner's "plain, details missing; more life, faces, interaction": the empty pale air is never still
// (wind waves run through the grass and the flowers, seeds and wind lines blow past, mist slides in the hollows); every line gets a
// face change on Gaia and, once he is born, on Ouranos; the nymphs wave to each other, run to the new sea, jump back from its spray.
// Views: gaia_alone (wide: she looks over the empty land, eyes drift up on "nothing lay over the Earth", a slow sigh that sinks her
// hill; on "To shelter herself" a long shimmering breath rises from her mouth) | sky_born (low angle, tilting up: the breath becomes a
// dome of stars rising from the horizon, stars lighting one by one; on "Ouranos" his face pops out of the stars at its top, eyes open
// and look down on "the Sky"; Gaia's face below, eyes big then smiling; tag) | cover (wide: on "wide" the dome's feet touch the horizon
// at both ends, both faces look left then right at them; + beat blanket on "and covered her": crane down to Gaia, his hand of stars
// comes down and rests on her hill, a blanket of starlight spreads over the hills both ways on "every side", she smiles, eyes shut,
// blush) | mountains (wide, glide left: she strains, the right then the left hills heave up behind her shoulders, pebbles slide, trees
// spring up; nymphs climb out of the valleys, run up the slopes and wave to each other, laughing) | pontus (glide right: the grey sea
// rolls in from the right, its front breaks white, gulls; two nymphs run down to the shore, jump back from the spray, laugh; tag; on
// "She did all of it alone" out to a wide with Gaia left, her chin lifting, proud, on "without a partner") | wed (both faces: he lowers
// over her on "take a partner", smug; his starry veil settles down to the hilltops; she looks up, tender; on "she had made herself" a
// closer framing: she looks at us, one slow deadpan blink, the hills shrug).
// Layout: 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c1s_t = null;
function c1s_T() {
  if (c1s_t) return c1s_t;
  const sh = TL.shots.find(s => s.id === 'c1_sky'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, nothing: w('nothing lay'), earth: w('the Earth yet'), shelter: w('To shelter'), birth: w('gave birth'),
    our: w('Ouranos'), sky: w('the Sky'), he: w('He was'), wide: w('wide'), covered: w('covered her'), every: w('every side'),
    raised: w('She raised'), long: w('long hills'), hillsW: w('hills for'), nymphs: w('the nymphs'), pontus: w('Pontus'), restless: w('restless'),
    did: w('She did'), alone: w('alone'), without: w('without a partner'), only: w('Only then'), take: w('take a partner'),
    our2: w('Ouranos', 2), sky2: w('the Sky', 2), had: w('she had made'), made: w('made herself'), herself: w('herself', 2) };
  for (const n of ['gaia_alone', 'sky_born', 'cover', 'mountains', 'pontus', 'wed']) T['v_' + n] = view(n).t;
  T.b_blanket = view('cover').beats.find(b => b.v === 'blanket').t;
  // gaia_alone: she looks over the empty land; eyes drift up; the slow sigh; the long breath out
  T.lookL = T.t0 + 0.12; T.lookR = T.t0 + 0.7; T.drift = T.nothing + 0.12; T.sigh = T.earth - 0.25; T.low = T.sigh + 0.9;
  T.breath = T.shelter + 0.06;
  // sky_born: the dome rises; his face pops out of the stars on "Ouranos"; eyes open on "the Sky"
  T.dome0 = T.birth - 0.05; T.face = T.our + 0.04; T.open = T.sky + 0.06; T.smile = T.open + 0.35;
  T.tag = T.our + 0.1; T.tagEnd = T.v_cover - 0.26;
  // cover: the feet touch on "wide"; both look left then right; the hand comes down (beat), the blanket spreads on "every side"
  T.feet = T.wide + 0.1; T.fL = T.he + 0.05; T.fR = T.wide + 0.35;
  T.hand0 = T.b_blanket; T.hand1 = T.b_blanket + 0.75; T.press = T.covered + 0.12; T.spread = T.every - 0.04; T.handUp = T.every + 0.55;
  T.blanket = T.covered + 0.2; T.faceUp = T.every + 0.2;
  // mountains: she strains; the right hills, then the left heave up; nymphs climb out and wave on "for the nymphs"
  T.strain = T.raised + 0.04; T.rise = [T.hillsW + 0.02, T.long + 0.02];             // rise[k]: k 0 left side, 1 right side
  T.climb = [T.long + 0.62, T.long + 0.72, T.hillsW + 0.48, T.hillsW + 0.6];          // when each nymph starts out of its valley
  T.wave = T.nymphs + 0.06; T.laugh = T.nymphs + 0.1;
  // pontus: the sea rolls in; its front breaks; nymphs run down to the shore, spray, jump back, laugh; reframe; chin lift
  T.sea = T.pontus + 0.04; T.seaHit = T.sea + 1.0; T.run2 = T.restless - 0.42; T.splash = T.restless + 0.78; T.laugh2 = T.splash + 0.1;
  T.ptag = T.sea + 0.4; T.ptagEnd = T.did + 0.5; T.greet = T.did + 0.45; T.chin = T.without + 0.04;
  // wed: she looks up at him; he lowers on "take a partner"; the deadpan reframe on "she had made herself"; the blink; the shrug
  T.lower = T.take + 0.02; T.lowered = T.lower + 1.25; T.dead = T.had - 0.02; T.blink0 = T.made + 0.04; T.blink1 = T.blink0 + 0.5; T.shrug = T.herself + 0.1;
  return (c1s_t = T);
}

// ---------- 2. the world ----------
const C1S_FAR = { y: 640, a: 50, f: 0.002, ph: 2 }, C1S_MID = { y: 700, a: 26, f: 0.0042, ph: 3.1 };   // the place's far hill rows (places.js earth())
const C1S_DOME = { x: 960, y: 700, rx: 760, ry: 800 };              // the dome's centre and full size (layer 0.1): its feet at x 200 / 1720
const C1S_BORN = { x: 960, y: 360, s: 1.0 }, C1S_HIGH = { x: 960, y: 200, s: 1.2, far: 0.3 }, C1S_LOW = { x: 800, y: 330, s: 1.1, far: 0 };   // his face: born / settled high over the land / lowered over her
const C1S_MOUTH = [GAIA_HILL.x, GAIA_HILL.y + 100 * GAIA_HILL.s];  // Gaia's mouth in her hill (layer 0.6)
const C1S_NS = 0.155;                                              // the nymphs' size (small beside Gaia's hills)

// a value that moves between keys [[t, [a, b, ...]], ...] with an ease of b seconds into each key (never a slide: ease in/out)
function c1s_k(t, keys, b = 0.35) {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) { if (t < keys[i][0]) break; const u = ease((t - keys[i][0]) / b); v = v.map((x, j) => lerp(x, keys[i][1][j], u)); }
  return v;
}
// clip to the sky above the given lines (each [p, fn(x) -> y in that layer]); called with the camera transform
function c1s_clipAbove(lines, pad = 0) {
  const x0 = CAM.cx - 960 / CAM.z - 300, x1 = CAM.cx + 960 / CAM.z + 300;
  X.beginPath(); X.moveTo(x0, -4000);
  for (let X0 = x0; X0 <= x1; X0 += 10) { let y = 1e9;
    for (const [p, fn] of lines) { const ox = (CAM.cx - 960) * (1 - p), oy = (CAM.cy - 540) * (1 - p) * 0.6; y = Math.min(y, fn(X0 - ox) + oy); }
    X.lineTo(X0, y + pad); }
  X.lineTo(x1, -4000); X.closePath(); X.clip();
}
const c1s_ALL = () => [[0.35, x => hillY(C1S_FAR, x)], [0.45, x => hillY(C1S_MID, x)], [0.6, x => RIDGE_Y(x)]];
const c1s_RIDGE = () => [[0.6, x => RIDGE_Y(x)]];
function c1s_star(x, y, r, col) { X.fillStyle = col; P([[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]]); X.fill(); }

// --- the land she raises: hills behind her shoulders (k 0 left, 1 right), the shrug lifts them, trees spring up ---
function c1s_hillRise(t, k) { const T = c1s_T(), d = t - T.rise[k]; return d <= 0 ? 0 : easeOut(d / 1.0) + 0.06 * Math.sin(Math.PI * clamp((d - 0.55) / 0.5)); }
function c1s_shrug(t) { const T = c1s_T(), d = t - T.shrug; return d < 0 ? 0 : d < 0.2 ? easeOut(d / 0.2) : d < 0.36 ? 1 : 1 - ease((d - 0.36) / 0.3); }
function c1s_hillY(t, x) { return earthLandY(x, k => c1s_hillRise(t, k), 26 * c1s_shrug(t)); }
function c1s_standY(t, x) { return Math.min(c1s_hillY(t, x), RIDGE_Y(x)) + 3; }     // where a nymph's feet go (the new hills or the ridge)
// the hills, as earthLandHills draws them, but each tree springs up when its hill is 0.6 risen (same trees, same sizes after)
function c1s_landHills(t) {
  const tt = twos(t), rise = k => c1s_hillRise(t, k), lift = 26 * c1s_shrug(t), T = c1s_T();
  X.beginPath(); X.moveTo(-500, 900); for (let x = -500; x <= 1500; x += 8) X.lineTo(x, earthLandY(x, rise, lift)); X.lineTo(1500, 900); X.closePath();
  const g = X.createLinearGradient(0, 480, 0, 790); g.addColorStop(0, mixC('#5e8248', '#1c2c26', 0)); g.addColorStop(1, mixC('#4e7038', '#142019', 0)); X.fillStyle = g; X.fill();
  X.strokeStyle = mixC('#3e5a2a', '#0e1812', 0); X.lineWidth = 4; X.stroke();
  X.strokeStyle = mixC('#4e6e34', '#16221e', 0); X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < 70; i++) { const x = -400 + i * 27, y = earthLandY(x, rise, lift); if (y > 760) continue; const sw = Math.sin(tt * 1.8 + i) * 4 + c1s_gust(t, x) * 7; X.moveTo(x, y + 4); X.lineTo(x + sw, y - 10); }
  X.stroke();
  for (const h of EARTH_LAND_HILLS) { const t6 = T.rise[h.k] + 0.26;
    for (let j = 0; j < 3; j++) { const d = t - t6 - j * 0.09 - (h.x % 7) * 0.02; if (d <= 0) continue; const k = Math.min(spring(d * 1.3), 1.25);
      const x = h.x + (j - 1) * h.w * 0.42 + 10, y = earthLandY(x, rise, lift) + 6, s = (0.8 + 0.3 * rnd(j + h.x)) * k;
      line(x, y, x, y - 22 * s, 5, '#4a3a26'); circ(x + Math.sin(tt * 1.5 + j) * 1.5 + c1s_gust(t, x) * 3, y - 30 * s, 16 * s); X.fillStyle = '#4e7234'; X.fill(); } }
}
function c1s_drawHills(t) {
  const T = c1s_T(); if (t < Math.min(...T.rise)) return;
  X.save(); c1s_clipAbove(c1s_RIDGE(), 4);
  layer(0.6, () => {
    c1s_landHills(t);
    for (const h of EARTH_LAND_HILLS) { const d = t - T.rise[h.k]; if (d < 0 || d > 1.1) continue;     // earth and pebbles slide off the rising crests
      for (let j = 0; j < 8; j++) { const side = j % 2 ? 1 : -1, x0 = h.x + side * h.w * (0.15 + 0.5 * rnd(j + h.x)), u = clamp(d / 1.1);
        const x = x0 + side * 90 * u, y = c1s_hillY(t, x) - 4 + 4 * Math.abs(Math.sin(u * 14 + j));
        circ(x, y, (5 + 3 * rnd(j)) * (1 - 0.6 * u)); X.fillStyle = j % 3 ? '#6a5034' : '#8a8270'; X.fill(); }
      const a = 0.5 * (1 - d / 1.1); X.fillStyle = `rgba(190,170,130,${a})`;                          // a puff of dust off the crest
      for (let j = 0; j < 4; j++) { const x = h.x + (j - 1.5) * h.w * 0.3; ell(x, c1s_hillY(t, x) - 8 - 30 * d, 40 + 40 * d, 14 + 10 * d); X.fill(); } }
  });
  X.restore();
}

// --- the nymphs: out of the valleys, up the slopes, waving; two of them run down to the sea ---
// n: [robe index, valley x, hilltop x, shore x (or null: stays dancing on the hill), back-up-the-slope x]
// (positions chosen so nobody is cut by the frame edge in the wed and deadpan framings: off frame or fully in)
const C1S_NYMPHS = [[0, 990, 905, 1430, 1150], [1, 990, 1085, 1500, 1210], [2, 55, 120, null], [3, 55, 260, null]];
function c1s_nymph(t, i) {
  const T = c1s_T(), [ri, x0, x1, x2, x3] = C1S_NYMPHS[i], c0 = T.climb[i], tt = twos(t);
  if (t < c0) return null;
  const up = easeOut((t - c0) / 0.35), r0 = c0 + 0.35, r1 = r0 + 0.5, u1 = clamp((t - r0) / (r1 - r0));
  let x = lerp(x0, x1, u1), walk = u1 > 0 && u1 < 1 ? 5 : 0, flip = x1 < x0, sink = (1 - up) * 70, hop = 0, lookUp = 0;
  let L = up < 1 ? [0.5, -0.9] : 'rest', R = up < 1 ? [0.5, -0.9] : 'rest', mouth = 'smile', eyes, look = 0;
  const laughing = (t > T.laugh && t < T.laugh + 0.9) || (t > T.laugh2 && t < T.laugh2 + 0.8);
  if (u1 >= 1 && t >= T.wave - 0.1) {                                                // they wave to each other across the valley
    const ph = Math.sin(tt * 9 + i * 1.3);
    flip = i === 1 || i === 3; R = [0.55 + 0.15 * ph, -0.8]; if (i === 2) L = [0.3, -0.9];
  }
  if (x2 != null && t >= T.run2 + (i ? 0.08 : 0)) {                                    // down to the water's edge on "the restless sea"
    const s0 = T.run2 + (i ? 0.08 : 0), u2 = clamp((t - s0) / 0.95); x = lerp(x1, x2, ease(u2)); walk = u2 < 1 ? 6 : 0; flip = false;
    L = [0.35, -0.2]; R = u2 < 1 ? [0.6, -0.5] : 'point';
    if (t > T.splash) { const d = t - T.splash; hop = d < 0.42 ? Math.sin(Math.PI * d / 0.42) * 26 : 0; x -= 34 * easeOut(d / 0.3); L = [0.5, -0.9]; R = [0.5, -0.9]; }   // the spray: they jump back, arms up
    if (t > T.greet + i * 0.12) { flip = true; R = [0.6 + 0.15 * Math.sin(tt * 9 + i), -0.8]; L = 'rest'; }   // then turn and wave at Gaia
    const b0 = T.alone + 0.15 + i * 0.1, u3 = clamp((t - b0) / 1.0);                   // and run back up the slope toward her
    if (t > b0) { x = lerp(x2 - 34, x3, ease(u3)); walk = u3 < 1 ? 6 : 0; flip = true; L = u3 < 1 ? [0.35, -0.2] : 'rest'; R = u3 < 1 ? [0.6, -0.5] : 'rest'; }
  } else if (x2 == null && t > T.wave + 0.9 && t < T.only) {                           // the other two dance on their hilltop
    const d = t - T.wave - 0.9; x += Math.sin(d * 3.2 + i) * 14; walk = 3; flip = Math.cos(d * 3.2 + i) < 0;
    L = Math.sin(tt * 4 + i) > 0 ? [0.4, -0.9] : [0.6, -0.4]; R = Math.sin(tt * 4 + i) > 0 ? [0.6, -0.4] : [0.4, -0.9]; }
  if (t > T.only) {                                                                     // quiet: they stand and look up as the sky lowers
    if (x2 == null) { const d = T.only - T.wave - 0.9; x = x1 + Math.sin(d * 3.2 + i) * 14 * (1 - ease((t - T.only) / 0.4)); flip = false; }
    L = 'rest'; R = 'rest'; walk = 0; lookUp = ease((t - T.lower) / 0.5); look = 0.3;
  }
  if (laughing) mouth = 'O';
  return { ri, x, y: c1s_standY(t, x) + sink - hop, flip, walk, L, R, mouth, eyes, look, lookUp };
}
function c1s_drawNymphs(t) {
  const T = c1s_T(); if (t < T.climb[0]) return;
  X.save(); c1s_clipAbove([[0.6, x => Math.min(c1s_hillY(t, x), RIDGE_Y(x)) + 8]]);
  layer(0.6, () => { for (let i = 0; i < 4; i++) { const n = c1s_nymph(t, i); if (!n) continue;
    NYMPH(n.ri, { t, x: n.x, y: n.y, s: C1S_NS, flip: n.flip, walk: n.walk, L: n.L, R: n.R, mouth: n.mouth, look: n.look, lookUp: n.lookUp }); } });
  X.restore();
}

// --- Pontus: the grey sea rolls in across the right side (layer 0.45, behind the ridge); gulls; spray at the nymphs' feet ---
function c1s_seaFront(t) { const T = c1s_T(); return lerp(2700, EARTH_SEA.x, easeOut((t - T.sea) / 1.05)); }
function c1s_drawSea(t) {
  const T = c1s_T(); if (t < T.sea) return;
  const fx = c1s_seaFront(t), hz = EARTH_SEA.hz, rest = 1 + 0.7 * Math.exp(-Math.max(0, t - T.restless) * 1.4) * (t > T.restless ? 1 : 0), tt = twos(t);
  X.save(); c1s_clipAbove(c1s_RIDGE(), 2);
  layer(0.45, () => {
    earthSea(t, 0, fx, rest);
    const d = t - T.seaHit; if (d > 0 && d < 0.9) for (let j = 0; j < 16; j++) { const y = hz + 20 + rnd(j * 3.7) * 120, v = 60 + 140 * rnd(j); circ(fx - v * d, y - 90 * d + 170 * d * d, 8 * (1 - d / 0.9) + 1); X.fillStyle = 'rgba(250,252,255,.92)'; X.fill(); }   // the front breaks in spray
    if (t > T.sea + 0.5) { X.strokeStyle = 'rgba(70,74,84,.9)'; X.lineWidth = 3.4; X.lineCap = 'round';                           // gulls gliding in from the right
      for (let i = 0; i < 4; i++) { const x = 2150 - (t - T.sea - 0.5) * (70 + 14 * i) - i * 170, y = hz - 70 - 26 * i + Math.sin(tt * 1.6 + i) * 10, f = Math.sin(tt * 7 + i * 2) * 7;
        if (x < fx + 40) continue; X.beginPath(); X.moveTo(x - 16, y - f); X.quadraticCurveTo(x - 7, y - 8, x, y); X.quadraticCurveTo(x + 7, y - 8, x + 16, y - f); X.stroke(); } }
  });
  X.restore();
}
// the wave that bursts up at the nymphs' feet (in front of them, layer 0.6)
function c1s_spray(t) {
  const T = c1s_T(), d = t - T.splash; if (d < -0.05 || d > 0.9) return;
  layer(0.6, () => { for (let j = 0; j < 22; j++) { const x0 = 1470 + (rnd(j) - 0.5) * 140, a = -Math.PI * (0.25 + 0.5 * rnd(j * 3)), v = 120 + 160 * rnd(j * 5), u = clamp(d / 0.9);
    const x = x0 + Math.cos(a) * v * u, y = RIDGE_Y(x0) - 4 + Math.sin(a) * v * u * 1.4 + 260 * u * u; circ(x, y, (6 + 4 * rnd(j)) * (1 - u) + 1); X.fillStyle = 'rgba(248,252,255,.95)'; X.fill(); }
    if (d < 0.35) { const a = 1 - d / 0.35; X.fillStyle = `rgba(240,248,255,${0.8 * a})`; ell(1470, RIDGE_Y(1470) - 10 - 40 * d, 90 + 60 * d, 18 + 30 * d); X.fill(); } });
}

// --- the dome of stars: g 0..1 grows it from the horizon, sp 0..1 spreads it past every edge, low 0..1 he lowers over her ---
function c1s_dome(t) {
  const T = c1s_T();
  const g = 0.9 * ease((t - T.dome0) / 1.65) + 0.1 * easeOut((t - T.feet + 0.25) / 0.3);
  return { g, sp: ease((t - T.spread) / 1.1), low: ease((t - T.lower) / 1.25) };
}
// the stars of the sky: each lights up on its own time as the dome reaches it, then twinkles (layer 0.1)
function c1s_starAt(i) { return [-900 + rnd(i * 1.7) * 3800, -560 + rnd(i * 3.3) * 1220, 1.3 + 2.4 * rnd(i * 5.1), 0.15 + 2.1 * rnd(i * 7.7)]; }
function c1s_drawDome(t) {
  const T = c1s_T(), { g, sp, low } = c1s_dome(t); if (g <= 0.004) return;
  const tt = twos(t), D = C1S_DOME, rx = D.rx * g + 1700 * sp, ry = D.ry * g + 560 * sp, cx = D.x, cy = D.y;
  layer(0.1, () => {
    X.save(); ell(cx, cy, rx, ry); X.clip();
    const gr = X.createLinearGradient(0, -300, 0, 690);
    gr.addColorStop(0, `rgba(24,32,96,${0.8 + 0.15 * low})`); gr.addColorStop(0.6, `rgba(52,62,138,${0.55 + 0.25 * low})`); gr.addColorStop(1, `rgba(150,140,196,${0.18 + 0.3 * low})`);
    X.fillStyle = gr; X.fillRect(cx - rx - 10, cy - ry - 10, rx * 2 + 20, ry + 20);
    for (let i = 0; i < 320; i++) { const [sx, sy, r, d0] = c1s_starAt(i), on = t - T.dome0 - d0; if (on <= 0) continue;   // stars lighting one by one
      const k = Math.min(pop(on), 1.25); circ(sx, sy, r * k); X.fillStyle = `rgba(255,250,228,${0.45 + 0.55 * Math.abs(Math.sin(tt * (0.7 + rnd(i)) + i))})`; X.fill();
      if (on < 0.25) c1s_star(sx, sy, 10 * (1 - on / 0.25) + 2, 'rgba(255,252,236,.9)'); }
    X.restore();
    if (sp < 0.98) { X.save(); X.globalAlpha = 1 - sp; X.strokeStyle = 'rgba(220,228,255,.85)'; X.lineWidth = 5; ell(cx, cy, rx, ry); X.stroke();   // the rim of the dome
      X.lineWidth = 16; X.strokeStyle = 'rgba(180,196,255,.18)'; ell(cx, cy, rx + 6, ry + 6); X.stroke();
      const run = clamp((t - T.wide - 0.05) / 0.8);                                                                // starlight running down the rim to both feet on "wide"
      for (let k = 0; k < 16; k++) { const base = (k / 16 + tt * 0.06) % 1, a = Math.PI * (1.04 + 0.92 * base), on = Math.sin(tt * 5 + k * 2.1) > 0.35; if (on) c1s_star(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 8, 'rgba(255,252,235,.95)'); }
      if (run > 0 && run < 1) for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const a = -Math.PI / 2 + s * (Math.PI / 2) * clamp(run - j * 0.07); c1s_star(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 13 - 3 * j, 'rgba(255,255,240,1)'); }
      X.restore(); }
  });
}
// where the dome's feet touch the horizon (layer 0.1): a flash of light at both ends on "wide" (well inside the frame)
function c1s_feet(t) {
  const T = c1s_T(), d = t - T.feet; if (d < 0 || d > 0.9) return;
  layer(0.1, () => { for (const k of [-1, 1]) { const x = C1S_DOME.x + k * C1S_DOME.rx * 0.99, y = 664, a = 1 - d / 0.9;
    const gr = X.createRadialGradient(x, y, 4, x, y, 110); gr.addColorStop(0, `rgba(255,248,220,${0.85 * a})`); gr.addColorStop(1, 'rgba(255,248,220,0)'); X.fillStyle = gr; circ(x, y, 110); X.fill();
    for (let j = 0; j < 8; j++) { const an = -Math.PI * (0.1 + 0.8 * rnd(j + k)), v = 90 + 90 * rnd(j * 3 + k); c1s_star(x + Math.cos(an) * v * d, y + Math.sin(an) * v * d, 9 * a + 2, `rgba(255,250,230,${a})`); } } });
}
// his face at t (layer 0.1): born low in the dome, settles high when the sky spreads, lowers over her when they marry
function c1s_our(t) {
  const T = c1s_T(), up = ease((t - T.faceUp) / 1.3), lo = ease((t - T.lower) / 1.25), B = C1S_BORN, H = C1S_HIGH, L = C1S_LOW;
  let x = lerp(B.x, H.x, up), y = lerp(B.y, H.y, up), s = lerp(B.s, H.s, up), far = lerp(0, H.far, up);
  x = lerp(x, L.x, lo); y = lerp(y, L.y, lo); s = lerp(s, L.s, lo); far = lerp(far, L.far, lo);
  // [look, lookDown, brow]: down at her; left and right at the feet on "wide"; down-left at her under the hand; at the hills, the sea; her
  const [look, lookDown, brow] = c1s_k(t, [[0, [-0.3, 1, 0.4]], [T.fL, [-1, 0.6, 0.6]], [T.fR, [1, 0.6, 0.6]], [T.b_blanket, [-0.6, 1, 0.8]], [T.strain, [-0.5, 1, 0.8]],
    [T.long, [0.4, 1, 0.9]], [T.hillsW, [-0.6, 1, 0.9]], [T.pontus, [0.9, 0.8, 0.8]], [T.did, [-0.5, 1, 0.8]], [T.only, [-0.3, 1, 0.9]], [T.take, [-0.15, 1, 1]], [T.had, [-0.1, 1, 1]]], 0.35);
  const eyes = t < T.open ? 'closed' : t > T.take + 0.1 ? 'half' : 'open';
  const mouth = t > T.smile ? 'smile' : 'flat';
  return { x, y, s, far, look, lookDown, brow, eyes, mouth, k: t < T.face ? 0 : Math.min(pop(t - T.face), 1.12) };
}
function c1s_drawFace(t) {
  const T = c1s_T(); if (t < T.face) return null;
  const f = c1s_our(t);
  X.save(); c1s_clipAbove(t < T.faceUp ? c1s_ALL() : [[0.6, x => Math.min(RIDGE_Y(x), c1s_hillY(t, x))]], 2);
  layer(0.1, () => OURANOS_FACE(t + 0.6, f.x, f.y, f.s * f.k, { far: f.far, eyes: f.eyes, look: f.look, lookDown: f.lookDown, brow: f.brow, mouth: f.mouth }));   // t + 0.6: his random blinks fall clear of the moment his eyes first open
  if (t - T.face < 0.5) layer(0.1, () => { const d = t - T.face;                                   // the stars rushing in to make his face
    for (let j = 0; j < 18; j++) { const a = j / 18 * Math.PI * 2, r = 420 * (1 - easeOut(d / 0.5)); c1s_star(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r * 0.8, 9, `rgba(255,252,235,${1 - d / 0.5})`); } });
  X.restore();
  const se = f.s * f.k * (1 - 0.45 * f.far);
  return { head: [f.x, f.y], R: 220 * se, p: 0.1 };
}
// his hand of stars coming down onto her hill (layer 0.6), the fingers pressing gently on "covered her", lifting away after "every side"
function c1s_hand(t) {
  const T = c1s_T(); if (t < T.hand0 || t > T.handUp + 0.7) return;
  const dn = easeOut((t - T.hand0) / (T.hand1 - T.hand0)), upu = easeIn((t - T.handUp) / 0.7), y = lerp(-380, 470, dn) - 900 * upu;
  const hx = GAIA_HILL.x - 40, pr = 0.5 * ease((t - T.press) / 0.3);
  layer(0.6, () => { const gr = X.createRadialGradient(hx, y - 40, 20, hx, y - 40, 260); gr.addColorStop(0, 'rgba(210,222,255,.55)'); gr.addColorStop(1, 'rgba(210,222,255,0)');   // a soft glow round the hand
    X.fillStyle = gr; circ(hx, y - 40, 260); X.fill();
    SKY_HAND(t, hx, y, 0.95, { rot: -0.3, press: pr }); SKY_HAND(t, hx, y, 0.95, { rot: -0.3, press: pr }); });   // twice: a solid hand of stars
}
// the blanket of starlight spreading over the hills both ways from her hill on "covered her ... every side" (layer 0.6, stops at the hilltops)
function c1s_blanket(t) {
  const T = c1s_T(), w = 1700 * ease((t - T.blanket) / 1.15), a = 1 - ease((t - T.every - 0.8) / 0.7); if (w <= 2 || a <= 0) return;
  const tt = twos(t), cx = GAIA_HILL.x, edge = x => Math.min(RIDGE_Y(x), c1s_hillY(t, x)) - 6;
  layer(0.6, () => { X.save(); X.globalAlpha = a;
    X.beginPath(); X.moveTo(cx - w, edge(cx - w) - 330); for (let x = cx - w; x <= cx + w; x += 20) X.lineTo(x, edge(x)); X.lineTo(cx + w, edge(cx + w) - 330);
    for (let x = cx + w; x >= cx - w; x -= 40) X.lineTo(x, edge(x) - 330 + Math.sin(x * 0.01 + tt * 2) * 30); X.closePath();
    const g = X.createLinearGradient(0, 200, 0, 620); g.addColorStop(0, 'rgba(190,190,255,0)'); g.addColorStop(1, 'rgba(200,200,255,.2)'); X.fillStyle = g; X.fill();
    X.clip(); for (let i = 0; i < 200; i++) { const x = cx - 1700 + rnd(i * 2.3) * 3400, y = 230 + rnd(i * 4.1) * 360; circ(x, y, 2 + 2 * rnd(i)); X.fillStyle = `rgba(255,250,228,${0.4 + 0.5 * Math.abs(Math.sin(tt + i))})`; X.fill(); }
    X.restore(); X.save(); X.globalAlpha = a;
    for (const s of [-1, 1]) { const x = cx + s * w; if (Math.abs(s * w) < 1650) c1s_star(x, edge(x) - 8, 14, 'rgba(255,252,236,.95)'); }   // the running edge
    for (let x = cx - w; x <= cx + w; x += 60) if (Math.sin(tt * 5 + x * 0.05) > 0.5) c1s_star(x, edge(x) - 6, 7, 'rgba(255,252,236,.9)');   // its sparkling hem
    X.restore(); });
}
// his veil of stars settling down to the hilltops as he lowers over her (wed), drawn behind his face
function c1s_veil(t) {
  const { low } = c1s_dome(t); if (low <= 0) return;
  const tt = twos(t), edge = x => lerp(-300, Math.min(RIDGE_Y(x), c1s_hillY(t, x)) - 4, low) + Math.sin(x * 0.006 + tt) * 10 * (1 - low);
  layer(0.6, () => { X.save();
    X.beginPath(); X.moveTo(-1200, -1500); X.lineTo(3200, -1500); for (let x = 3200; x >= -1200; x -= 20) X.lineTo(x, edge(x)); X.closePath(); X.clip();
    const g = X.createLinearGradient(0, 100, 0, 760); g.addColorStop(0, 'rgba(24,30,90,.4)'); g.addColorStop(1, 'rgba(60,70,150,.32)'); X.fillStyle = g; X.fillRect(-1200, -1500, 4400, 2400);
    for (let i = 0; i < 200; i++) { const x = -500 + rnd(i * 2.9) * 2900, y = 200 + rnd(i * 4.3) * 560; circ(x, y, 1.5 + 1.8 * rnd(i)); X.fillStyle = `rgba(255,250,228,${0.35 + 0.55 * Math.abs(Math.sin(tt * 0.9 + i))})`; X.fill(); }
    X.restore();
    for (let x = -1200; x <= 3200; x += 70) if (Math.sin(tt * 4 + x * 0.05) > 0.45) c1s_star(x, edge(x) - 2, 7, 'rgba(255,252,235,.9)'); });   // its sparkling hem
}

// --- Gaia ---
// her breath: a slow sigh (puffs, her hill sinks); then a long rising stream of shimmering breath on "To shelter herself"
function c1s_breath(t) {
  const T = c1s_T(), [mx, my] = C1S_MOUTH;
  layer(0.6, () => {
    for (let k = 0; k < 5; k++) { const a = t - T.sigh - 0.1 - k * 0.12; if (a < 0 || a > 1.4) continue; const u = a / 1.4;
      ell(mx + 40 + 18 * Math.sin(k * 2) + a * 120, my - 6 - a * a * 50, (16 + 30 * u) * (1 - easeIn(u)), (10 + 16 * u) * (1 - easeIn(u))); X.fillStyle = 'rgba(255,250,240,.6)'; X.fill(); }
    for (let k = 0; k < 22; k++) { const a = t - T.breath - k * 0.045; if (a < 0 || a > 1.5) continue; const u = a / 1.5;
      const x = mx + 50 + Math.sin(k * 1.9 + a * 3) * 18 + a * 260, y = my - 8 - a * a * 230, r = (14 + 32 * u) * (1 - easeIn(u));
      ell(x, y, r, r * 0.7); X.fillStyle = 'rgba(255,248,236,.5)'; X.fill();
      if (k % 3 === 0) c1s_star(x + 8, y - 6, 8 * (1 - u) + 2, 'rgba(255,252,235,.95)'); }
  });
}
function c1s_gaia(t) {
  const T = c1s_T(), sh = c1s_shrug(t);
  // [look, up]: over the empty land left, right; up to the empty air; down, lonely; up at the dome; at the feet left, right; up into the hand;
  // to the hills; to the nymphs; to the sea; to the nymphs at the shore; up proud; up at him; at us (deadpan)
  const [look, up] = c1s_k(t, [[0, [0, -0.2]], [T.lookL, [-0.8, 0]], [T.lookR, [0.75, 0]], [T.drift, [0.25, 1]], [T.low, [-0.3, -0.4]], [T.dome0 + 0.2, [0.4, 1]],
    [T.fL, [-0.9, 0.5]], [T.fR, [0.9, 0.5]], [T.b_blanket, [0.2, 1]], [T.strain, [0, 0]], [T.long + 0.6, [0.8, 0.6]], [T.nymphs, [-0.85, 0.6]], [T.pontus, [1, 0.3]],
    [T.greet, [0.9, 0.1]], [T.without - 0.1, [0.2, 0.8]], [T.only, [0.35, 1]], [T.dead, [0, 0]]], 0.38);
  let eyes = 'open', mouth = 'flat', brow = 0, lean = 0, blush = 0;
  if (t > T.sigh - 0.05 && t < T.low + 0.4) { eyes = 'half'; lean = 0.7 * Math.sin(Math.PI * clamp((t - T.sigh) / 1.2)); }   // the slow sigh sinks her hill
  if (t > T.sigh && t < T.sigh + 0.6) mouth = 'O';
  if (t > T.low && t < T.breath) { mouth = 'frown'; brow = 0.6; }                                                         // lonely
  if (t > T.breath && t < T.dome0 + 0.15) { eyes = 'closed'; mouth = 'O'; lean = -0.4 * ease((t - T.breath) / 0.5); }      // the long breath out
  if (t > T.dome0 + 0.15) { eyes = 'big'; mouth = 'O'; brow = 1; }                                                         // wonder as the dome rises
  if (t > T.open + 0.15) { eyes = 'open'; mouth = 'smile'; brow = 0.6; }
  if (t > T.b_blanket + 0.3) { eyes = 'open'; mouth = 'smile'; brow = 0.8; blush = ease((t - T.covered) / 0.4); }        // joyful under his hand
  if (t > T.press && t < T.every - 0.05) eyes = 'closed';                                                                 // eyes shut, smiling into it
  if (t > T.strain && t < T.long + 0.55) { eyes = 'closed'; mouth = 'flat'; brow = -0.6; lean = 0.25 * Math.sin(twos(t) * 30); blush = 0.3; }   // she strains: the hills come up
  if (t > T.long + 0.55) { blush = 0.3; brow = 0.6; }
  if (t > T.pontus && t < T.pontus + 0.6) eyes = 'big';
  if (t > T.without - 0.1 && t < T.only) { eyes = 'half'; mouth = 'smile'; lean = -0.7 * ease((t - T.chin) / 0.4); brow = 1; }   // chin up, proud
  if (t > T.only) { eyes = 'open'; mouth = 'smile'; brow = 0.8; blush = 0.4 + 0.5 * ease((t - T.take) / 0.6); }
  if (t > T.take + 0.3 && t < T.dead) eyes = 'half';                                                                      // tender, looking up at him
  if (t > T.dead) { eyes = 'half'; mouth = 'flat'; brow = 0; blush = 0.2; }                                               // deadpan, at us
  if (t > T.blink0 && t < T.blink1) eyes = 'closed';                                                                      // one slow blink
  return { eyes, mouth, look, up, brow, lean: lean + 0.35 * sh, blush };
}
// a soft blush on her hill-cheeks (layer 0.6)
function c1s_blush(t, g) {
  if (g.blush <= 0.02) return; const s = GAIA_HILL.s, y = GAIA_HILL.y + 42 * s + g.lean * 30 * s;
  layer(0.6, () => { for (const k of [-1, 1]) { const x = GAIA_HILL.x + k * 132 * s, gr = X.createRadialGradient(x, y, 2, x, y, 40 * s);
    gr.addColorStop(0, `rgba(232,120,110,${0.55 * g.blush})`); gr.addColorStop(1, 'rgba(232,120,110,0)'); X.fillStyle = gr; ell(x, y, 44 * s, 30 * s); X.fill(); } });
}

// --- life: wind waves through the grass and flowers, wind lines and seeds, mist sliding in the hollows ---
function c1s_gust(t, x) { let g = 0; for (let k = 0; k < 2; k++) { const gx = ((t * 380 + k * 1700) % 3400) - 700; g += Math.exp(-Math.pow((x - gx) / 230, 2)); } return g; }
function c1s_wind(t, a) {
  const tt = twos(t);
  layer(0.5, () => { X.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const ph = (t * 0.17 + rnd(i * 3.1)) % 1, x = -400 + ph * 2900, y = 250 + rnd(i * 5.3) * 420 + Math.sin(t * 1.3 + i) * 16, al = a * 0.6 * Math.sin(Math.PI * ph);
      X.strokeStyle = `rgba(255,252,244,${al})`; X.lineWidth = 3.6; X.beginPath(); X.moveTo(x - 170, y + 8);
      X.bezierCurveTo(x - 110, y - 10, x - 40, y + 14, x, y); if (i % 3 === 0) X.arc(x + 4, y - 18, 18, Math.PI / 2, -Math.PI * 0.9, true); X.stroke(); }
    for (let i = 0; i < 16; i++) { const ph = (t * (0.09 + 0.05 * rnd(i)) + rnd(i * 7)) % 1, x = -300 + ph * 2700, y = 330 + rnd(i * 2.2) * 470 + Math.sin(tt * 2 + i) * 22;   // seeds blowing past
      X.strokeStyle = `rgba(255,255,250,${0.7 * a})`; X.lineWidth = 1.5; for (let j = 0; j < 5; j++) { const an = j / 5 * Math.PI * 2 + tt; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(an) * 6, y + Math.sin(an) * 6); X.stroke(); }
      circ(x, y, 2); X.fillStyle = `rgba(250,246,230,${0.8 * a})`; X.fill(); }
  });
}
function c1s_mist(t) {
  for (const [p, y0, n, sp, al] of [[0.45, 716, 6, 16, 0.42], [0.6, 798, 7, 24, 0.36]]) layer(p, () => {
    for (let i = 0; i < n; i++) { const x = ((i * 560 + t * sp + rnd(i) * 300) % 3600) - 900, y = y0 + Math.sin(i * 1.7 + t * 0.4) * 10;
      X.save(); X.translate(x, y); X.scale(1, 0.13); const g = X.createRadialGradient(0, 0, 0, 0, 0, 300); g.addColorStop(0, `rgba(255,246,236,${al})`); g.addColorStop(1, 'rgba(255,246,236,0)'); X.fillStyle = g; circ(0, 0, 300); X.fill(); X.restore(); } });
}
// the near ground in front: tufts and flowers that bend as each wind wave runs through them
const C1S_FLOWERS = Array.from({ length: 22 }, (_, i) => [-150 + i * 101 + rnd(i * 4.4) * 60, 912 + rnd(i * 2.9) * 70, ['#fbf4e6', '#f2c84a', '#ec9ab0', '#c8a8e8'][i % 4]]);
function c1s_front(t) {
  const tt = twos(t);
  X.strokeStyle = '#4a6a2e'; X.lineWidth = 3.4; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < 150; i++) { const x = -500 + rnd(i * 3.7) * 2900, y = 900 + rnd(i * 6.1) * 170, b = Math.sin(tt * 2 + x * 0.01) * 4 + c1s_gust(t, x) * 18;
    X.moveTo(x, y); X.quadraticCurveTo(x + b * 0.4, y - 12, x + b, y - 22 - 8 * rnd(i)); }
  X.stroke();
  for (const [x, y, col] of C1S_FLOWERS) { const b = Math.sin(tt * 2.2 + x * 0.02) * 4 + c1s_gust(t, x) * 16, hx = x + b, hy = y - 34;
    X.strokeStyle = '#3e5a26'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + b * 0.3, y - 18, hx, hy); X.stroke();
    X.fillStyle = col; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + b * 0.03; circ(hx + Math.cos(a) * 7, hy + Math.sin(a) * 7, 5.5); X.fill(); }
    circ(hx, hy, 4.5); X.fillStyle = '#d8902a'; X.fill(); }
}

// the whole world at time t (every view draws the same world)
function c1s_place(t) {
  const T = c1s_T(), g = c1s_gaia(t); let face = null;
  PLACES.earth_dawn(t, { sky: 'none', land: 0, stars: 0, gaia: g,                           // the hills and sea rise in this scene (land 0)
    back: () => {
      X.save(); c1s_clipAbove(c1s_ALL());
      skyGrad('#a4b2d0', '#ecc8b4', '#f6dcb8');                                             // the empty pale air (paints over the place's clouds and birds)
      { const gr = X.createRadialGradient(780, 200, 20, 780, 200, 520); gr.addColorStop(0, 'rgba(200,226,255,.45)'); gr.addColorStop(1, 'rgba(200,226,255,0)'); X.fillStyle = gr; X.fillRect(-1500, -1500, 5000, 3000); }   // Aether's bright air, high up
      c1s_drawDome(t); c1s_feet(t);
      X.restore();
      c1s_mist(t);
      c1s_drawSea(t);
      c1s_drawHills(t);
      c1s_drawNymphs(t);
      c1s_blanket(t);
      c1s_veil(t);
      face = c1s_drawFace(t);
      c1s_blush(t, g);
      c1s_hand(t);
      c1s_breath(t);
      c1s_spray(t);
      c1s_wind(t, t < T.dome0 ? 1 : 0.55);
    },
    front: () => c1s_front(t) });
  return { face, g };
}

// a name tag whose box sits in empty space (dx, dy from the head on screen) and whose line leaves the box's nearest edge and stops at the head
function c1s_tag(t, hx, hy, R, t0, t1, text, dx, dy) {
  if (t < t0 || t > t1 + 0.3) return; screen();
  const bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.05, ey = hy - Math.sin(a) * R * 1.05;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c1s_f = (z, x, y) => [z, x / 1920, y / 1080];
const C1S_F = {
  gaia_alone: [c1s_f(1.06, 800, 562), c1s_f(1.1, 786, 554)],         // wide: her hill low left, the big empty pale air
  sky_born: [c1s_f(1.34, 720, 640), c1s_f(1.38, 820, 430)],          // low angle, tilting up with the dome to his face
  cover: [c1s_f(1.0, 960, 540), c1s_f(1.03, 960, 545)],              // the whole land under the whole dome
  blanket: [c1s_f(1.7, 440, 470), c1s_f(1.78, 430, 560)],            // high angle on her hill: cranes down with the hand
  mountains: [c1s_f(1.08, 1000, 560), c1s_f(1.1, 770, 556)],         // glides left along the rising hills, his face watching from the top
  pontus: [c1s_f(1.7, 1440, 610), c1s_f(1.74, 1500, 606)],           // glides right to the sea and the shore (Gaia's face off left)
  pontus_wide: [c1s_f(1.05, 960, 548), c1s_f(1.08, 940, 550)],       // Gaia left, the sea right
  wed: [c1s_f(1.4, 600, 470), c1s_f(1.46, 610, 474)],                // both faces
  deadpan: [c1s_f(1.75, 600, 500), c1s_f(1.79, 600, 502)],           // closer on her (his eyes and smile above) for the blink and the shrug
};
const c1s_k3 = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c1_sky.gaia_alone', (t, V) => {
  const F = C1S_F.gaia_alone; camPath(t, [c1s_k3(V.t, F[0]), c1s_k3(V.t1, F[1])]); c1s_place(t);
});
VIEW('c1_sky.sky_born', (t, V) => {
  const T = c1s_T(), F = C1S_F.sky_born, [kx, ky] = shake(t - T.face, 6);
  camPath(t, [c1s_k3(V.t, F[0]), c1s_k3(V.t + 0.3, F[0]), c1s_k3(V.t1, F[1])], kx, ky); const w = c1s_place(t);
  if (w.face) { screen(); const [hx, hy] = w2s(w.face.head[0], w.face.head[1], 0.1); c1s_tag(t, hx, hy, w.face.R * CAM.z * 0.82, T.tag, T.tagEnd, 'OURANOS · THE SKY', -620, -150); }
});
VIEW('c1_sky.cover', (t, V) => {                                       // + beat blanket ("and covered her"): crane down with the hand
  const T = c1s_T(), F = C1S_F;
  camPath(t, [c1s_k3(V.t, F.cover[0]), c1s_k3(T.b_blanket - 0.02, F.cover[1]), c1s_k3(T.b_blanket + 0.55, F.blanket[0]), c1s_k3(V.t1, F.blanket[1])]);
  c1s_place(t);
});
VIEW('c1_sky.mountains', (t, V) => {
  const T = c1s_T(), F = C1S_F.mountains, hh = handheld(t, 1.2 + 3.5 * clamp(1 - Math.abs(t - T.strain - 0.6) / 1.0), 2);
  let sx = 0, sy = 0; for (const r of T.rise) { const [a, b] = shake(t - r, 10); sx += a; sy += b; }
  camPath(t, [c1s_k3(V.t, F[0]), c1s_k3(V.t1, F[1])], hh[0] + sx, hh[1] + sy); c1s_place(t);
});
VIEW('c1_sky.pontus', (t, V) => {                                      // + reframe on "She did all of it alone": out to Gaia and the sea
  const T = c1s_T(), F = C1S_F;
  camPath(t, [c1s_k3(V.t, F.pontus[0]), c1s_k3(T.did - 0.02, F.pontus[1]), c1s_k3(T.did + 0.6, F.pontus_wide[0]), c1s_k3(V.t1, F.pontus_wide[1])]);
  c1s_place(t);
  screen(); const [hx, hy] = w2s(1600, 690, 0.45); c1s_tag(t, hx, hy, 24, T.ptag, T.ptagEnd, 'PONTUS · THE SEA', -40, -330);
});
VIEW('c1_sky.wed', (t, V) => {                                         // + reframe on "she had made herself": closer for the deadpan blink
  const T = c1s_T(), F = C1S_F;
  camPath(t, [c1s_k3(V.t, F.wed[0]), c1s_k3(T.dead - 0.02, F.wed[1]), c1s_k3(T.dead + 0.4, F.deadpan[0]), c1s_k3(V.t1, F.deadpan[1])]);
  c1s_place(t);
});

SHOT('c1_sky', {
  plan(S) {
    const T = c1s_T();
    sfx(T.sigh + 0.02, 'vox-sigh', 0.55); sfx(T.sigh, 'stone-whisper', 1.1);                  // her vast, soft, earthy sigh (her mouth opens, the hill sinks)
    sfx(T.breath, 'whoosh-air', 0.32); // the long shimmering breath out
    sfx(T.dome0 + 0.1, 'sparkle-magic', 0.3);                                                 // the dome rises, stars lighting
    sfx(T.face - 0.1 - 0.45, 'lore-ouranos-appears-b', 0.8);                                                   // his face forms: a deep rising rumble with a shimmer
    sfx(T.open, 'pop-bubble', 0.14);                                                          // his eyes open
    sfx(T.tag + 0.02, 'pop-explainer', 0.3); typeTicks('OURANOS · THE SKY', T.tag + 0.2, 34, 0.22);
    // both feet touch the horizon
    sfx(T.hand0 + 0.2, 'whoosh-air', 0.2);                                                    // his hand comes down
    // the blanket of starlight; she smiles
    sfx(T.spread, 'sparkle-magic', 0.42);                                                     // it runs out to every side
    // the ground shivers as she strains
    sfx(T.rise[1], 'rock-crack', 0.42); // the right hills heave up
    // then the left
    sfx(T.rise[1] + 0.3, 'leaves-rustle', 0.5);                                               // trees spring up
    sfx(T.laugh, 'nymph-laughter', 1.3);                                                      // the nymphs laugh and wave
    sfx(T.sea - 0.8, 'lore-sea-born-b', 0.5); sfx(T.seaHit, 'splash-small', 0.32);              // the sea rolls in; its front breaks
    sfx(T.ptag + 0.02, 'pop-explainer', 0.3); typeTicks('PONTUS · THE SEA', T.ptag + 0.2, 34, 0.22);
    sfx(T.splash, 'water-splash-small', 1.0); sfx(T.laugh2, 'nymph-laughter', 1.1);          // spray at the shore; they jump back laughing
    // he lowers over her (soft, low)
  },
  get amb() { const T = c1s_T(); return [{ name: 'wind-hills', gain: 0.5 }, { name: 'sea-waves-birds', gain: 0.32, t0: T.sea }]; },
});
