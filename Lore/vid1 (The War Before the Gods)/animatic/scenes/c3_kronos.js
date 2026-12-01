// c3_kronos (deep), script v2.1: "Only the youngest, the wily Kronos, found the courage to speak. / KRONOS: I will do it, Mother.
// Our father means nothing to me. He was the one who started this. / Gaia was overjoyed. She put the sickle in his hands and told
// him her whole plan."
// Round 2 (27 Nov), answering the owner's Gate 1 notes (plain, missing details, more life and feeling, characters interact).
// It opens exactly as c3_ask ends (its CONTINUITY "Ended" cell): the dark hollow (buttresses, stalactites, roots, veins, dust, the
// black pool a root drips into), c2_metal's pale beam from the ceiling crack at x 520 and the darkening round it; Gaia's face in the
// back wall, just sighing, eyes closing; her LEFT stone arm out of the wall (560, 560), the fist low over the gap between the sons
// holding the jagged sickle mirrored, its pale glow flickering on the faces; the sons in two groups with heads bowed (Cottus,
// Brontes, Steropes, Arges, Hyperion, Iapetus left; Oceanus, Coeus, Crius, Briareos, Gyes right; Hundred-Handers' arms folded);
// Kronos (s 0.56) in front of Hyperion and Iapetus, eyes on the blade; the daughters huddled in the near right corner.
// Kronos ends 0.45 (0.9x his brothers) and the sickle 0.6 in his hands, as CONTINUITY sets them.
// Views: kronos_steps (it opens on c3_ask's last framing, then follows him: on "Only" Hyperion, afraid for him, puts a hand on his
// shoulder; on "youngest" Kronos shrugs it off (Hyperion stumbles back with a grunt, shoves after him too late, glares) and
// brushes past Iapetus (who sways back, mouth open); heads come up one by one and turn after him; on "wily" a sly glance back
// at Hyperion; the brothers murmur on "Kronos"; the fist draws the blade back and up to let him stand under it; he plants beside
// Oceanus and Coeus backs off a step; at the right Rhea steps out of the huddle (Theia's hand slipping off her shoulder); on
// "found the courage" he looks up at her and clenches both fists; on "to speak" chin up, jaw set, and the rest look up at her one
// by one) | kr_close (close-up, slow push: chin up on "I will do it, Mother", the bubble (the CONTINUITY line); Iapetus and Oceanus
// behind him; on "Our father" they lean back and glance at each other, Iapetus's sharp breath; + beat ots_gaia shown inside the view
// as a whip up to over his shoulder landing on "nothing" (inside the beat's phrase; the close-up holds 1.85 s): Gaia's face looking
// down at him, listening; his fist rises on "He was the one", her eyes widen a little on "the one who", a hard nod on "started this")
// | gaia_glad (a tighter close-up than over his shoulder, brows to chin: the hard lids lift, the brows lift, the lower lids rise and
// the mouth corners lift a little (no grin), grit crumbles from her cheeks; on "She put the sickle" her eyes go down and the fist
// lowers out of frame) | handoff (medium: the fist comes down above him, he reaches up; on "hands" it opens and the sickle drops
// into his fists beside his face, the blade over his head (Oceanus gasps), he brings it down to his left side; the open fist sinks
// back into the wall; on "told him" her face bends out of the wall on a neck of rock to just above his head and whispers, pale
// breath curling to his ear; he turns his ear to her and nods on "plan"; Oceanus shrinks back, the brothers lean away, looking up).
// Played grave: no gag faces, no grin. Layout as the pilot c4_first: 1 word times, 2 the world as pure functions of t, 3 framings,
// 4 views, SHOT. Self-contained: c3_ask's drawing (arm, beam, folded Hundred-Hander arms, lids) is copied here, not read.

// ---------- 1. word times (never typed by hand) ----------
let c3k_t = null;
function c3k_T() {
  if (c3k_t) return c3k_t;
  const sh = TL.shots.find(s => s.id === 'c3_kronos'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, only: w('Only the youngest'), young: w('youngest'), wily: w('wily'), kron: w('Kronos'), found: w('found the courage'),
    courage: w('courage'), speak: w('to speak'), will: w('I will do it'), mother: w('Mother'), our: w('Our father'), father: w('father'),
    nothing: w('nothing to me'), he: w('He was the one'), one: w('the one who'), started: w('started this'), gaia: w('Gaia was overjoyed'),
    joy: w('overjoyed'), put: w('She put the sickle'), sickle: w('sickle in his'), hands: w('hands and told'), told: w('told him'), whole: w('her whole plan'), plan: w('plan') };
  T.v_close = view('kr_close').t; T.b_ots = view('kr_close').beats.find(b => b.v === 'ots_gaia').t; T.v_glad = view('gaia_glad').t; T.v_hand = view('handoff').t;
  // where c3_ask leaves things: her long sigh (eyes closing, then opening) and the blade's glint as Kronos lifted his eyes on "word"
  const ask = TL.shots.find(s => s.id === 'c3_ask');
  if (ask) { const said = wordAt('said a word', 1, ask.t0); T.sigh = said + 0.04; T.askKr = wordAt('word', 1, said); } else { T.sigh = T.t0 - 0.81; T.askKr = T.t0 - 0.47; }
  // kronos_steps: Hyperion's hand on his shoulder (don't), he shrugs it off and walks out past Iapetus into the open gap under the blade
  T.walk0 = T.only + 0.06; T.grab0 = T.only + 0.05; T.shove = T.young + 0.02; T.bump2 = T.shove + 0.1; T.p1 = T.shove + 0.12; T.walk1 = T.found + 0.06;
  T.shoveBack = T.shove + 0.42;                                    // Hyperion shoves back at him, too late, then lets him go
  T.hmph = T.shove + 0.07;                                         // Hyperion's grunt (his mouth open on that frame)
  T.glance0 = T.wily + 0.03; T.glance1 = T.kron + 0.42;           // "wily": he glances back over his shoulder at Hyperion
  T.mur = T.kron + 0.04;                                           // the brothers murmur
  T.settle = T.walk1 + 0.12;                                       // Coeus backs off a step as Kronos plants himself beside him
  T.look = T.found + 0.1; T.fist = T.courage + 0.03;
  T.make0 = T.walk1 - 0.7; T.make1 = T.walk1 - 0.05;              // as he comes under it she draws the blade back and up a little
  T.rhea0 = T.found + 0.12; T.rhea1 = T.rhea0 + 0.5;              // Rhea steps out of the huddle
  // kr_close and the beat over his shoulder
  T.chin = T.will + 0.04; T.bub = T.will + 0.03; T.bubEnd = T.bub + 1.58;
  T.react = T.father + 0.04;                                       // the brothers lean back and glance at each other; Iapetus's sharp breath
  T.whip0 = T.nothing - 0.1; T.whip1 = T.nothing + 0.18;          // the whip up to over his shoulder lands on "nothing" (the close-up holds 1.85 s)
  T.fistUp = T.he + 0.02; T.widen = T.one + 0.04; T.nod = T.started + 0.04;
  // gaia_glad
  T.ease = T.joy + 0.02; T.grit = T.gaia + 0.12; T.lower0 = T.put + 0.04;
  // handoff
  T.reach = T.sickle + 0.05; T.arrive = T.hands - 0.12; T.rel = T.hands - 0.02; T.catch = T.hands + 0.1;
  T.swing0 = T.catch + 0.24; T.swing1 = T.swing0 + 0.45;
  T.back0 = T.rel + 0.18; T.back1 = T.back0 + 0.6;                // the open fist withdraws into the wall
  T.lean0 = T.told - 0.26; T.lean1 = T.whole + 0.02;              // her face bends out of the wall to his ear
  T.ear = T.whole + 0.05; T.nod2 = T.plan + 0.1;
  return (c3k_t = T);
}

