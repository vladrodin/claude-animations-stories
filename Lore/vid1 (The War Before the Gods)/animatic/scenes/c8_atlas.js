// c8_atlas (world_edge), script v2.1: "Zeus gave a different fate to his cousin Atlas, the son of the Titan Iapetus. At the edge of
// the earth, Atlas was made to hold up the wide sky. Hesiod never explains why he was chosen for it. His brother Menoetius fared worse.
// For his pride, Zeus struck him with a thunderbolt and sent him down into the dark. Near Atlas, Night and Day still passed at the door
// of their house, as they had at the beginning. Night's children, Sleep and Death, lived nearby. Sleep moved gently over the earth and
// was kind to humans. Death had a heart of iron. Whoever he caught, he never let go."
// Round 2 (30 Nov), rebuilt on the v2.1 block after the owner's Gate 1 notes (fill the frame, faces on every word, reactions, sounds).
// Staging: the rim of the world at dusk (world_edge): Atlas (2.2x a Titan, s 1.05) at ATLAS_SPOT, knees bent in a braced stance, the
// starry vault resting on his head and palms (contact, no gap); the house of Night at NIGHT_DOOR; clouds drift below the rim, dust blows
// off it, stars turn slowly inside the vault, cloud wisps drift round his knees. LORE: nobody orders or punishes Atlas on screen.
// Views: edge (wide; his eyes go up on "Zeus", the sky sags on "different fate", push in + tag ATLAS on "Atlas", a breath and a re-grip on
// "son of the Titan Iapetus") | wide_edge (the flat earth seen from far off, the dome of the sky coming down onto one tiny figure at
// its rim; on "Atlas was" the camera dives into him; + beat strain: low on his legs, the knees bend on "made to hold up", tilt up to his
// strained face and palms on "the wide sky") | face (close-up, stone tag HESIOD, THEOGONY; brow down on "never explains", a slow blink
// on "why", eyes up to the weight on "chosen") | menoetius (a crag across the gulf from Atlas; tag; Atlas's eyes slide to him; storm
// clouds gather on "worse", he glances up unimpressed; arms fold and chin lifts on "For his pride", push in) | bolt (silhouettes on a
// white flash: Zeus's gold bolt strikes from the sky on "struck"; the crag cracks on "thunderbolt"; the tip breaks and he drops into the
// dark on "sent him down"; dusk returns, Atlas opens his eyes) | pass (Night out of her doorway, Day in from the left past Atlas's
// feet; they nod as they pass on "passed"; Day onto the bronze threshold on "door" and into the dark; dusk turns to night) | light
// (close-up: the gold light leaves his face, blue comes; eyes shut on "had", a long sigh on "beginning", eyes open, he holds on;
// + beat twins: across to the doorway: Sleep and Death step out, tags; Sleep turns to his brother, Death does not) | sleep (a night
// village; Sleep opens his hands on "moved gently", the lamps go out one by one, a child pulls up her blanket on a roof, a shepherd
// yawns on "kind" and lies down by his flock) | death (close-up, still as metal, no blink, a cold glint on "heart of iron"; + beat grip:
// down to his hand rising open on "Whoever he caught", closing slowly into a fist on "never let go").
// Layout (copy of c4_first): 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, SHOT. Prefix c8t_.

// ---------- 1. word times (never typed by hand) ----------
let c8t_t = null;
function c8t_T() {
  if (c8t_t) return c8t_t;
  const sh = TL.shots.find(s => s.id === 'c8_atlas'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, zeus: w('Zeus gave'), diff: w('different fate'), atlas: w('Atlas the son'), son: w('son of the Titan'), iap: w('Iapetus'),
    edge: w('edge of the earth'), atlas2: w('Atlas was made'), made: w('made to hold'), hold: w('hold up'), wide: w('wide sky'),
    hesiod: w('Hesiod never'), never: w('never explains'), why: w('why he was'), chosen: w('chosen for'),
    his: w('His brother'), men: w('Menoetius fared'), worse: w('fared worse'), pride: w('pride Zeus'), struck: w('struck him'), bolt: w('thunderbolt'),
    sent: w('sent him down'), down: w('down into'), dark: w('dark Near'), near: w('Near Atlas'), nd: w('Night and Day still'), passed: w('passed at the door'),
    door: w('door of their'), house: w('their house'), had: w('had at the'), begin: w('beginning'),
    kids: w("Night's children"), sleepw: w('Sleep and Death lived'), deathw: w('Death lived'), lived: w('lived nearby'),
    moved: w('Sleep moved'), gently: w('gently over'), earth: w('the earth and'), kind: w('kind to humans'), humans: w('humans Death'),
    heart: w('heart of iron'), iron: w('iron Whoever'), whoever: w('Whoever he caught'), caught: w('caught he never'), letgo: w('never let go') };
  for (const n of ['edge', 'wide_edge', 'face', 'menoetius', 'bolt', 'pass', 'light', 'sleep', 'death']) T['v_' + n] = view(n);
  T.b_strain = T.v_wide_edge.beats.find(b => b.v === 'strain').t; T.b_twins = T.v_light.beats.find(b => b.v === 'twins').t; T.b_grip = T.v_death.beats.find(b => b.v === 'grip').t;
  // edge: eyes up to the sky on "Zeus"; the sky sags on "different fate"; tag on "Atlas"; a breath on "son", a re-grip on "Iapetus"
  T.upZ = T.zeus + 0.08; T.downZ = T.diff + 0.5; T.dip1 = T.diff + 0.05; T.tagA = T.atlas + 0.06; T.tagAEnd = T.v_edge.t1 - 0.28;
  T.exhale = T.son + 0.05; T.regrip1 = T.iap + 0.1;
  // wide_edge: the dive into him on "Atlas was", the strain beat on "made to hold up the wide sky"
  T.dive0 = T.atlas2 - 0.02; T.bend = T.made + 0.06; T.squeeze = T.hold; T.breath = T.wide + 0.02; T.tilt0 = T.wide - 0.12; T.tilt1 = T.wide + 0.6;
  // face: the stone tag; brow down on "never explains"; a slow blink on "why"; eyes up to the weight on "chosen", then forward
  T.card0 = T.hesiod + 0.06; T.card1 = T.v_face.t1 - 0.22; T.browDown = T.never + 0.05; T.blink = T.why + 0.05; T.upC = T.chosen; T.backC = T.chosen + 0.75;
  // menoetius: Atlas's eyes slide to him on "Menoetius"; storm on "worse"; he glances up, then folds his arms and lifts his chin on "pride"
  T.slide = T.men + 0.02; T.tagM = T.men + 0.06; T.tagMEnd = T.v_menoetius.t1 - 0.25; T.storm = T.worse; T.glance = T.worse + 0.3; T.fold = T.pride;
  // bolt: the strike on "struck", a second flicker and the crack on "thunderbolt", the break and the drop on "sent him down"; dusk again on "dark"
  T.hit = T.struck + 0.08; T.flick = T.bolt + 0.08; T.brk = T.sent + 0.06; T.dusk0 = T.down; T.dusk1 = T.dark + 0.35; T.aOpen = T.down + 0.32;
  // pass: Night out on "Near Atlas"; the nod on "passed"; Day onto the threshold on "door" and in on "house"
  T.out = T.near + 0.05; T.nod = T.passed - 0.05; T.thresh = T.door + 0.2; T.inDoor = T.house + 0.05;
  // light: night falls as Day goes in; eyes shut on "had", a sigh on "beginning", eyes open; the twins step out on "Night's children"
  T.lightGo = T.house; T.shut = T.had - 0.04; T.sigh = T.begin - 0.04; T.open = T.begin + 0.42; T.regrip2 = T.begin + 0.5;
  T.emerge = T.kids + 0.12; T.tagS = T.sleepw + 0.05; T.tagD = T.deathw + 0.02; T.tagEnd = T.v_sleep.t - 0.12; T.glanceS = T.sleepw + 0.12;
  // sleep: hands open on "moved gently"; the child's blanket on "kind"; the shepherd yawns on "kind" and lies down on "humans"
  T.hands = T.moved + 0.12; T.blanket = T.kind - 0.25; T.yawn = T.kind + 0.05; T.lie = T.humans + 0.12;
  // death: the cold glint on "heart of iron"; the hand rises open on "Whoever"; closes on "never let go"
  T.glint = T.heart + 0.12; T.rise = T.b_grip + 0.02; T.fist0 = T.letgo + 0.06; T.fist1 = T.fist0 + 0.6;
  return (c8t_t = T);
}

