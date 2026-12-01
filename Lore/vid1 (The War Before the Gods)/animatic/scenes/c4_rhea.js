// c4_rhea (othrys_hall), script v2.1: "Kronos married his sister Rhea. But Earth and Sky, his parents, warned him what fate had in
// store. One day, his own son would overthrow him. It sounded a lot like the vengeance his father had promised."
// Round 2 (27 Nov), rebuilt on the v2.1 block (owner notes: more life, faces that feel, characters that interact, sounds).
// Views: queen (medium: Rhea walks in from the left and steps up onto the dais; Kronos rises off the throne, proud, and holds out his
// hand; she takes it on "married", tag RHEA; she bows her head on "Rhea"; the torches flare on both sides of them) | warn (wide: on
// "But Earth and Sky" the hall darkens, the torches gutter, the curtain lifts, the window turns to night; she lets go and backs off the
// dais, hand to her chest; he sits back down slowly; Gaia's face rises out of the floor (green light, stones grinding, eyes open on
// "Earth"), the Sky's scarred face fills the window (blue light, eyes open on "Sky"); Rhea turns to them, Kronos looks from one to the
// other; on "warned" the faces lean toward the throne, their lights cross on him; Gaia's bubble; he leans back, still; Rhea turns to
// him) | prophecy (close: his still face in the two lights, a bead of sweat runs down his temple; at the left edge, out of focus, Rhea
// with her hand at her chest looking at the faces; on "overthrow him" she turns to him and gasps) | memory (insert, in the torch
// shadow: his left hand on the throne's arm, fingers twitching; on "the vengeance" it closes into a fist, the stone cracks and sheds
// dust, and a memory panel opens on the right: the scarred starry face shouting, the hand of stars pointing down, "Titans!"; on
// "promised" a flash of lightning in the memory and the starry hand jabs down; the fist trembles).
// LORE: Ouranos is never afraid (he frowns, warns, shouts); after chapter 3 his face is scarred and far.
// Layout: 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c4r_t = null;
function c4r_T() {
  if (c4r_t) return c4r_t;
  const sh = TL.shots.find(s => s.id === 'c4_rhea'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, kronos: w('Kronos married'), married: w('married'), sister: w('sister Rhea'), rhea: w('Rhea'), but: w('But Earth'),
    earth: w('Earth and Sky'), sky: w('Sky his parents'), parents: w('his parents'), warned: w('warned him'), fate: w('fate had'), store: w('in store'),
    oneday: w('One day'), son: w('own son'), over: w('overthrow him'), sounded: w('It sounded'), veng: w('the vengeance'),
    father: w('his father had'), promised: w('promised') };
  for (const n of ['queen', 'warn', 'prophecy', 'memory']) T['v_' + n] = view(n).t;
  // queen: she walks in and steps up; he rises, holds out his hand; the clasp on "married"; the bow on "Rhea"; the torches flare
  T.arrive = T.married + 0.2;                                            // she stops beside the throne (on the dais)
  T.rise = T.kronos + 0.02; T.handOut = T.rise + 0.34; T.reach = T.married - 0.02; T.clasp = T.married + 0.3;
  T.smile = T.clasp + 0.08; T.flare = T.sister + 0.06; T.bow = T.rhea + 0.0;
  T.steps = [T.v_queen + 0.08, T.v_queen + 0.4, T.v_queen + 0.72, T.arrive - 0.02];   // her four steps (the last one up onto the dais)
  T.tagR = T.v_queen + 0.45; T.tagREnd = T.v_warn - 0.06;
  // warn: the hall darkens; she lets go and backs off; he sits; the faces rise; they lean in on "warned"; Gaia's bubble
  T.dark = T.but + 0.02; T.let = T.but + 0.02; T.back0 = T.but + 0.14; T.back1 = T.back0 + 0.7;
  T.sit0 = T.but + 0.08; T.sitAt = T.sit0 + 0.42; T.sit1 = T.sitAt + 0.42;        // slowly: knees giving, the seat, the arms onto the armrests
  T.gUp = T.earth - 0.04; T.gEyes = T.earth + 0.12; T.sUp = T.sky - 0.28; T.sEyes = T.sky + 0.06;
  T.rFear = T.earth + 0.12; T.rTurn = T.back1 + 0.02; T.rUp = T.sky + 0.18;          // her eyes go big on Gaia; she turns to the faces; up at the window
  T.kGaia = T.earth + 0.1; T.kSky = T.sky + 0.12; T.kDown = T.parents + 0.05;        // where he looks
  T.lean = T.warned; T.rBack = T.warned + 0.12;                                       // the faces lean in; she turns back to him
  T.bub = T.warned + 0.16; T.bubEnd = T.v_prophecy - 0.06;
  T.rFaces = T.store + 0.3;                                                           // she looks back at the faces
  T.sweat = T.store - 0.1;                                                            // the bead of sweat appears
  // prophecy: his brow deepens on "son", the mouth tightens on "overthrow"; she turns to him and gasps on "overthrow him"
  T.kSon = T.son + 0.02; T.kOver = T.over + 0.04; T.rGasp = T.over + 0.06;
  // memory: fingers twitch on "sounded", the fist closes on "the vengeance", lightning in the memory on "promised"
  T.twitch = T.sounded + 0.1; T.grip = T.veng + 0.04; T.mem = T.veng + 0.06; T.memBub = T.mem + 0.14; T.flash = T.promised + 0.02;
  return (c4r_t = T);
}

