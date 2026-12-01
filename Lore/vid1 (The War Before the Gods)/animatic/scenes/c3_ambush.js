// c3_ambush (earth_night), script v2.1: "At nightfall, Kronos waited in his hiding place with the blade ready. If he was trapped inside
// the earth, how did he get out? Hesiod never says. He only says that Gaia hid him in ambush. Ouranos came down, bringing the night,
// and lay over the whole earth, longing for Gaia. This was the moment Kronos had waited for. He reached out with his left hand. In his
// right hand, he held the long, jagged sickle. He struck, and castrated his father."
// Round 2 (27 Nov), rebuilt on the v2.1 block.
// Staging: Gaia's hills at dusk; a small hollow in the near ground right of centre (HOLLOW x 1180) under a domed turf lid hinged at the
// back; Kronos crouched in it (s 0.414 = 0.9 x a Titan): only his eyes in the slit under the lid's front rim until the strike. Ouranos is
// the starry body of the sky: at dusk it hangs high (its hem far above the hills, the last sunset between); on "came down" it falls
// over every hill like a cloth, his face lowering and, on "longing", bending toward Gaia's face. He looks only at Gaia, calm (never
// afraid, never sees the hollow). Gaia keeps watch on the hollow and gives the signal (a slow blink toward it); Kronos answers with a glint.
// Views: dusk (wide: the sun's red rim sinks, stars come out one by one in his high body, wind waves through the grass; on "Kronos" the
// lid lifts a finger's width and two eyes glint; on "hiding place" they glance at Gaia, she glances back and her hill nods)
// | blade (insert inside the hollow, front: the sickle across his knees, its handle upright in his right fist, the teeth up in a pool of
// starlight; his left thumb runs along the teeth on "the blade ready", the light sliding with it, a faint ring as it leaves, the hand
// rests on his knee; the fist tightens on "trapped", soil grains fall on "earth") | lid (medium from outside, slow pan: grass waving on
// the lid, a moth flutters in and lands on it, his eyes flick to it and back; stone tag HESIOD / THEOGONY on "Hesiod"; a deadpan blink
// on "never says") | gaia_hid (close: her half-closed eyes slide right to the hollow and hold; dew on her brows; brows lower on "Gaia",
// her hill nods on "hid him", her eyes open and lift to the sky after "ambush") | descends (low wide: the starry body falls over the hills,
// stars brightening, clouds parting, the foreground grass flattening in the gust; the camera tilts up) | blanket (wide pull-out: the
// body lies on every hill, its hem glowing on the far sea; his face bends toward hers on "longing"; she gives the signal; a glint in the
// slit answers) | eyes (big close-up: his eyes in the slit, stars reflected; brows come down on "moment", narrow on "Kronos had waited";
// + beat reach: pull out to a close-up, his left hand slides up out of the slit into the starlight, fingers spreading on "left")
// | right (low insert, the camera on the ground looking up at the stars: his right fist tightens in the slit on "In his right", the
// sickle rises against the stars on "held the long", the stars run along its teeth on "jagged") | strike (the same low angle, wide, all
// black against the stars: the lid flies off, his shape rises, one sweep of grey metal across the stars, a flash, then black).
// Layout (as the pilot c4_first): 1 word times read once, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c3m_t = null;
function c3m_T() {
  if (c3m_t) return c3m_t;
  const sh = TL.shots.find(s => s.id === 'c3_ambush'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, nightfall: w('nightfall'), kronos: w('Kronos waited'), place: w('hiding place'), bladeW: w('the blade ready'), ready: w('ready'),
    trapped: w('trapped'), earth: w('earth'), how: w('how did'), out: w('get out'), hesiod: w('Hesiod'), never: w('never says'), only: w('He only'),
    gaia: w('Gaia hid'), hid: w('hid him'), ambush: w('ambush'), ouranos: w('Ouranos came'), came: w('came down'), bringing: w('bringing'), lay: w('and lay'),
    whole: w('whole earth'), longing: w('longing'), forG: w('for Gaia'), moment: w('This was'), momentW: w('moment'), kronos2: w('Kronos had'),
    waited2: w('waited for'), reached: w('reached out'), left: w('left hand'), right: w('In his right'), held: w('held'), long: w('long'), jagged: w('jagged'),
    sickle: w('sickle'), struck: w('He struck'), struckW: w('struck') };
  T.v = {}; for (const v of sh.views) { T.v[v.v] = v; for (const b of v.beats) T.v[b.v] = b; }
  // dusk: the sun sinks, the stars come out, the lid lifts on "Kronos", a glance at Gaia on "hiding place", she glances back and nods
  T.sun0 = T.t0; T.sun1 = T.nightfall + 0.55; T.stars0 = T.nightfall + 0.05;
  T.lift = T.kronos + 0.04; T.glance = T.place + 0.05; T.glanceBack = T.glance + 0.75; T.nod = T.glance + 0.22;
  // blade: the thumb runs along the teeth on "the blade ready", leaves with a ring, the hand rests on the knee; the fist tightens on
  // "trapped"; soil grains fall on "earth"
  T.thumb0 = T.v.blade.t + 0.1; T.thumb1 = T.ready + 0.32; T.thumbOff = T.thumb1 + 0.1; T.rest = T.thumbOff + 0.5; T.squeeze = T.trapped + 0.04; T.dust = T.earth - 0.1;
  // lid: the moth lands on "get out", his eyes flick to it and back, the HESIOD card, a deadpan blink on "never says"
  T.land = T.out + 0.06; T.mothLook = T.land + 0.12; T.mothBack = T.hesiod - 0.12; T.card = T.hesiod + 0.02; T.cardEnd = T.card + 1.95;
  T.dead = T.never + 0.1;
  // gaia_hid: eyes slide to the hollow, brows lower on "Gaia", the hill nods on "hid him", eyes open and lift to the sky after "ambush"
  T.slide = T.v.gaia_hid.t + 0.08; T.browG = T.gaia; T.nodG = T.hid + 0.04; T.skyward = T.ambush + 0.3;
  // descends: the body falls from "came down" until it lies on the hills; a gust flattens the grass; the night thickens on "bringing"
  T.drop0 = T.came - 0.05; T.drop1 = T.lay + 0.3; T.gust = T.came + 0.25; T.dark0 = T.bringing - 0.05;
  // blanket: his face bends to hers on "longing"; her signal: eyes to the hollow, one slow blink, back to him; his eyes glint back
  T.bend = T.longing - 0.08; T.sig0 = T.longing; T.sigShut = T.sig0 + 0.35; T.sigOpen = T.sigShut + 0.42; T.sigBack = T.sigOpen + 0.12; T.ack = T.sigOpen + 0.05;
  // eyes: brows down on "moment", narrow on "Kronos had waited", eyes to his father on "waited for"; reach: the left hand rises, spreads on "left"
  T.brows = T.momentW + 0.02; T.narrow = T.kronos2 + 0.02; T.shift = T.waited2 + 0.05; T.hand0 = T.reached; T.hand1 = T.reached + 1.05; T.spread = T.left;
  // right: the fist tightens on "In his right", the sickle rises on "held the long", the stars run along its teeth on "jagged"
  T.grip = T.right + 0.04; T.raise0 = T.held - 0.06; T.raise1 = T.long + 0.38; T.glint = T.jagged + 0.02; T.curl = T.held + 0.1; T.glint2 = T.sickle + 0.12;
  // strike: he rises (the lid flies off), winds back, the sweep on "struck", the flash, black (over "castrated")
  T.up = T.v.strike.t + 0.02; T.swing = T.struckW - 0.2; T.hit = T.struckW - 0.02; T.black = T.hit + 0.42;   // 1 Dec: the blow lands at the end of the held beat, as "struck" really starts (the voice starts ~0.1 s before its word time)
  return (c3m_t = T);
}

// ---------- 2. the world ----------
const C3M_HOLE = { x: 1180, y: 900, rx: 150, ry: 14 };           // the hollow's mouth on the near ground (HOLLOW 1180, 900); its front lip at y + ry
const C3M_DOME = 46;                                              // the turf lid: a low dome of sod over the mouth, hinged at the back
const C3M_KS = 0.414;                                             // Kronos: 0.9 x a Titan (C1K_KS)
const C3M_SKIN = '#c9a27e', C3M_ROBE = '#4a5060', C3M_HAIR = '#16141a';
const C3M_SS = 0.55;                                              // the sickle at his scale (CONTINUITY: s 0.6 at Kronos s 0.45)
const C3M_FAR = { y: 640, a: 50, f: 0.002, ph: 2 }, C3M_MID = { y: 700, a: 26, f: 0.0042, ph: 3.1 };   // the place's far hill rows
const C3M_VP = 0.35;                                              // the layer of his starry body and face (the far hills' layer: the hem lies on them)
const c3m_e = (t, a, d) => ease((t - a) / d);
// a value that moves between keys [[t, [a, b, ...]], ...] with an ease of b seconds into each key (c1_sky's c1s_k)
function c3m_k(t, keys, b = 0.35) {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) { if (t < keys[i][0]) break; const u = ease((t - keys[i][0]) / b); v = v.map((x, j) => lerp(x, keys[i][1][j], u)); }
  return v;
}
function c3m_star(x, y, r, col) { X.fillStyle = col; P([[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]]); X.fill(); }
// a tapered grass blade (filled), base (x, y), height h, half width w, tip bent sideways by sw
function c3m_blade(x, y, h, w, sw) { X.beginPath(); X.moveTo(x - w, y); X.quadraticCurveTo(x - w * 0.3 + sw * 0.45, y - h * 0.55, x + sw, y - h); X.quadraticCurveTo(x + w * 0.5 + sw * 0.45, y - h * 0.55, x + w, y); X.closePath(); X.fill(); }
// clip to the sky above the given lines (each [p, fn(x) -> y in that layer]); called with the camera transform (c1_sky's c1s_clipAbove)
function c3m_clipAbove(lines, pad = 0) {
  const x0 = CAM.cx - 960 / CAM.z - 300, x1 = CAM.cx + 960 / CAM.z + 300;
  X.beginPath(); X.moveTo(x0, -4000);
  for (let X0 = x0; X0 <= x1; X0 += 8) { let y = 1e9;
    for (const [p, fn] of lines) { const ox = (CAM.cx - 960) * (1 - p), oy = (CAM.cy - 540) * (1 - p) * 0.6; y = Math.min(y, fn(X0 - ox) + oy); }
    X.lineTo(X0, y + pad); }
  X.lineTo(x1, -4000); X.closePath(); X.clip();
}
const c3m_SEA = x => x > EARTH_SEA.x + 30 ? EARTH_SEA.hz : 1e9;
const c3m_SKY = () => [[0.35, x => hillY(C3M_FAR, x)], [0.45, x => hillY(C3M_MID, x)], [0.45, c3m_SEA], [0.6, x => RIDGE_Y(x)], [0.6, x => earthLandY(x)]];