// ---------- 2. the world ----------
const C8T_AS = 1.05, C8T_AX = ATLAS_SPOT.x, C8T_D = NIGHT_DOOR;                   // Atlas: 2.2x a Titan; the house of Night's door
const C8T_SKIN = '#b07a52';
function c8t_br(t, s) { return Math.sin(twos(t) * 2.4 + 121) * 3 * s; }           // the breathing god() uses for Atlas (seed 121)
// the braced knees: always a little bent; they give on "different fate", bend deep on "made to hold up" and stay bent; re-grips dip
function c8t_bend(t) {
  const T = c8t_T(); let b = 12 + 10 * Math.sin(clamp((t - T.dip1) / 0.9) * Math.PI) + 18 * ease((t - T.bend) / 0.5) - 4 * ease((t - T.wide - 0.5) / 1.2);
  for (const g of [T.regrip1, T.regrip2]) { const u = (t - g) / 0.7; if (u > 0 && u < 1) b += Math.sin(u * Math.PI) * 8; }
  return b;
}
function c8t_shiver(t) { const T = c8t_T(), d = t - T.bend; return Math.sin(twos(t) * 37) * (1.2 + (d > 0 ? 2.6 * Math.exp(-d * 1.1) : 0)); }
function c8t_geo(t, x, y, s) { const bend = c8t_bend(t) * s, br = c8t_br(t, s); return { bend, br, vault: { x, y: y + bend - 420 * s + 1.5 * br + 5 * s } }; }
function c8t_light(t) { const T = c8t_T(); return 1 - ease((t - T.lightGo) / 2.2); }   // dusk until Day goes in, then night
// Atlas at (x, y) scale s: braced legs (drawn here; the figure is clipped at its tunic hem), arms locked up, palms on the vault.
// o: eyes 'half'|'open'|'closed', shift -1..1 (pupils slide), up (eyes up), brow, mouth, tilt, dim, sil, blink (false = no random blinks)
function c8t_atlas(t, x, y, s, o = {}) {
  const G = c8t_geo(t, x, y, s), sh = c8t_shiver(t) * s, dim = o.sil ? 1 : (o.dim || 0), tone = c => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
  const Y = y + G.bend, shY = Y - 290 * s + 0.5 * G.br, sy = shY + 12 * s, L = 150 * s, hy = G.vault.y + 14 * s + sh * 0.4, py = (hy - sy) / L, hipY = Y - 150 * s;
  ell(x, y + 4 * s, 120 * s, 15 * s); X.fillStyle = `rgba(0,0,0,${0.24 * (1 - dim * 0.5)})`; X.fill();
  const spread = 20 * s + G.bend * 0.8, out = 4 * s + G.bend * 0.95;
  for (const k of [-1, 1]) { const hx = x + k * 24 * s, fx = x + k * (28 * s + spread), kx = (hx + fx) / 2 + k * out, ky = (hipY + y) / 2;
    line(hx, hipY, kx, ky, 34 * s, tone('#3a3a48')); line(kx, ky, fx, y, 31 * s, tone('#3a3a48')); ell(fx + k * 10 * s, y, 27 * s, 12 * s); X.fillStyle = tone('#2a2a30'); X.fill(); }
  const closed = o.eyes === 'closed' || (o.blink !== false && blinkAt(t, 121));
  X.save(); X.beginPath(); X.rect(x - 3000, -4000, 6000, hipY + 78 * s + 4000); X.clip();
  const g = ATLAS({ t, x, y: Y, s, L: [0.45 - sh * 0.004, py], R: [0.45 + sh * 0.004, py], eyes: closed ? 'closed' : (o.eyes || 'half'), blink: false,
    beardLow: 1, beardLen: 0.8, mouth: o.mouth || 'frown', brow: o.brow ?? -0.7, lookUp: o.up || 0, tilt: o.tilt || 0, dim: o.sil ? undefined : o.dim, sil: o.sil, talk: o.talk });
  X.restore();
  if (o.shift && !closed && !o.sil) {                                                 // the pupils slide (god() only moves the whole face)
    const [hx2, hy2] = g.head, ey = hy2 + 2 * s, eh = (o.eyes === 'open' ? 9 : o.eyes === 'big' ? 13 : 5) * s, sk = tone(C8T_SKIN);
    for (const k of [-1, 1]) { const ex = hx2 + 13 * s + k * 20 * s, yy = ey - (o.up || 0) * 5 * s;
      ell(ex, yy, 9.5 * s, eh + 2.5 * s); X.fillStyle = sk; X.fill(); ell(ex + o.shift * 5 * s, yy, 6 * s, eh); X.fillStyle = DARK; X.fill(); } }
  g.G = G; return g;
}
function c8t_sweat(t, g, t0, s = 1) {                                                // drops run down from his brow, one after another
  if (!g || t < t0) return; const [hx, hy] = g.head, R = g.R;
  for (const [k, ox, ph] of [[0, 0.7, 0], [1, -0.55, 0.45]]) { const d = ((t - t0 + ph * 1.6) % 1.6) / 1.6;
    ell(hx + R * ox, hy - R * 0.5 + d * R * 1.0, 4.5 * s * (R / 61), 7.5 * s * (R / 61)); X.fillStyle = `rgba(170,215,245,${0.95 * (1 - d * 0.6)})`; X.fill(); }
}
// the vault's underside curve and region (the place's shape), for things drawn inside the sky
function c8t_vaultPath(v) { const pts = []; for (let x = -1600; x <= 3600; x += 30) pts.push([x, WE_VAULT_Y(x, v)]); P([...pts, [3600, -2400], [-1600, -2400]]); }
function c8t_vaultStars(t, v, a = 1) {                                                // stars turning slowly round a pole high in the vault
  X.save(); c8t_vaultPath(v); X.clip(); const T = c8t_T(), rot = (t - T.t0) * 0.012, px = 900, py = -1500;
  for (let i = 0; i < 90; i++) { const r = 900 + rnd(i * 2.3 + 5) * 1900, an = Math.PI * (0.2 + 0.6 * rnd(i * 4.1 + 2)) + rot * (0.7 + 0.3 * rnd(i));
    const x = px + Math.cos(an) * r, y = py + Math.sin(an) * r; circ(x, y, 1.6 + 2.2 * rnd(i * 7)); X.fillStyle = `rgba(235,240,255,${a * (0.45 + 0.5 * Math.abs(Math.sin(t * 0.9 + i)))})`; X.fill(); }
  X.restore();
}
function c8t_kneeClouds(t, L) {                                                      // cloud wisps drifting round his knees
  const tt = twos(t);
  for (let i = 0; i < 5; i++) { const x = ((rnd(i * 3 + 1) * 2600 + tt * (22 + 10 * rnd(i))) % 2600) - 500, y = 800 + rnd(i * 5) * 60;
    ell(x, y, 150 + 60 * rnd(i * 2), 16 + 6 * rnd(i)); X.fillStyle = L > 0.5 ? `rgba(240,200,200,${0.18 + 0.08 * rnd(i)})` : `rgba(110,120,170,${0.16 + 0.08 * rnd(i)})`; X.fill(); }
}
function c8t_rimClouds(t, L) {                                                       // clouds drifting below the rim, in the black beyond it
  const tt = twos(t); X.save(); X.beginPath(); X.rect(WE_RIM + 8, 870, 3000, 1400); X.clip();
  for (let i = 0; i < 8; i++) { const x = WE_RIM - 300 + ((rnd(i * 7 + 2) * 1300 + tt * (16 + 12 * rnd(i))) % 1300), y = 940 + rnd(i * 3) * 220;
    ell(x, y, 170 + 80 * rnd(i), 26 + 12 * rnd(i * 2)); X.fillStyle = L > 0.5 ? `rgba(200,150,170,${0.32})` : 'rgba(70,76,120,.3)'; X.fill(); }
  X.restore();
}
function c8t_rimDust(t) {                                                            // dust blowing off the rim into the black
  const tt = twos(t);
  for (let i = 0; i < 18; i++) { const ph = (tt * 0.35 + rnd(i * 3)) % 1, x = WE_RIM - 120 + ph * 420 + rnd(i) * 40, y = 872 - 20 * rnd(i * 5) + ph * ph * 160;
    circ(x, y, 2 + 2 * rnd(i * 7)); X.fillStyle = `rgba(210,180,170,${0.7 * (1 - ph)})`; X.fill(); }
}
function c8t_grit(t, v, t0) {                                                        // grit shaken off the sky's rim as it sags or he re-grips
  const d = t - t0 - 0.15; if (d < 0 || d > 1.6) return;
  for (let k = 0; k < 18; k++) { const x = v.x + (rnd(k * 3 + 1) - 0.5) * 460, y0 = WE_VAULT_Y(x, v) + 4, y = y0 + 280 * d * d + 40 * d * rnd(k);
    circ(x + Math.sin(d * 3 + k) * 6, y, 2.5 + 2 * rnd(k)); X.fillStyle = `rgba(170,180,220,${0.85 * (1 - d / 1.6)})`; X.fill(); }
}
function c8t_flicker(t, v, t0) {                                                     // a far flicker of light inside the vault (on "Zeus")
  const d = t - t0; if (d < 0 || d > 0.9) return; const a = (d < 0.1 ? d / 0.1 : 1 - (d - 0.1) / 0.8) * (Math.floor(d * 20) % 3 === 1 ? 0.5 : 1);
  X.save(); c8t_vaultPath(v); X.clip(); const g = X.createRadialGradient(1340, 300, 10, 1340, 300, 230); g.addColorStop(0, `rgba(230,225,255,${0.5 * a})`); g.addColorStop(1, 'rgba(230,225,255,0)'); X.fillStyle = g; X.fillRect(1100, 60, 480, 480); X.restore();
}