// ---------- 2. the world ----------
const C3K_ROOT = { x: 560, y: 560 };                               // her left stone arm leaves the wall here (c3_ask C3A_ROOT)
const C3K_F0 = { x: 1062, y: 722, k: 1.04 };                       // the fist as c3_ask leaves it, low over the gap (C3A_HAND1)
const C3K_F1 = { x: 1110, y: 690, k: 1.04 };                       // drawn back and up a little to let him stand under it
const C3K_STONE = '#5e5044', C3K_STONE_D = '#2e241c', C3K_KSKIN = '#c9a27e', C3K_ROCK = mixHex('#6a5a4a', '#1a2a2a', 0.25);
const C3K_FACE_STONE = shade(C3K_ROCK, 1.06);
const C3K_POOL = { x: 822, y: 1046, rx: 92 };                      // c2_deep's black pool
const C3K_BEAM = 520;                                              // c2_metal's pale beam from the ceiling crack
const C3K_HSKIN = ['#b09470', '#9a7060', '#8a948a'];               // cast.js HUNDRED tints
// Kronos: in front of Hyperion and Iapetus -> a step (the shrug) -> out past Iapetus into the open gap under the blade
const C3K_K = { P0: [778, 1014], P1: [806, 1004], P2: [990, 962] };
const C3K_KS = y => 0.45 + 0.11 * clamp((y - 962) / 52);           // his scale: 0.56 where c3_ask leaves him (near the camera), 0.45 (0.9x his brothers) beside them
const C3K_SKS = (4 / 3) * C3K_KS(C3K_K.P2[1]);                    // the sickle in his hands: 0.6 (CONTINUITY: s 0.6 at Kronos s 0.45)
const C3K_FA = { x: 1036, y: 700, k: C3K_SKS / 1.12 };              // the fist over his raised hands (the sickle in it at his scale)
const C3K_CATCH = { x: 1036, y: 806, rot: -0.3 }, C3K_HOLD = { x: 980, y: 872, rot: 0.75 };   // the grip (his top hand): caught up beside his face, the blade over his head / at his side
const C3K_LEAN = { x: 1048, y: 712, s: 0.36, rot: 0.45 };         // her face bent out of the wall to his ear (clear of his and Oceanus's heads)
// everyone else as c3_ask leaves them: key, kind (T Titan son, C Cyclops, H Hundred-Hander, D daughter), cast index, feet x, y, scale, facing
const C3K_PEOPLE = [
  ['cottus', 'H', 0, 304, 1016, 1.2, false], ['brontes', 'C', 0, 438, 1026, 0.84, false], ['steropes', 'C', 1, 532, 962, 0.8, false], ['arges', 'C', 2, 612, 1024, 0.84, false],
  ['hyperion', 'T', 3, 714, 974, 0.5, false], ['iapetus', 'T', 4, 794, 960, 0.5, false],
  ['oceanus', 'T', 0, 1116, 970, 0.5, true], ['coeus', 'T', 1, 1186, 984, 0.5, true], ['crius', 'T', 2, 1258, 966, 0.5, true],
  ['briareos', 'H', 1, 1596, 952, 1.06, true], ['gyes', 'H', 2, 1666, 1018, 1.2, true],
  ['theia', 'D', 5, 1538, 1036, 0.55, true], ['rhea', 'D', 10, 1576, 1048, 0.55, true], ['tethys', 'D', 6, 1613, 1032, 0.55, true],
  ['themis', 'D', 7, 1651, 1046, 0.55, true], ['mnemosyne', 'D', 8, 1688, 1034, 0.55, true], ['phoebe', 'D', 9, 1726, 1048, 0.55, true],
];
const C3K_N = {}; C3K_PEOPLE.forEach((p, n) => { C3K_N[p[0]] = n; });
const c3k_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c3k_bump = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c3k_brow = (kind, a, flip) => (kind === 'frown' ? -a : a) * (flip ? -1 : 1);       // cast.js: with flip the brow's sign reverses
function c3k_tilted(x, y, a, fn) { if (!a) return fn(); X.save(); X.translate(x, y); X.rotate(a); X.translate(-x, -y); const g = fn(); X.restore(); return g; }
const c3k_rot = (cx, cy, a, p) => { const dx = p[0] - cx, dy = p[1] - cy, c = Math.cos(a), s = Math.sin(a); return [cx + dx * c - dy * s, cy + dx * s + dy * c]; };
// the arm vector (god()'s [x, y] in arm lengths) that puts a standing figure's hand at world (tx, ty)
function c3k_armTo(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }

// Kronos: where he is (feet) and his scale
function c3k_kpos(t) {
  const T = c3k_T(), K = C3K_K, u1 = ease((t - T.walk0) / (T.p1 - T.walk0)), u2 = ease((t - T.p1 - 0.08) / (T.walk1 - T.p1 - 0.08));
  const x = lerp(lerp(K.P0[0], K.P1[0], u1), K.P2[0], u2), y = lerp(lerp(K.P0[1], K.P1[1], u1), K.P2[1], u2);
  return [x, y, C3K_KS(y)];
}
function c3k_walking(t) { const T = c3k_T(); return (t > T.walk0 + 0.04 && t < T.p1 - 0.02) || (t > T.p1 + 0.14 && t < T.walk1 - 0.1); }