// --- the light: dusk to night ---
function c3m_n(t) { const T = c3m_T(); return Math.min(1, lerp(0.6, 0.86, c3m_e(t, T.nightfall - 0.2, 1.8)) + 0.14 * c3m_e(t, T.dark0, 0.9)); }
// --- Ouranos: his starry body, a cloth of night (0 high .. 1 draped over every hill) and his face ---
// While high it keeps the far-away parallax it had at dusk (layer C3M_VP, drawn at C3M_CL through c3m_off); as it falls it becomes a
// cloth at the land hills' own layer: it hangs C3M_DEPTH over every hilltop (less over her crown) and its hem rests on the far sea.
const C3M_CL = 0.6, C3M_REST = 646;                               // the cloth's layer once it lies on the hills; its hem's rest line on the far sea
function c3m_drop(t) { const T = c3m_T(); return ease((t - T.drop0) / (T.drop1 - T.drop0)); }
function c3m_dropX(t, x) {                                         // the fall at x: the middle (over Gaia) comes down first, the far sides last
  const T = c3m_T(), del = 0.32 * Math.min(1, Math.abs(x - 760) / 1500); return ease((t - T.drop0 - del) / (T.drop1 - T.drop0 - 0.32)); }
const c3m_landX = (t, x) => ease((c3m_dropX(t, x) - 0.8) / 0.2);   // 0..1: the cloth has reached the hilltops at x
const c3m_off = () => [(CAM.cx - 960) * 0.25, (CAM.cy - 540) * 0.15];   // a layer-0.35 point drawn at layer 0.6 lands on the same pixel
const c3m_top = x => Math.min(RIDGE_Y(x), earthLandY(x));         // the highest land at layer 0.6: the ridge, her mound, the shoulder hills
const c3m_depth = x => 44 * (1 - 0.6 * gaiaMound(x));               // how far the cloth hangs over a hilltop (little over her crown: her brows stay clear)
function c3m_smin(a, b, k) { const m = Math.min(a, b); return m - k * Math.log(1 + Math.exp(-Math.abs(a - b) / k)); }
function c3m_drape(x) { return c3m_smin(c3m_top(x) + c3m_depth(x), C3M_REST + 5 * Math.sin(x * 0.013), 24) + 4 * Math.sin(x * 0.024 + 1.3); }
function c3m_lift(t) { const T = c3m_T(); return c3m_e(t, T.ouranos, 0.5) * (1 - c3m_drop(t)); }   // on "Ouranos" the cloth billows up before it falls
function c3m_hem(t, x) {                                           // the hem of his body (layer C3M_CL) at x
  const T = c3m_T(), d = c3m_dropX(t, x), [ox, oy] = c3m_off(), u = x - ox, tl = T.drop1 - 0.32 + 0.32 * Math.min(1, Math.abs(x - 760) / 1500);
  const high = 505 + 20 * Math.sin(u * 0.004 + t * 0.4) + Math.sin(u * 0.006 + t * 0.7) * 4 + Math.sin(u * 0.019 + t * 0.9) * 3 + oy - 70 * c3m_lift(t);
  const billow = Math.sin(Math.PI * d) * (22 * Math.sin(x * 0.009 - t * 3.2) + 8 * Math.sin(x * 0.021 + t * 2.3)) + 26 * c3m_lift(t) * Math.sin(x * 0.007 - t * 2.4);
  const settle = t > tl ? 10 * Math.exp(-(t - tl) * 1.5) * Math.sin(x * 0.011 - (t - tl) * 6) : 0;
  return lerp(high, c3m_drape(x), d) + billow + settle;
}
function c3m_our(t) {                                              // his face (layer C3M_CL): high where dusk left it, lying over the hills, then bending to hers
  const T = c3m_T(), d = c3m_drop(t), bend = c3m_e(t, T.bend, 0.8), [ox, oy] = c3m_off(), glow = Math.max(0, 1 - Math.abs(t - T.ouranos - 0.25) / 0.55);
  const lx = lerp(960 + ox, 840, d), ly = lerp(292 + oy - 40 * c3m_lift(t), 372, d);
  return { x: lerp(lx, 690, bend), y: lerp(ly, 445, bend), s: lerp(lerp(0.95, 1.12, d), 1.25, bend), far: lerp(lerp(0.55, 0.05, d), 0, bend), rot: -0.34 * bend,
    eyes: t < T.nightfall + 0.15 ? 'closed' : 'half', mouth: t > T.bringing + 0.1 ? 'smile' : 'flat', brow: lerp(0.3, 0.5, bend), look: lerp(-0.4, -0.9, bend), lookDown: 1, glow };
}
// the stars of his body: each lights up on its own time after "nightfall", then twinkles; bigger and brighter as he comes close
const C3M_NSTAR = 560;
function c3m_starAt(i) { return [-1000 + rnd(i * 1.7 + 4) * 4000, -800 + rnd(i * 3.3 + 2) * 1500, 1.5 + 2.6 * rnd(i * 5.1), 2.6 * rnd(i * 7.7)]; }
const c3m_hemPath = (t, x0, x1, dy = 0) => { X.beginPath(); for (let x = x0; x <= x1; x += 16) X.lineTo(x, c3m_hem(t, x) + dy); };
function c3m_body(t) {
  // k: from "Ouranos" the body shows itself as a cloth (deep folds, a bordered hem, a gold-white thread, light spilling under it)
  const T = c3m_T(), tt = twos(t), d = c3m_drop(t), on = c3m_e(t, T.nightfall - 0.3, 1.4), a = lerp(0.62, 1, d) * lerp(0.6, 1, on), drift = t * 2.2;
  const k = c3m_e(t, T.ouranos, 0.6), [ox, oy] = c3m_off(), co = 1 - d, hm = lerp(505 + oy, 610, d), sway = Math.sin(Math.PI * d) + 0.6 * c3m_lift(t);
  X.save(); c3m_clipAbove([[C3M_CL, x => c3m_top(x) + c3m_depth(x) * c3m_landX(t, x)]], 1);     // behind the hills until it reaches them, then over their tops
  layer(C3M_CL, () => {
    X.save(); X.beginPath(); X.moveTo(-1500, -2600); X.lineTo(3500, -2600); for (let x = 3500; x >= -1500; x -= 16) X.lineTo(x, c3m_hem(t, x)); X.closePath();
    const g = X.createLinearGradient(0, hm - 1000, 0, hm); g.addColorStop(0, `rgba(14,20,62,${0.78 * a})`); g.addColorStop(0.65, `rgba(40,52,136,${0.72 * a})`);
    g.addColorStop(1, `rgba(${Math.round(86 + 20 * k)},${Math.round(104 + 20 * k)},${Math.round(200 + 30 * k)},${0.8 * a})`); X.fillStyle = g; X.fill(); X.clip();
    X.save(); X.translate(ox * co, oy * co);                         // folds and stars: the far parallax while high, the hills' once it lies on them
    for (let i = 0; i < 7; i++) {                                  // the folds of the cloth: soft lighter bands, swaying
      const fx = -700 + i * 560 + Math.sin(tt * 0.35 + i * 1.3) * 40 + drift, fg = X.createLinearGradient(fx - 130, 0, fx + 130, 0);
      fg.addColorStop(0, 'rgba(150,172,255,0)'); fg.addColorStop(0.5, `rgba(150,172,255,${0.09 * a})`); fg.addColorStop(1, 'rgba(150,172,255,0)'); X.fillStyle = fg; X.fillRect(fx - 130, -2600, 260, 3400); }
    if (k > 0) for (let i = 0; i < 13; i++) {                      // deep drapery folds: dark valleys either side of a lit ridge, swinging as it falls
      const w = 150 + 70 * rnd(i * 3.9), fx = -1100 + i * 360 + 60 * rnd(i * 1.3) + Math.sin(tt * 0.5 + i * 1.7) * 30 + sway * 34 * Math.sin(tt * 2.1 + i * 1.1) + drift * 0.5;
      const fg = X.createLinearGradient(fx - w, 0, fx + w, 0); fg.addColorStop(0, 'rgba(4,6,26,0)'); fg.addColorStop(0.24, `rgba(4,6,26,${0.25 * k})`);
      fg.addColorStop(0.5, `rgba(165,185,255,${0.17 * k})`); fg.addColorStop(0.76, `rgba(4,6,26,${0.21 * k})`); fg.addColorStop(1, 'rgba(4,6,26,0)'); X.fillStyle = fg; X.fillRect(fx - w, -2600, 2 * w, 3600); }
    for (let i = 0; i < C3M_NSTAR; i++) { const [sx0, sy, r, d0] = c3m_starAt(i), o = t - T.stars0 - d0; if (o <= 0) continue;
      const sx = sx0 + drift, kk = Math.min(pop(o), 1.25), tw = Math.abs(Math.sin(tt * (0.7 + rnd(i)) + i));
      circ(sx, sy, r * kk * (1 + 0.4 * d)); X.fillStyle = `rgba(255,250,228,${(0.4 + 0.6 * tw) * (0.6 + 0.4 * d)})`; X.fill();
      if (i % 23 === 0 && tw > 0.6) c3m_star(sx, sy, (6 + 4 * d) * tw, `rgba(255,252,236,${0.8 * tw})`);
      if (o < 0.25) c3m_star(sx, sy, 9 * (1 - o / 0.25) + 2, 'rgba(255,252,236,.9)'); }
    X.restore();
    if (k > 0) { X.lineCap = 'round'; X.lineJoin = 'round';          // the border of the hem (inside the cloth) and its gold-white thread with star beads
      c3m_hemPath(t, -1500, 3500, -13); X.lineWidth = 26; X.strokeStyle = `rgba(118,140,240,${0.34 * k})`; X.stroke();
      c3m_hemPath(t, -1500, 3500, -24); X.lineWidth = 2.6; X.strokeStyle = `rgba(255,238,196,${0.6 * k})`; X.stroke();
      for (let x = -1480; x <= 3480; x += 46) { const tw = Math.sin(tt * 3 + x * 0.07); if (tw > 0) c3m_star(x, c3m_hem(t, x) - 24, (3 + 4 * tw) * k, `rgba(255,246,214,${0.9 * k})`); } }
    X.restore();
  });
  c3m_hemGlow(t, k);
  X.restore();
}
function c3m_hemGlow(t, k = 0) {                                   // the hem glows, beads of stars along it; once it lies down its light spills on the hills and the sea
  const tt = twos(t), d = c3m_drop(t), a = lerp(0.45, 1, d);
  layer(C3M_CL, () => { X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    if (k * d > 0) { c3m_hemPath(t, -1500, 3500, 18); X.lineWidth = 40; X.strokeStyle = `rgba(140,160,255,${0.1 * k * d})`; X.stroke(); }
    for (const [lw, al] of [[36 + 16 * k, 0.12 + 0.06 * k], [12, 0.38 + 0.1 * k], [3.5 + 1.5 * k, 0.95]]) { c3m_hemPath(t, -1500, 3500); X.lineWidth = lw; X.strokeStyle = `rgba(178,198,255,${Math.min(1, al * a)})`; X.stroke(); }
    for (let x = -1400; x <= 3400; x += 64) if (Math.sin(tt * 4 + x * 0.05) > 0.3) c3m_star(x, c3m_hem(t, x) - 2, 7 + 3 * d, `rgba(255,252,235,${0.9 * a})`);
    X.restore(); });
}
function c3m_face(t, o = {}) {                                     // his face of stars (the cast's OURANOS_FACE), tilted as he bends to her
  const f = { ...c3m_our(t), ...o };
  X.save(); c3m_clipAbove([[C3M_CL, x => { const l = c3m_landX(t, x); return Math.min(c3m_top(x) + c3m_depth(x) * l, c3m_hem(t, x) + 10 + 2000 * (1 - l)); }]], 1);   // behind the hills while high; once he lies on them, printed on the cloth down to its hem
  layer(C3M_CL, () => {
    X.save(); X.translate(f.x, f.y); X.rotate(f.rot); X.translate(-f.x, -f.y);
    OURANOS_FACE(t + 0.4, f.x, f.y, f.s, { far: f.far, eyes: f.eyes, mouth: f.mouth, brow: f.brow, look: f.look, lookDown: f.lookDown });
    if (f.glow > 0) { const k = f.s * (1 - 0.45 * f.far); for (let i = 0; i < 9; i++) {         // on "Ouranos" the stars of his face flare (inside the face: no glow off the frame)
      const px = f.x + (rnd(i * 4.7 + 3) - 0.5) * 300 * k, py = f.y + (-160 + rnd(i * 2.9 + 1) * 380) * k; c3m_star(px, py, (8 + 8 * rnd(i)) * k * f.glow, `rgba(255,252,236,${0.9 * f.glow})`); } }
    X.restore(); });
  X.restore();
  return f;
}
// the last of the sunset between his high hem and the hills; the sun's red rim sinking behind the far hills (layer 0.35)
function c3m_sunset(t) {
  const T = c3m_T(), a = 1 - c3m_e(t, T.nightfall - 0.1, 1.9); if (a <= 0) return;
  layer(0.35, () => {
    const g = X.createLinearGradient(0, 470, 0, 660); g.addColorStop(0, 'rgba(160,60,40,0)'); g.addColorStop(0.7, `rgba(210,92,48,${0.5 * a})`); g.addColorStop(1, `rgba(255,150,80,${0.75 * a})`);
    X.fillStyle = g; X.fillRect(-1400, 470, 4800, 200);
    const sy = lerp(hillY(C3M_FAR, 770) - 18, hillY(C3M_FAR, 770) + 34, c3m_e(t, T.sun0, T.sun1 - T.sun0));
    const sg = X.createRadialGradient(770, sy, 10, 770, sy, 120); sg.addColorStop(0, `rgba(255,170,90,${0.6 * a})`); sg.addColorStop(1, 'rgba(255,120,60,0)'); X.fillStyle = sg; circ(770, sy, 120); X.fill();
    circ(770, sy, 34); X.fillStyle = `rgba(236,96,52,${a})`; X.fill();
  });
}
// night clouds in the gap under his hem; they part ahead of him as he comes down
function c3m_clouds(t) {
  const T = c3m_T(), part = c3m_e(t, T.came - 0.1, 1.3), n = c3m_n(t);
  layer(C3M_VP, () => { for (let i = 0; i < 5; i++) {
    const x0 = 180 + i * 390 + rnd(i * 3.1) * 90 + t * 9, side = x0 < 960 ? -1 : 1, x = x0 + side * 760 * part, y = 560 + rnd(i * 5.3) * 46, a = (1 - part) * 0.85;
    if (a <= 0.01) continue;
    X.fillStyle = `rgba(${Math.round(lerp(120, 34, n))},${Math.round(lerp(70, 40, n))},${Math.round(lerp(96, 70, n))},${a})`;
    ell(x, y, 150, 20); X.fill(); ell(x + 60, y - 13, 86, 18); X.fill(); ell(x - 70, y - 6, 70, 14); X.fill();
    X.fillStyle = `rgba(255,170,130,${0.35 * a * (1 - n)})`; ell(x + 10, y + 12, 120, 4); X.fill(); } });
}
// the far sea under the hem: a line of starlight on its horizon and glints on the water once he lies on it (layer 0.45)
function c3m_seaGlints(t) {
  const d = c3m_drop(t), tt = twos(t); if (d < 0.3) return; const a = clamp((d - 0.3) / 0.7);
  X.save(); c3m_clipAbove([[0.6, x => RIDGE_Y(x)], [0.6, x => earthLandY(x)]]);
  layer(0.45, () => { const hz = EARTH_SEA.hz;
    X.lineCap = 'round'; X.strokeStyle = `rgba(190,205,255,${0.75 * a})`; X.lineWidth = 5; X.beginPath(); X.moveTo(EARTH_SEA.x + 60, hz + 1); X.lineTo(3200, hz + 1); X.stroke();
    for (let i = 0; i < 40; i++) { const x = EARTH_SEA.x + 80 + rnd(i * 2.7) * 1700, y = hz + 6 + rnd(i * 4.9) * 70, l = 10 + 16 * rnd(i);
      if (Math.sin(tt * 3 + i * 1.9) < 0.1) continue; X.strokeStyle = `rgba(220,228,255,${0.7 * a})`; X.lineWidth = 3; X.beginPath(); X.moveTo(x - l, y); X.lineTo(x + l, y); X.stroke(); } });
  X.restore();
}
// the sky behind the land at t: the sunset and the clouds (clipped to the sky above every hill), the sea glints; his body is c3m_mantle
function c3m_sky(t, o = {}) {
  X.save(); c3m_clipAbove(c3m_SKY(), 1);
  c3m_sunset(t); c3m_clouds(t);
  X.restore(); c3m_seaGlints(t);
}
// his body and face over the land (drawn after the hill life and the night wash: the cloth lies over them and keeps its glow)
function c3m_mantle(t, o = {}) { c3m_body(t); return o.noFace ? null : c3m_face(t, o.face); }