// Night and Day (cast NIGHT / DAY, exactly as c1_night: Night has the stars in her hair); Sleep and Death, her sons (new: same dark hair)
function c8t_hairStars(t, g) {                                                       // the stars in Night's hair, twinkling and turning slowly (c1_night)
  const tt = twos(t), [hx, hy] = g.head, R = g.R;
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.08 + 0.84 * (i / 10)) + 0.05 * Math.sin(tt * 0.6 + i), rr2 = R * (i % 3 === 0 ? 1.08 : 0.86), x = hx + Math.cos(a) * rr2, y = hy + Math.sin(a) * rr2 * 0.95;
    const k = 0.75 + 0.35 * Math.abs(Math.sin(tt * 2.2 + i * 1.7)), r = (i % 3 === 0 ? 7 : 5) * k * (R / 72), spin = tt * 0.8 + i;
    X.fillStyle = '#fff6d8'; X.beginPath(); for (let j = 0; j < 8; j++) { const aa = spin + j * Math.PI / 4, rad = j % 2 ? r * 0.38 : r * 1.6; X.lineTo(x + Math.cos(aa) * rad, y + Math.sin(aa) * rad); } X.closePath(); X.fill(); }
}
function c8t_SLEEP(o) { return god({ robe: '#a39cc2', belt: '#7a7298', skin: '#d8d0e6', hair: '#0c1030', seed: 171, glow: 'rgba(185,175,240,.34)', eyes: 'closed', mouth: 'smile', ...o }); }
function c8t_DEATH(o) { return god({ robe: '#3e424c', belt: '#22242a', skin: '#a2a8b2', hair: '#0c1030', seed: 172, eyes: 'half', mouth: 'flat', blink: false, brow: -0.6, ...o }); }
function c8t_inArch(on, fn) {                                                        // while stepping through: clip to the open arch and everything left of it
  if (!on) return fn(); const D = C8T_D; X.save(); X.beginPath(); X.rect(-4000, -4000, 4000 + D.x - 92, 8000); X.roundRect(D.x - 90, D.y - 330, 180, 346, 90); X.clip(); const r = fn(); X.restore(); return r;
}
const C8T_NY = 888, C8T_DY = 872, C8T_NS = 0.55, C8T_DS = 0.52;
function c8t_nightX(t) { const T = c8t_T(); return camKeys(t, [[T.out, C8T_D.x], [T.nod - 0.15, 1215], [T.nod + 0.55, 1185], [T.v_light.t + 1.6, 640], [T.v_light.t + 6, -700]])[0]; }
function c8t_dayX(t) { const T = c8t_T(); return camKeys(t, [[T.v_pass.t - 0.05, 300], [T.nod - 0.15, 1075], [T.nod + 0.55, 1105], [T.thresh, C8T_D.x - 20], [T.inDoor + 0.2, C8T_D.x + 6]])[0]; }
const c8t_nodK = (t, t0) => { const u = (t - t0) / 0.65; return u > 0 && u < 1 ? 0.3 * Math.sin(u * Math.PI) : 0; };
function c8t_night(t) {
  const T = c8t_T(); if (t < T.out - 0.05 || t > T.v_light.t + 6) return null;
  const x = c8t_nightX(t), sp = Math.abs(c8t_nightX(t + 0.05) - x) / 0.05, em = 1 - ease((t - T.out) / 0.7), L = c8t_light(t);
  const g = c8t_inArch(em > 0.02, () => NIGHT({ t, x, y: C8T_NY, s: C8T_NS, flip: true, walk: sp > 15 ? 1.4 : 0, dim: 0.85 * em, tilt: c8t_nodK(t, T.nod),
    look: t < T.nod + 0.6 ? 0.5 : -0.2, mouth: 'smile', eyes: t > T.nod + 0.05 && t < T.nod + 0.45 ? 'closed' : 'open', L: 'rest', R: t > T.nod - 0.3 && t < T.nod + 0.9 ? 'present' : 'rest' }));
  if (em < 0.5) c8t_hairStars(t, g);
  return g;
}
function c8t_day(t) {
  const T = c8t_T(); if (t < T.v_pass.t - 0.05) return null; const into = ease((t - T.thresh - 0.15) / 0.9); if (into >= 1) return null;
  const x = c8t_dayX(t), sp = Math.abs(c8t_dayX(t + 0.05) - x) / 0.05, s = C8T_DS * (1 - 0.1 * into);
  return c8t_inArch(into > 0, () => DAY({ t, x, y: C8T_DY - into * 12, s, walk: sp > 15 ? 1.4 : 0, dim: into, tilt: c8t_nodK(t, T.nod), mouth: 'smile',
    look: t < T.nod + 0.6 ? 0.5 : (t > T.thresh && t < T.thresh + 0.5 ? -0.6 : 0.3), eyes: t > T.nod + 0.05 && t < T.nod + 0.45 ? 'closed' : undefined,
    L: t > T.nod - 0.3 && t < T.nod + 0.9 ? 'present' : 'rest', R: 'rest' }));
}
const C8T_TW = { s: 0.5, sx: C8T_D.x - 150, dx: C8T_D.x + 152, y: 888 };              // where the twins stand, either side of the door
function c8t_twins(t, o = {}) {
  const T = c8t_T(); if (t < T.emerge - 0.05) return [null, null];
  const u = ease((t - T.emerge) / 0.9), step = t - T.emerge < 0.95, clip = t - T.emerge < 0.4, dimIn = 0.85 * (1 - ease((t - T.emerge) / 0.6)) + 0.12;
  const gl = ease((t - T.glanceS) / 0.35);                                                // Sleep turns his head to his brother; Death does not look back
  const sl = c8t_inArch(clip, () => c8t_SLEEP({ t, x: lerp(C8T_D.x - 20, C8T_TW.sx, u), y: C8T_TW.y, s: C8T_TW.s, walk: step ? 1.5 : 0, dim: dimIn,
    look: lerp(-0.2, 1, gl), tilt: 0.06 + 0.08 * gl + 0.04 * Math.sin(t * 1.3), L: o.sleepL || 'rest', R: o.sleepR || 'rest' }));
  const de = c8t_inArch(clip, () => c8t_DEATH({ t: o.deathT ?? t, x: lerp(C8T_D.x + 20, C8T_TW.dx, u), y: C8T_TW.y, s: C8T_TW.s, walk: step ? 1.5 : 0,
    dim: o.deathDim ?? dimIn, L: 'rest', R: o.deathR || 'rest' }));
  return [sl, de];
}
// the world at the rim at time t (every world_edge view draws the same set)
function c8t_place(t, o = {}) {
  const T = c8t_T(), L = c8t_light(t), G = c8t_geo(t, C8T_AX, GROUND, C8T_AS), r = {};
  PLACES.world_edge(t, { light: L, vault: G.vault,
    back: () => { c8t_rimClouds(t, L); },
    cast: () => { r.day = c8t_day(t); r.atlas = c8t_atlas(t, C8T_AX, GROUND, C8T_AS, o.atlas || {}); r.night = c8t_night(t); [r.sleep, r.death] = c8t_twins(t, o.twins || {}); },
    front: () => { c8t_vaultStars(t, G.vault); c8t_flicker(t, G.vault, T.zeus + 0.1); for (const g0 of [T.dip1, T.regrip1, T.bend, T.regrip2]) c8t_grit(t, G.vault, g0);
      c8t_kneeClouds(t, L); c8t_rimDust(t); } });
  r.G = G; return r;
}