// how bright the blade is: the glint c3_ask left (Kronos lifted his eyes on "word") dying away, a slow flicker, a flash as he catches it
function c3k_glint(t) {
  const T = c3k_T(), tt = twos(t), f = (t0, a) => a * clamp((t - t0) / 0.1) * (1 - ease((t - t0 - 0.15) / 0.7));
  return clamp(0.25 + 0.1 * Math.sin(tt * 2.1) + 0.06 * Math.sin(tt * 7.3) + (t < T.askKr + 1 ? 0.85 * (1 - ease((t - T.askKr - 0.15) / 0.7)) : 0) + f(T.fist, 0.3) + f(T.catch, 0.9));
}
// Gaia's stone fist: held out over the gap (c3_ask); on "She put the sickle" it comes down over Kronos (and back, smaller, to him);
// it opens and lets the sickle drop into his raised hands; then it withdraws into the wall
function c3k_fist(t) {
  const T = c3k_T(), d = (t - T.lower0) / (T.arrive - T.lower0), u = ease(d), b = easeIn((t - T.back0) / (T.back1 - T.back0)), br = Math.sin(twos(t) * 1.7) * 2.2 * (1 - u);
  const m = ease((t - T.make0) / (T.make1 - T.make0)), f0x = lerp(C3K_F0.x, C3K_F1.x, m), f0y = lerp(C3K_F0.y, C3K_F1.y, m);
  let x = lerp(f0x, C3K_FA.x, u), y = lerp(f0y, C3K_FA.y, u) + br + 26 * Math.sin(Math.PI * clamp(d)), k = lerp(C3K_F0.k, C3K_FA.k, u);   // a slow dip on the way
  x = lerp(x, C3K_ROOT.x + 40, b); y = lerp(y, C3K_ROOT.y + 24, b); k = lerp(k, 0.45, b);
  return { x, y, k, open: ease((t - T.rel + 0.04) / 0.12), gone: b >= 0.999 };
}
// the sickle: where its grip (his top hand) is, how it leans, its scale and who holds it
function c3k_sk(t) {
  const T = c3k_T();
  if (t < T.rel) { const f = c3k_fist(t); return { x: f.x, y: f.y - 18 * f.k, rot: 0, s: 1.12 * f.k, held: 'gaia' }; }
  if (t < T.catch) { const u = clamp((t - T.rel) / (T.catch - T.rel)), f = c3k_fist(T.rel), y0 = f.y - 18 * f.k;   // dropping into his hands
    return { x: lerp(f.x, C3K_CATCH.x, u), y: lerp(y0, C3K_CATCH.y, u * u), rot: lerp(0, C3K_CATCH.rot, u), s: C3K_SKS, held: 'fall' }; }
  const dip = 10 * Math.sin(Math.PI * clamp((t - T.catch) / 0.22)), u = ease((t - T.swing0) / (T.swing1 - T.swing0));   // the weight lands; then down to his side
  return { x: lerp(C3K_CATCH.x, C3K_HOLD.x, u), y: lerp(C3K_CATCH.y, C3K_HOLD.y, u) + dip * (1 - u), rot: lerp(C3K_CATCH.rot, C3K_HOLD.rot, u) - 0.15 * Math.sin(Math.PI * u), s: C3K_SKS, held: 'kronos' };
}
const c3k_hand2 = g => [g.x + 40 * g.s * Math.sin(g.rot), g.y + 40 * g.s * Math.cos(g.rot)];   // his lower hand on the handle (mirrored: the handle runs (sin, cos))
// the sickle (mirrored: the blade curves left) and its pale light; grip at (x, y)
function c3k_sickleAt(t, x, y, rot, s, glint) {
  const bx = x - 120 * s * Math.cos(rot) - 34 * s * Math.sin(rot), by = y + 120 * s * Math.sin(rot) - 34 * s * Math.cos(rot);   // the blade's middle
  { const r = 340 * s, g = X.createRadialGradient(bx, by, 10, bx, by, r); g.addColorStop(0, `rgba(200,215,230,${0.2 + 0.14 * glint})`); g.addColorStop(1, 'rgba(200,215,230,0)'); X.fillStyle = g; X.fillRect(bx - r, by - r, 2 * r, 2 * r); }
  X.save(); X.translate(x, y); X.scale(-1, 1); SICKLE(0, 0, s, rot, { glint: clamp(glint) }); X.restore();
  return [bx, by];
}
// the stone arm out of the wall and the fist round the sickle's grip (c3_ask's drawing; the fingers swing open to let go)
function c3k_arm(t) {
  const T = c3k_T(), h = c3k_fist(t), k = h.k, rx = C3K_ROOT.x, ry = C3K_ROOT.y, out = {};
  X.save(); X.lineJoin = 'round';
  ell(rx + 10, ry + 6, 120, 92); X.fillStyle = 'rgba(14,10,8,.6)'; X.fill();                                     // the rock torn open where the arm comes out
  if (!h.gone) {
    const wx = h.x + 10 * k, wy = h.y + 70 * k, dx = wx - rx, dy = wy - ry, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, aw = lerp(46, 70, clamp((k - 0.45) / 0.55));
    P([[rx + nx * aw, ry + ny * aw], [wx + nx * 46 * k, wy + ny * 46 * k], [wx - nx * 46 * k, wy - ny * 46 * k], [rx - nx * aw, ry - ny * aw]]); X.fillStyle = C3K_STONE; X.fill(); X.lineWidth = 6; X.strokeStyle = C3K_STONE_D; X.stroke();
    X.strokeStyle = 'rgba(30,22,16,.6)'; X.lineWidth = 4; for (const f of [0.3, 0.55, 0.78]) { const cx = rx + dx * f, cy = ry + dy * f; X.beginPath(); X.moveTo(cx + nx * 30, cy + ny * 30); X.lineTo(cx + nx * 6 + dx * 0.03, cy + ny * 6 + dy * 0.03); X.lineTo(cx - nx * 20, cy - ny * 20); X.stroke(); }   // cracks in the stone
    if (t > T.lower0 - 0.1) for (let i = 0; i < 6; i++) { const ph = (t * 0.8 + rnd(i * 4.1)) % 1, f = 0.25 + 0.12 * i; circ(rx + dx * f + (rnd(i) - 0.5) * 20, ry + dy * f + 30 + ph * 170, 2.3); X.fillStyle = `rgba(150,124,96,${0.6 * (1 - ph)})`; X.fill(); }   // grit off the moving stone
    ell(h.x + 6 * k, h.y + 24 * k, 70 * k, 62 * k); X.fillStyle = C3K_STONE; X.fill(); X.lineWidth = 6; X.strokeStyle = C3K_STONE_D; X.stroke();   // the palm behind the grip
    const sk = c3k_sk(t); if (sk.held === 'gaia') out.blade = c3k_sickleAt(t, sk.x, sk.y, 0, sk.s, c3k_glint(t));   // the sickle in her fist
    const o = h.open;
    for (let f = 0; f < 4; f++) { const px = h.x - 46 * k, py = h.y - 15 * k + f * 24 * k; X.save(); X.translate(px, py); X.rotate(-o * (1.0 + 0.18 * f));   // finger rolls across the grip, swinging open from the knuckles
      rr(0, -13 * k, 92 * k, 26 * k, 13 * k); X.fillStyle = shade(C3K_STONE, 1.06 - f * 0.04); X.fill(); X.lineWidth = 4; X.strokeStyle = C3K_STONE_D; X.stroke(); X.restore(); }
    X.save(); X.translate(h.x + 40 * k, h.y - 26 * k); X.rotate(-0.5 - 0.7 * o); rr(-16 * k, -12 * k, 64 * k, 28 * k, 14 * k); X.fillStyle = shade(C3K_STONE, 1.12); X.fill(); X.lineWidth = 4; X.strokeStyle = C3K_STONE_D; X.stroke(); X.restore();   // the thumb
  }
  X.restore();
  return out;
}
// c2_metal's pale beam from the crack in the ceiling and the dark round it (as c3_ask keeps it)
function c3k_beam(t) {
  const tt = twos(t), x = C3K_BEAM;
  X.save(); screen(); X.fillStyle = 'rgba(6,4,3,.32)'; X.fillRect(-10, -10, W + 20, H + 20); X.restore();   // the hollow darkened round the one light
  X.save();
  const g = X.createLinearGradient(x, -40, x, 720); g.addColorStop(0, 'rgba(225,235,255,.5)'); g.addColorStop(0.55, 'rgba(225,235,255,.22)'); g.addColorStop(1, 'rgba(225,235,255,0)');
  X.fillStyle = g; P([[x - 30, -60], [x + 40, -60], [x + 260, 720], [x - 150, 720]]); X.fill();
  for (let k = 0; k < 16; k++) { const ph = (tt * 0.1 + rnd(k * 3.1)) % 1, px = x + 5 + (rnd(k * 5) - 0.4) * (60 + 360 * ph), py = lerp(-20, 680, ph); circ(px, py, 2.6); X.fillStyle = `rgba(235,240,255,${0.7 * (1 - ph)})`; X.fill(); }   // motes in the beam
  line(x - 70, 4, x + 60, 14, 7, 'rgba(235,240,255,.85)'); line(x + 10, 8, x + 36, 28, 4, 'rgba(235,240,255,.7)'); X.restore();   // the crack itself
}
// the blade's pale light on the faces round it: a soft flickering wash (screen blend) over the people
function c3k_light(t, x, y, r, a) {
  const tt = twos(t), f = a * (0.8 + 0.12 * Math.sin(tt * 9.1) + 0.08 * Math.sin(tt * 3.7 + 1) + 0.6 * (c3k_glint(t) - 0.25));
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, `rgba(190,205,225,${f})`); g.addColorStop(1, 'rgba(190,205,225,0)');
  X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore();
}