// --- Gaia: her face in the hill (GAIA_FACE as c1_sky / c2_hidden; no crack after chapter 2: CONTINUITY) ---
function c3m_gaia(t) {
  const T = c3m_T();
  // [look, up, brow]: a glance back at the hollow when he glances at her; to the hollow; brows down on "Gaia"; up at the sky; up at him
  // as he comes; the signal (to the hollow); back up to him
  const [look, up, brow] = c3m_k(t, [[0, [0.15, 0, -0.3]], [T.glance + 0.1, [0.9, 0, -0.4]], [T.glanceBack + 0.1, [0.15, 0, -0.3]], [T.slide, [1, 0, -0.3]],
    [T.browG, [1, 0, -0.75]], [T.skyward, [0.35, 0.7, -0.45]], [T.v.descends.t, [0.3, 0.85, -0.3]], [T.v.blanket.t, [0.4, 0.65, -0.3]], [T.sig0, [1, 0, -0.5]],
    [T.sigBack, [0.4, 0.65, -0.35]]], 0.4);
  let eyes = t > T.skyward - 0.1 ? 'open' : 'half', lean = 0;
  if (t > T.nightfall + 0.05 && t < T.nightfall + 0.42) eyes = 'closed';                          // a slow blink as the night falls
  if (t > T.sigShut && t < T.sigOpen) eyes = 'closed';                                              // the signal: one slow blink toward the hollow
  lean += 0.09 * Math.sin(Math.PI * clamp((t - T.nod) / 0.55)) + 0.14 * Math.sin(Math.PI * clamp((t - T.nodG) / 0.6));   // the hill nods
  return { eyes, mouth: 'flat', look, up, brow, lean };
}
// dew on her brow ridge (layer 0.6): drops along the two brow curves of GAIA_FACE, sparkling; one rolls down
function c3m_dew(t, g) {
  const T = c3m_T(), s = GAIA_HILL.s, ox = GAIA_HILL.x, oy = GAIA_HILL.y + (g.lean || 0) * 30 * s, tt = twos(t);
  const q = (k, u) => { const p0 = [k * 200, -40], p1 = [k * 100, -95 - (g.brow || 0) * 20], p2 = [k * 20, -50], v = 1 - u;
    return [ox + s * (v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0]), oy + s * (v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1])]; };
  layer(0.6, () => { for (const k of [-1, 1]) for (const [u, r] of [[0.18, 4.2], [0.42, 5.2], [0.66, 3.6], [0.86, 4.6]]) {
    let [x, y] = q(k, u); y -= 4; if (k === 1 && u === 0.42) y += 40 * easeIn((t - T.v.gaia_hid.t - 1.2) / 1.4);   // one drop slides down
    circ(x, y, r); X.fillStyle = 'rgba(200,225,255,.55)'; X.fill(); circ(x - r * 0.3, y - r * 0.35, r * 0.38); X.fillStyle = 'rgba(255,255,255,.95)'; X.fill();
    if (Math.sin(tt * 2.3 + u * 9 + k) > 0.75) c3m_star(x - r * 0.3, y - r * 0.35, 7, 'rgba(255,255,255,.9)'); } });
}