// ---------- 2. the world ----------
const C4R_KS = 0.65, C4R_RS = 0.62;                                                 // Kronos (as c4_king / c4_first), Rhea
const C4R_SEAT = { x: THRONE.x, y: GROUND - THRONE.step };                          // his seat: feet on the dais step (y 840)
const C4R_RX0 = 790, C4R_RX1 = 1110, C4R_RX2 = 1010;                                // Rhea: walks in from 790, stops on the dais at 1110, backs off to 1010
const C4R_CLASP = [1176, 652];                                                      // where their hands meet
const C4R_GAIA = { x: 600, y: 950, s: 0.9 };                                        // Gaia's face in the floor (left, clear of the people)
const C4R_SKY = { x: 455, y: 420, s: 1.3, far: 0.55 };                              // the Sky's face filling the window
const C4R_KSKIN = '#c9a27e', C4R_RSKIN = '#e0b48c';
const c4r_dais = x => lerp(GROUND, GROUND - THRONE.step, ease((x - 1050) / 40));     // the floor, then the dais step at x ~1070
// the arm vector (arm lengths, as god() takes it) that puts a hand at world (tx, ty); drop = the seated drop (40 * s)
function c4r_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const c4r_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const C4R_CHEST = [-0.3, 0.3];                                                      // a hand at her chest

// how dark the hall is: c4_king left it dimmed (~0.3); the flare warms it; on "But" it goes dark
function c4r_dark(t) { const T = c4r_T(); return lerp(0.28, 0.16, ease((t - T.flare) / 0.4)) + 0.46 * ease((t - T.dark) / 0.8); }
function c4r_flare(t) { const T = c4r_T(), d = t - T.flare; if (d <= 0) return 0; return d < 0.18 ? easeOut(d / 0.18) : Math.max(0.35, 1 - (d - 0.18) / 1.0); }
function c4r_gut(t) { return ease((t - c4r_T().dark) / 0.5); }                       // the torches gutter in the dark wind
function c4r_lean(t) { return ease((t - c4r_T().lean) / 0.8); }