// ---- Gaia's face: in the wall over them; at the end it bends out on a neck of rock to his ear ----
function c3k_gaia(t) {
  const T = c3k_T(), tt = twos(t), [kx] = c3k_kpos(t);
  // as c3_ask leaves her: the end of a long sigh, eyes closing then opening, grim, looking along the bowed heads
  const c = ease((t - T.sigh) / 0.3) * (1 - ease((t - T.sigh - 0.62) / 0.3));
  let eyes = c > 0.5 ? 'closed' : 'half', brow = -0.75, up = -0.75, look = -0.35, mouth = 'frown', lean = 0.07, glare = 0.25, soft = 0, whisper = 0;
  if (t > T.walk0) { const u = ease((t - T.walk0) / 0.35); eyes = u > 0.4 ? 'open' : 'half'; lean = 0.07 * (1 - u); look = lerp(-0.35, clamp((kx - 960) / 240, -1, 1) * 0.8, u); up = -0.7; mouth = 'flat'; }   // her eyes open on him as he moves
  if (t > T.walk1) { glare = lerp(0.25, 0.45, ease((t - T.walk1) / 0.3)); brow = -0.85; up = -0.85; }                // serious: weighing her youngest, below her
  if (t > T.will) { glare = lerp(0.45, 0.2, ease((t - T.will) / 0.4)); brow = lerp(-0.85, -0.6, ease((t - T.will) / 0.4)); }   // she hears him
  if (t > T.whip1) { look = -0.08; up = -1; }                                                                         // down at him, over his shoulder
  if (t > T.widen) { const u = ease((t - T.widen) / 0.18); eyes = u > 0.5 ? 'big' : 'open'; brow = lerp(-0.6, -0.25, u); glare = lerp(0.2, 0, u); }   // her eyes widen a little
  if (t > T.ease) { const u = ease((t - T.ease) / 0.6); eyes = u > 0.35 ? 'open' : 'big'; brow = lerp(-0.25, 0.4, u); soft = u; look = 0; up = lerp(-1, -0.3, u); }   // overjoyed: a grave softening
  if (t > T.lower0) { const u = ease((t - T.lower0) / 0.3); up = lerp(-0.3, -1, u); look = lerp(0, 0.1, u); }       // her eyes go down to her son
  if (t > T.lean0) { const u = ease((t - T.lean0) / 0.4); eyes = u > 0.5 ? 'half' : 'open'; brow = lerp(0.4, -0.35, u); soft = lerp(1, 0.3, u); look = lerp(0.1, -0.7, u); up = -0.6; }   // focused: telling him the plan
  if (t > T.whole - 0.02) whisper = 0.5 + 0.5 * Math.abs(Math.sin(tt * 7.5));
  const seam = 0.35 + 0.12 * Math.sin(tt * 1.3) + 0.3 * Math.exp(-Math.max(0, t - T.catch) * 3) * (t > T.catch ? 1 : 0) + 0.2 * c3k_bump(t, T.ease, 1.2);   // the veins: her slow heartbeat, a surge as he takes the blade
  return { eyes, brow, mouth, up, look, crack: 1, lean, glare, soft, whisper, seam };
}
function c3k_facePos(t) {
  const T = c3k_T(), u = ease((t - T.lean0) / (T.lean1 - T.lean0)), s0 = DEEP_FACE.s * (1 + 0.07 * 0.88);
  return { x: lerp(DEEP_FACE.x, C3K_LEAN.x, u), y: lerp(DEEP_FACE.y, C3K_LEAN.y, u) + 6 * Math.sin(Math.PI * u), s: lerp(s0, C3K_LEAN.s, u), rot: lerp(0, C3K_LEAN.rot, u), u };
}
// the face (GAIA_FACE, as PLACES.deep draws it at gaiaPush 0.88), with c3_ask's narrowing lids, the softening and the whisper on it
// (face space: eyes at x +-100, y -20; mouth y 98)
function c3k_face(t) {
  const p = c3k_facePos(t), G = c3k_gaia(t), ly = G.lean * 30;
  X.save(); X.translate(p.x, p.y); X.rotate(p.rot);
  if (p.u > 0) { ell(0, 0, 205 * p.s, 172 * p.s); X.fillStyle = C3K_ROCK; X.fill(); X.lineWidth = 5; X.strokeStyle = shade(C3K_ROCK, 0.6); X.stroke(); }   // the head's rock behind the face, once it is out
  GAIA_FACE(t, 0, 0, p.s, { kind: 'rock', dark: 0.25, eyes: G.eyes, brow: G.brow, mouth: G.mouth, up: G.up, look: G.look, crack: G.crack, lean: G.lean });
  X.scale(p.s, p.s); X.translate(0, ly); X.lineCap = 'round'; X.lineJoin = 'round';
  const a = G.glare * (G.eyes === 'big' ? 0.4 : 1);
  if (a > 0.02 && G.eyes !== 'closed') for (const k of [-1, 1]) { const ex = k * 100, ey = -20, top = ey - 26, outer = ey - 24 + 9 * a, inner = ey - 24 + 22 * a;   // narrowing lids, lowest at the nose
    P([[ex - 52 * k, top - 10], [ex + 52 * k, top - 10], [ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]]); X.fillStyle = C3K_FACE_STONE; X.fill();
    X.strokeStyle = '#2a2018'; X.lineWidth = 7; P([[ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]], false); X.stroke(); }
  if (G.soft > 0.01) { X.globalAlpha = G.soft; X.strokeStyle = '#2a2018'; X.lineWidth = 5;
    for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * 100 - 40, 16); X.quadraticCurveTo(k * 100, 4, k * 100 + 40, 16); X.stroke();   // the lower lids lift: warmth in the eyes
      X.beginPath(); X.moveTo(k * 66, 99); X.quadraticCurveTo(k * 76, 98, k * 84, 88); X.stroke(); }                     // the corners of the mouth lift a little (no grin)
    X.globalAlpha = 1; }
  if (G.whisper > 0) { ell(0, 100, 20, 3 + 9 * G.whisper); X.fillStyle = '#2a1a12'; X.fill(); }                        // lips parting as she whispers
  X.restore();
  const m = c3k_rot(0, 0, p.rot, [0, (100 + ly) * p.s]);
  return { mouth: [p.x + m[0], p.y + m[1]], p };
}
// the neck of rock from the wall to the bending face, and the hollow it leaves (drawn behind the face)
function c3k_neck(t) {
  const p = c3k_facePos(t); if (p.u <= 0) return;
  const fx = DEEP_FACE.x, fy = DEEP_FACE.y, w0 = 200, w1 = 150 * p.s;
  const tx = p.x - Math.sin(p.rot) * 40 * p.s, ty = p.y - Math.cos(p.rot) * 40 * p.s;
  P([[fx - w0, fy - 60], [fx + w0, fy - 60], [tx + w1, ty], [tx - w1, ty]]); X.fillStyle = shade(C3K_ROCK, 0.82); X.fill(); X.lineWidth = 6; X.strokeStyle = shade(C3K_ROCK, 0.5); X.stroke();
  X.strokeStyle = 'rgba(30,22,16,.6)'; X.lineWidth = 4;
  for (const f of [0.3, 0.55, 0.8]) { const cx = lerp(fx, tx, f), cy = lerp(fy - 60, ty, f), w = lerp(w0, w1, f);
    X.beginPath(); X.moveTo(cx - w * 0.6, cy); X.lineTo(cx - w * 0.2, cy + 12); X.lineTo(cx + w * 0.3, cy - 4); X.stroke(); }
  for (let i = 0; i < 9; i++) { const ph = (t * 1.1 + rnd(i * 3.7)) % 1, f = rnd(i * 2.2); circ(lerp(fx, tx, f) + (rnd(i) - 0.5) * 120 * (1 - f), lerp(fy, ty, f) + ph * 180, 2.4); X.fillStyle = `rgba(150,124,96,${0.65 * (1 - ph) * p.u})`; X.fill(); }   // grit falling off the stretching rock
}
function c3k_hollow(t) { const p = c3k_facePos(t); if (p.u <= 0) return; ell(DEEP_FACE.x, DEEP_FACE.y, 250 * p.u, 175 * p.u); X.fillStyle = `rgba(10,7,5,${0.75 * p.u})`; X.fill(); }
// grit crumbling off her cheeks as the stone eases on "overjoyed"
function c3k_grit(t, t0) {
  const d = t - t0; if (d < 0 || d > 1.3) return; const x = DEEP_FACE.x, y = DEEP_FACE.y, s = DEEP_FACE.s * 1.06;
  for (let k = 0; k < 16; k++) { const side = k % 2 ? 1 : -1, sx = x + side * (110 + 90 * rnd(k * 3.1)) * s, dl = rnd(k * 5.3) * 0.3, dd = d - dl; if (dd < 0) continue;
    X.fillStyle = `rgba(118,98,76,${1 - dd / 1.3})`; ell(sx + (rnd(k) - 0.5) * 30 * dd, y + (10 + 70 * rnd(k * 1.7)) * s + 520 * dd * dd, 3 + 3 * rnd(k * 2), 2.5 + 2.5 * rnd(k * 5), dd * 5); X.fill(); }
}
// pale breath curling from her mouth round his head to his ear
function c3k_breath(t, mouth, k) {
  const T = c3k_T(); if (t < T.whole - 0.05 || !k) return;
  const [mx, my] = mouth, ex = k.head[0] + k.R * 0.7, ey = k.head[1] - 2;
  for (let i = 0; i < 4; i++) { const ph = ((t - T.whole) * 1.25 + i / 4) % 1, x = lerp(mx - 10, ex, ph), y = lerp(my + 6, ey, ph) - Math.sin(ph * Math.PI) * 30;
    X.save(); X.globalAlpha = Math.sin(ph * Math.PI) * 0.75; X.strokeStyle = '#ddd6c8'; X.lineWidth = 3; X.lineCap = 'round';
    X.beginPath(); X.arc(x, y, 7 + 6 * ph, Math.PI * (0.1 + ph), Math.PI * (1.4 + ph)); X.stroke(); X.restore(); }
}