// ---------- 2b. the flat earth from far off (wide_edge): the dome of the sky comes down onto one tiny figure at its rim ----------
const C8T_CO = { cx: 720, cy: 905, rx: 1000, ry: 110, ax: 1650, ay: 905, as: 0.19, dx: 700 };
function c8t_cosmos(t) {
  const T = c8t_T(), tt = twos(t), C = C8T_CO, G = c8t_geo(t, C.ax, C.ay, C.as), fy = G.vault.y, ri = C.ax - 42 - C.dx, ro = C.ax + 42 - C.dx;
  skyGrad('#04051a', '#0e0c28', '#1e1430', -400, 1300); starsField(t, 200, 0.9, 141, -600, 3200, -600, 1800);
  X.save(); ell(C.dx, fy, ri, 600); X.clip();                                            // under the dome: the dusk sky and the setting sun
  { const g = X.createLinearGradient(0, fy - 600, 0, fy + 40); g.addColorStop(0, '#1a1a40'); g.addColorStop(0.6, '#7a4a6a'); g.addColorStop(1, '#e8906a'); X.fillStyle = g; X.fillRect(-400, fy - 620, 2400, 700); }
  { const gl = X.createRadialGradient(C.ax, C.ay - 40, 4, C.ax, C.ay - 40, 120); gl.addColorStop(0, 'rgba(255,220,170,.45)'); gl.addColorStop(1, 'rgba(255,220,170,0)'); X.fillStyle = gl; X.fillRect(C.ax - 120, C.ay - 160, 240, 240); }
  { const p = 1 + 0.04 * Math.sin(t * 1.3), g = X.createRadialGradient(260, 860, 10, 260, 860, 220 * p); g.addColorStop(0, 'rgba(255,216,144,.7)'); g.addColorStop(1, 'rgba(255,190,120,0)'); X.fillStyle = g; X.fillRect(0, 600, 560, 520);
    circ(260, 860, 56); X.fillStyle = '#ffd890'; X.fill(); }
  dust(t, 26, 'rgba(255,220,200,.3)', -200, 300, 1900, 560, 10, 143);
  X.restore();
  // the disc of the earth: its side (strata) and the top, the river Ocean round its edge, low hills
  ell(C.cx, C.cy + 46, C.rx, C.ry); X.fillStyle = '#1a1220'; X.fill();
  X.fillRect(C.cx - C.rx, C.cy, 2 * C.rx, 46);
  for (let k = 1; k < 4; k++) { X.save(); X.beginPath(); X.ellipse(C.cx, C.cy + 12 * k, C.rx, C.ry, 0, 0, Math.PI); X.lineWidth = 3; X.strokeStyle = 'rgba(80,56,70,.7)'; X.stroke(); X.restore(); }
  { const g = X.createLinearGradient(0, C.cy - C.ry, 0, C.cy + C.ry); g.addColorStop(0, '#5a4058'); g.addColorStop(1, '#3a2a3c'); ell(C.cx, C.cy, C.rx, C.ry); X.fillStyle = g; X.fill(); }
  X.save(); ell(C.cx, C.cy, C.rx, C.ry); X.clip();
  X.restore();
  for (let i = 0; i < 12; i++) { const hx = C.cx - 880 + i * 150 + rnd(i) * 50, hy = C.cy - C.ry * Math.sqrt(Math.max(0, 1 - ((hx - C.cx) / C.rx) ** 2)) + 6, hh = 26 + 30 * rnd(i * 3);   // low hills and peaks along the far edge
    P([[hx - 70, hy + 4], [hx - 10, hy - hh], [hx + 10, hy - hh + 6], [hx + 80, hy + 4]]); X.fillStyle = '#4a3448'; X.fill(); }
  for (let i = 0; i < 14; i++) { const tx = C.cx - 700 + rnd(i * 7) * 1300, ty = C.cy - 40 + rnd(i * 11) * 90; line(tx, ty, tx, ty - 14, 3, '#2a1e2c'); circ(tx, ty - 18, 7); X.fillStyle = '#3e3046'; X.fill(); }   // tiny trees
  X.save(); X.globalAlpha = 0.6 + 0.15 * Math.sin(tt * 1.2); ell(C.cx, C.cy, C.rx - 34, C.ry - 12); X.lineWidth = 7; X.strokeStyle = '#c8d0e8'; X.stroke(); X.restore();   // the river Ocean
  ell(C.cx, C.cy, C.rx, C.ry); X.lineWidth = 4; X.strokeStyle = '#2a1e2c'; X.stroke();
  const g = c8t_atlas(t, C.ax, C.ay, C.as, { eyes: 'half' });                             // tiny Atlas at the rim
  // the dome of the sky: a thick starry band from far off left, coming down to rest on him
  X.save(); X.beginPath(); X.rect(-2000, -2000, 6000, fy + 2000); X.clip();
  X.beginPath(); X.ellipse(C.dx, fy, ro, 660, 0, Math.PI, 2 * Math.PI); X.ellipse(C.dx, fy, ri, 600, 0, 2 * Math.PI, Math.PI, true); X.closePath();
  { const gg = X.createLinearGradient(0, fy - 660, 0, fy); gg.addColorStop(0, '#080a1e'); gg.addColorStop(1, '#283266'); X.fillStyle = gg; X.fill(); }
  X.save(); X.clip(); starsField(t, 90, 1, 147, -400, 2400, 100, 900); X.restore();
  X.lineWidth = 4; X.strokeStyle = 'rgba(154,168,224,.9)'; X.stroke();
  X.restore();
  // clouds drifting below the rim; dust blowing off it
  for (let i = 0; i < 7; i++) { const x = ((rnd(i * 5 + 1) * 2600 + tt * (18 + 10 * rnd(i))) % 2600) - 400, y = 1010 + rnd(i * 3) * 70;
    ell(x, y, 160 + 80 * rnd(i), 22 + 10 * rnd(i * 2)); X.fillStyle = 'rgba(190,140,160,.28)'; X.fill(); }
  for (let i = 0; i < 10; i++) { const ph = (tt * 0.4 + rnd(i * 3)) % 1, x = C.cx + C.rx - 30 + ph * 160, y = C.cy - 4 + ph * ph * 90; circ(x, y, 1.2 + 1.2 * rnd(i)); X.fillStyle = `rgba(210,180,170,${0.7 * (1 - ph)})`; X.fill(); }
  return g;
}