// ---------- the people as functions of t ----------
// Kronos: { x, y, pose, L, R, fore (forearms on the armrests), look, lookUp, tilt, brow, mouth, eyes, blink, smile }
function c4r_k(t) {
  const T = c4r_T(), S = C4R_SEAT, s = C4R_KS, dk = 40 * s;
  const armL = c4r_arm(S.x, S.y, s, -1, 1232, 736, dk), armR = c4r_arm(S.x, S.y, s, 1, 1368, 736, dk);   // hands where the armrests hold them
  const clasp = c4r_arm(S.x, S.y, s, -1, C4R_CLASP[0], C4R_CLASP[1]);
  // face: cold (as c4_king left him) -> proud as he rises -> a small smile at the clasp -> cold and still from "But"
  const proud = ease((t - T.rise) / 0.3) * (1 - ease((t - T.but) / 0.3));
  let brow = lerp(1.1, 0.15, proud), mouth = t > T.smile && t < T.but ? 'smile' : 'flat', tilt = -0.06 * proud, look = 0, lookUp = 0, eyes = 'half', blink;
  if (t >= T.but) {                                                                  // looks: Gaia (down-left), the Sky (up), Gaia again, then still
    lookUp = t < T.kGaia ? 0 : t < T.kSky ? -0.7 : t < T.kDown ? 0.65 : t < T.lean ? -0.5 : -0.15;
    tilt = t < T.kGaia ? 0 : t < T.kSky ? 0.08 : t < T.kDown ? -0.06 : t < T.lean ? 0.05 : -0.05 * ease((t - T.lean) / 0.5);   // he leans back as they lean in
    brow = lerp(1.1, 1.3, ease((t - T.lean) / 0.5)) + 0.2 * ease((t - T.kSon) / 0.3);
    mouth = t > T.kOver ? 'frown' : 'flat'; blink = t > T.lean ? false : undefined;
  }
  if (t < T.rise) return { x: S.x, y: S.y, pose: 'sit', fore: true, look: -0.4, lookUp, tilt, brow, mouth, eyes };
  if (t < T.handOut) { const u = ease((t - T.rise) / (T.handOut - T.rise));       // he heaves up off the seat
    return { x: S.x, y: S.y - 7 * Math.sin(u * Math.PI), pose: u < 0.45 ? 'sit' : 'stand', fore: u < 0.45, foreLift: u * 2, L: c4r_mix(armL, POSE.rest, u), R: c4r_mix(armR, POSE.rest, u), look: -0.6, lookUp, tilt, brow, mouth, eyes }; }
  if (t < T.sit0) {                                                                  // standing in front of the throne, his hand held out to her
    const out = ease((t - T.handOut) / 0.32), back = ease((t - T.let) / 0.35);
    return { x: S.x, y: S.y, pose: 'stand', L: c4r_mix(c4r_mix(POSE.rest, clasp, out), POSE.rest, back), R: 'rest', look: -0.6, lookUp, tilt, brow, mouth, eyes, blink }; }
  if (t < T.sitAt) { const u = ease((t - T.sit0) / (T.sitAt - T.sit0));             // slowly down: the knees give
    return { x: S.x, y: S.y + 12 * u, pose: 'stand', L: c4r_mix(c4r_mix(clasp, POSE.rest, ease((t - T.let) / 0.35)), [0.3, 0.5], u), R: c4r_mix(POSE.rest, [0.3, 0.5], u), look: -0.3, lookUp, tilt, brow, mouth, eyes, blink }; }
  const d = t - T.sitAt, settle = 5 * Math.exp(-9 * d) * Math.cos(15 * d), u = ease(d / (T.sit1 - T.sitAt));
  if (t < T.sit1) return { x: S.x, y: S.y + settle, pose: 'sit', L: c4r_mix([0.3, 0.5], armL, u), R: c4r_mix([0.3, 0.5], armR, u), look: -0.3, lookUp, tilt, brow, mouth, eyes, blink };
  return { x: S.x, y: S.y, pose: 'sit', fore: true, look: -0.3, lookUp, tilt, brow, mouth, eyes, blink };
}
// Rhea: { x, y, flip, walk, L, R, look, lookUp, tilt, brow, mouth, eyes, blink }
function c4r_r(t) {
  const T = c4r_T(), s = C4R_RS, tt = twos(t);
  let x, walk = 0;
  if (t < T.arrive) { const u = clamp((t - T.v_queen) / (T.arrive - T.v_queen)); x = lerp(C4R_RX0, C4R_RX1, u * (1.15 - 0.15 * u)); walk = 2.6; }
  else if (t < T.back0) x = C4R_RX1;
  else if (t < T.back1) { const u = ease((t - T.back0) / (T.back1 - T.back0)); x = lerp(C4R_RX1, C4R_RX2, u); walk = 2.2; }
  else x = C4R_RX2;
  const y = c4r_dais(x);
  const clasp = c4r_arm(C4R_RX1, c4r_dais(C4R_RX1), s, 1, C4R_CLASP[0], C4R_CLASP[1]);
  const reach = ease((t - T.reach) / 0.3), let_ = ease((t - T.let) / 0.4);
  let R = c4r_mix(c4r_mix(POSE.rest, clasp, reach), C4R_CHEST, let_), L = 'rest';
  // facing: right (to him); turned to the faces (left) after she backs off; back to him on "warned"; to the faces again; to him on "overthrow"
  const toFaces = (t > T.rTurn && t < T.rBack) || (t > T.rFaces && t < T.rGasp);
  const flip = toFaces;
  // face
  let look = 0.3, lookUp = 0.1, tilt = 0, brow = 0, mouth = 'flat', eyes = 'open', blink;
  if (t < T.but) {                                                                   // calm: a soft smile at him; the head bows on "Rhea"
    mouth = t > T.clasp - 0.05 ? 'smile' : 'flat'; lookUp = 0.15;
    const bw = t > T.bow ? Math.sin(clamp((t - T.bow) / 0.7) * Math.PI) : 0; tilt = 0.14 * bw - 0.03 * ease((t - T.clasp) / 0.3); lookUp -= 0.6 * bw;
  } else {                                                                           // worried
    brow = flip ? -0.9 : 0.9; eyes = t > T.rFear ? 'big' : 'open';                // worried (the brow's sign flips with her facing) blink = t > T.rFear ? false : undefined;
    mouth = (t > T.rFear && t < T.rFear + 0.45) || (t > T.rGasp && t < T.rGasp + 0.55) ? 'O' : 'frown';
    if (flip) { if (t > T.rFaces) { lookUp = 0.45; tilt = -0.06; } else { lookUp = t < T.rUp ? -0.6 : 0.55; tilt = t < T.rUp ? 0.1 : -0.08; } }
    else { lookUp = t < T.rTurn ? -0.2 : 0.1; tilt = 0.03; }
    if (t > T.rGasp) { const j = Math.sin(clamp((t - T.rGasp) / 0.3) * Math.PI); tilt = -0.08 * j; }   // the gasp: the head jerks back
  }
  return { x, y, flip, walk, L, R, look, lookUp, tilt, brow, mouth, eyes, blink, s };
}