// --- the hollow: the mouth, the domed turf lid, the slit under its front rim, Kronos's eyes in it ---
function c3m_w(x) { const u = (x - C3M_HOLE.x) / C3M_HOLE.rx; return Math.abs(u) >= 1 ? 0 : Math.sqrt(1 - u * u); }   // 0 at the ends, 1 in the middle (front-ness)
function c3m_lipY(x) { return C3M_HOLE.y + C3M_HOLE.ry * c3m_w(x); }                                            // the hole's front lip (the ground's edge)
function c3m_rimY(x, g) { const w = c3m_w(x); return C3M_HOLE.y + C3M_HOLE.ry * w - g * Math.pow(w, 0.7); }       // the lid's front rim, lifted g in the middle
function c3m_topY(x, g) { const u = (x - C3M_HOLE.x) / C3M_HOLE.rx; return C3M_HOLE.y - C3M_DOME * Math.pow(Math.max(0, 1 - u * u), 0.45) - 0.75 * g * Math.pow(c3m_w(x), 0.7); }
// how far the lid's front rim is lifted (px): a finger's width on "Kronos", more as his hand and the sickle come out; thrown off in the strike
function c3m_lidState(t) {
  const T = c3m_T(), g = 18 * ease((t - T.lift) / 0.35) + 12 * ease((t - T.hand0) / 0.7) + 10 * ease((t - T.raise0) / 0.5), fl = ease((t - T.up) / 0.3);
  return { g: g + 30 * fl, dx: 135 * fl, dy: -26 * Math.sin(Math.PI * fl) + 26 * fl, rot: 0.6 * fl, fl };
}
function c3m_slitPath(g) {                                          // the dark between the lifted rim and the lip
  const H = C3M_HOLE; X.beginPath();
  for (let i = 0; i <= 48; i++) { const x = H.x - H.rx + 2 * H.rx * i / 48; X.lineTo(x, c3m_rimY(x, g) - 1); }
  for (let i = 48; i >= 0; i--) { const x = H.x - H.rx + 2 * H.rx * i / 48; X.lineTo(x, c3m_lipY(x) + 1); }
  X.closePath();
}
function c3m_lipClip() {                                            // clip: above the ground, and inside the mouth above its front lip (things rise out of it)
  const H = C3M_HOLE; X.beginPath(); X.moveTo(H.x - 900, -3000); X.lineTo(H.x - 900, H.y + 2); X.lineTo(H.x - H.rx, H.y);
  for (let i = 0; i <= 40; i++) { const x = H.x - H.rx + 2 * H.rx * i / 40; X.lineTo(x, c3m_lipY(x)); }
  X.lineTo(H.x + 900, H.y + 2); X.lineTo(H.x + 900, -3000); X.closePath(); X.clip();
}
function c3m_lid(t, n, st, sil = 0) {                               // the domed turf lid; st = { g, dx, dy, rot }
  const H = C3M_HOLE, g = st.g, N = 40, xs = []; for (let i = 0; i <= N; i++) xs.push(H.x - H.rx + 2 * H.rx * i / N);
  const top = xs.map(x => [x, c3m_topY(x, g)]), rim = xs.map(x => [x, c3m_rimY(x, g)]);
  const K = '#020204', turf = sil ? K : mixC('#6e9048', '#223a2c', n), turfD = sil ? K : mixC('#4a6a30', '#122019', n), soil = sil ? K : mixC('#5e4228', '#1e160f', n), ol = sil ? K : mixC('#2e4418', '#060a07', n);
  X.save(); if (st.dx || st.dy || st.rot) { X.translate(H.x + st.dx, H.y + st.dy); X.rotate(st.rot); X.translate(-H.x, -H.y); }
  if (!sil && g > 3) { X.strokeStyle = mixC('#6a5038', '#2a2018', n); X.lineWidth = 0.9; X.lineCap = 'round'; X.beginPath();   // root hairs under the lifted rim: the outer thirds only (never across his eyes)
    for (let i = 0; i < 16; i++) { const u = (i < 8 ? -0.92 : 0.38) + 0.54 * (i % 8) / 7, x = H.x + u * H.rx, y = c3m_rimY(x, g), L2 = (3 + 5 * rnd(i * 3)) * Math.min(1, g / 18) * c3m_w(x), sw = Math.sin(twos(t) * 1.4 + i) * 0.8;
      X.moveTo(x, y); X.quadraticCurveTo(x + sw, y + L2 * 0.6, x + sw * 1.6 + (rnd(i) - 0.5) * 2, y + L2); } X.stroke(); }
  P([...top, ...rim.slice().reverse()]);
  const gr = X.createLinearGradient(0, H.y - C3M_DOME - g, 0, H.y + H.ry); gr.addColorStop(0, turf); gr.addColorStop(1, turfD); X.fillStyle = gr; X.fill();
  X.lineWidth = 1.8; X.lineJoin = 'round'; X.strokeStyle = ol; X.stroke();
  if (!sil) { X.save(); P([...top, ...rim.slice().reverse()]); X.clip(); X.lineCap = 'round';                      // the turf's own texture: strands and moss specks
    for (let i = 0; i < 70; i++) { const x = H.x + (-0.95 + 1.9 * rnd(i * 1.9 + 5)) * H.rx, y0 = c3m_topY(x, g) + 4, y1 = c3m_rimY(x, g) - 8; if (y1 <= y0) continue; const y = lerp(y0, y1, rnd(i * 3.7 + 1)), k = rnd(i * 2.2);
      if (k < 0.6) line(x, y, x + 1.6 * (rnd(i) - 0.3), y - 3 - 3 * rnd(i * 5), 0.8, k < 0.3 ? mixC('#82a456', '#2c4636', n) : mixC('#3e5a26', '#0e1a14', n));
      else { circ(x, y, 0.7 + 0.6 * rnd(i * 7)); X.fillStyle = mixC('#9ab070', '#33503c', n); X.fill(); } }
    X.restore(); }
  if (!sil) { P([...rim.map(([x, y]) => [x, y - 7 * Math.pow(c3m_w(x), 0.5)]), ...rim.slice().reverse()]); X.fillStyle = soil; X.fill();   // the cut edge of the sod along the rim
    for (let i = 0; i < 11; i++) { const x = H.x + (-0.85 + 1.7 * i / 10) * H.rx, y = c3m_rimY(x, g) - 3.5 * Math.pow(c3m_w(x), 0.5); circ(x + rnd(i) * 4, y, 1.1 + 0.6 * rnd(i * 3)); X.fillStyle = mixC('#3a2a1a', '#0c0908', n); X.fill(); }
    X.beginPath(); for (const [x, y] of top) if (Math.abs(x - H.x) < H.rx * 0.82) X.lineTo(x, y + 1.6);                // starlight on the crown, stronger once he lies over everything
    X.lineWidth = 2.2; X.strokeStyle = `rgba(170,192,255,${0.25 + 0.5 * c3m_drop(t)})`; X.stroke(); }
  X.strokeStyle = sil ? K : mixC('#4e7034', '#18281e', n); X.lineWidth = 1.5; X.lineCap = 'round'; X.beginPath();           // grass on the lid, combed by the wind
  for (let i = 0; i < 38; i++) { const u = -0.94 + 1.88 * rnd(i * 2.7 + 1), x = H.x + u * H.rx, y = c3m_topY(x, g) + 1 + rnd(i * 5) * 4, h = 6 + 10 * rnd(i * 3.3), sw = c3m_sway(t, x) * 4;
    X.moveTo(x, y); X.quadraticCurveTo(x + sw * 0.5, y - h * 0.6, x + sw, y - h); }
  X.stroke();
  for (const [u, h] of [[-0.48, 13], [0.12, 17], [0.56, 11]]) { const x = H.x + u * H.rx, y = c3m_topY(x, g) + 2, sw = c3m_sway(t, x) * 3;   // three flower buds, closed for the night
    line(x, y, x + sw, y - h, 1.1, sil ? K : ol); ell(x + sw, y - h - 2.6, 2.2, 3.5, sw * 0.06); X.fillStyle = sil ? K : mixC('#ece4cc', '#9a9aac', n * 0.7); X.fill(); }
  X.restore();
}
// the wind waves running through the grass (c1_sky's gusts): sway of a blade at world x, -1..1
function c3m_gust(t, x) { let g = 0; for (let k = 0; k < 2; k++) { const gx = ((t * 360 + k * 1700) % 3400) - 700; g += Math.exp(-Math.pow((x - gx) / 240, 2)); } return g; }
function c3m_sway(t, x) { const T = c3m_T(), tt = twos(t), fl = c3m_e(t, T.gust, 0.4) * (1 - c3m_e(t, T.gust + 1.4, 0.8)); return Math.sin(tt * 1.7 + x * 0.013) * 0.35 + 0.9 * c3m_gust(tt, x) + 1.6 * fl; }
// tall near grass on the ground (combed by the wind waves); skips the hollow's mouth and the ground just in front of it
function c3m_grass(t, n, y0, y1, num, seed, lw = 3) {
  X.strokeStyle = mixC('#3e5a26', '#0d1813', n); X.lineWidth = lw; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < num; i++) { const x = -500 + rnd(i * 3.1 + seed) * 2900, y = lerp(y0, y1, rnd(i * 5.7 + seed)); if (Math.abs(x - C3M_HOLE.x) < C3M_HOLE.rx + 14 && y < 960) continue;
    const h = (14 + 22 * rnd(i * 7 + seed)) * (0.6 + 0.6 * (y - y0) / (y1 - y0 + 1)), sw = c3m_sway(t, x) * h * 0.45;
    X.moveTo(x, y); X.quadraticCurveTo(x + sw * 0.4, y - h * 0.6, x + sw, y - h * (1 - 0.15 * Math.abs(sw) / h)); }
  X.stroke();
}
// fireflies drifting over the hollow (life near the near ground)
function c3m_flies(t, a = 1) { const tt = twos(t); for (let i = 0; i < 7; i++) { const x = 1000 + rnd(i * 4.3) * 420 + Math.sin(tt * 0.6 + i) * 40, y = 790 + rnd(i * 2.1) * 60 + Math.sin(tt * 1.1 + i * 2) * 12;
  const b = (0.3 + 0.6 * Math.abs(Math.sin(tt * 1.8 + i))) * a; const g = X.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, `rgba(230,255,160,${b})`); g.addColorStop(1, 'rgba(230,255,160,0)'); X.fillStyle = g; circ(x, y, 9); X.fill();
  circ(x, y, 1.8); X.fillStyle = `rgba(250,255,210,${b})`; X.fill(); } }