// ---- the brothers and sisters ----
function c3k_handCopy(x, y, a, s, col, u, k) {                       // the open hand of c2_hundred.js (c2hh_handAt): palm, four spread fingers, thumb out
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
function c3k_handAt(x, y, a, s, col, u, k) { (typeof c2hh_handAt === 'function' ? c2hh_handAt : c3k_handCopy)(x, y, a, s, col, u, k); }
// a Hundred-Hander's arms folded as c3_ask leaves them (c3_ask's c3a_hhWrap, copied)
// fixC, 1 Dec: his arms folded as c2_deep draws them (no more rows stacked across his chest, which read as a mummy's wrappings):
// two thick bands in his own tint, each arm an outlined limb ending in the c2hh open hand. Upper band, a self-hug: elbows low in
// front, forearms crossed on the chest, open hands gripping the opposite shoulders. Lower band: elbows out at his sides, forearms
// crossed over his belly (his knees when crouching), open hands at the far hip. Behind him one more pair wraps round his back, the
// elbows standing out past his sides, so the many arms still read. f 0..1: the arms come out of the shoulders and wrap round him.
const c3k_dk = (c, u) => mixHex(c, '#000000', u), c3k_lt = (c, u) => mixHex(c, '#ffffff', u);
function c3k_limb(sx, sy, ex, ey, hx, hy, s, col, ol, k, fa, hand = true) {
  X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 38 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();      // one outline round the whole arm
  X.strokeStyle = col; X.lineWidth = 31 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke();
  X.lineWidth = 27 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke(); circ(ex, ey, 16 * s); X.fillStyle = col; X.fill();
  const nx = -(hy - ey), ny = hx - ex, nn = Math.hypot(nx, ny) || 1, o = 7 * s * (ny / nn < 0 ? 1 : -1);   // a light line along the upper edge of the forearm
  X.strokeStyle = c3k_lt(col, 0.16); X.lineWidth = 4.5 * s; X.beginPath(); X.moveTo(lerp(ex, hx, 0.2) + nx / nn * o, lerp(ey, hy, 0.2) + ny / nn * o); X.lineTo(lerp(ex, hx, 0.72) + nx / nn * o, lerp(ey, hy, 0.72) + ny / nn * o); X.stroke();
  if (hand) c3k_handAt(hx, hy, fa, s * 1.3, c3k_lt(col, 0.06), 0.45, k);
}
function c3k_hhWrap(t, i, x, shY, s, sk, f, layer) {
  if (f < 0.02) return;
  const tt = twos(t), ol = c3k_dk(sk, 0.58), b = k => Math.sin(tt * 1.6 + k + i) * 1.5 * s, g = ease(f), sq = ease((f - 0.6) / 0.4);
  const arm = (sx, sy, ex, ey, hx, hy, col, k, fa, hand) => c3k_limb(sx, sy, lerp(sx, ex, g), lerp(sy, ey, g), lerp(sx, hx, g), lerp(sy, hy, g), s, col, ol, k, fa, hand && g > 0.5);
  if (layer === 'back') {                                                                              // round his back: only the elbows show past his sides
    for (const k of [-1, 1]) arm(x + k * 50 * s, shY + 40 * s, x + k * 122 * s, shY + 92 * s + b(k + 4), x + k * 24 * s, shY + 128 * s, c3k_dk(sk, 0.16), k, 0, false);
    return;
  }
  for (const k of [-1, 1]) {                                                                           // the lower band (drawn first: its upper arms sit behind the self-hug's elbows)
    const sx = x + k * 62 * s, sy = shY + 52 * s, ex = x + k * (104 - 6 * sq) * s, ey = shY + 122 * s + b(k), hx = x - k * (60 - 5 * sq) * s, hy = shY + 166 * s + b(k);
    arm(sx, sy, ex, ey, hx, hy, c3k_dk(sk, 0.04), k, Math.atan2(hy - ey, hx - ex) + k * 0.55, true);
  }
  for (const k of [-1, 1]) {                                                                           // the self-hug
    const sx = x + k * 56 * s, sy = shY + 14 * s, ex = x + k * (26 - 4 * sq) * s, ey = shY + (104 - 4 * sq) * s + b(k + 2), hx = x - k * (52 - 4 * sq) * s, hy = shY + 8 * s + b(k + 2);
    arm(sx, sy, ex, ey, hx, hy, c3k_lt(sk, 0.05), k, -Math.PI / 2 - k * 0.5, true);                    // fingers up over the shoulder
  }
}
// how a brother or sister acts at t (from c3_ask's bowed silence: heads come up and turn after him; the faces follow the words)
function c3k_state(t, p, n) {
  const T = c3k_T(), [key, kind, i, x0, y0, s0, flip0] = p, [kx] = c3k_kpos(t), d = kind === 'D', tt = twos(t);
  let x = x0, y = y0, s = s0, walk = 0;
  if (key === 'hyperion') { x += -26 * ease((t - T.shove) / 0.16); y -= 6 * ease((t - T.shove) / 0.16); }                         // shrugged off: stumbles back
  if (key === 'coeus') { x += 50 * ease((t - T.settle) / 0.55); if (t > T.settle && t < T.settle + 0.52) walk = 1.6; }            // Kronos plants himself beside them: Coeus backs off a step
  if (key === 'crius') { x += 24 * ease((t - T.settle - 0.1) / 0.45); if (t > T.settle + 0.1 && t < T.settle + 0.52) walk = 1.4; }
  if (key === 'oceanus') x += 10 * ease((t - T.lean0 - 0.2) / 0.35);                                                            // her face comes down over him: he shrinks back
  if (key === 'rhea') { const u = ease((t - T.rhea0) / (T.rhea1 - T.rhea0)); x -= 50 * u; y += 6 * u; if (t > T.rhea0 && t < T.rhea1 - 0.05) walk = 2.1; }   // Rhea steps out of the huddle
  const near = key === 'hyperion' || key === 'iapetus', delay = near ? 0 : 0.12 + Math.min(1.1, Math.abs(x0 - 778) * 0.0011) + (d ? 0.3 : 0);
  const up = ease((t - T.shove + 0.1 - delay) / 0.35);                                                           // heads come up and turn after him
  const toK = kx < x;
  // as c3_ask leaves them: sons bowed (eyes half, frowning, worried); daughters looking down-left, worried
  let flip = flip0, tilt = d ? -0.1 : kind === 'H' ? 0.24 : 0.34, lookUp = d ? -0.1 : -1, look = d ? -0.4 : 0, lookY = 0.95, eyes = d ? 'open' : 'half';
  let brow = c3k_brow('worry', 1.3, flip0), mouth = 'frown', lean = 0, blink, L = 'rest', R = 'rest', shakeX = 0;
  if (up > 0) { flip = up > 0.5 ? toK : flip0; tilt = lerp(tilt, d ? -0.06 : kind === 'H' ? 0.12 : 0.02, up); lookUp = lerp(lookUp, kind === 'H' ? -0.3 : kind === 'C' ? -0.1 : 0.05, up);
    look = lerp(look, 0, up); lookY = lerp(0.95, kind === 'C' ? 0.2 : 0.95, up); if (up > 0.3) { eyes = t < T.shove + 0.6 + delay ? 'big' : 'open'; mouth = 'flat'; } brow = c3k_brow('worry', lerp(1.3, 0.9, up), flip); }   // shocked: eyes after him
  if (t > T.look + 0.2 && n % 3 === 0 && !d) { lookUp = kind === 'H' ? 0.3 : 0.5; tilt = -0.06; }                      // some glance up at her as he looks up
  if (t > T.speak + 0.1 + (n % 4) * 0.14 && n % 3 !== 0 && !d) { lookUp = kind === 'H' ? 0.3 : 0.5; tilt = -0.06; }   // "to speak": the rest look up at her one by one, waiting for her answer
  if (key === 'coeus' && t > T.settle - 0.05 && t < T.settle + 0.7) { eyes = 'big'; mouth = 'O'; brow = c3k_brow('worry', 1.3, flip); }
  // murmur on "the wily Kronos"
  if (['oceanus', 'coeus', 'crius', 'iapetus', 'steropes', 'hyperion'].includes(key) && t > T.mur && t < T.mur + 0.75 && Math.sin(tt * 9 + n * 1.7) > 0.2) mouth = 'O';
  if (key === 'hyperion') {                                                                                      // afraid for him, then annoyed: a hand on his shoulder, shrugged off, a shove back, glares after him
    flip = false;
    if (t > T.grab0) { brow = c3k_brow('worry', 1.2, flip); eyes = 'open'; lookUp = 0.05; tilt = 0.05; }
    if (t > T.shove && t < T.shove + 0.3) eyes = 'big';
    if (t > T.hmph - 0.02 && t < T.hmph + 0.32) mouth = 'O';
    if (t > T.shove + 0.3) { brow = c3k_brow('frown', t > T.glance0 ? 1.4 : 1.1, flip); eyes = t > T.shoveBack + 0.4 ? 'half' : 'open'; mouth = 'frown'; tilt = t > T.glance0 && t < T.glance1 + 0.3 ? 0.1 : 0.04; }
    lean = -0.14 * c3k_bump(t, T.shove, 0.4) + 0.08 * c3k_bump(t, T.shoveBack, 0.5);
    const [kx2, ky2, ks2] = c3k_kpos(t), grab = c3k_armTo(x, y, s, 1, kx2 - 52 * ks2, ky2 - 268 * ks2);        // his hand on Kronos's shoulder
    R = poseAt(t, [[0, 'rest'], [T.grab0, 'rest'], [T.grab0 + 0.22, grab], [T.shove + 0.02, 'rest'], [T.shoveBack, [1.0, -0.08]], [T.shoveBack + 0.3, 'rest']], 0.14);
    if (t > T.grab0 + 0.22 && t < T.shove) R = grab;
  }
  if (key === 'iapetus') { if (t > T.bump2 - 0.1 && t < T.bump2 + 0.45) { eyes = 'big'; mouth = 'O'; } lean = -0.1 * c3k_bump(t, T.bump2 - 0.1, 0.45); }   // Kronos brushes past in front of him: he sways back
  // "Our father means nothing to me": they lean back from him, glance at each other, a sharp breath (Iapetus)
  const rc = ease((t - T.react) / 0.2) * (1 - ease((t - T.react - 1.0) / 0.5));
  if (rc > 0 && !d) { lean += (x < kx ? -0.07 : 0.07) * rc; if (t < T.react + 0.6) eyes = 'big';
    const pal = { oceanus: false, coeus: true, iapetus: true, hyperion: false, crius: true, steropes: false, arges: true };   // who glances at whom
    if (key in pal && t > T.react + 0.1 && t < T.react + 0.75) flip = pal[key];
    if (key === 'iapetus' && t > T.react + 0.02 && t < T.react + 0.4) mouth = 'O';
    if (kind === 'H') shakeX = Math.sin(tt * 61 + n) * 2.5 * c3k_bump(t, T.react, 0.5); }
  // the face bends out of the wall: the nearest lean away and look up at it; on the catch, eyes go wide at the blade
  const fl = ease((t - T.lean0 - 0.25) / 0.3);
  if (fl > 0 && !d) { if (['oceanus', 'coeus', 'crius'].includes(key)) { lean += 0.09 * fl; if (t < T.lean0 + 0.9) eyes = 'big'; } lookUp = lerp(lookUp, 0.7, fl); tilt = lerp(tilt, -0.12, fl); }
  if (t > T.catch && t < T.catch + 0.5 && !d) { eyes = 'big'; if (key === 'oceanus') mouth = 'O'; }
  // the daughters: worried, together; Theia's hand on Rhea's shoulder until Rhea steps out; Tethys's hand at her mouth
  if (d) { brow = c3k_brow('worry', 1.3, flip); if (up > 0.5) { lookUp = 0.1; tilt = -0.08; } if (key === 'tethys') R = 'chin'; }
  if (key === 'rhea') { L = 'fist'; R = t > T.rhea0 ? poseAt(t, [[T.rhea0, 'fist'], [T.rhea0 + 0.2, 'chin']], 0.3) : 'fist'; blink = t > T.rhea0 && t < T.rhea1 + 0.8 ? false : undefined; eyes = t > T.rhea0 && t < T.rhea1 + 0.4 ? 'big' : eyes; }
  const dim = d ? 0.24 : kind === 'H' ? 0.22 : 0.14;
  return { x, y, s, flip, tilt, lookUp, look, lookY, eyes, brow, mouth, lean, blink, dim, walk, up, L, R, shakeX };
}
function c3k_person(t, p, n) {
  const T = c3k_T(), st = c3k_state(t, p, n), [key, kind, i] = p;
  let L = st.L, R = st.R;
  if (key === 'theia') {                                                                                         // her hand on Rhea's shoulder; it slips off as Rhea steps out and stays reaching after her
    const rp = c3k_state(t, C3K_PEOPLE[C3K_N.rhea], C3K_N.rhea), on = c3k_armTo(st.x, st.y, st.s, 1, rp.x - 44 * rp.s, rp.y - 270 * rp.s + Math.max(0, Math.sin(twos(t) * 5)) * 3);
    R = t < T.rhea0 + 0.1 ? on : c3k_mix(on, [0.75, -0.15], ease((t - T.rhea0 - 0.1) / 0.3)); }
  const base = { t, x: st.x + st.shakeX, y: st.y, s: st.s, flip: st.flip, dim: st.dim, tilt: st.tilt, lookUp: st.lookUp, look: st.look, eyes: st.eyes, brow: st.brow, mouth: st.mouth, blink: st.blink, walk: st.walk, L, R };
  return c3k_tilted(st.x, st.y, st.lean, () => {
    if (kind === 'T' || kind === 'D') return TITAN(i, base);
    if (kind === 'C') { const [kx] = c3k_kpos(t); return CYCLOPS(i, { ...base, look: clamp((kx - st.x) / 200, -1, 1) * (st.flip ? -1 : 1) * st.up, lookY: st.lookY }); }
    // Hundred-Hander: the body with its crowd of heads (cast.js), every arm folded round himself in c2_deep's two bands
    const s = st.s, br = Math.sin(twos(t) * 2.4 + 70 + i) * 3 * s, shY = st.y - 290 * s + br * 0.5, sk = mixHex(C3K_HSKIN[i], '#0b0b14', st.dim);
    X.save(); X.translate(st.shakeX, 0); c3k_hhWrap(t, i, st.x, shY, s, sk, 1, 'back'); X.restore();
    const g = HUNDRED(i, { ...base, arms: 0, L: [0, 0.55], R: [0, 0.55] });                            // his own two arms hang under the bands
    X.save(); X.translate(st.shakeX, 0); c3k_hhWrap(t, i, st.x, shY, s, sk, 1, 'front'); X.restore();
    return g;
  });
}

// ---- Kronos ----
function c3k_kstate(t) {
  const T = c3k_T(), [x, y, s] = c3k_kpos(t);
  // as c3_ask leaves him: eyes open, lifted to the blade, a hard frown
  let flip = false, tilt = -0.22, lookUp = 0.95, look = 0.25, eyes = 'open', brow = c3k_brow('frown', 0.85, false), mouth = 'frown', blink = false, lean = 0;
  if (t > T.walk0 - 0.05) { const u = ease((t - T.walk0 + 0.05) / 0.2); tilt = lerp(-0.22, 0.1, u); lookUp = lerp(0.95, 0, u); look = 0; eyes = u > 0.5 ? 'half' : 'open'; brow = c3k_brow('frown', 0.95, false); }   // head down, shouldering through
  if (t > T.shove - 0.05 && t < T.shove + 0.35) lean = -0.12 * c3k_bump(t, T.shove - 0.05, 0.4);                            // a shrug of the shoulder: Hyperion's hand knocked off
  if (t > T.p1 && t < T.walk1) lean = 0.05;                                                                                 // leaning into the walk
  if (t > T.glance0 && t < T.glance1) { flip = true; eyes = 'half'; brow = c3k_brow('frown', 0.7, true); tilt = 0.02; lookUp = 0.1; }   // a sly look back at Hyperion
  if (t > T.look) { const u = ease((t - T.look) / 0.3); tilt = lerp(0.1, -0.3, u); lookUp = 1; eyes = 'open'; brow = c3k_brow('frown', 1.0, false); }   // looks up at his mother
  if (t > T.fist) { eyes = 'half'; brow = c3k_brow('frown', 1.25, false); }                                                 // cold
  if (t > T.speak) { tilt = lerp(-0.3, -0.36, ease((t - T.speak) / 0.3)); mouth = 'flat'; }                                 // "to speak": chin up, jaw set
  if (t > T.chin) tilt = lerp(-0.36, -0.42, ease((t - T.chin) / 0.3));                                                     // chin up
  if (t > T.reach) { const u = ease((t - T.reach) / 0.3); tilt = lerp(-0.42, -0.3, u); lookUp = 1; eyes = 'open'; }          // hands up for the blade, eyes on it
  if (t > T.catch) { const u = ease((t - T.swing0) / 0.35); tilt = lerp(-0.3, 0.06, u); lookUp = lerp(1, -0.4, u); eyes = u > 0.5 ? 'half' : 'open'; brow = c3k_brow('frown', 1.2, false); }   // eyes down to the blade in his fists
  if (t > T.lean0 + 0.3) { const u = ease((t - T.lean0 - 0.3) / 0.3); lookUp = lerp(-0.4, 0.4, u); tilt = lerp(0.06, -0.05, u); flip = false; }   // her face comes down beside him
  if (t > T.ear) { const u = ease((t - T.ear) / 0.3); tilt = lerp(-0.05, 0.2, u) - 0.05 * c3k_bump(t, T.nod2, 0.4); lookUp = lerp(0.4, -0.3, u); eyes = 'half'; brow = c3k_brow('frown', 1.4, false); }   // turns his ear to her, listening; a slow nod
  // arms
  const sk = c3k_sk(t), h2 = c3k_hand2({ ...C3K_CATCH, s: C3K_SKS });
  let L = poseAt(t, [[0, 'rest'], [T.shove - 0.06, 'rest'], [T.shove + 0.06, [0.34, 0.74]], [T.p1 + 0.3, 'rest'], [T.fist, [0.16, 0.92]]], 0.16);   // the shrug: his elbow knocks the hand off
  let R = poseAt(t, [[0, 'rest'], [T.fist, [0.16, 0.92]]], 0.25);
  if (t > T.reach) { const u = ease((t - T.reach) / 0.35), cR = c3k_armTo(x, y, s, 1, C3K_CATCH.x, C3K_CATCH.y), cL = c3k_armTo(x, y, s, -1, h2[0], h2[1] + 4);
    if (t > T.catch - 0.02) { const g2 = c3k_hand2(sk); R = c3k_armTo(x, y, s, 1, sk.x, sk.y); L = c3k_armTo(x, y, s, -1, g2[0], g2[1]); }
    else { R = c3k_mix(poseOf(R), cR, u); L = c3k_mix(poseOf(L), cL, u); } }
  const tremble = t > T.fist && t < T.fist + 0.5 ? Math.sin(twos(t) * 60) * 1.6 : 0;
  return { x, y, s, flip, tilt, lookUp, look, eyes, brow, mouth, blink, lean, L, R, tremble, walking: c3k_walking(t), talk: t > T.will - 0.1 && t < T.gaia ? 'KRONOS' : undefined, dim: 0.1 };
}
function c3k_kronos(t) {
  const T = c3k_T(), k = c3k_kstate(t);
  const g = c3k_tilted(k.x, k.y, k.lean, () => KRONOS({ t, x: k.x + k.tremble, y: k.y, s: k.s, flip: k.flip, dim: k.dim, walk: k.walking ? 2.2 : 0, L: k.L, R: k.R, tilt: k.tilt,
    lookUp: k.lookUp, look: k.look, eyes: k.eyes, mouth: k.mouth, brow: k.brow, blink: k.blink, talk: k.talk }));
  const tone = mixHex(C3K_KSKIN, '#0b0b14', k.dim);
  if (t > T.fist && t < T.reach) for (const [hx, hy] of g.hands) line(hx - 9 * k.s, hy - 3, hx + 9 * k.s, hy - 3, 2, shade(tone, 0.45));   // knuckles: clenched fists
  const sk = c3k_sk(t);
  if (sk.held !== 'gaia') {                                                                                     // the sickle falling, then in his fists
    const gl = c3k_glint(t);
    g.blade = c3k_sickleAt(t, sk.x, sk.y, sk.rot, sk.s, sk.held === 'kronos' ? gl : 0.3);
    if (sk.held === 'kronos') { const c = ease((t - T.catch) / 0.1), h2 = c3k_hand2(sk);
      for (const [hx, hy] of [[sk.x, sk.y], h2]) { circ(hx, hy, 17 * k.s * (1 + 0.1 * c)); X.fillStyle = tone; X.fill(); X.lineWidth = 2.5; X.strokeStyle = shade(tone, 0.55); X.stroke();
        line(hx - 10 * k.s, hy - 3, hx + 9 * k.s, hy - 3, 2, shade(tone, 0.45), c); } }
  }
  g.st = k; return g;
}
// his eyes redrawn for the close-up: whites, the pupils pressed up toward his mother, hard upper lids (cold)
function c3k_kEyes(t, k) {
  const T = c3k_T(), s = k.s, f = 1, br = Math.sin(twos(t) * 2.4 + 11) * 3 * s, shY = k.y - 290 * s + br * 0.5, hx = k.x + k.tremble, hy = shY - 72 * s + br, sk = mixHex(C3K_KSKIN, '#0b0b14', k.dim);
  const hard = clamp(0.6 + 0.4 * ease((t - T.father) / 0.25)), up = k.lookUp;
  X.save(); X.translate(k.x, k.y); X.rotate(k.lean); X.translate(-k.x, -k.y); X.translate(hx, shY - 20 * s); X.rotate(k.tilt * f); X.translate(-hx, -(shY - 20 * s));
  for (const kk of [-1, 1]) { const ex = hx + f * 10 * s + kk * 20 * s + f * 3 * s, ey = hy + 2 * s;
    ell(ex, ey - up * 5 * s, 9.5 * s, 10 * s); X.fillStyle = sk; X.fill();                                         // cover the cast's eye
    ell(ex, ey, 8 * s, 5.6 * s); X.fillStyle = '#ece4d4'; X.fill();
    circ(ex + f * 1.4 * s, ey - 2.4 * s * up, 3.3 * s); X.fillStyle = DARK; X.fill(); circ(ex + f * 0.4 * s, ey - 2.4 * s * up - 1.2 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill();
    P([[ex - 9 * s, ey - 7 * s], [ex + 9 * s, ey - 7 * s], [ex + 9 * s, ey - 4.2 * s - (kk < 0 ? 1.6 : 0) * hard * s], [ex - 9 * s, ey - 4.2 * s - (kk > 0 ? 1.6 : 0) * hard * s]]); X.fillStyle = sk; X.fill();   // the hard upper lid, lower toward the nose
    line(ex - 8.5 * s, ey - 4.2 * s - (kk > 0 ? 1.6 : 0) * hard * s, ex + 8.5 * s, ey - 4.2 * s - (kk < 0 ? 1.6 : 0) * hard * s, 2.4 * s, DARK); }
  X.restore();
}
// over his shoulder: the back of his head and shoulder big in the near foreground (screen px), black hair, ears, the fist that rises
function c3k_back(t, u) {
  const T = c3k_T(); if (u <= 0) return; screen();
  const dy = (1 - easeOut(u)) * 420, mo = mouthOf('KRONOS', t), nod = 26 * c3k_bump(t, T.nod, 0.42), bob = mo * 5 + Math.sin(twos(t) * 2.4) * 3;
  const hx = 360, hy = 1070 + dy + nod + bob, R = 270, hair = '#141218', skin = mixHex(C3K_KSKIN, '#0b0b14', 0.45), robe = mixHex('#4a5060', '#0b0b14', 0.45);
  X.save(); X.lineJoin = 'round';
  rr(-300, hy + 110, 1100, 600, 260); X.fillStyle = robe; X.fill(); X.lineWidth = 6; X.strokeStyle = shade(robe, 0.55); X.stroke();   // his shoulder and back
  rr(hx - 90, hy + 20, 180, 200, 40); X.fillStyle = skin; X.fill();                                             // the neck
  for (const k of [-1, 1]) { ell(hx + k * R * 0.98, hy + 30, 40, 62, k * 0.2); X.fillStyle = skin; X.fill(); X.lineWidth = 4; X.strokeStyle = shade(skin, 0.6); X.stroke(); }   // ears
  circ(hx, hy, R); X.fillStyle = hair; X.fill();                                                                // the back of his head, black hair
  X.strokeStyle = 'rgba(70,74,92,.5)'; X.lineWidth = 5; X.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const a = -2.5 + i * 0.26; X.beginPath(); X.moveTo(hx + Math.cos(a) * R * 0.2, hy + Math.sin(a) * R * 0.2 - 30); X.quadraticCurveTo(hx + Math.cos(a) * R * 0.6, hy + Math.sin(a) * R * 0.55, hx + Math.cos(a) * R * 0.92, hy + Math.sin(a) * R * 0.9); X.stroke(); }   // strands from the crown
  const g = X.createRadialGradient(hx + 140, hy - 190, 10, hx + 140, hy - 190, 300); g.addColorStop(0, `rgba(190,205,225,${0.22 * (0.8 + 0.6 * (c3k_glint(t) - 0.25))})`); g.addColorStop(1, 'rgba(190,205,225,0)'); X.fillStyle = g; circ(hx, hy, R); X.fill();   // the blade's light on his hair
  // his right fist rises into the frame on "He was the one", shakes on "started this"
  const fu = ease((t - T.fistUp) / 0.3), sh = c3k_bump(t, T.nod, 0.35) * Math.sin(twos(t) * 40) * 6;
  if (fu > 0) { const fx = 900 + sh, fy = lerp(1300, 915, fu) + dy; X.save(); X.translate(fx, fy); X.scale(1.45, 1.45); X.translate(-fx, -fy);   // the back of his clenched fist, held up toward her
    line(fx + 30, fy + 70, fx + 110, fy + 360, 120, shade(robe, 1.08));                                           // the sleeve
    rr(fx - 78, fy - 58, 156, 122, 40); X.fillStyle = skin; X.fill(); X.lineWidth = 6; X.strokeStyle = shade(skin, 0.5); X.stroke();
    for (let kk = 0; kk < 4; kk++) { circ(fx - 54 + kk * 36, fy - 52, 20); X.fillStyle = shade(skin, 1.06); X.fill(); X.lineWidth = 5; X.stroke(); }   // the knuckles
    for (let kk = 0; kk < 3; kk++) line(fx - 36 + kk * 36, fy - 40, fx - 36 + kk * 36, fy + 4, 4, shade(skin, 0.5));   // the fingers' lines
    rr(fx - 92, fy - 8, 70, 38, 18); X.fillStyle = shade(skin, 0.95); X.fill(); X.lineWidth = 5; X.stroke(); X.restore(); }   // the thumb wrapped over
  X.restore();
}

// the world at t: the deep, her face and arm, everyone, the light. o.noK: Kronos is behind the camera (over his shoulder)
function c3k_place(t, o = {}) {
  const T = c3k_T(), G = c3k_gaia(t), out = { G };
  PLACES.deep(t, { gaiaA: 0, gaiaPush: 0.88, light: 0, glowSeam: G.seam, sides: 1, pool: C3K_POOL,
    back: () => {
      c3k_hollow(t);
      if (c3k_facePos(t).u <= 0) out.face = c3k_face(t);
      c3k_grit(t, T.grit);
      c3k_beam(t);
      out.arm = c3k_arm(t);
    },
    cast: () => {
      const list = [];
      C3K_PEOPLE.forEach((p, n) => { const st = c3k_state(t, p, n); list.push([st.y, () => { out[p[0]] = c3k_person(t, p, n); }]); });
      if (c3k_facePos(t).u > 0) list.push([1008, () => { c3k_neck(t); out.face = c3k_face(t); }]);
      if (!o.noK) list.push([c3k_kpos(t)[1] + 0.5, () => { out.k = c3k_kronos(t); if (o.kEyes) c3k_kEyes(t, out.k.st); }]);
      list.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
      if (out.k && out.hyperion && t > T.grab0 + 0.17 && t < T.shove + 0.02) {                                // Hyperion's hand on his shoulder (his arm is behind Kronos)
        const [hx, hy] = out.hyperion.hands[1], s = 0.5, sk = mixHex('#e0b48c', '#0b0b14', 0.14), sl = shade(mixHex('#c89a3a', '#0b0b14', 0.14), 0.9);
        line(hx - 26 * s, hy + 6 * s, hx - 4 * s, hy, 24 * s, sl);
        circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
        for (let f = 0; f < 3; f++) line(hx + (2 + f * 5) * s, hy - 6 * s, hx + (4 + f * 5) * s, hy + 9 * s, 2 * s, shade(sk, 0.6));   // fingers gripping
      }
      const sk = c3k_sk(t);
      if (o.noK && sk.held !== 'gaia') c3k_sickleAt(t, sk.x, sk.y, sk.rot, sk.s, 0.3);
      const bl = out.arm.blade || (out.k && out.k.blade) || [sk.x - 80, sk.y - 40];
      c3k_light(t, bl[0], bl[1] + 220, 620, 0.16);                                                           // the blade's light flickers over every face
      if (out.face && out.k) c3k_breath(t, out.face.mouth, out.k);
    } });
  return out;
}

// the look's speech bubble (bubbleCue, same box and type), its box placed beside a close-up face instead of above it (above, it
// would sit on his hair); the tail still stops at the mouth. right = the box's right edge, cy = its middle (screen)
function c3k_bubble(t, t0, tEnd, mx, my, text, right, cy) {
  screen(); const w = Math.min(txtW(text, PL.hand, 54) + 128, 1200), h = 120, x = clamp(right - w, SAFE_X, 1920 - SAFE_X - w), y = clamp(cy - h / 2, SAFE_Y, 1080 - SAFE_Y - h);
  cueIn(t, t0, tEnd, mx, my, () => {
    const b0 = y + h * 0.3, b1 = y + h * 0.7, ex = x + w - 30;                                                    // the tail leaves the box's right end
    P([[ex, b0], [mx - 8, my], [ex, b1]]); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 5; X.strokeStyle = PL.edge; X.stroke();
    rr(x, y, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[ex - 2, b0 + 4], [ex - 2, b1 - 4]], false); X.lineWidth = 9; X.strokeStyle = '#fff'; X.stroke();
    TYPE = { t, t0: t0 + 0.17, cps: 28 }; txt(text, x + w / 2, y + 79, PL.hand, 54, PL.ink, 'center'); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c3k_f = (z, x, y) => [z, x / 1920, y / 1080];
const c3k_k = (t, f) => [t, ...f];
const C3K_F = {
  steps0: c3k_f(1.05, 960, 596), steps1: c3k_f(1.55, 725, 731),                       // c3_ask's last framing exactly (no cut felt); in on the left group as he goes
  steps2: c3k_f(1.62, 1334, 746), steps3: c3k_f(1.66, 1320, 745),                     // panned with him: under the blade before her, the right group, Rhea stepping out
  close0: c3k_f(4.38, 956, 800), close1: c3k_f(4.5, 956, 798),                         // close: his face looking up at the right, Iapetus and Oceanus whole behind him (Hyperion and Coeus just out), room for the bubble
  ots0: c3k_f(2.1, 985, 368), ots1: c3k_f(2.2, 982, 370),                            // over his shoulder: her face looking down at him
  glad0: c3k_f(3.2, 960, 392), glad1: c3k_f(3.3, 960, 398), glad2: c3k_f(3.3, 964, 412),    // close (tighter than over his shoulder): brows to chin, the blade's glow at the bottom
  hand0: c3k_f(2.64, 1105, 795), hand1: c3k_f(2.76, 1089, 804),                       // medium: him, the fist, then her face at his ear
};

// ---------- 4. views ----------
VIEW('c3_kronos.kronos_steps', (t, V) => {
  const T = c3k_T(), F = C3K_F, hh = handheld(t, 1.4 * ease((t - T.walk0) / 0.5), 2);
  camPath(t, [c3k_k(V.t, F.steps0), c3k_k(T.walk0, F.steps0), c3k_k(T.p1, F.steps1), c3k_k(T.walk1, F.steps2), c3k_k(V.t1, F.steps3)], hh[0], hh[1]);
  c3k_place(t);
});
VIEW('c3_kronos.kr_close', (t, V) => {                                       // + beat ots_gaia ("Our father means nothing to me"): a whip up over his shoulder
  const T = c3k_T(), F = C3K_F, wu = clamp((t - T.whip0) / (T.whip1 - T.whip0)), hh = t > T.whip1 ? handheld(t, 1.2, 5) : [0, 0];
  camPath(t, [c3k_k(V.t, F.close0), c3k_k(T.whip0, F.close1), c3k_k(T.whip1, F.ots0), c3k_k(V.t1, F.ots1)], hh[0], hh[1]);
  const blur = wu > 0 && wu < 1 ? 16 * Math.sin(wu * Math.PI) : 0;
  if (blur > 0) X.filter = `blur(${blur}px)`;
  const w = c3k_place(t, { noK: wu > 0.55, kEyes: true });
  c3k_back(t, clamp((wu - 0.45) / 0.55));
  X.filter = 'none';
  if (w.k) { screen(); const [mx, my] = w2s(w.k.mouth[0], w.k.mouth[1]), [hx] = w2s(w.k.head[0], w.k.head[1]), R = w.k.R * CAM.z;
    c3k_bubble(t, T.bub, T.bubEnd, mx, my, 'I will do it, Mother.', hx - R * 1.25, my - 40); }
});
VIEW('c3_kronos.gaia_glad', (t, V) => {
  const T = c3k_T(), F = C3K_F;
  camPath(t, [c3k_k(V.t, F.glad0), c3k_k(T.lower0, F.glad1), c3k_k(V.t1, F.glad2)]);
  c3k_place(t);
});
VIEW('c3_kronos.handoff', (t, V) => {
  const T = c3k_T(), F = C3K_F, [sx, sy] = shake(t - T.catch, 4);
  camPath(t, [c3k_k(V.t, F.hand0), c3k_k(V.t1, F.hand1)], sx, sy);
  c3k_place(t);
});

SHOT('c3_kronos', {
  plan(S) {
    const T = c3k_T();
    for (const u of [T.walk0 + 0.12, T.walk0 + 0.42]) sfx(u, 'footstep-stone', 0.45);                     // his steps as he squeezes between them
    sfx(T.shove, 'cloth-knot-tug', 0.8); sfx(T.bump2, 'cloth-knot-tug', 0.55);                             // shoulders bumping: Hyperion, then Iapetus
    sfx(T.hmph, 'vox-hmph', 0.5);                                                                          // Hyperion's annoyed grunt (his mouth open)
    for (let u = T.p1 + 0.3; u < T.walk1 - 0.2; u += 0.46) sfx(u, 'footstep-stone', 0.4);                  // out into the gap
    sfx(T.mur, 'vox-hmm', 0.3);                                                                            // the brothers murmur (mouths moving)
    sfx(T.make0, 'stone-holds', 0.35);                                                                     // her stone arm draws the blade back over him
    sfx(T.walk1 - 0.04, 'footstep-stone', 0.75);                                                           // he plants his feet under the blade
    sfx(T.settle + 0.2, 'footstep-stone-b', 0.3);                                                          // Coeus backs off a step (on screen)
    sfx(T.rhea0 + 0.05, 'robes-rustle', 1.0);                                                              // Rhea steps out of the huddle
    sfx(T.fist, 'hilt-grip', 0.8);                                                                         // knuckles tighten on "courage"
    sfx(T.bub + 0.02, 'pop-explainer', 0.28); typeTicks('I will do it, Mother.', T.bub + 0.19, 28, 0.2);
    sfx(T.react + 0.04, 'gasp-male', 0.35);                                                                // the brothers' sharp breath (Iapetus's mouth)
    sfx(T.fistUp + 0.05, 'cloth-knot-tug', 0.4);                                                           // his fist comes up
    // the stone face eases; grit crumbles
    sfx(T.lower0, 'stone-holds', 0.55);                                                                    // the stone arm comes down
    sfx(T.catch, 'sword-draw', 0.5); sfx(T.catch + 0.01, 'hilt-grip', 0.85);                               // the blade rings into his fists
    sfx(T.catch + 0.06, 'gasp-male', 0.22);                                                                // Oceanus's breath catches (his mouth)
    // the fist sinks into the wall
    sfx(T.lean0, 'stone-whisper', 0.5); // her face bends out of the rock
    sfx(T.whole - 0.04, 'stone-whisper', 1.0);                                                             // her deep stone whisper
  },
  amb: [{ name: 'suspense-ambience', gain: 0.12 }, { name: 'bed-cave-drips', gain: 0.9 }, { name: 'metal-glow-hum', gain: 0.06 }],   // c3_ask's bed, carried on
});