// ---------- 2c. the crag across the gulf (menoetius, bolt): Atlas on the left at the world's rim, Menoetius on a crag right ----------
const C8T_CR = { ax: 370, ay: 900, as: 1.0, mx: 1335, my: 768, ms: 0.6, rim: 720 };
function c8t_storm(t) { const T = c8t_T(); return ease((t - T.storm) / 1.4); }
function c8t_flash(t) { const T = c8t_T(); if (t < T.hit - 0.02) return 0; return 1 - ease((t - T.dusk0) / (T.dusk1 - T.dusk0)); }   // white sky from the strike until "the dark"
function c8t_crag(t, o = {}) {
  const T = c8t_T(), tt = twos(t), C = C8T_CR, st = c8t_storm(t), fl = o.sil ? c8t_flash(t) : 0, sil = fl > 0.5, r = {};
  const dk = (c, k = 1) => (fl > 0 ? mixHex(c, '#0b0b14', clamp(fl * 1.4) * k) : c);
  // the sky: dusk, darkened by the storm; on the flash it goes white and fades back to dusk
  skyGrad(mixHex(mixHex('#1a1a40', '#121020', st * 0.6), '#f4f2fa', fl), mixHex(mixHex('#7a4a6a', '#3a3048', st * 0.6), '#eceaf6', fl), mixHex(mixHex('#e8906a', '#7a5a6a', st * 0.5), '#ffffff', fl));
  if (fl < 0.6) starsField(t, 60, 0.5 * (1 - fl), 151, -400, 2800, -200, 900);
  // the far plain and Atlas's ground on the left, ending at the rim; the gulf below
  X.fillStyle = dk('#5a4058'); P([[-2000, 900], [-2000, 820], [-300, 812], [500, 826], [C.rim, 840], [C.rim, 900]]); X.fill();
  { const g = X.createLinearGradient(0, 800, 0, 1250); g.addColorStop(0, 'rgba(6,5,12,0)'); g.addColorStop(0.35, `rgba(6,5,12,${0.85 - 0.5 * fl})`); g.addColorStop(1, '#000000'); X.fillStyle = g; X.fillRect(C.rim - 20, 800, 4000, 1500); }   // the gulf: the sky fades down into the black below the rim
  if (!sil) for (let i = 0; i < 22; i++) { const x = C.rim + 60 + rnd(i * 3.3) * 1600, y = 930 + rnd(i * 5.1) * 500; circ(x, y, 1 + 1.5 * rnd(i)); X.fillStyle = `rgba(200,200,255,${0.3 + 0.3 * Math.abs(Math.sin(tt + i))})`; X.fill(); }
  { P([[-2000, 2000], [-2000, C.ay], [C.rim - 40, C.ay], [C.rim, C.ay + 20], [C.rim + 30, C.ay + 120], [C.rim + 10, 1300], [C.rim - 60, 2000]]); const g = X.createLinearGradient(0, C.ay, 0, 1200); g.addColorStop(0, dk('#3a2a3c')); g.addColorStop(1, dk('#140e16')); X.fillStyle = g; X.fill();
    line(-2000, C.ay, C.rim - 40, C.ay, 4, dk('#5a4050')); X.lineWidth = 3; X.strokeStyle = dk('#4a3a48');
    for (let i = 0; i < 26; i++) { const x = -300 + i * 38 + rnd(i) * 18; if (x > C.rim - 60) break; const sw = Math.sin(tt * 1.6 + i) * 4; X.beginPath(); X.moveTo(x, C.ay + 2); X.lineTo(x - 5 + sw, C.ay - 14); X.moveTo(x + 4, C.ay + 2); X.lineTo(x + 8 + sw, C.ay - 10); X.stroke(); } }
  // Atlas (the vault drawn after him so it rests on his head and palms)
  r.atlas = c8t_atlas(t, C.ax, C.ay, C.as, o.atlas || {}); const v = r.atlas.G.vault;
  c8t_crVault(t, v, fl);
  // storm clouds gathering over the crag (under the vault)
  if (st > 0) for (let i = 0; i < 8; i++) { const cx = 900 + ((rnd(i * 3) * 1100 + tt * 14 * (0.5 + rnd(i))) % 1100), cy = 250 + rnd(i * 5) * 170 - 40 * (1 - st);
    ell(cx, cy, 190 + 90 * rnd(i), 44 + 20 * rnd(i * 2)); X.fillStyle = fl > 0 ? `rgba(20,18,30,${0.9 * fl + 0.5 * st * (1 - fl)})` : `rgba(44,38,58,${0.25 + 0.55 * st})`; X.fill(); }
  if (st > 0 && fl === 0) { const f2 = Math.max(0, Math.sin(tt * 3.1) - 0.86) * 4 * st; if (f2 > 0) { X.fillStyle = `rgba(210,210,255,${0.18 * f2})`; X.fillRect(700, -400, 1500, 900); } }   // far sheet lightning inside the clouds
  // the crag: a spire rising out of the gulf; its tip (where he stands) breaks off and falls on "sent"
  const rock = sil ? '#0b0b14' : dk('#3a3240'), edge = sil ? '#000' : dk('#1a1620');
  P([[1060, 1700], [1110, 1150], [1160, 930], [1195, 820], [1222, C.my + 6], [1260, 800], [1320, 836], [1400, 850], [1460, 890], [1500, 980], [1530, 1250], [1600, 1700]]); X.fillStyle = rock; X.fill(); X.lineWidth = 5; X.strokeStyle = edge; X.stroke();
  if (!sil) { line(1180, 960, 1230, 1200, 4, dk('#2a2430')); line(1420, 940, 1460, 1150, 4, dk('#2a2430')); }
  const d = Math.max(0, t - T.brk), dy = 0.5 * 1600 * d * d, rot = d * 0.7;
  if (dy < 1400) {
    X.save(); X.translate(1345, 800 + dy); X.rotate(rot); X.translate(-1345, -800);
    P([[1222, C.my + 6], [1240, C.my], [1450, C.my], [1482, C.my + 8], [1470, 810], [1460, 890], [1400, 850], [1320, 836], [1260, 800]]); X.fillStyle = rock; X.fill(); X.lineWidth = 5; X.strokeStyle = edge; X.stroke();
    if (!sil) line(1244, C.my + 4, 1448, C.my + 4, 3, dk('#5a5262'));
    if (t > T.flick) { const c = ease((t - T.flick) / 0.2); X.lineWidth = 4; X.strokeStyle = sil ? '#e8e4ff' : '#140e16'; X.beginPath(); X.moveTo(1252, C.my + 10); X.lineTo(lerp(1252, 1290, c), lerp(C.my + 10, 812, c)); X.lineTo(lerp(1252, 1270, c), lerp(C.my + 10, 860, c)); X.stroke(); }   // the crack
    X.restore();
  }
  if (d > 0 && d < 1.2) for (let k = 0; k < 16; k++) { const px = 1240 + rnd(k) * 60, py = 820 + 420 * d * d * (0.6 + rnd(k * 3)) + rnd(k * 5) * 30; circ(px + (rnd(k * 2) - 0.5) * 80 * d, py, 3 + 4 * rnd(k)); X.fillStyle = rock; X.fill(); }
  // Menoetius on the tip
  r.men = c8t_men(t, { sil, brkT: T.brk, dim: fl > 0 ? clamp(fl * 1.4) : 0 });
  return r;
}
function c8t_crVault(t, v, fl) {                                                       // the sky resting on Atlas in the crag set (the place's look)
  const pts = []; for (let x = -1600; x <= 3600; x += 30) pts.push([x, WE_VAULT_Y(x, v)]);
  const g = X.createLinearGradient(0, v.y - 900, 0, v.y); g.addColorStop(0, mixHex('#080a1e', '#0b0b14', fl)); g.addColorStop(1, mixHex('#283266', '#0b0b14', clamp(fl * 1.4))); X.fillStyle = g; P([...pts, [3600, -2400], [-1600, -2400]]); X.fill();
  if (fl < 0.6) { X.save(); P([...pts, [3600, -2400], [-1600, -2400]]); X.clip(); starsField(t, 120, 0.9 * (1 - fl), 107, -1600, 5200, -1400, 1900); X.restore(); c8t_vaultStars(t, v, 1 - fl); }
  X.save(); X.globalAlpha = 0.85 * (1 - fl); X.lineWidth = 5; X.strokeStyle = '#9aa8e0'; P(pts, false); X.stroke(); X.restore();
}
function c8t_men(t, o = {}) {
  const T = c8t_T(), C = C8T_CR, d = Math.max(0, t - o.brkT), dy = 0.5 * 1600 * d * d; if (dy > 1300) return null;
  const hit = t > T.hit, folded = t > T.fold - 0.05, up = t > T.glance && t < T.fold - 0.15;
  const s = C.ms, foldL = [-0.56, 0.47], foldR = [-0.56, 0.38];
  const L = hit ? poseAt(t, [[T.hit - 0.05, 'block'], [T.brk, 'up']], 0.2) : poseAt(t, [[0, 'hips'], [T.fold, foldL]], 0.4);
  const R = hit ? poseAt(t, [[T.hit - 0.05, 'block'], [T.brk, 'up']], 0.2) : poseAt(t, [[0, 'hips'], [T.fold, foldR]], 0.4);
  const chin = hit ? 0.06 : -0.06 - 0.12 * ease((t - T.fold) / 0.45);
  X.save(); if (d > 0) { X.translate(C.mx, C.my - 180 * s + dy); X.rotate(d * 1.6); X.translate(-C.mx, -(C.my - 180 * s)); }
  const g = MENOETIUS({ beardLow: 1, beardLen: 0.8, t, x: C.mx + d * 30, y: C.my, s, flip: true, L, R, eyes: hit ? 'big' : 'half', mouth: hit ? 'O' : (folded ? 'smile' : 'flat'), brow: hit ? -0.4 : 0.35,
    tilt: chin, lookUp: up ? 0.9 : 0.2, look: -0.4, sil: o.sil, dim: o.sil ? undefined : o.dim, blink: !up });
  if (folded && !hit && g) {                                                            // the folded forearms, one clear bar across the chest, a hand at each end
    const f = -1, hx = g.head[0] - (-0.4) * 6 * s, cy = g.head[1] + 72 * s + 78 * s, sl = o.sil ? '#0b0b14' : shade('#8a3a3a', 0.86), sk = o.sil ? '#0b0b14' : '#d0a07a';
    rr(hx - 62 * s, cy - 15 * s, 124 * s, 30 * s, 15 * s); X.fillStyle = sl; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade('#8a3a3a', 0.5); X.stroke();
    for (const k of [-1, 1]) { circ(hx + k * 52 * s, cy - 4 * s * k, 15 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 3.5 * s; X.strokeStyle = shade('#d0a07a', 0.55); X.stroke(); } }
  X.restore(); return g;
}
function c8t_bolt(t, x, y) {                                                          // Zeus's bolt (the cast BOLT shape) from the sky onto the crag, flickering
  const T = c8t_T(); let a = 0; for (const [h, k] of [[T.hit - 0.04, 1], [T.flick, 0.8]]) { const d = t - h; if (d >= 0 && d < 0.42) a = Math.max(a, k * (d < 0.1 ? 1 : 1 - (d - 0.1) / 0.32) * (Math.floor(d * 24) % 3 === 2 ? 0.45 : 1)); }
  if (a <= 0) return; const s = 2.1;
  X.save(); X.globalAlpha = a; const g = X.createRadialGradient(x, y, 10, x, y, 360); g.addColorStop(0, 'rgba(255,250,210,.9)'); g.addColorStop(1, 'rgba(255,250,210,0)'); X.fillStyle = g; X.fillRect(x - 380, y - 380, 760, 760);
  BOLT(t, x + 20 * s, y - 160 * s, s, Math.PI, { flare: 1 }); X.restore();
}

// ---------- 2d. the night village (sleep): Sleep drifts over the roofs, the lamps go out, a child, a shepherd and his flock ----------
const C8T_HOUSES = [330, 590, 850, 1110, 1330], C8T_SH = { x: 1640, y: 902, s: 0.21 }, C8T_KID = { x: 1330, y: 776 };
function c8t_sleepX(t) { const T = c8t_T(), V = T.v_sleep; return camKeys(t, [[V.t, 230], [T.kind, 1180], [V.t1, 1470]])[0]; }
function c8t_village(t) {
  const T = c8t_T(), tt = twos(t), sx = c8t_sleepX(t);
  skyGrad('#060a1c', '#121a3a', '#24305a', -400, 900); starsField(t, 150, 0.85, 131);
  layer(0.25, () => { circ(300, 430, 40); X.fillStyle = '#e8e4cc'; X.fill(); circ(318, 420, 36); X.fillStyle = '#121a3a'; X.fill(); });   // a thin moon
  layer(0.5, () => { X.fillStyle = '#18203a'; P([[-2000, 900], [-2000, 760], [-200, 700], [400, 760], [900, 690], [1500, 750], [2200, 700], [3000, 900]]); X.fill(); });
  X.fillStyle = '#1e2436'; X.fillRect(-2000, 900, 6000, 1200); line(-2000, 900, 4000, 900, 4, '#2c3448');
  grass(t, 905, 70, '#2c3650', 133, -200, 2400);
  for (const [k, tx] of [[0, 110], [1, 1880]]) { line(tx, 900, tx + 6, 790, 16, '#2a2a30'); ell(tx + 6 + Math.sin(tt + k) * 3, 770, 80, 50); X.fillStyle = '#243024'; X.fill(); }   // olive trees
  C8T_HOUSES.forEach((hx, i) => {
    X.fillStyle = '#3a3a48'; X.fillRect(hx - 90, 790, 180, 110); X.fillStyle = '#2a2a36'; X.fillRect(hx - 100, 778, 200, 16);            // a flat-roofed stone house
    X.fillStyle = '#16161e'; rr(hx + 20, 836, 40, 64, 6); X.fill();
    const lit = 1 - ease((sx - hx + 40) / 70);                                                                                            // its lamp goes out as Sleep passes over
    X.fillStyle = mixC('#16161e', '#f0b050', lit * (0.85 + 0.15 * Math.sin(tt * 5 + i))); X.fillRect(hx - 60, 818, 34, 28);
    if (lit > 0.05) { const g = X.createRadialGradient(hx - 43, 832, 4, hx - 43, 832, 80); g.addColorStop(0, `rgba(255,190,90,${0.35 * lit})`); g.addColorStop(1, 'rgba(255,190,90,0)'); X.fillStyle = g; X.fillRect(hx - 123, 752, 160, 160); }
    if (lit > 0.02 && lit < 0.98) for (let k = 0; k < 3; k++) { const ph = ((t - T.v_sleep.t) * 0.8 + k / 3) % 1; circ(hx - 43 + Math.sin(ph * 6 + k) * 5, 812 - ph * 40, 3 + ph * 4); X.fillStyle = `rgba(150,150,170,${0.4 * (1 - ph)})`; X.fill(); }   // a wisp of lamp smoke
    if (i === 1 || i === 3) for (let k = 0; k < 4; k++) { const ph = (tt * 0.3 + k / 4) % 1; circ(hx + 60 + Math.sin(ph * 5 + i) * 8, 770 - ph * 90, 6 + ph * 10); X.fillStyle = `rgba(120,120,140,${0.3 * (1 - ph)})`; X.fill(); }   // hearth smoke
  });
  c8t_kid(t);
  // the fold: a low stone wall and the flock round the shepherd
  X.fillStyle = '#2e3446'; rr(1500, 868, 340, 34, 8); X.fill();
  for (const [k, x, y, f] of [[0, 1545, 905, 1], [1, 1720, 912, -1], [2, 1790, 900, -1], [3, 1590, 918, 1]]) c8t_sheep(t, x, y, f, k);
  c8t_shepherd(t);
}
function c8t_sheep(t, x, y, f, k) {
  const T = c8t_T(), tt = twos(t), bob = Math.sin(tt * 2 + k) * 2, down = k === 3 && t > T.lie + 0.3 ? 1 : 0;
  ell(x, y - 20 + bob * 0.3, 32, 20 - 4 * down); X.fillStyle = '#d8d4cc'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#8a867e'; X.stroke();
  for (let j = 0; j < 4; j++) { circ(x - 20 + j * 13, y - 34 + bob * 0.3 + 4 * down, 9); X.fillStyle = '#e4e0d8'; X.fill(); }
  ell(x + f * 32, y - 24 + bob + 6 * down, 10, 8); X.fillStyle = '#3a3638'; X.fill();
  if (!down) for (const l of [-14, 12]) line(x + l, y - 6, x + l, y + 4, 4, '#3a3638');
}
function c8t_shepherd(t) {
  const T = c8t_T(), S = C8T_SH, ly = ease((t - T.lie) / 0.7), yawn = t > T.yawn && t < T.lie + 0.1, hipY = S.y - 150 * S.s + 40 * S.s;
  X.save(); if (ly > 0) { X.translate(S.x, hipY); X.rotate(1.35 * ly); X.translate(-S.x, -hipY); }
  if (ly < 0.3) STAFF(S.x - 46, S.y + 2, S.x - 30, S.y - 104, 0.5);
  HUMAN(1, { t, x: S.x, y: S.y, s: S.s, pose: 'sit', flip: true, eyes: ly > 0.4 ? 'closed' : yawn ? 'closed' : 'half', mouth: yawn ? 'O' : (ly > 0.6 ? 'smile' : 'flat'),
    L: yawn ? 'up' : [-0.2, 0.75], R: yawn ? 'up' : [0.45, 0.55], tilt: yawn ? -0.15 : 0.05, blink: !yawn });
  X.restore();
  if (ly >= 0.3) STAFF(S.x - 60, S.y + 2, S.x + 70, S.y - 4, 0.5);                       // the staff laid down beside him
}
function c8t_kid(t) {                                                                  // a child asleep on the flat roof pulls her blanket up to her chin
  const T = c8t_T(), K = C8T_KID, u = ease((t - T.blanket) / 0.6), y = K.y;
  rr(K.x - 70, y - 10, 150, 10, 4); X.fillStyle = '#5a4a3a'; X.fill();                   // a mat
  circ(K.x - 50, y - 18, 13); X.fillStyle = '#d8b08a'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#8a6a4a'; X.stroke();
  X.save(); circ(K.x - 50, y - 18, 13); X.clip(); X.fillStyle = '#3b2a20'; X.fillRect(K.x - 66, y - 34, 32, 10); X.restore();
  line(K.x - 54, y - 18, K.x - 48, y - 18, 2.5, DARK);                                    // eyes shut
  const bx = lerp(K.x - 18, K.x - 40, u);                                                 // the blanket's top edge slides up to her chin
  rr(bx, y - 26, K.x + 70 - bx, 18, 7); X.fillStyle = '#7a6aa8'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#4a3e72'; X.stroke();
  circ(bx + 4, y - 24 + 2 * (1 - u), 5); X.fillStyle = '#d8b08a'; X.fill(); X.stroke();     // her hand on the edge
}
function c8t_sleepFloat(t) {
  const T = c8t_T(), x = c8t_sleepX(t), y = lerp(690, 735, (t - T.v_sleep.t) / 3.3) + Math.sin(t * 1.4) * 8, op = ease((t - T.hands) / 0.5), tt = twos(t);
  const g = c8t_SLEEP({ t, x, y, s: 0.5, L: op > 0 ? [lerp(0.08, 0.6, op), lerp(0.98, 0.42, op)] : 'rest', R: op > 0 ? [lerp(0.08, 0.6, op), lerp(0.98, 0.42, op)] : 'rest',
    tilt: 0.16 + 0.05 * Math.sin(t * 1.1), lookUp: -0.6, mouth: 'smile' });
  for (const h of g.hands) for (let k = 0; k < 7; k++) { const ph = (tt * 0.5 + rnd(k * 3 + h[0] * 0.01)) % 1;   // motes of sleep falling from his open hands
    circ(h[0] + (rnd(k * 5) - 0.5) * 30 + Math.sin(ph * 6 + k) * 10 - ph * 30, h[1] + 10 + ph * 220, 3.2 * (1 - ph) + 1); X.fillStyle = `rgba(205,198,255,${op * 0.85 * (1 - ph)})`; X.fill(); }
  return g;
}

// ---------- 2e. Death's iron hand (the grip insert) ----------
function c8t_ironHand(t, x, y, s) {                                                   // an open iron-grey hand (palm to us) that closes into a fist
  const T = c8t_T(), c = ease((t - T.fist0) / (T.fist1 - T.fist0)), sk = '#a2a8b2', ln = '#3a3e46';
  X.save(); X.translate(x, y); X.scale(s, s); X.lineJoin = 'round'; X.lineWidth = 2.2; X.strokeStyle = ln; X.fillStyle = sk;
  rr(-9, 6, 18, 20, 6); X.fill(); X.stroke();                                              // the wrist into the sleeve
  ell(0, 0, 13, 13); X.fill(); X.stroke();                                                  // the palm
  for (let k = 0; k < 4; k++) { const fx = -9 + k * 6, len = lerp(15 - Math.abs(k - 1.5) * 2, 6, c);
    X.save(); X.translate(fx, -9); rr(-2.7, -len, 5.4, len + 2, 2.7); X.fill(); X.stroke(); if (c > 0.55) line(-2.2, -len + 2, 2.2, -len + 2, 1.3, ln); X.restore(); }
  if (c > 0.6) for (let k = 0; k < 4; k++) circ(-9 + k * 6, -10, 2.2 * (c - 0.6) / 0.4 + 0.1), X.fillStyle = '#c4cad2', X.fill();   // the knuckles' sheen
  X.save(); X.translate(-12, 3); X.rotate(lerp(-1.0, 0.55, c)); rr(-2.8, -12, 5.6, 12, 2.8); X.fillStyle = sk; X.fill(); X.stroke(); X.restore();   // the thumb folds over
  { const g = X.createLinearGradient(-14, -20, 14, 14); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); X.fillStyle = g; ell(0, 0, 13, 13); X.fill(); }   // a cold metal sheen
  X.restore();
}