// ---------- props and light ----------
// Gaia's face rising out of the floor stones (green light, little stones jumping as the floor parts), leaning toward the throne
function c4r_gaia(t, dk) {
  const T = c4r_T(), a = ease((t - T.gUp) / 0.8); if (a <= 0) return null;
  const ln = c4r_lean(t), tt = twos(t), G = C4R_GAIA, x = G.x + 70 * ln, y = G.y + 26 * (1 - a);
  const gg = X.createRadialGradient(x, y, 30, x, y, 360); gg.addColorStop(0, `rgba(120,220,110,${0.42 * a * (0.85 + 0.15 * Math.sin(tt * 3))})`); gg.addColorStop(1, 'rgba(120,220,110,0)');
  X.fillStyle = gg; X.fillRect(x - 380, y - 380, 760, 760);                            // her green light
  const talk = t > T.bub + 0.17 && t < T.bub + 1.2 && Math.floor(tt * 6) % 3 !== 2;
  X.save(); X.globalAlpha = a;
  const g = GAIA_FACE(t, x, y, G.s * (0.8 + 0.2 * a), { kind: 'floor', dark: 0.2 * dk, eyes: t < T.gEyes ? 'closed' : 'open', look: lerp(0.4, 1, ln), up: 0.6, brow: 0.25,
    mouth: talk ? 'O' : 'flat', lean: 0.3 * ln });
  X.restore();
  const rise = t - T.gUp; if (rise > 0 && rise < 1.0) for (let i = 0; i < 9; i++) {   // floor stones jumping as she rises
    const u = clamp(rise / (0.5 + 0.4 * rnd(i))), px = x + (rnd(i * 3) - 0.5) * 460, py = y - 40 + (rnd(i * 7) - 0.5) * 80 - Math.sin(u * Math.PI) * (26 + 30 * rnd(i));
    if (u < 1) { rr(px - 6, py - 4, 12, 9, 3); X.fillStyle = mixC('#6a6058', '#1a1a20', dk); X.fill(); } }
  return g;
}
// inside the window: day turns to night (overlay + stars), the Sky's scarred face fills it, leaning toward the throne
function c4r_windowSky(t) {
  const T = c4r_T(), n = ease((t - T.dark) / 0.8), tt = twos(t);
  if (n > 0) { X.fillStyle = `rgba(8,12,34,${0.9 * n})`; X.fillRect(200, 120, 500, 600);
    for (let i = 0; i < 40; i++) { circ(230 + rnd(i * 2.3) * 440, 150 + rnd(i * 4.1) * 520, 1.4 + 2.2 * rnd(i)); X.fillStyle = `rgba(255,250,225,${n * (0.35 + 0.65 * Math.abs(Math.sin(tt * 1.3 + i)))})`; X.fill(); } }
  const a = ease((t - T.sUp) / 0.9); if (a <= 0) return;
  const ln = c4r_lean(t), S = C4R_SKY;
  const gl = X.createRadialGradient(S.x, S.y, 40, S.x, S.y, 320); gl.addColorStop(0, `rgba(110,140,255,${0.35 * a})`); gl.addColorStop(1, 'rgba(110,140,255,0)'); X.fillStyle = gl; X.fillRect(200, 120, 500, 600);
  X.save(); X.globalAlpha = a;
  OURANOS_FACE(t, S.x + 34 * ln, S.y + 16 * ln, S.s * (1 + 0.06 * ln), { far: S.far, scar: 1, brow: -0.5, eyes: t < T.sEyes ? 'closed' : 'open', look: lerp(0.3, 1, ln), lookDown: 0.8, mouth: 'flat' });
  X.restore();
}
// the blue light from the window spilling into the hall (on the wall left of the window and the floor before it)
function c4r_skyGlow(t) { const a = ease((t - c4r_T().sUp) / 0.9); if (a <= 0) return;
  const g = X.createRadialGradient(450, 420, 120, 450, 420, 700); g.addColorStop(0, `rgba(90,120,240,${0.2 * a})`); g.addColorStop(1, 'rgba(90,120,240,0)'); X.fillStyle = g; X.fillRect(-300, -300, 1500, 1500); }