// stones, closed flower buds and grass clumps round the hollow (world, on the near ground)
function c3m_groundLife(t, n) {
  for (const [x, y, rx, ry] of [[1012, 906, 13, 7], [1352, 908, 16, 8], [1398, 932, 10, 5], [982, 936, 9, 5]]) {
    ell(x, y, rx, ry); X.fillStyle = mixC('#8a8676', '#2a2e36', n); X.fill(); X.lineWidth = 1.4; X.strokeStyle = mixC('#4a463c', '#0c0e12', n); X.stroke();
    ell(x - rx * 0.25, y - ry * 0.35, rx * 0.45, ry * 0.3); X.fillStyle = `rgba(190,205,255,${0.15 + 0.3 * c3m_drop(t)})`; X.fill(); }
  for (const [x0, y0, k] of [[992, 924, 4], [1376, 920, 3], [1058, 934, 2], [1310, 940, 2]]) for (let j = 0; j < k; j++) {
    const x = x0 + j * 7 - k * 3, h = 16 + 8 * rnd(j + x0), sw = c3m_sway(t, x) * 4;
    line(x, y0, x + sw, y0 - h, 1.2, mixC('#3e5a26', '#0e1a16', n)); ell(x + sw, y0 - h - 3, 2.4, 3.8, sw * 0.06); X.fillStyle = mixC('#ece4cc', '#8a8a9c', n * 0.7); X.fill(); }
}
// bushes on the far slopes behind the hollow (layer 0.6, between the land hills' crest and the ridge)
function c3m_hillLife(t, n) {
  const tt = twos(t); X.save(); c3m_clipAbove([[0.6, x => RIDGE_Y(x)], [1, x => GROUND_Y(x)]]);
  layer(0.6, () => { for (let i = 0; i < 11; i++) { const x = 700 + i * 70 + rnd(i * 3.7) * 40, top = earthLandY(x); if (top > 735) continue;
    const y = top + 26 + rnd(i * 5.1) * 60, s = 0.7 + 0.5 * rnd(i * 2.3), sw = Math.sin(tt * 1.2 + i) * 1.5;
    X.fillStyle = mixC('#3a5a2a', '#0e1a15', n); for (const [dx, dy, r] of [[-14, 2, 13], [0, -6, 16], [14, 1, 12]]) { circ(x + dx * s + sw, y + dy * s, r * s); X.fill(); }
    X.fillStyle = `rgba(150,170,240,${0.08 + 0.12 * c3m_drop(t)})`; circ(x - 3 * s + sw, y - 14 * s, 8 * s); X.fill(); }
    const sw = Math.sin(tt * 1.1 + 4) * 1.5; X.fillStyle = mixC('#33522a', '#0c1713', n);                      // a thicket on the hill's shore foot (hides the far surf line in the lid close-up)
    for (const [dx, dy, r] of [[-16, -11, 15], [0, -25, 20], [16, -15, 15], [6, -43, 12], [22, 0, 14], [32, 10, 12], [10, -5, 14], [-6, -40, 14], [-18, -28, 12]]) { circ(1284 + dx + sw, earthLandY(1284) + dy, r); X.fill(); } });
  X.restore();
}
// Kronos's face in the slit (world px): a soft lit band across the eyes fading to black (never a block of skin); hair to the brows;
// o = { look, up, open 0..1, brow 0..1.2, refl 0..1, light 0..1, blink, glint 0..1 }
function c3m_gapFace(t, o, g) {
  const tt = twos(t), hx = C3M_HOLE.x, hy = c3m_lipY(hx) - g * 0.52, L = o.light || 0, sk = mixHex(C3M_SKIN, '#0b0b14', 0.5 - 0.25 * L);
  X.save(); X.translate(hx, hy); X.scale(1, 0.5); const rg = X.createRadialGradient(0, 0, 3, 0, 0, 36);
  rg.addColorStop(0, sk); rg.addColorStop(0.55, mixHex(sk, '#030305', 0.45)); rg.addColorStop(1, 'rgba(3,3,5,0)'); X.fillStyle = rg; circ(0, 0, 36); X.fill(); X.restore();
  X.fillStyle = mixHex(C3M_HAIR, '#020305', 0.6); X.beginPath(); X.moveTo(hx - 30, hy - 2); X.quadraticCurveTo(hx - 26, hy - 8.4, hx - 13, hy - 8.4); X.lineTo(hx + 13, hy - 8.4);   // his black hair down to the brows
  X.quadraticCurveTo(hx + 26, hy - 8.4, hx + 30, hy - 2); X.lineTo(hx + 34, hy - 40); X.lineTo(hx - 34, hy - 40); X.closePath(); X.fill();
  line(hx - 12, hy - 8.6, hx + 12, hy - 8.6, 0.7, `rgba(140,160,240,${0.35 * L})`);                // starlight on the hairline
  line(hx - 0.5, hy + 1, hx - 1.8, hy + 8, 1.2, shade(C3M_SKIN, 0.3), 0.7);                          // the bridge of the nose
  for (const k of [-1, 1]) { const ex = hx + k * 9.6, ey = hy, w = 5.4, h = o.blink ? 0 : lerp(0.9, 3.6, o.open ?? 0.5);
    if (h < 0.3) line(ex - w, ey + 0.4, ex + w, ey + 0.4, 1.3, '#0a0808');
    else { X.beginPath(); X.moveTo(ex - w, ey); X.quadraticCurveTo(ex, ey - h * 1.55, ex + w, ey); X.quadraticCurveTo(ex, ey + h * 1.05, ex - w, ey); X.closePath();
      X.fillStyle = mixHex('#dfe4f2', '#3a3e50', 0.4 - 0.35 * L); X.fill();
      X.save(); X.clip(); const ix = ex + (o.look || 0) * 2.4, iy = ey - (o.up || 0) * 0.9 + 0.2;
      circ(ix, iy, 2.5); X.fillStyle = '#20160e'; X.fill(); circ(ix, iy, 1.3); X.fillStyle = '#040406'; X.fill();
      const rf = o.refl || 0; circ(ix - 0.8, iy - 0.8, 0.6); X.fillStyle = `rgba(255,255,255,${0.6 + 0.4 * rf})`; X.fill();   // the stars in his eyes
      for (let j = 0; j < 3; j++) { const sx = ix + (rnd(j * 3 + k) - 0.5) * 3.4, sy = iy + (rnd(j * 5 + k) - 0.6) * 2.4; circ(sx, sy, 0.28 + 0.2 * rf); X.fillStyle = `rgba(230,236,255,${rf * (0.4 + 0.6 * Math.abs(Math.sin(tt * 3 + j * 2 + k)))})`; X.fill(); }
      X.restore();
      X.beginPath(); X.moveTo(ex - w, ey); X.quadraticCurveTo(ex, ey - h * 1.55, ex + w, ey); X.lineWidth = 0.9; X.strokeStyle = '#0a0808'; X.stroke(); }
    const br = o.brow || 0; line(ex - k * 0.5 - k * 5.6, ey - 5.4 - br * 0.3, ex + k * 4.8, ey - 5.2 + br * 1.8, 1.9, '#0c0a0e');   // brows: the inner ends come down
    if ((o.glint || 0) > 0.02) c3m_star(ex + 1.2, ey - 1, 7 * o.glint, `rgba(255,255,255,${Math.min(1, o.glint)})`); }
}
// Kronos's eyes as functions of t
function c3m_kf(t) {
  const T = c3m_T(), d = c3m_drop(t);
  // [look, up, open, brow]
  const [look, up, open, brow] = c3m_k(t, [[0, [-0.2, 0.8, 0.55, 0.3]], [T.glance, [-1, 0.2, 0.6, 0.3]], [T.glanceBack, [-0.3, 0.9, 0.55, 0.35]],
    [T.mothLook, [-0.45, 1, 0.72, 0.2]], [T.mothBack, [-0.3, 0.9, 0.5, 0.35]], [T.v.descends.t, [-0.4, 1, 0.68, 0.35]], [T.v.blanket.t, [-0.5, 1, 0.55, 0.45]],
    [T.sigOpen, [-0.95, 0.3, 0.62, 0.4]], [T.v.eyes.t, [-0.4, 1, 0.6, 0.4]], [T.brows, [-0.4, 1, 0.5, 1]], [T.narrow, [-0.35, 1, 0.3, 1.15]],
    [T.shift, [-0.75, 0.9, 0.32, 1.15]], [T.v.right.t, [-0.4, 1, 0.36, 1.1]], [T.glint, [-0.65, 1, 0.3, 1.2]]], 0.28);
  const blink = t > T.dead && t < T.dead + 0.32;
  const glint = Math.max(0, 1 - Math.abs(t - T.lift - 0.32) / 0.3) + 0.6 * Math.max(0, 1 - Math.abs(t - T.glanceBack) / 0.25) + 0.9 * Math.max(0, 1 - Math.abs(t - T.ack) / 0.22);
  return { look, up, open, brow, blink, glint, refl: 0.25 + 0.75 * d, light: 0.3 + 0.7 * d };
}
// an open hand (c2_hidden's: palm, four fingers, thumb, one dark outline)
function c3m_openHand(x, y, a, s, col, ol, spread = 1) {
  const parts = () => { ell(0, 0, 11 * s, 12.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { const fa = (f - 1.5) * 0.4 * spread, len = (f === 1 || f === 2 ? 22 : 18.5) * s;
      X.save(); X.rotate(fa); X.translate(7 * s, 0); rr(0, -2.6 * s, len, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(1.25 + 0.15 * spread); X.translate(6 * s, 0); rr(0, -3.2 * s, 13 * s, 6.4 * s, 3.2 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 2.6 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
// a slate sleeve from (x0, y0) (inside the slit) to the wrist (x1, y1): tapered, outlined, one fold, a cuff, starlight on one edge
function c3m_sleeve(x0, y0, x1, y1, w0, w1, col, sil = 0) {
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), dk = sil ? '#020204' : shade(col, 0.55);
  P([[x0 + nx * w0, y0 + ny * w0], [x1 + nx * w1, y1 + ny * w1], [x1 - nx * w1, y1 - ny * w1], [x0 - nx * w0, y0 - ny * w0]]);
  X.fillStyle = sil ? '#020204' : col; X.fill(); X.lineWidth = 1.5; X.lineJoin = 'round'; X.strokeStyle = dk; X.stroke(); if (sil) return;
  line(lerp(x0, x1, 0.15) + nx * w0 * 0.25, lerp(y0, y1, 0.15) + ny * w0 * 0.25, lerp(x0, x1, 0.7) + nx * w1 * 0.1, lerp(y0, y1, 0.7) + ny * w1 * 0.1, 1, dk, 0.8);
  const cx = lerp(x0, x1, 0.86), cy = lerp(y0, y1, 0.86); line(cx + nx * w1 * 1.08, cy + ny * w1 * 1.08, cx - nx * w1 * 1.08, cy - ny * w1 * 1.08, 2.4, dk);
  line(x0 - nx * w0 * 0.85, y0 - ny * w0 * 0.85, x1 - nx * w1 * 0.85, y1 - ny * w1 * 0.85, 1.2, 'rgba(160,180,250,.45)');
}
// his left hand (screen right) rising out of the slit; u 0..1 up, sp 0..1 spread, curl 0..1 (a claw at the sky)
function c3m_reach(t, u, sp, curl = 0, sil = 0) {
  if (u <= 0) return null; const hx = 1226 + 4 * u, hy = lerp(918, 836, u), robe = mixHex(C3M_ROBE, '#0b0b14', 0.35), skin = sil ? '#020204' : mixHex(C3M_SKIN, '#0b0b14', 0.22);
  c3m_sleeve(1219, 926, hx - 1, hy + 17, 10.5, 8.5, robe, sil);
  line(hx - 1, hy + 18, hx, hy + 6, 7, sil ? skin : shade(skin, 0.55)); line(hx - 1, hy + 18, hx, hy + 6, 5.4, skin);   // the wrist
  c3m_openHand(hx, hy, -Math.PI / 2 + 0.1 + 0.05 * Math.sin(twos(t) * 2), 0.68, skin, sil ? skin : shade(skin, 0.5), lerp(0.2, 1, sp) * (1 - 0.7 * curl));
  return [hx, hy];
}
// the sickle MIRRORED (the blade curves left, as c3_kronos hands it on); (x, y) = the blade's root
function c3m_sickle(x, y, rot, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(-1, 1); if (o.sil) X.filter = 'brightness(0)'; SICKLE(0, 0, C3M_SS, 0, { glint: o.glint || 0 }); X.restore();
}
// the sickle held by its handle: the handle runs through the fist at (fx, fy) (72 of its 140 units from the blade); returns the blade's root
function c3m_held(fx, fy, rot, o = {}) {
  const d = 72 * C3M_SS, gx = fx + d * Math.sin(rot), gy = fy - d * Math.cos(rot);
  c3m_sickle(gx, gy, rot, o); c3m_fist2(fx, fy, rot, o.sil ? 1 : 0, o.sq || 0);
  return [gx, gy];
}
function c3m_fist2(x, y, rot, sil = 0, sq = 0) {                   // his right fist round the handle (world px): wrapped fingers, three creases, the thumb over the top
  const skin = sil ? '#020204' : mixHex(C3M_SKIN, '#0b0b14', 0.22), ol = sil ? '#020204' : shade(skin, 0.5), k = 1 + 0.06 * sq;
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); X.lineJoin = 'round';
  rr(-13, -10, 26, 21, 8); X.fillStyle = skin; X.fill();
  if (!sil) { X.lineWidth = 1.3; X.strokeStyle = ol; X.stroke();
    for (let j = 0; j < 3; j++) line(-3, -4.5 + j * 5, 11, -4.5 + j * 5, 0.9, ol, 0.85);
    rr(-12, -14, 17, 7, 3.5); X.fillStyle = skin; X.fill(); X.stroke();
    if (sq > 0.05) for (let j = 0; j < 4; j++) { circ(11.5, -6 + j * 4.6, 1.1 * sq + 0.2); X.fillStyle = `rgba(255,236,220,${0.5 * sq})`; X.fill(); } }   // the knuckles whiten
  X.restore();
}
function c3m_toothPt(x, y, rot, a) {                               // a point on the blade's toothed inner edge (local angle a), mirrored like the drawing
  const lx = (136 + Math.cos(a) * 92) * C3M_SS, ly = (-12 + Math.sin(a) * 92) * C3M_SS;
  return [x + (-lx * Math.cos(rot) - ly * Math.sin(rot)), y + (-lx * Math.sin(rot) + ly * Math.cos(rot))];
}
function c3m_run(t, x, y, rot, t0, dur = 0.55, sc = 1) {           // the stars running along its teeth: a bright point sweeping the edge
  const d = t - t0; if (d < 0 || d > dur) return; const u = d / dur;
  for (let j = 0; j < 3; j++) { const v = clamp(u - j * 0.1); if (v <= 0) continue; const [px, py] = c3m_toothPt(x, y, rot, lerp(Math.PI * 2.08, Math.PI * 1.02, v));
    X.save(); X.globalCompositeOperation = 'lighter'; c3m_star(px, py, (7 - 2 * j) * sc * Math.sin(Math.PI * v) + 1, `rgba(255,255,250,${0.9 - 0.25 * j})`); X.restore(); }
}
// the lip of the hole: short grass in front of the slit (low in the middle), two stones, dew sparkles on the lid's grass
function c3m_lipLife(t, n, sil = 0) {
  const H = C3M_HOLE, tt = twos(t); X.fillStyle = sil ? '#020204' : mixC('#3e5a26', '#0c1612', n);
  for (let i = 0; i < 30; i++) { const u = -1.08 + 2.16 * (i + rnd(i) * 0.6) / 30, x = H.x + u * H.rx, y = (Math.abs(u) < 1 ? c3m_lipY(x) : H.y) + 2 + rnd(i * 3) * 3;
    const h = (Math.abs(u) < 0.42 ? 2.5 : 6) + 6 * rnd(i * 7), sw = c3m_sway(t, x) * h * 0.4; c3m_blade(x, y, h, 1.3, sw); }
  if (sil) return;
  for (let i = 0; i < 6; i++) { const x = H.x + (-0.8 + 1.6 * rnd(i * 4.1)) * H.rx; if (Math.sin(tt * 2.6 + i * 2.1) < 0.6) continue;
    c3m_star(x, c3m_topY(x, c3m_lidState(t).g) - 8 - 4 * rnd(i), 3.4, 'rgba(235,242,255,.85)'); }
}
// everything about the hollow (world px): the slit, his eyes in it, the lid, what rises out of the slit (o.out), the lip
function c3m_hollow(t, n, st, o = {}) {
  const g = st.g, sil = o.sil ? 1 : 0;
  if (!sil && g > 0.3) { c3m_slitPath(g); X.fillStyle = '#020305'; X.fill(); }
  if (!sil && !o.noFace && g > 2) { X.save(); c3m_slitPath(g); X.clip(); c3m_gapFace(t, { ...c3m_kf(t), ...(o.k || {}) }, g); X.restore(); }
  if (o.under) { X.save(); c3m_lipClip(); o.under(n, st); X.restore(); }
  c3m_lid(t, n, st, sil);
  if (o.out) { X.save(); c3m_lipClip(); o.out(n, st); X.restore(); }
  c3m_lipLife(t, n, sil);
}
// the night cast over the near ground once his body lies over everything
function c3m_nightWash(t) { const d = c3m_drop(t); if (d <= 0) return; X.save(); screen(); X.fillStyle = `rgba(4,6,18,${0.2 * d})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }

// the present world at t (every outside view draws this same world); o: { k (face extras), sky {}, out, dew, front }
function c3m_place(t, o = {}) {
  const T = c3m_T(), n = c3m_n(t), st = c3m_lidState(t), res = {};
  PLACES.earth_night(t, { night: n, skyFace: false, gaia: c3m_gaia(t), starTurn: 0.0016 * (t - T.t0), stars: 1 - 0.4 * c3m_drop(t),
    back: () => { c3m_sky(t, o.sky || {}); if (o.dew) c3m_dew(t, c3m_gaia(t)); c3m_hillLife(t, n); c3m_nightWash(t); res.face = c3m_mantle(t, o.sky || {}); c3m_grass(t, n, 900, 960, 70, 3, 2.6); c3m_groundLife(t, n); },
    cast: () => { c3m_hollow(t, n, st, o); c3m_flies(t); },
    front: () => { c3m_grass(t, n, 1000, 1090, 90, 7, 3.4); if (o.front) o.front(n); } });
  return res;
}

// ---------- the blade insert (inside the hollow, from the front): its own small set in world px ----------
// The sickle across his knees: the handle upright in his right fist (screen left), the blade's belly down across his knees, the teeth up,
// in a pool of starlight from the gap above; his left thumb (screen right) runs along the teeth, then the hand rests on his right knee.
const C3M_BS = 2.5, C3M_BG = { x: 620, y: 390 };                  // the sickle in the insert: grip point; drawn flipped (the handle up, the teeth up)
function c3m_bPt(a, r = 84) { return [C3M_BG.x + (136 + Math.cos(a) * r) * C3M_BS, C3M_BG.y + (12 - Math.sin(a) * r) * C3M_BS]; }   // a point by the teeth (local angle a)
function c3m_thumb(t) {                                            // { a, on (glint 0..1), x, y (thumb tip), px, py (palm), rest 0..1 }
  const T = c3m_T(), u = clamp((t - T.thumb0) / (T.thumb1 - T.thumb0)), off = c3m_e(t, T.thumbOff - 0.02, 0.5), a = lerp(Math.PI * 1.93, Math.PI * 1.4, ease(u)), [tx, ty] = c3m_bPt(a);
  const lift = 40 * Math.sin(Math.PI * Math.min(1, off * 1.4)), rest = [1250, 740];
  const x = lerp(tx, rest[0], off), y = lerp(ty, rest[1], off) - lift;
  return { a, on: t < T.thumb0 ? 0 : (1 - off) * Math.min(1, (t - T.thumb0) / 0.1), x, y, px: x + lerp(92, 60, off), py: y + lerp(-58, -26, off), rest: off };
}
function c3m_bladeSet(t) {
  const T = c3m_T(), tt = twos(t), held = c3m_e(t, T.bladeW + 0.1, 0.4), br = Math.sin(tt * 2.1) * 5 * (1 - held);   // he breathes, then holds it on "the blade ready"
  const robe = mixHex(C3M_ROBE, '#0b0b14', 0.42), robeD = shade(robe, 0.55), body = mixHex(C3M_ROBE, '#0b0b14', 0.7), skin = mixHex(C3M_SKIN, '#0b0b14', 0.28), ol = shade(skin, 0.5);
  const sq = Math.sin(Math.PI * clamp((t - T.squeeze) / 0.6)), shk = sq * Math.sin(t * 60) * 2;   // the fist tightens on "trapped"
  // the earth wall of the hollow: dark soil, stones, hanging roots
  const g = X.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#0b0a10'); g.addColorStop(0.5, '#17110c'); g.addColorStop(1, '#0a0807'); X.fillStyle = g; X.fillRect(-400, -400, 2720, 1900);
  for (let i = 0; i < 40; i++) { const x = -300 + rnd(i * 2.3) * 2500, y = -150 + rnd(i * 4.1) * 1250; ell(x, y, 12 + 16 * rnd(i), 8 + 10 * rnd(i * 3), rnd(i) * 2); X.fillStyle = '#231b13'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#0a0806'; X.stroke(); }
  X.strokeStyle = '#2e2216'; X.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const x = -200 + i * 340 + rnd(i) * 80, L = 160 + 220 * rnd(i * 2), sw = Math.sin(tt * 0.9 + i) * 10; X.lineWidth = 6 + 6 * rnd(i * 5); X.beginPath(); X.moveTo(x, -300); X.quadraticCurveTo(x + sw, -300 + L * 0.6, x + sw * 2 + 20, -300 + L); X.stroke(); }
  // his body behind his knees, in shadow: the robe's front, a fold, the belt
  X.save(); X.translate(0, br * 0.6);
  rr(300, -360, 1320, 1300, 240); X.fillStyle = body; X.fill(); X.lineWidth = 10; X.strokeStyle = shade(body, 0.6); X.stroke();
  line(960, -300, 990, 600, 7, shade(body, 0.65)); rr(320, 560, 1280, 46, 16); X.fillStyle = shade(body, 0.7); X.fill();
  X.restore();
  // his arms: the right (screen left) from above the frame down to the elbow, the forearm up to the fist on the handle; the left (screen
  // right) from above the frame to the elbow, the forearm to the hand
  const th = c3m_thumb(t), fx = C3M_BG.x - 32 + shk, fy = 238 + br * 0.5, arm = (pts, w) => { X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y));
    X.lineWidth = w + 12; X.strokeStyle = robeD; X.stroke(); X.lineWidth = w; X.strokeStyle = robe; X.stroke(); };
  arm([[430, -200], [330, 470 + br], [fx - 40, fy + 10]], 104);
  arm([[1500, -200], [1650, 430 + br], [th.px + 50, th.py + 30]], 100);
  for (const [x0, y0, x1, y1] of [[330, 470 + br, fx - 40, fy + 10], [1650, 430 + br, th.px + 50, th.py + 30]]) {   // the cuffs
    const cx = lerp(x0, x1, 0.82), cy = lerp(y0, y1, 0.82), a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * 56, ny = Math.cos(a) * 56; line(cx + nx, cy + ny, cx - nx, cy - ny, 10, robeD); }
  // the knees (crouched: two great rounded shapes in front), the fold between them
  for (const [kx, ky, rx, ry] of [[640, 970, 340, 270], [1250, 985, 350, 280]]) { ell(kx, ky + br * 0.3, rx, ry); X.fillStyle = robe; X.fill(); X.lineWidth = 10; X.strokeStyle = robeD; X.stroke(); }
  line(945, 760, 950, 1200, 8, robeD, 0.8);
  // the sickle across the knees (flipped: the handle up in his fist, the belly down, the teeth up)
  X.save(); X.translate(C3M_BG.x, C3M_BG.y); X.scale(1, -1); SICKLE(0, 0, C3M_BS, 0, { glint: 0 }); X.restore();
  c3m_bFist(fx, fy, skin, ol, sq);
  c3m_bHand(th, skin, ol);
  // the pool of starlight from the gap above, soft, all inside the frame
  X.save(); X.globalCompositeOperation = 'lighter'; const lg = X.createRadialGradient(930, 540, 40, 930, 540, 500);
  lg.addColorStop(0, 'rgba(110,130,220,.24)'); lg.addColorStop(0.6, 'rgba(90,110,200,.09)'); lg.addColorStop(1, 'rgba(90,110,200,0)'); X.fillStyle = lg; circ(930, 540, 500); X.fill();
  for (let i = 0; i < 18; i++) { const x = 600 + rnd(i * 3.3) * 700 + Math.sin(tt * 0.5 + i) * 30, y = 200 + rnd(i * 1.9) * 600 + Math.sin(tt * 0.7 + i * 2) * 20;   // dust motes in the light
    circ(x, y, 2 + 2 * rnd(i)); X.fillStyle = `rgba(200,210,255,${0.25 + 0.35 * Math.abs(Math.sin(tt * 1.3 + i))})`; X.fill(); }
  // the starlight sliding along the teeth with his thumb; later a slow shimmer runs along them once more
  if (th.on > 0) { const [px, py] = c3m_bPt(th.a, 92); const gl = X.createRadialGradient(px, py, 2, px, py, 80); gl.addColorStop(0, `rgba(230,236,255,${0.7 * th.on})`); gl.addColorStop(1, 'rgba(230,236,255,0)');
    X.fillStyle = gl; circ(px, py, 80); X.fill(); c3m_star(px, py - 10, 26 * th.on, `rgba(255,255,255,${th.on})`); }
  const sh = clamp((t - T.rest - 0.2) / 1.2); if (sh > 0 && sh < 1) { const [px, py] = c3m_bPt(lerp(Math.PI * 1.1, Math.PI * 1.9, sh), 96); c3m_star(px, py, 16 * Math.sin(Math.PI * sh), 'rgba(235,240,255,.85)'); }
  X.restore();
  // soil grains falling from the earth above on "earth", onto the blade, a little dust settling
  const dd = t - T.dust; if (dd > 0 && dd < 1.6) for (let i = 0; i < 16; i++) { const v = dd - i * 0.05; if (v <= 0) continue; const x = 980 + rnd(i * 3) * 60 + Math.sin(i) * 10, y = 40 + v * v * 900 + rnd(i) * 30;
    if (y > 640) continue; circ(x, y, 3 + 3 * rnd(i * 7)); X.fillStyle = `rgba(150,130,100,${0.9 - v * 0.4})`; X.fill(); }
  if (dd > 0.5 && dd < 1.8) { const u = (dd - 0.5) / 1.3; X.fillStyle = `rgba(150,130,100,${0.6 * (1 - u)})`; ell(1000, 640, 40 + 30 * u, 8); X.fill(); }
}
function c3m_bFist(x, y, skin, ol, sq = 0) {                       // his right fist round the upright handle (insert scale): the back of the hand left, four fingers wrapped in front, the thumb over the top
  const k = 1 + 0.05 * sq; X.save(); X.translate(x, y); X.scale(k, k); X.lineJoin = 'round';
  ell(-34, 4, 50, 66, 0.15); X.fillStyle = skin; X.fill(); X.lineWidth = 6; X.strokeStyle = ol; X.stroke();
  for (let j = 0; j < 4; j++) { rr(-24, -50 + j * 28, 98, 28, 14); X.fillStyle = skin; X.fill(); X.lineWidth = 5; X.strokeStyle = ol; X.stroke(); }
  X.save(); X.translate(-30, -62); X.rotate(-0.15); rr(0, -14, 84, 28, 14); X.fillStyle = skin; X.fill(); X.lineWidth = 5; X.strokeStyle = ol; X.stroke(); X.restore();
  if (sq > 0.05) { X.strokeStyle = `rgba(255,236,220,${0.5 * sq})`; X.lineWidth = 3; for (let j = 0; j < 4; j++) { X.beginPath(); X.moveTo(60, -44 + j * 28); X.lineTo(70, -30 + j * 28); X.stroke(); } }   // the knuckles whiten
  X.restore();
}
function c3m_bHand(th, skin, ol) {                                  // his left hand: fingers curled under, the thumb out along the teeth (or resting on the knee)
  const { x, y, px, py } = th, a = Math.atan2(y - py, x - px);
  X.lineCap = 'round'; line(px, py, x, y, 40, ol); line(px, py, x, y, 31, skin);                 // the thumb, its pad on the teeth
  ell(x - Math.cos(a) * 6, y - Math.sin(a) * 6, 11, 8, a); X.fillStyle = mixHex('#e8d0c0', '#0b0b14', 0.35); X.fill();   // the nail
  ell(px + 10, py - 4, 62, 50, a + 0.7); X.fillStyle = skin; X.fill(); X.lineWidth = 6; X.strokeStyle = ol; X.stroke();   // the back of the hand
  for (let j = 0; j < 4; j++) { const fa = a + 1.25 + (j - 1.5) * 0.3, fx = px + 10 + Math.cos(fa) * 56, fy = py - 4 + Math.sin(fa) * 46;   // fingers curled under
    ell(fx, fy, 22, 16, fa); X.fillStyle = skin; X.fill(); X.lineWidth = 5; X.strokeStyle = ol; X.stroke(); }
}

// ---------- the descends view: the low-angle foreground grass (screen px), flattening in the gust ----------
function c3m_lowGrass(t) {
  const T = c3m_T(), tt = twos(t), fl = c3m_e(t, T.gust, 0.35) * (1 - 0.6 * c3m_e(t, T.gust + 1.3, 0.8)), n = c3m_n(t);
  screen();
  for (let pass = 0; pass < 2; pass++) { X.fillStyle = pass ? mixC('#20321a', '#070c0a', n) : mixC('#2c4222', '#0b1410', n);
    for (let i = 0; i < 50; i++) { const x = -40 + i * 41 + rnd(i * 3 + pass) * 30, h = (pass ? 170 : 120) + 150 * rnd(i * 7 + pass), base = 1110;
      const sw = (Math.sin(tt * 1.6 + i * 0.7) * 0.1 + 0.3 * c3m_gust(tt, x * 1.4) * 0.3 + 0.95 * fl) * h;
      c3m_blade(x, base, h * (1 - 0.35 * fl), pass ? 11 : 8, sw); } }
}

// ---------- the low view (right, strike): the camera on the ground by the hollow, looking up at the stars ----------
// The world's hollow drawn 2.4x round the mouth (so Kronos keeps his world size relative to it), under a sky that is all Ouranos's
// starry body now (his face out of sight up-left, bent to Gaia), his hem glowing on the far hills, Gaia's hill a dark shape left.
const C3M_LO = { x: 1000, y: 990, k: 2.4 };
function c3m_loFar(x) { return 905 + 16 * Math.sin(x * 0.004 + 1) + 8 * Math.sin(x * 0.011 + 2); }
function c3m_loGaia(x) { const u = (x - 120) / 560; return Math.abs(u) >= 1 ? 1e9 : 910 - 230 * Math.pow(Math.cos(u * Math.PI / 2), 1.6); }
function c3m_lo(t, o = {}) {
  const T = c3m_T(), tt = twos(t), st = c3m_lidState(t), sil = o.sil ? 1 : 0, land = sil ? '#020204' : '#05080d';
  const g = X.createLinearGradient(0, -100, 0, 960); g.addColorStop(0, '#0b1032'); g.addColorStop(0.55, '#202c6e'); g.addColorStop(1, '#5266c0'); X.fillStyle = g; X.fillRect(-300, -300, 2520, 1800);
  for (let i = 0; i < 6; i++) { const fx = -100 + i * 420 + Math.sin(tt * 0.3 + i) * 30 + t * 3, fg = X.createLinearGradient(fx - 130, 0, fx + 130, 0);   // the folds of his body
    fg.addColorStop(0, 'rgba(150,172,255,0)'); fg.addColorStop(0.5, 'rgba(150,172,255,.08)'); fg.addColorStop(1, 'rgba(150,172,255,0)'); X.fillStyle = fg; X.fillRect(fx - 130, -300, 260, 1300); }
  for (let i = 0; i < 460; i++) { const x = -250 + rnd(i * 1.3 + 7) * 2420 + t * 3, y = -250 + rnd(i * 2.9 + 3) * 1150, r = 1.6 + 3.4 * rnd(i * 4.3), tw = Math.abs(Math.sin(tt * (0.7 + rnd(i)) + i));
    circ(x, y, r); X.fillStyle = `rgba(255,250,228,${0.45 + 0.55 * tw})`; X.fill(); if (i % 19 === 0 && tw > 0.55) c3m_star(x, y, 9 * tw, `rgba(255,252,236,${0.85 * tw})`); }
  // the far hills, his hem glowing along their tops; Gaia's hill, dark, left
  X.save(); X.lineCap = 'round'; for (const [lw, al] of [[40, 0.14], [14, 0.4], [4, 0.95]]) { X.beginPath(); for (let x = -300; x <= 2220; x += 16) X.lineTo(x, c3m_loFar(x) - 2); X.lineWidth = lw; X.strokeStyle = `rgba(178,198,255,${al})`; X.stroke(); } X.restore();
  X.beginPath(); X.moveTo(-300, 1400); for (let x = -300; x <= 2220; x += 16) X.lineTo(x, Math.min(c3m_loFar(x), c3m_loGaia(x))); X.lineTo(2220, 1400); X.closePath(); X.fillStyle = sil ? land : '#070a16'; X.fill();
  X.strokeStyle = sil ? land : '#0c1210'; X.lineWidth = 4; X.beginPath(); for (let i = 0; i < 30; i++) { const x = -260 + i * 30; const y = c3m_loGaia(x); if (y > 900) continue; const sw = Math.sin(tt * 1.8 + i) * 5; X.moveTo(x, y + 4); X.lineTo(x + sw, y - 16); } X.stroke();
  // the near ground the camera lies on
  X.beginPath(); X.moveTo(-300, 1400); for (let x = -300; x <= 2220; x += 16) X.lineTo(x, 975 + 8 * Math.sin(x * 0.006 + 1)); X.lineTo(2220, 1400); X.closePath(); X.fillStyle = sil ? land : '#08100c'; X.fill();
  X.fillStyle = sil ? land : '#0d1a12'; for (let i = 0; i < 70; i++) { const x = -260 + i * 36 + rnd(i) * 20; if (Math.abs(x - C3M_LO.x) < 330) continue; const h = 18 + 30 * rnd(i * 3); c3m_blade(x, 978 + 8 * Math.sin(x * 0.006 + 1), h, 3, c3m_sway(t, x) * h * 0.35); }
  // the hollow, 2.4x
  X.save(); X.translate(C3M_LO.x, C3M_LO.y); X.scale(C3M_LO.k, C3M_LO.k); X.translate(-C3M_HOLE.x, -C3M_HOLE.y);
  c3m_hollow(t, 1, st, o);
  X.restore();
  // tall grass right in front of the camera, black against the glow
  X.fillStyle = sil ? land : '#050a07'; for (let i = 0; i < 24; i++) { const x = -200 + i * 105 + rnd(i * 5) * 40, h = 90 + 120 * rnd(i * 2), b = 1180; if (Math.abs(x - 980) < 380) continue; c3m_blade(x, b, h, 9, c3m_sway(t, x) * h * 0.3); }
}
// the strike: Kronos rises black out of the hollow (world px, drawn inside the 2.4x hollow), winds back, the sweep up and over
function c3m_strikeFig(t) {
  const T = c3m_T(), rise = ease((t - T.up) / 0.28), sw = clamp((t - T.swing) / (T.hit - T.swing)), y = lerp(1010, 918, rise), body = rise < 0.5 ? 'crouch' : 'stand';
  const wind = ease((t - T.up) / Math.max(0.05, T.swing - T.up)), back = [-0.8, 0.15], over = [0.85, -0.95];
  const L = sw > 0 ? [lerp(back[0], over[0], ease(sw)), lerp(back[1], over[1], ease(sw)) - 0.4 * Math.sin(Math.PI * sw)] : [lerp(0.1, back[0], wind), lerp(-0.5, back[1], wind)];
  const R = [lerp(-0.3, -0.7, rise), lerp(-0.6, -0.8, rise)];        // his left hand still up, reaching forward (the grab)
  const g = KRONOS({ t, x: C3M_HOLE.x, y, s: C3M_KS, flip: true, pose: body, sil: true, L, R, blink: false, tilt: -0.12 * rise });
  const [hx, hy] = g.hands[0], sx = C3M_HOLE.x - 58 * C3M_KS, sy = g.head[1] + 70 * C3M_KS, ang = Math.atan2(hx - sx, -(hy - sy)) - 0.4;
  return { g, hx, hy, ang, sw, sx, sy };
}
// the sweep: an arc of grey metal light round his shoulder, the blade's edge flashing (no wound, no blood: CONTINUITY lore)
function c3m_smear(t, f) {
  const T = c3m_T(), sw = f.sw; if (sw <= 0) return; const fade = 1 - c3m_e(t, T.hit + 0.05, 0.3), edge = Math.max(0, 1 - Math.abs(t - T.hit) / 0.1);
  X.save(); X.globalCompositeOperation = 'lighter'; X.lineCap = 'round';
  const a0 = Math.PI * 0.12, head = lerp(a0, -Math.PI * 0.95, ease(sw)), r = 100;                // the trail behind the blade, brightest at its head, fading to its tail
  for (let k = 0; k < 6; k++) { const b0 = head + k * 0.11 * Math.PI, b1 = Math.min(a0, b0 + 0.11 * Math.PI); if (b0 >= a0) break; const al = (1 - k / 6) * fade;
    for (const [lw, aa] of [[22, 0.25], [7, 0.9]]) { X.strokeStyle = `rgba(205,212,228,${aa * al})`; X.lineWidth = lw * (1 - k / 7); X.beginPath(); X.arc(f.sx, f.sy, r, b1, b0, true); X.stroke(); } }
  if (edge > 0.05) { const [tx, ty] = c3m_toothPt(f.gx, f.gy, f.ang, Math.PI * 1.5); const gg = X.createRadialGradient(tx, ty, 0, tx, ty, 70 * edge); gg.addColorStop(0, `rgba(255,255,255,${edge})`); gg.addColorStop(1, 'rgba(200,210,230,0)');
    X.fillStyle = gg; circ(tx, ty, 70 * edge); X.fill(); c3m_star(tx, ty, 60 * edge, `rgba(255,255,255,${edge})`); }
  X.restore();
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c3m_f = (z, x, y) => [z, x / 1920, y / 1080];
const C3M_F = {
  dusk: [c3m_f(1.05, 1000, 590), c3m_f(1.1, 1040, 604)],                  // wide: the hills at dusk, Gaia left, the hollow right of centre
  lid: [c3m_f(3.4, 1150, 874), c3m_f(3.45, 1205, 870)],                   // medium, slow pan right: the lid from outside, the slit
  gaia_hid: [c3m_f(2.05, 300, 728), c3m_f(2.2, 330, 724)],                // close: her face in the hill (layer 0.6), drifting toward the hollow
  blanket: [c3m_f(0.95, 975, 560), c3m_f(0.9, 960, 556)],                 // wide (slow pull out, clearly wider than the descends' end): his body on every hill, Gaia, the hollow
  eyes: [c3m_f(10.5, 1180, 905), c3m_f(11.6, 1180, 905)],                 // big close-up: the eyes in the slit
  reach: [c3m_f(5.2, 1200, 878), c3m_f(5.4, 1202, 872)],                  // close: the lid, the slit and the left hand rising
};

// ---------- 4. views ----------
VIEW('c3_ambush.dusk', (t, V) => {
  viewCam(t, V, C3M_F); c3m_place(t);
});
VIEW('c3_ambush.blade', (t, V) => {                                       // insert inside the hollow
  const T = c3m_T();
  camPath(t, [[V.t, 1.1, 930 / 1920, 545 / 1080], [T.thumb1, 1.15, 1000 / 1920, 545 / 1080], [T.rest, 1.15, 980 / 1920, 556 / 1080], [V.t1, 1.2, 920 / 1920, 535 / 1080]]);
  c3m_bladeSet(t);
});
VIEW('c3_ambush.lid', (t, V) => {
  const T = c3m_T(); viewCam(t, V, C3M_F); c3m_place(t, { out: n => c3m_moth(t, n) });
  placeCue(t, T.card, T.cardEnd, 'HESIOD', 'THEOGONY');
});
// a moth: flutters in from the upper left and lands on the lid's crown on "get out"; its wings fold and open slowly
function c3m_moth(t, n) {
  const T = c3m_T(), tt = twos(t), u = clamp((t - T.v.lid.t) / (T.land - T.v.lid.t)), lx = 1150, land = [lx, c3m_topY(lx, c3m_lidState(t).g) - 2];
  const x = lerp(1030, land[0], ease(u)) + Math.sin(u * 9) * 14 * (1 - u), y = lerp(790, land[1], ease(u)) + Math.cos(u * 11) * 10 * (1 - u), sat = u >= 1;
  const fl = sat ? 0.25 + 0.25 * Math.sin(tt * 2.4) : 0.5 + 0.5 * Math.sin(tt * 40), col = mixC('#d8ccb0', '#a8a290', n * 0.6), ol = mixC('#6a604a', '#2a2820', n * 0.6);
  X.save(); X.translate(x, y); X.lineJoin = 'round';
  for (const k of [-1, 1]) { X.save(); X.scale(k, 1); X.rotate(-0.3 - fl * 0.9); ell(5.5, -3, 6.5, 4, -0.3); X.fillStyle = col; X.fill(); X.lineWidth = 0.9; X.strokeStyle = ol; X.stroke();
    circ(6, -3.2, 1.2); X.fillStyle = ol; X.fill(); X.restore(); }
  ell(0, 0, 1.6, 4); X.fillStyle = ol; X.fill(); line(-0.6, -3.5, -3, -7.5, 0.6, ol); line(0.6, -3.5, 3, -7.5, 0.6, ol);
  X.restore();
}
VIEW('c3_ambush.gaia_hid', (t, V) => {
  viewCam(t, V, C3M_F); c3m_place(t, { dew: true, sky: { noFace: true } });         // his face is up out of this close frame: not drawn cut
  const T = c3m_T(); placeCue(t, T.card, T.cardEnd, 'HESIOD', 'THEOGONY');            // the tag landed on "Hesiod" and stays its 1.5 s+
});
VIEW('c3_ambush.descends', (t, V) => {                                    // low angle, tilting up as the sky comes down
  const T = c3m_T(), hh = handheld(t, 1.2 + 1.6 * c3m_e(t, T.came, 0.4) * (1 - c3m_e(t, T.lay - 0.4, 0.5)), 3);
  camPath(t, [[V.t, 1.1, 990 / 1920, 640 / 1080], [T.came, 1.1, 985 / 1920, 632 / 1080], [V.t1, 1.2, 960 / 1920, 505 / 1080]], hh[0], hh[1]);
  c3m_place(t); c3m_lowGrass(t);
});
VIEW('c3_ambush.blanket', (t, V) => {
  viewCam(t, V, C3M_F); c3m_place(t);
});
VIEW('c3_ambush.eyes', (t, V) => {                                        // + beat reach ("He reached out"): pull out to the slit and the hand
  const T = c3m_T(), hh = handheld(t, 1.2, 6); viewCam(t, V, C3M_F, hh[0], hh[1]);
  const u = ease((t - T.hand0) / (T.hand1 - T.hand0)), sp = c3m_e(t, T.spread, 0.4);
  c3m_place(t, { out: () => c3m_reach(t, u, sp, 0.15 * Math.max(0, Math.sin(twos(t) * 2.2)) * sp) });
});
// the right fist and the sickle rising out of the slit (world px; drawn inside the 2.4x hollow of the low view)
// stowed at first (the handle up through the fist in the slit, the blade down in the hole), then swung out on the left and up
function c3m_rise(t) { const T = c3m_T(), r = c3m_e(t, T.raise0, T.raise1 - T.raise0), tight = Math.sin(Math.PI * clamp((t - T.grip) / 0.35)), up = 3 * Math.sin(Math.PI * clamp((t - T.glint2) / 0.8));
  return { r, tight, fx: lerp(1150, 1142, r), fy: lerp(906, 815, r) - up + 1.5 * tight, rot: lerp(Math.PI, 2 * Math.PI - 0.1, r) }; }
VIEW('c3_ambush.right', (t, V) => {                                       // low insert: the sickle rises in his right fist against the stars
  const T = c3m_T(), hh = handheld(t, 1.0, 9);
  camPath(t, [[V.t, 2.1, 990 / 1920, 905 / 1080], [T.raise0, 2.1, 985 / 1920, 900 / 1080], [T.raise1 + 0.2, 1.72, 985 / 1920, 742 / 1080], [V.t1, 1.76, 980 / 1920, 745 / 1080]], hh[0], hh[1]);
  c3m_lo(t, { out: () => { const s = c3m_rise(t), robe = mixHex(C3M_ROBE, '#0b0b14', 0.35);
    c3m_reach(t, 1, 1 - 0.12 * Math.max(0, Math.sin(twos(t) * 2.4)));                // his left hand still up, open, the fingers flexing
    c3m_sleeve(1163, 932, s.fx + 3, s.fy + 9, 10.5, 8.5, robe);
    const [gx, gy] = c3m_held(s.fx, s.fy, s.rot, { glint: 0.3 * Math.max(0, 1 - Math.abs(t - T.raise1) / 0.4), sq: s.tight });
    c3m_run(t, gx, gy, s.rot, T.glint, 0.6); c3m_run(t, gx, gy, s.rot, T.glint2, 0.7, 0.8); } });
});
VIEW('c3_ambush.strike', (t, V) => {                                      // the same low angle, wide, all black: he rises, one sweep, the flash, black
  const T = c3m_T(), [kx, ky] = shake(t - T.hit, 22), hh = handheld(t, 1.4, 4);
  camPath(t, [[V.t, 1.08, 1000 / 1920, 650 / 1080], [T.hit, 1.12, 990 / 1920, 640 / 1080], [V.t1, 1.12, 990 / 1920, 640 / 1080]], kx + hh[0], ky + hh[1]);
  let fig = null;
  c3m_lo(t, { sil: true, out: () => { fig = c3m_strikeFig(t); [fig.gx, fig.gy] = c3m_held(fig.hx, fig.hy, fig.ang, { sil: true }); c3m_smear(t, fig); } });
  const fd = t - T.hit; if (fd > -0.02 && fd < 0.12) { screen(); X.fillStyle = `rgba(226,230,240,${0.6 * (1 - Math.max(0, fd) / 0.12)})`; X.fillRect(-10, -10, W + 20, H + 20); }
  if (t >= T.black) { screen(); X.fillStyle = '#000'; X.fillRect(-10, -10, W + 20, H + 20); }
});

SHOT('c3_ambush', {
  plan(S) {
    const T = c3m_T(), ev = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, len });
    sfx(T.lift + 0.02, 'leaves-rustle', 0.3);                                        // the turf lid lifts a finger's width
    ev(T.v.blade.t + 0.08, 'breathing-strong', 0.22, 2.2);                           // his slow held breath, very low
    sfx(T.thumbOff, 'blade-ring-faint', 0.5);                                        // a faint ring as his thumb leaves the edge
    sfx(T.card + 0.02, 'pop-explainer', 0.3); typeTicks('THEOGONY', T.card + 0.32, 28, 0.2);   // the HESIOD tag
    // her hill nods on "hid him"
    sfx(T.came + 0.02 - 0.45, 'lore-ouranos-appears-b', 0.8);                                          // the sky comes down
    ev(T.gust, 'wind-blowing', 0.5, 2.4);                                            // the gust ahead of it flattens the grass
    ev(T.lay + 0.05, 'thunder-distant', 0.45, 3.0);                                  // far thunder rolls as he lies over the earth
    sfx(T.hand0 + 0.04, 'leaves-rustle', 0.28);                                      // the lid's turf pushed up by his hand
    sfx(T.grip, 'hilt-grip', 0.7);                                                   // his fist tightens on the grip on "In his right"
    sfx(T.glint + 0.05, 'blade-ring-faint', 0.3);                                    // the stars run along the teeth
    sfx(T.up + 0.08, 'gasp-male', 0.6);                                              // his sharp intake as his head clears the hills (the silhouette's head tips back)
    sfx(T.swing, 'sword-swing', 0.8);                                                // the sweep
    ev(T.hit, 'impact-cinematic-big', 0.9, 0.5);                                     // the flash of grey metal (moment sickle_strike), then black takes all sound
  },
  get amb() { const T = c3m_T(); return [{ name: 'wind-hills', gain: 0.2, t0: T.t0, t1: T.black + 0.1 }, { name: 'bed-night-crickets', gain: 0.25, t0: T.t0, t1: T.moment + 0.45 }]; },
});