// a name tag whose box sits in empty space (dx, dy from the head on screen) and whose line stops at the head (c4_first / c2c_tag style)
function c8t_tag(t, g, t0, t1, text, dx, dy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c8t_f = (z, x, y) => [z, x / 1920, y / 1080];
const c8t_k = (t, f) => [t, ...f];
const C8T_F = {
  edge: [c8t_f(1.0, 960, 540), c8t_f(1.03, 960, 548)],                // the rim at dusk: Atlas, the house of Night, the black beyond
  edge2: [c8t_f(1.42, 890, 590), c8t_f(1.48, 880, 586)],              // pushed in on "Atlas": him whole under the vault
  cos: [c8t_f(1.0, 960, 540), c8t_f(1.04, 1010, 560)],                // the flat earth from far off
  dive: c8t_f(9.0, 1660, 880),                                         // into the tiny figure
  strain0: c8t_f(1.03, 820, 660), strain1: c8t_f(2.3, 820, 770), strain2: c8t_f(2.36, 820, 478), strain3: c8t_f(2.46, 822, 486),
  face: [c8t_f(4.4, 838, 500), c8t_f(4.6, 840, 503)],
  menoetius: [c8t_f(1.12, 880, 600), c8t_f(1.15, 900, 602)], men2: [c8t_f(1.72, 1305, 630), c8t_f(1.8, 1310, 626)],
  bolt: [c8t_f(1.0, 960, 560), c8t_f(1.03, 960, 580)],
  pass: [c8t_f(1.36, 1070, 600), c8t_f(1.3, 1080, 640)],
  light: [c8t_f(5.2, 848, 508), c8t_f(5.45, 846, 510)],
  twins: [c8t_f(2.25, 1382, 700), c8t_f(2.32, 1382, 704)],
  sleep: [c8t_f(1.6, 520, 700), c8t_f(2.0, 1470, 770)],
  death: [c8t_f(5.0, C8T_TW.dx, 724), c8t_f(5.25, C8T_TW.dx, 720)],
  grip: [c8t_f(7.2, C8T_TW.dx + 52, 772), c8t_f(8.6, C8T_TW.dx + 52, 770)],
};

// ---------- 4. views ----------
VIEW('c8_atlas.edge', (t, V) => {
  const T = c8t_T(), F = C8T_F, hh = handheld(t, 1.5, 7);
  camPath(t, [c8t_k(V.t, F.edge[0]), c8t_k(T.atlas - 0.02, F.edge[1]), c8t_k(T.atlas + 0.6, F.edge2[0]), c8t_k(V.t1, F.edge2[1])], hh[0], hh[1]);
  const up = ease((t - T.upZ) / 0.3) * (1 - ease((t - T.downZ) / 0.4)), br = ease((t - T.exhale) / 0.25) * (1 - ease((t - T.exhale - 0.7) / 0.3));
  const w = c8t_place(t, { atlas: { up: up * 0.9, brow: t > T.dip1 && t < T.dip1 + 0.9 ? -1 : -0.7, mouth: br > 0.3 ? 'O' : 'frown', eyes: t > T.dip1 + 0.05 && t < T.dip1 + 0.4 ? 'closed' : 'half' } });
  c8t_sweat(t, w.atlas, T.exhale + 0.1);
  c8t_tag(t, w.atlas, T.tagA, T.tagAEnd, 'ATLAS', -480, -40);   // clear of his raised hand
});
VIEW('c8_atlas.wide_edge', (t, V) => {                            // + beat strain ("made to hold up the wide sky"): the dive into him
  const T = c8t_T(), F = C8T_F;
  if (t < T.b_strain) {
    camPath(t, [c8t_k(V.t, F.cos[0]), c8t_k(T.dive0, F.cos[1]), c8t_k(T.b_strain, F.dive)]); c8t_cosmos(t);
    const u = clamp((t - T.dive0) / (T.b_strain - T.dive0)); if (u > 0.4) { screen(); X.fillStyle = `rgba(255,236,220,${0.35 * (u - 0.4) / 0.6})`; X.fillRect(-10, -10, W + 20, H + 20); }   // a rush of light into the dive
    return;
  }
  const [kx, ky] = shake(t - T.bend, 9), hh = handheld(t, 2.2, 11);
  camPath(t, [c8t_k(T.b_strain, F.strain0), c8t_k(T.b_strain + 0.45, F.strain1), c8t_k(T.tilt0, F.strain1), c8t_k(T.tilt1, F.strain2), c8t_k(V.t1, F.strain3)], hh[0] + kx, hh[1] + ky);
  const sq = t > T.squeeze && t < T.wide - 0.05;
  const w = c8t_place(t, { atlas: { brow: -1, eyes: sq ? 'closed' : 'half', mouth: t > T.breath && t < T.breath + 0.7 ? 'O' : 'frown', blink: false } });
  c8t_sweat(t, w.atlas, T.b_strain);
  const d = t - T.b_strain; if (d < 0.2) { screen(); X.fillStyle = `rgba(255,236,220,${0.35 * (1 - d / 0.2)})`; X.fillRect(-10, -10, W + 20, H + 20); }
});
VIEW('c8_atlas.face', (t, V) => {
  const T = c8t_T(), F = C8T_F.face; camPath(t, [c8t_k(V.t, F[0]), c8t_k(V.t1, F[1])]);
  const up = ease((t - T.upC) / 0.3) * (1 - ease((t - T.backC) / 0.4)), bl = t > T.blink && t < T.blink + 0.38;
  const w = c8t_place(t, { atlas: { brow: lerp(-0.6, -1.05, ease((t - T.browDown) / 0.3)), eyes: bl ? 'closed' : 'half', up: up * 0.95, blink: false,
    mouth: t > T.backC + 0.1 && t < T.backC + 0.6 ? 'O' : 'frown' } });
  c8t_sweat(t, w.atlas, V.t - 0.4);
  placeCue(t, T.card0, T.card1, 'HESIOD, THEOGONY', 'NO REASON GIVEN');
});
VIEW('c8_atlas.menoetius', (t, V) => {
  const T = c8t_T(), F = C8T_F; camPath(t, [c8t_k(V.t, F.menoetius[0]), c8t_k(T.fold - 0.05, F.menoetius[1]), c8t_k(T.fold + 0.55, F.men2[0]), c8t_k(V.t1, F.men2[1])]);
  const sl = ease((t - T.slide) / 0.35), wor = ease((t - T.storm) / 0.4);
  const w = c8t_crag(t, { atlas: { shift: sl, brow: lerp(-0.7, 0.6, wor), mouth: wor > 0.5 ? 'flat' : 'frown', eyes: 'half' } });
  c8t_tag(t, w.men, T.tagM, T.tagMEnd, 'MENOETIUS', 330, -230);
});
VIEW('c8_atlas.bolt', (t, V) => {
  const T = c8t_T(); let [kx, ky] = shake(t - T.hit, 24); const [k2, k3] = shake(t - T.brk, 12); kx += k2; ky += k3;
  viewCam(t, V, C8T_F, kx, ky);
  const fl = c8t_flash(t), shut = t > T.hit - 0.02 && t < T.aOpen;
  const w = c8t_crag(t, { sil: true, atlas: { sil: fl > 0.5, dim: fl > 0.5 ? undefined : clamp(fl * 1.4), eyes: shut ? 'closed' : 'half', brow: 0.5, mouth: 'flat', blink: false, tilt: shut ? 0.08 : 0 } });
  c8t_bolt(t, C8T_CR.mx + 10, C8T_CR.my - 140);
  if (t > T.hit - 0.02 && t < T.hit + 0.12) { screen(); X.fillStyle = `rgba(255,255,255,${0.6 * (1 - (t - T.hit + 0.02) / 0.14)})`; X.fillRect(-10, -10, W + 20, H + 20); }
});
VIEW('c8_atlas.pass', (t, V) => {
  const T = c8t_T(), hh = handheld(t, 1.2, 13); viewCam(t, V, C8T_F, hh[0], hh[1]);
  const fol = ease((t - T.out) / 0.5);                                // Atlas's eyes go down to them, follow Day to the door
  c8t_place(t, { atlas: { shift: lerp(0, t < T.nod ? 0.3 : 1, fol), up: -0.5 * fol, brow: lerp(-0.7, -0.2, fol), eyes: 'half', tilt: 0.06 * c8t_nodK(t, T.nod + 0.15) / 0.3 } });
});
VIEW('c8_atlas.light', (t, V) => {                                // + beat twins ("Night's children"): across to the doorway
  const T = c8t_T(); viewCam(t, V, C8T_F);
  const shut = t > T.shut && t < T.open, sigh = t > T.sigh && t < T.sigh + 0.8;
  const w = c8t_place(t, { atlas: { eyes: shut ? 'closed' : 'half', blink: false, mouth: sigh ? 'O' : 'frown', brow: shut ? -0.3 : -0.8, dim: 0.35 * (1 - c8t_light(t)), tilt: sigh ? -0.04 : 0 } });
  if (t < T.b_twins + 0.5) {                                          // the gold light leaving his face, the blue coming (gone as the camera crosses to the door)
    const k = 1 - ease((t - T.b_twins) / 0.5), warm = (1 - ease((t - T.lightGo - 0.3) / 1.6)) * k, [hx, hy] = w2s(w.atlas.head[0], w.atlas.head[1]); screen();
    X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(hx + 260, hy - 40, 20, hx + 260, hy - 40, 620); g.addColorStop(0, `rgba(150,110,40,${0.45 * warm})`); g.addColorStop(1, 'rgba(150,110,40,0)'); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20); X.restore();
    X.fillStyle = `rgba(30,50,130,${0.22 * (1 - c8t_light(t)) * k})`; X.fillRect(-10, -10, W + 20, H + 20);
  }
  if (t > T.b_twins) { screen(); c8t_tag(t, w.sleep, T.tagS, T.tagEnd, 'SLEEP', -300, -230); c8t_tag(t, w.death, T.tagD, T.tagEnd, 'DEATH', 300, -230); }
});
VIEW('c8_atlas.sleep', (t, V) => {
  const T = c8t_T(); viewCam(t, V, C8T_F); c8t_village(t); c8t_sleepFloat(t);
});
VIEW('c8_atlas.death', (t, V) => {                                // + beat grip ("Whoever he caught"): down to his hand
  const T = c8t_T(); viewCam(t, V, C8T_F);
  const stop = V.t + 0.05, up = ease((t - T.rise) / 0.5);              // his breathing stops: still as metal; then his hand rises open
  const w = c8t_place(t, { twins: { deathT: Math.min(t, stop), deathDim: 0.08, deathR: [lerp(0.08, 0.32, up), lerp(0.98, 0.5, up)] } });
  if (w.death) {
    const [hx, hy] = w.death.head, R = w.death.R, d = (t - T.glint) / 0.9;
    if (d > 0 && d < 1) { X.save(); circ(hx, hy, R); X.clip(); const gx = hx - R * 1.4 + d * R * 2.8, gr = X.createLinearGradient(gx - 10, 0, gx + 10, 0);   // a cold glint slides across his face
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(235,245,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = gr; X.save(); X.translate(gx, hy); X.rotate(0.35); X.fillRect(-10, -R * 1.5, 20, R * 3); X.restore(); X.restore(); }
    if (t > T.rise - 0.2) c8t_ironHand(t, w.death.hands[1][0], w.death.hands[1][1], 1.3);
  }
});

SHOT('c8_atlas', {
  plan(S) {
    const T = c8t_T();
    sfx(T.zeus + 0.1, 'thunder-distant', 0.22);                                                  // a far flicker in the vault; his eyes go up
    sfx(T.dip1 + 0.02, 'creak-ship-hull', 0.3); // the sky sags; grit falls
    sfx(T.tagA + 0.02, 'pop-explainer', 0.3); typeTicks('ATLAS', T.tagA + 0.2, 34, 0.22);
    sfx(T.exhale, 'breathing-strong', 0.22);                                                      // a breath out under the weight
    sfx(T.regrip1 + 0.05, 'creak-ship-hull', 0.22);
    // the dive into him
    sfx(T.bend, 'stone-holds', 0.9); // the sky creaks on his hands on "made to hold up"
    sfx(T.breath, 'breathing-strong', 0.5);                                                       // Atlas strains on "the wide sky"
    sfx(T.card0 + 0.02, 'pop-explainer', 0.3); typeTicks('NO REASON GIVEN', T.card0 + 0.32, 28, 0.2);
    sfx(T.backC + 0.1, 'breathing-strong', 0.2);                                                  // a short breath as he looks back down
    sfx(T.tagM + 0.02, 'pop-explainer', 0.3); typeTicks('MENOETIUS', T.tagM + 0.2, 34, 0.22);
    sfx(T.storm + 0.1, 'thunder-distant', 0.45);                                                  // the clouds gather
    sfx(T.fold, 'robes-rustle', 0.9);                                                             // he folds his arms
    sfx(T.hit - 0.04, 'kirin-thunder', 0.85); sfx(T.hit, 'impact-cinematic-big', 0.45);          // the bolt strikes on "struck him"
    sfx(T.flick, 'kirin-crack', 0.45); sfx(T.flick + 0.05, 'rock-crack', 0.5);                    // a second flicker; the crag cracks
    sfx(T.brk, 'rock-crack', 0.4); sfx(T.down, 'debris-fall', 0.65); sfx(T.brk + 0.2, 'whoosh-air', 0.3);   // the tip breaks, he drops into the dark
    for (let k = 0; k < 5; k++) sfx(T.v_pass.t + 0.2 + k * 0.62, 'grass-step', 0.12);             // Day's soft steps
    for (let k = 0; k < 3; k++) sfx(T.out + 0.5 + k * 0.62, 'grass-step', 0.1);                  // Night's
    // the nod as they pass
    sfx(T.thresh + 0.1, 'metal-tap-pin', 0.18);                                                   // Day's foot on the bronze threshold
    sfx(T.sigh, 'vox-sigh', 0.8);                                                                 // Atlas: a long breath out on "at the beginning"
    sfx(T.regrip2 + 0.05, 'creak-ship-hull', 0.22);
    // across to the door
    sfx(T.emerge + 0.1, 'robes-rustle', 0.8);                                                     // the twins step out
    sfx(T.tagS + 0.02, 'pop-explainer', 0.28); typeTicks('SLEEP', T.tagS + 0.2, 34, 0.2);
    sfx(T.tagD + 0.02, 'pop-explainer', 0.28); typeTicks('DEATH', T.tagD + 0.2, 34, 0.2);
    sfx(T.hands, 'choir-angelic', 0.14); sfx(T.hands + 0.1, 'magic-glitter', 0.14);              // Sleep opens his hands over the village
    sfx(T.v_sleep.t + 1.0, 'lamp-gutter-out', 0.35); sfx(T.v_sleep.t + 1.9, 'lamp-gutter-out', 0.25);   // the first lamps go out
    sfx(T.yawn + 0.05, 'yawn-male', 0.7);                                                         // the shepherd yawns on "kind"
    sfx(T.lie + 0.4, 'sheep', 0.3);                                                               // a sheep settles by him
    sfx(T.glint + 0.05, 'metal-tap-pin', 0.22);                                                   // the cold glint
    sfx(T.fist0 + 0.3, 'gear-metal-lock', 0.6);                                                   // the iron fist closes on "never let go"
  },
  get amb() { const T = c8t_T(); return [{ name: 'wind-hills', gain: 0.2 }, { name: 'bed-night-crickets', gain: 0.16, t0: T.v_sleep.t, t1: T.v_death.t }]; },
});