// the two lights reaching the throne once the faces lean in (blue from the window high, green from the floor low): they cross on Kronos
function c4r_beams(t) {
  const ln = c4r_lean(t); if (ln <= 0) return; const tt = twos(t), sh = 0.85 + 0.15 * Math.sin(tt * 3), S = C4R_SKY, G = C4R_GAIA;
  X.save(); X.globalCompositeOperation = 'lighter'; X.filter = `blur(${Math.round(10 * CAM.z)}px)`;   // soft-edged shafts of light
  X.globalAlpha = 0.13 * ln * sh; P([[S.x + 120, 300], [S.x + 150, 520], [1330, 700], [1300, 560]]); X.fillStyle = '#7a90ff'; X.fill();
  X.globalAlpha = 0.12 * ln * sh; P([[G.x + 110, 930], [G.x + 170, 1010], [1330, 680], [1290, 600]]); X.fillStyle = '#9adf7a'; X.fill();
  X.restore();
}
// the two lights on Kronos's face (blue from the window, upper left; green from below)
function c4r_faceLight(t, g) {
  const a = Math.max(c4r_lean(t), 0.35 * ease((t - c4r_T().sUp) / 0.9)); if (a <= 0 || !g) return; const [hx, hy] = g.head, R = g.R;
  X.save(); X.globalCompositeOperation = 'lighter';
  const g1 = X.createRadialGradient(hx - R * 0.8, hy - R * 0.5, 2, hx - R * 0.8, hy - R * 0.5, R * 1.9); g1.addColorStop(0, `rgba(90,110,230,${0.34 * a})`); g1.addColorStop(1, 'rgba(90,110,230,0)'); X.fillStyle = g1; circ(hx - R * 0.8, hy - R * 0.5, R * 1.9); X.fill();
  const g2 = X.createRadialGradient(hx - R * 0.6, hy + R * 1.1, 2, hx - R * 0.6, hy + R * 1.1, R * 1.8); g2.addColorStop(0, `rgba(110,200,80,${0.2 * a})`); g2.addColorStop(1, 'rgba(110,200,80,0)'); X.fillStyle = g2; circ(hx - R * 0.6, hy + R * 1.1, R * 1.8); X.fill();
  X.restore();
}
// a bead of sweat at his front temple that slowly runs down to the cheek
function c4r_sweat(t, g) {
  const T = c4r_T(), a = ease((t - T.sweat) / 0.3); if (a <= 0 || !g) return; const [hx, hy] = g.head, R = g.R, d = Math.max(0, t - T.sweat - 0.4);
  const run = Math.min(1, d / 3.2), x = hx - R * 0.78 + run * R * 0.06, y = hy - R * 0.38 + run * R * 0.75, r = R * 0.1 * a;
  if (run > 0.05) { X.strokeStyle = 'rgba(170,215,245,.55)'; X.lineWidth = r * 0.7; X.beginPath(); X.moveTo(hx - R * 0.78, hy - R * 0.38); X.lineTo(x, y - r); X.stroke(); }   // its wet trail
  X.beginPath(); X.moveTo(x, y - r * 1.9); X.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x, y + r); X.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 1.9); X.fillStyle = '#9fd0f0'; X.fill();
  X.lineWidth = Math.max(1, r * 0.25); X.strokeStyle = '#4a7fa8'; X.stroke(); circ(x - r * 0.3, y - r * 0.3, r * 0.28); X.fillStyle = '#fff'; X.fill();
}
// the torches: they flare up on "his sister Rhea" (big flame, a glow, sparks), then gutter in the dark wind on "But" (low flame, smoke)
function c4r_torchFx(t, x, y, seed) {
  const T = c4r_T(), tt = twos(t), f = c4r_flare(t) * (1 - c4r_gut(t)), gt = c4r_gut(t);
  if (f > 0) {
    const g = X.createRadialGradient(x, y - 20, 10, x, y - 20, 290); g.addColorStop(0, `rgba(255,200,110,${0.42 * f})`); g.addColorStop(1, 'rgba(255,200,110,0)'); X.fillStyle = g; X.fillRect(x - 300, y - 320, 600, 600);
    const fl = 1 + 0.18 * Math.sin(tt * 13 + seed), k = 1 + 0.55 * f;
    P([[x - 22, y], [x - 14 * fl * k, y - 50 * fl * k], [x - 2, y - 84 * fl * k], [x + 14 * fl * k, y - 46 * fl * k], [x + 22, y]]); X.fillStyle = '#ffa63a'; X.fill();
    P([[x - 11, y], [x, y - 50 * fl * k], [x + 11, y]]); X.fillStyle = '#fff2b8'; X.fill();
    for (let i = 0; i < 10; i++) { const u = ((t - T.flare) * 0.9 + rnd(i * 3 + seed)) % 1; circ(x + Math.sin(u * 7 + i) * 16 + (rnd(i) - 0.5) * 30, y - 60 - u * 80 * k, 2.6 * (1 - u)); X.fillStyle = `rgba(255,214,120,${f * (1 - u)})`; X.fill(); }   // sparks rising
  }
  if (gt > 0) {                                                                       // guttering: the flame shrinks and bends in the wind, smoke streams
    const g = X.createRadialGradient(x, y - 20, 10, x, y - 20, 240); g.addColorStop(0, `rgba(14,12,20,${0.5 * gt})`); g.addColorStop(1, 'rgba(14,12,20,0)'); X.fillStyle = g; X.fillRect(x - 250, y - 270, 500, 500);
    ell(x, y - 30, 24, 40); X.fillStyle = `rgba(46,42,52,${0.95 * gt})`; X.fill();
    const lean = 0.6 + 0.3 * Math.sin(tt * 5 + seed), f2 = 0.5 + 0.25 * Math.abs(Math.sin(tt * 9 + seed));
    P([[x - 8, y], [x + lean * 18, y - 30 * f2], [x + lean * 30, y - 44 * f2], [x + 8, y]]); X.fillStyle = '#ff9a3a'; X.fill();
    for (let i = 0; i < 4; i++) { const u = (tt * 0.6 + i / 4 + seed * 0.13) % 1; ell(x + u * 70 + Math.sin(u * 6 + i) * 8, y - 50 - u * 130, 12 + u * 22, 8 + u * 12); X.fillStyle = `rgba(70,66,76,${0.5 * gt * (1 - u)})`; X.fill(); }
  }
}
// a long curtain hanging at the window's right side: it stirs, then lifts into the hall when the night wind comes in
function c4r_curtain(t, dk) {
  const T = c4r_T(), tt = twos(t), gust = ease((t - T.dark) / 0.5) * (0.75 + 0.25 * Math.sin(tt * 2.2)), sw = Math.sin(tt * 1.6) * 8 + gust * 90;
  const col = mixC('#8a3a34', '#1e1016', dk), dkc = mixC('#5a2420', '#100a0e', dk);
  line(600, 132, 712, 132, 8, mixC('#3a3036', '#0e0c12', dk));                                         // the rod
  P([[620, 136], [700, 136], [702 + sw * 0.35, 380], [700 + sw * 0.8, 560], [690 + sw, 690 - gust * 30], [652 + sw * 0.9, 698 - gust * 26], [628 + sw * 0.5, 600], [622 + sw * 0.2, 380]]);
  X.fillStyle = col; X.fill(); X.lineWidth = 4; X.strokeStyle = dkc; X.stroke();
  X.strokeStyle = dkc; X.lineWidth = 3; for (const k of [0.3, 0.6]) { X.beginPath(); X.moveTo(620 + 80 * k, 140); X.quadraticCurveTo(622 + 80 * k + sw * 0.4, 420, 630 + 60 * k + sw * 0.9, 690 - gust * 28); X.stroke(); }   // folds
}

// ---------- the hall at time t (every view draws this same world) ----------
// o.dim: a dark layer behind the cast (the insert); o.blurR: Rhea out of focus (px); o.noR: Rhea not drawn; o.fist: the insert's fist
function c4r_hall(t, o = {}) {
  const T = c4r_T(), dk = c4r_dark(t), k = c4r_k(t), r = c4r_r(t);
  let kg = null, rg = null, gaia = null;
  PLACES.othrys_hall(t, { dark: dk, window: t > T.dark + 0.8 ? 'night' : 'day', bench: 1, windowSky: tt => c4r_windowSky(tt),
    back: () => {
      c4r_curtain(t, dk); c4r_skyGlow(t);
      gaia = c4r_gaia(t, dk);
      c4r_torchFx(t, 900, 420, 1); c4r_torchFx(t, 1720, 420, 2);
      c4r_beams(t);
      if (o.dim) { X.save(); screen(); X.fillStyle = `rgba(6,6,14,${o.dim})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
    },
    cast: () => {
      if (!o.noR) {
        if (o.blurR) X.filter = `blur(${o.blurR}px)`;
        rg = RHEA({ t, x: r.x, y: r.y, s: r.s, flip: r.flip, walk: r.walk, L: r.L, R: r.R, look: r.look, lookUp: r.lookUp, tilt: r.tilt, brow: r.brow, mouth: r.mouth,
          eyes: r.eyes, blink: r.blink, dim: 0.45 * dk });
        X.filter = 'none';
      }
      kg = KRONOS({ t, x: k.x, y: k.y, s: C4R_KS, flip: true, pose: k.pose, crown: 'dark', L: k.fore ? OTH_TUCK : k.L, R: k.fore ? OTH_TUCK : k.R, look: k.look, lookUp: k.lookUp,
        tilt: k.tilt, brow: k.brow, mouth: k.mouth, eyes: k.eyes, blink: k.blink, dim: 0.45 * dk });
      if (k.fore) {
        const lift = k.foreLift ? clamp(k.foreLift) : 0;
        if (!o.fist) OTH_FOREARM(kg, -1, { t, s: C4R_KS, dim: 0.45 * dk, lift, fingers: 'still' }); else o.fist(kg, dk);
        OTH_FOREARM(kg, 1, { t, s: C4R_KS, dim: 0.45 * dk, lift, fingers: 'still' });
      }
      if (!k.fore && t > T.clasp - 0.05 && t < T.let + 0.15 && rg) {                 // her fingers round his hand (the clasp)
        const h = kg.hands[0], sk = mixHex(C4R_RSKIN, '#0b0b14', 0.45 * dk); for (let i = 0; i < 3; i++) { ell(h[0] + 8 - i * 1, h[1] - 7 + i * 6, 4.2, 3.2, 0.3); X.fillStyle = sk; X.fill(); X.lineWidth = 1.6; X.strokeStyle = shade(C4R_RSKIN, 0.55); X.stroke(); } }
      c4r_faceLight(t, kg); c4r_sweat(t, kg);
      if (rg && r.flip === false && t > T.but) c4r_faceLightR(t, rg);
    } });
  return { k, r, kg, rg, gaia };
}
function c4r_faceLightR(t, g) {                                                       // a little of the faces' light on her too
  const a = 0.6 * ease((t - c4r_T().sUp) / 0.9); if (a <= 0) return; const [hx, hy] = g.head, R = g.R;
  X.save(); X.globalCompositeOperation = 'lighter'; const g1 = X.createRadialGradient(hx - R, hy, 2, hx - R, hy, R * 1.8); g1.addColorStop(0, `rgba(90,110,230,${0.22 * a})`); g1.addColorStop(1, 'rgba(90,110,230,0)'); X.fillStyle = g1; circ(hx - R, hy, R * 1.8); X.fill(); X.restore();
}

// the insert's fist: his left forearm on the armrest (as OTH_FOREARM), the hand twitching, then closing into a fist that trembles;
// the stone cracks under it and sheds dust
function c4r_fist(t) {
  return (g, dk) => {
    const T = c4r_T(), s = C4R_KS, robe = mixHex('#4a5060', '#0b0b14', 0.45 * dk), skin = mixHex(C4R_KSKIN, '#0b0b14', 0.45 * dk), ol = shade(robe, 0.6), ok = shade(skin, 0.55), tt = twos(t);
    const gr = ease((t - T.grip) / 0.28), tr = t > T.grip + 0.25 ? (rnd(Math.floor(tt * 12) * 1.3) - 0.5) * 1.6 : 0;
    const tw = t > T.twitch && t < T.twitch + 0.6 ? Math.max(0, Math.sin((t - T.twitch) / 0.6 * Math.PI * 2)) : 0;   // fingers lift and drop once
    const sh = [g.head[0] - 56 * s, g.head[1] + 84 * s], [ax, ay] = OTH_ARM_REST(-1), el = [ax - 8, ay - 2], hd = [ax + 6 + tr, ay + 14 + tr * 0.4];
    line(sh[0], sh[1], el[0], el[1], 32 * s + 4, ol); line(sh[0], sh[1], el[0], el[1], 32 * s, robe);
    line(el[0], el[1], hd[0], hd[1], 28 * s + 4, ol); line(el[0], el[1], hd[0], hd[1], 28 * s, robe);
    // the crack in the armrest's top and front, and the dust it sheds
    if (gr > 0.5) { const c = ease((gr - 0.5) * 2); X.strokeStyle = '#0a080c'; X.lineWidth = 1.1; X.beginPath(); X.moveTo(ax + 3, ay + 31); X.lineTo(ax + 7, ay + 34 + 5 * c); X.lineTo(ax + 4, ay + 36 + 10 * c); X.lineTo(ax + 8, ay + 38 + 16 * c); X.stroke();   // a hairline crack in the stone just under his fingers
      for (let i = 0; i < 8; i++) { const st = T.grip + 0.15 + rnd(i * 5) * 0.8; if (t < st) continue; const u = ((t - st) * 0.9) % 1; circ(ax + 6 + (rnd(i) - 0.5) * 6, ay + 34 + u * 26, 0.9); X.fillStyle = `rgba(160,150,160,${0.85 * (1 - u)})`; X.fill(); } }   // grit trickling from it
    // four fingers over the armrest's front edge: flat and still -> twitching -> curled tight into a fist (knuckles up, pale)
    for (let i = 0; i < 4; i++) { const fx = hd[0] - 6 + i * 4.4, up = tw * (i % 2 ? 3.5 : 2), len = lerp(10, 5, gr), y0 = hd[1] + 6 - 3 * gr;
      line(fx, y0, fx + 1.5 * gr, y0 + len - up, 6.2, ok); line(fx, y0, fx + 1.5 * gr, y0 + len - up, 4.2, skin); }
    circ(hd[0], hd[1] - 2 * gr, 17 * s * (1 - 0.12 * gr)); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ok; X.stroke();
    if (gr > 0.3) for (let i = 0; i < 4; i++) { ell(hd[0] - 7 + i * 4.6, hd[1] + 4 - 3 * gr, 2.0, 1.2); X.fillStyle = `rgba(236,214,190,${0.22 * gr})`; X.fill(); }   // the knuckles go pale
    // the thumb pressed along the armrest's top
    line(hd[0] - 9, hd[1] - 6, hd[0] - 1 + 3 * gr, hd[1] - 8 - 1 * gr, 6.4, ok); line(hd[0] - 9, hd[1] - 6, hd[0] - 1 + 3 * gr, hd[1] - 8 - 1 * gr, 4.4, skin);
  };
}
// the memory (c3_curse): Ouranos's scarred starry face shouting down, his hand pointing; a cloud-edged panel on the right of the insert
const C4R_MEM = { x: 1440, y: 560, k: 0.9, face: [1530, 720], fs: 0.82, hand: [1700, 400], hs: 0.75 };   // screen px
function c4r_memShape(s) { const m = C4R_MEM; X.beginPath(); for (const [dx, dy, r] of [[0, 0, 360], [-250, 60, 220], [240, -60, 230], [-120, -230, 210], [170, 230, 210], [-170, 260, 190], [290, 160, 170], [40, -300, 190]]) { const k = s * m.k; X.moveTo(m.x + dx * k + r * k, m.y + dy * k); X.arc(m.x + dx * k, m.y + dy * k, r * k, 0, Math.PI * 2); } }
function c4r_memory(t) {
  const T = c4r_T(), d = t - T.mem; if (d <= 0) return null;
  const s = Math.min(spring(d * 1.1), 1.04), tt = twos(t), fl = t > T.flash ? Math.max(0, 1 - (t - T.flash) / 0.35) : 0; screen();
  X.save(); c4r_memShape(s * 1.035); X.fillStyle = 'rgba(220,230,255,.6)'; X.fill(); X.restore();   // a pale rim
  X.save(); c4r_memShape(s); X.clip();
  const g = X.createLinearGradient(0, 60, 0, 1000); g.addColorStop(0, '#0c1230'); g.addColorStop(1, '#2a3664'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 60; i++) { circ(1060 + rnd(i * 3.3) * 820, 120 + rnd(i * 1.9) * 760, 1.5 + 2 * rnd(i * 5)); X.fillStyle = `rgba(255,250,225,${0.35 + 0.5 * Math.abs(Math.sin(tt * 1.2 + i))})`; X.fill(); }
  X.fillStyle = '#3e5a3a'; X.beginPath(); X.moveTo(1000, 1000); for (let x = 1000; x <= 1920; x += 40) X.lineTo(x, 900 + 24 * Math.sin(x * 0.01)); X.lineTo(1920, 1000); X.fill();   // the hills he cursed from
  if (fl > 0) { X.fillStyle = `rgba(230,236,255,${0.55 * fl})`; X.fillRect(0, 0, 1920, 1080);      // lightning on "promised"
    X.strokeStyle = `rgba(255,255,255,${fl})`; X.lineWidth = 6; X.beginPath(); X.moveTo(1180, 180); X.lineTo(1230, 320); X.lineTo(1200, 360); X.lineTo(1260, 520); X.stroke(); }
  const shout = d > 0.1 && Math.floor(tt * 6) % 3 !== 2 && t < T.t1 - 0.4;
  const f = OURANOS_FACE(t, C4R_MEM.face[0], C4R_MEM.face[1], C4R_MEM.fs, { scar: 1, brow: -1, look: -0.6, lookDown: 1, mouth: shout ? 'yell' : 'frown', eyes: 'open' });
  const jab = 18 * easeOut(d / 0.4) + (t > T.flash ? 26 * Math.sin(clamp((t - T.flash) / 0.3) * Math.PI) : 0);
  SKY_HAND(t, C4R_MEM.hand[0], C4R_MEM.hand[1] + jab, C4R_MEM.hs, { point: true, rot: 0.25 });
  X.fillStyle = 'rgba(150,170,220,.12)'; X.fillRect(0, 0, 1920, 1080);                                // a cold memory tint
  X.restore();
  return f;
}
// a torch shadow from the top of the insert (his face above the frame sits in it)
function c4r_topShadow(a) { screen(); const g = X.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, `rgba(4,4,10,${a})`); g.addColorStop(1, 'rgba(4,4,10,0)'); X.fillStyle = g; X.fillRect(-10, -10, W + 20, 540); }
// a warm flicker of torchlight (life in the close-ups)
function c4r_flicker(t, x, y, r, a) { const tt = twos(t), f = a * (0.75 + 0.25 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1));
  const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(255,190,110,${f})`); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c4r_f = (z, x, y) => [z, x / 1920, y / 1080];
const C4R_F = {
  queen: [c4r_f(1.62, 1245, 582), c4r_f(1.68, 1240, 584)],              // medium: the throne right, Rhea walking in from the left edge, both torches whole
  warn: [c4r_f(1.0, 960, 540), c4r_f(1.06, 975, 540)],                  // wide: window, floor face, throne
  prophecy: [c4r_f(3.3, 1182, 642), c4r_f(3.55, 1204, 638)],            // close: Kronos's face right, Rhea out of focus at the left
  memory: [c4r_f(6.5, 1287, 740), c4r_f(6.8, 1285, 741)],               // insert: his left hand on the throne's arm (his face above, in shadow)
};

// ---------- 4. views ----------
VIEW('c4_rhea.queen', (t, V) => {
  const T = c4r_T(); viewCam(t, V, C4R_F);
  const w = c4r_hall(t);
  screen(); if (w.rg) { const [hx, hy] = w2s(w.rg.head[0], w.rg.head[1]); tagCue(t, T.tagR, T.tagREnd, hx, hy, w.rg.R * CAM.z, 'RHEA'); }
});
VIEW('c4_rhea.warn', (t, V) => {
  const T = c4r_T(), hh = handheld(t, 2 * ease((t - T.dark) / 0.6), 5), sh = shake(t - T.gUp - 0.1, 3); viewCam(t, V, C4R_F, hh[0] + sh[0], hh[1] + sh[1]);
  const w = c4r_hall(t);
  if (w.gaia) { const [mx, my] = w2s(C4R_GAIA.x + 70 * c4r_lean(t) - 262, C4R_GAIA.y + 5);   /* the tail stops at her face's left edge, never across it */ bubbleCue(t, T.bub, T.bubEnd, mx, my, 'Your son will overthrow you.'); }
});
VIEW('c4_rhea.prophecy', (t, V) => {
  const T = c4r_T(), hh = handheld(t, 1.2, 7); viewCam(t, V, C4R_F, hh[0], hh[1]);
  c4r_hall(t, { blurR: 3 });
  c4r_flicker(t, 1250, 600, 260, 0.1);
});
VIEW('c4_rhea.memory', (t, V) => {
  const T = c4r_T(), [kx, ky] = shake(t - T.grip - 0.1, 5); viewCam(t, V, C4R_F, kx, ky);
  c4r_hall(t, { dim: 0.32, noR: true, fist: c4r_fist(t) });
  c4r_topShadow(0.9);
  const f = c4r_memory(t);
  if (f) bubbleCue(t, T.memBub, V.t1 + 0.3, C4R_MEM.face[0] - 150, C4R_MEM.face[1] - 80, 'Titans!');   // the tail stops at his face's left edge
});

SHOT('c4_rhea', {
  plan(S) {
    const T = c4r_T();
    const hb = SHOTS.c4_rhea.amb.find(a => a.name === 'heartbeat-fast'); hb.t0 = T.oneday; hb.t1 = T.t1 - 0.05;   // the heartbeat runs under "One day" to the end
    const wd = SHOTS.c4_rhea.amb.find(a => a.name === 'wind-blowing'); wd.t0 = T.dark; wd.t1 = T.t1;                 // the night wind from "But" (curtain, guttering torches)
    for (const s2 of T.steps) sfx(s2, 'footstep-stone', 0.45);                                        // Rhea's steps (the last one up onto the dais)
    sfx(T.rise, 'robes-rustle', 1.0);                                                                  // he rises off the throne
    sfx(T.tagR, 'pop-explainer', 0.28); typeTicks('RHEA', T.tagR + 0.2, 34, 0.2);
    sfx(T.clasp - 0.04, 'robes-rustle', 0.6);                                                          // their hands meet
    sfx(T.flare, 'fire-wave', 0.3);                                                                    // the torches flare (soft)
    // "But Earth and Sky": the hall darkens
    for (const s2 of [T.back0 + 0.1, T.back0 + 0.45]) sfx(s2, 'footstep-stone', 0.35);               // she backs off the dais
    sfx(T.sitAt, 'robes-rustle', 0.7);                                                                 // he sits back down
    sfx(T.gUp + 0.04, 'stone-whisper', 0.6);                                                             // the floor stones grind as Gaia's face rises
    sfx(T.sEyes - 0.45, 'lore-ouranos-appears-b', 0.4);                                                                 // the Sky's eyes open in the window
    // the two faces lean in
    sfx(T.bub, 'pop-explainer', 0.26); typeTicks('Your son will overthrow you.', T.bub + 0.17, 28, 0.16);
    sfx(T.rGasp, 'gasp-female-surprised', 0.45);                                                       // Rhea gasps on "overthrow him" (her face, O mouth)
    sfx(T.grip + 0.02, 'stone-holds', 1.0);                                                            // the stone creaks under his grip on "the vengeance"
    sfx(T.mem, 'spirit-ring', 0.3);                                                             // the memory opens
    sfx(T.memBub, 'pop-explainer', 0.26); typeTicks('Titans!', T.memBub + 0.17, 28, 0.18);
    sfx(T.flash, 'thunder-crack', 0.55);                                                               // the thunder in the memory on "promised"
  },
  amb: [{ name: 'stone-hall', gain: 0.3 }, { name: 'fire-crackle', gain: 0.16 }, { name: 'heartbeat-fast', gain: 0.4, t0: 0, t1: 0 }, { name: 'wind-blowing', gain: 0.14, t0: 0, t1: 0 }],
});
