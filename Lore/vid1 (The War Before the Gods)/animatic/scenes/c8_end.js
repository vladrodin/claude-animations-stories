// c8_end (olympus_hall at night, the LAST scene), script v2.1: "But in this family, power always came with a catch. Earth and Sky
// soon told Zeus what they had once told Kronos: one of his sons might take his throne. The child who escaped was now the king, and the
// same story could begin all over again. Three kings, three generations. The first two were each overthrown by a son. Would Zeus be the
// third to fall? And Atlas's clever brother, Prometheus, was about to put him to the test."
// Round 2 (1 Dec), rebuilt on v2.1. Staging: night in the new king's hall (olympus_hall night 1, rich 1, no slope, so the hall's LEFT
// edge is its first column at x 100); Zeus alone on c8_lots's white-and-gold throne (drawn here in the hall: back on the right, he faces
// LEFT), gold wreath, BOLT upright in his RIGHT hand, his LEFT forearm along the throne's arm. Views: alone (wide-medium: braziers low,
// motes, clouds; he sits up on "power", a draft bends the flames on "catch") | warning (full wide, settle: the braziers dip, the floor
// ripples and Gaia's face rises in it on "Earth", Ouranos's scarred starry face fills the sky between the columns on "Sky", both look
// at him; her bubble; he looks down, up, down, flinches at "Kronos") | zeus_face (close-up: green and starlight on him, eyes from Earth
// up to Sky on "one of his sons", a breath in, the sky's light flickers with the far thunder, eyes drop to his hand on "throne") |
// grip (insert: his left hand closes slowly round the throne's arm on "The child who escaped"; knuckles pale; a glint on "king") |
// echo (split: left, a cold memory: Kronos on his stone throne in Othrys, his hand closing the same way on "same story"; right, Zeus
// now, the same grip; both look down at their hands on "begin", up on "again") | three_kings (a dark stage: three thrones light up one by
// one with a bell: stars (Ouranos's face), stone (Kronos), light (Zeus); father looks to son down the row on "three generations") |
// two_fell (three panels: the star throne's light sinks back into the sky on "first"; the stone throne cracks and falls into the dark
// on "overthrown"; Zeus's alone stays lit, his eyes go to the dark on "son") | zeus_doubt (close-up in the hall: his eyes on the dark,
// the bolt's light flickers once on "fall", the doubt held; + beat prom: pull back to the wide hall, Prometheus steps out from behind the
// first column on "Prometheus") | prom_close (close-up, long lens: Prometheus's hand at his chin, eyes slid toward the king far off
// behind him; Zeus's eyes flick to the dark column on "put him to the test" and do not find him; a small thinking smile; push in).
// The braziers (bronze bowls, flame tongues) are the place's own (this scene's design, moved into olympus_hall 1 Dec, driven by its
// fire option); the place's throne 0 + nightDais 1 options hide its gold throne and draw the night dais. Gaia's face in the floor = c7_advice's floor face design;
// Ouranos = his scarred face of stars (the place's windowFace hook). LORE: Ouranos never afraid (he frowns and recedes); Zeus's throne
// never falls (Hesiod); nothing of Metis is shown (Part 2).
// Layout: 1 word times, 2 the worlds (the hall, Othrys memory, the row of thrones) as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c8e_t = null;
function c8e_T() {
  if (c8e_t) return c8e_t;
  const sh = TL.shots.find(s => s.id === 'c8_end'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, but: w('But in this'), family: w('family'), power: w('power always'), catch: w('catch'),
    earth: w('Earth and Sky'), sky: w('Sky soon'), told: w('told Zeus'), once: w('once told'), kronos: w('Kronos'),
    one: w('one of his sons'), sons: w('sons might'), take: w('take his throne'), throne: w('throne'),
    child: w('The child who'), escaped: w('escaped'), king: w('king'), same: w('same story'), begin: w('begin all'), again: w('again'),
    three: w('Three kings'), kings: w('kings'), gens3: w('three generations'), gens: w('generations'),
    first: w('The first two'), overthrown: w('overthrown'), son: w('son'),
    would: w('Would Zeus'), third: w('third to fall'), fall: w('fall'), and: w("And Atlas's"), clever: w('clever brother'), prom: w('Prometheus'),
    about: w('was about'), put: w('put him'), test: w('test') };
  for (const n of ['alone', 'warning', 'zeus_face', 'grip', 'echo', 'three_kings', 'two_fell', 'zeus_doubt', 'prom_close']) { const v = view(n); T['v_' + n] = v.t; T['e_' + n] = v.t1; }
  T.b_prom = view('zeus_doubt').beats.find(b => b.v === 'prom').t;
  // [alone]
  T.sitUp = T.power + 0.06; T.draft = T.catch + 0.04;
  // [warning]
  T.dip = T.v_warning + 0.02; T.ripple = T.earth + 0.06; T.gUp = T.earth + 0.12; T.sUp = T.sky + 0.02;
  T.jolt = T.earth + 0.1; T.zUp = T.sky + 0.1; T.zDown = T.told - 0.05; T.flinch = T.kronos + 0.1;
  T.bub = T.told + 0.04; T.bubEnd = T.e_warning - 0.24;
  // [zeus_face]
  T.eyesUp = T.one + 0.12; T.breath = T.sons + 0.04; T.thunder = T.take - 0.02; T.toHand = T.throne + 0.04;
  // the faces go (unseen, during the insert)
  T.gDown = T.e_grip - 0.9; T.sAway = T.e_grip - 1.1;
  // [grip]
  T.g0 = T.child + 0.18; T.g1 = T.escaped + 0.42; T.glint = T.king + 0.06;
  // [echo]
  T.mem = T.v_echo + 0.02; T.kg0 = T.same + 0.04; T.kg1 = T.kg0 + 0.5; T.look1 = T.begin + 0.04; T.look2 = T.again + 0.02;
  // [three_kings]: the lights, one per throne, with a bell; then the looks down the row
  T.lit = [T.three + 0.06, T.kings + 0.06, T.kings + 0.44]; T.oLook = T.gens3 + 0.1; T.kLook = T.gens + 0.22; T.zLook = T.gens + 0.5;
  // [two_fell]
  T.rise = T.first + 0.18; T.crack = T.overthrown + 0.06; T.drop = T.crack + 0.42; T.zEyes = T.son + 0.04;
  // [zeus_doubt] + [prom]
  T.narrow = T.third + 0.04; T.flick = T.fall + 0.1; T.shift = T.clever + 0.06; T.step0 = T.prom + 0.04; T.step1 = T.step0 + 0.62;
  // [prom_close]
  T.chin0 = T.v_prom_close + 0.04; T.slide = T.about + 0.12; T.zFlick = T.put + 0.04; T.zBack = T.test + 0.5; T.smile = T.test + 0.02;
  T.tag = T.v_prom_close + 0.12; T.tagEnd = T.tag + 1.95; T.push = T.test + 0.55; T.taps = [T.test + 1.3, T.test + 1.62, T.test + 2.55]; T.blinkP = T.test + 2.05;
  return (c8e_t = T);
}

// ---------- 2. the world ----------
const C8E_N = 1;                                                   // the hall at night
const C8E_HALL = { night: C8E_N, rich: 1, throne: 0, nightDais: 1 };   // olympus_hall: the dressed hall, no slope (its first column x 100 is the left edge), no gold throne, night dais
const C8E_COL = i => 100 + i * 344;                                // the place's columns
const C8E_Z = { x: OLY_THRONE.x, y: OLY_THRONE.y, s: 0.6 };        // Zeus seated on the throne on the top step (feet y 700), facing LEFT
const C8E_G = { x: 1000, y: 1000, s: 0.75 };                       // Gaia's face in the floor (c7_advice's floor face, size and look)
const C8E_SKY = { x: 600, y: 200 };                                // the place's window face: Ouranos in the sky between columns 1 and 2
const C8E_P = { s: 0.58, x0: 100, x1: 178 };                       // Prometheus: hidden behind the first column, then out at its right side
const C8E_ZSKIN = '#e8c09a', C8E_ZROBE = '#efe9dc', C8E_WREATH = '#d8a93a', C8E_GOLD = '#e8c048';
const c8e_bump = (t, t0, d) => (t > t0 && t < t0 + d) ? Math.sin(Math.PI * (t - t0) / d) : 0;
const c8e_k = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], ease((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]))); return keys[keys.length - 1][1]; };
const c8e_arm = (x, y, s, side, tx, ty, drop = 0) => { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };

// --- the braziers: the place's bronze braziers (olympus_hall fire option), driven here: low 0..1 = how high they burn;
// lean -1..1 = a draft bends them (- left). The place's throne 0 + nightDais 1 options give c8_lots's throne the dais (fixA, 1 Dec).
function c8e_fire(t) {
  const T = c8e_T();
  let low = 0.55; if (t > T.dip) low = lerp(0.55, 0.18, easeOut((t - T.dip) / 0.25)) + 0.27 * ease((t - T.dip - 0.6) / 1.6);   // they dip as the faces come, then burn on low
  if (t > T.v_zeus_doubt) low = 0.42;
  const lean = -0.75 * c8e_bump(t, T.draft, 0.9) + 0.25 * c8e_bump(t, T.dip, 0.5);
  return { low, lean };
}
// --- c8_lots's new throne (white marble, gold trim, back on the RIGHT), in its own frame: Zeus's seat at (845, 845), people s 0.55 ---
const C8E_LS = 0.55, C8E_LX = 845, C8E_LY = 845;
function c8e_throneLocal(t, dim = 0) {
  if (typeof c8l_crag === 'function' && typeof C8L !== 'undefined' && C8L && C8L.plat === C8E_LY && C8L.seatX === C8E_LX && dim === 0) {   // the real one, without its crag
    X.save(); X.beginPath(); X.rect(0, -2000, 3000, 2000 + C8E_LY + 5); X.clip(); c8l_crag(t); X.restore(); return; }
  const top = C8E_LY, bx = 878, sy = 800, G = mixHex(C8E_GOLD, '#0b0b14', dim), W1 = mixHex('#f6f4ec', '#0b0b14', dim), W2 = mixHex('#efece2', '#0b0b14', dim), E = mixHex('#8a8474', '#0b0b14', dim);
  rr(748, top - 5, 166, 10, 3); X.fillStyle = W1; X.fill(); X.lineWidth = 3; X.strokeStyle = E; X.stroke(); line(752, top + 3, 910, top + 3, 2.5, G);   // the marble plinth, gold edge
  P([[bx, top - 2], [bx, 616], [bx + 6, 596], [bx + 16, 588], [bx + 26, 596], [bx + 32, 616], [bx + 32, top - 2]]); X.fillStyle = W1; X.fill(); X.lineWidth = 4; X.strokeStyle = E; X.stroke();   // the tall back
  X.beginPath(); X.moveTo(bx + 5, top - 6); X.lineTo(bx + 5, 618); X.quadraticCurveTo(bx + 16, 596, bx + 27, 618); X.lineTo(bx + 27, top - 6); X.lineWidth = 3; X.strokeStyle = G; X.stroke();
  circ(bx + 16, 640, 9); X.fillStyle = G; X.fill(); X.lineWidth = 2.5; X.strokeStyle = mixHex('#8a6a18', '#0b0b14', dim); X.stroke(); circ(bx + 16, 584, 5); X.fillStyle = G; X.fill();   // the gold sun disc, the finial
  rr(818, sy, 66, top - sy - 2, 4); X.fillStyle = W2; X.fill(); X.lineWidth = 4; X.strokeStyle = E; X.stroke();                // the seat block
  rr(814, sy - 7, 72, 10, 4); X.fillStyle = mixHex('#3f6fb0', '#0b0b14', dim); X.fill(); line(818, sy + 6, 882, sy + 6, 2.5, G);   // the blue cushion, gold band
  for (const lx of [822, 870]) { rr(lx - 4, top - 18, 8, 16, 2); X.fillStyle = G; X.fill(); }                                   // gold feet
}
// the throne's arm (added here for "his hand closes on the throne's arm"; c8_lots's throne shows none): the NEAR arm, drawn in front of
// him: a marble bar at elbow height from the back forward over his knees, a post down to the seat, a scrolled front end with a gold band
const C8E_ARM = { x0: 770, x1: 884, top: 745, h: 15 };            // local frame
// the marble here is a cooler grey-white than his robe, with a shadow side, so the hand on it reads
function c8e_armrest(dim = 0, glint = 0) {
  const A = C8E_ARM, d = c => mixHex(c, '#0b0b14', dim), E = d('#565c6a'), G = d('#d8a93a'), GE = d('#7a5a14'), sx = A.x0 + 9, sy = A.top + A.h / 2;
  const grad = (y0, y1) => { const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, d('#e2e6ee')); g.addColorStop(0.45, d('#c6ccd6')); g.addColorStop(1, d('#8e96a4')); return g; };
  rr(A.x0 + 6, A.top + A.h - 4, 15, 802 - (A.top + A.h - 4), 3); X.fillStyle = d('#b4bbc6'); X.fill(); X.fillStyle = d('#8e96a4'); X.fillRect(A.x0 + 15, A.top + A.h - 2, 6, 802 - (A.top + A.h)); X.lineWidth = 3; X.strokeStyle = E; rr(A.x0 + 6, A.top + A.h - 4, 15, 802 - (A.top + A.h - 4), 3); X.stroke();   // the post (shadow side right)
  rr(A.x0 + 4, A.top, A.x1 - A.x0 - 4, A.h, 6); X.fillStyle = grad(A.top, A.top + A.h); X.fill(); X.lineWidth = 3; X.strokeStyle = E; X.stroke();   // the bar
  line(A.x0 + 30, A.top + 3, A.x1 - 6, A.top + 3, 2, G);
  circ(sx, sy, 11); X.fillStyle = grad(sy - 11, sy + 11); X.fill(); X.lineWidth = 3; X.strokeStyle = E; X.stroke();                 // the scroll end
  X.save(); circ(sx, sy, 11); X.clip(); X.fillStyle = d('#8a92a0'); X.fillRect(sx - 12, sy + 3, 24, 10); X.restore();                // its shadow side
  X.beginPath(); X.arc(sx, sy, 5.5, 0.5, Math.PI * 1.7); X.lineWidth = 2.2; X.strokeStyle = E; X.stroke();
  rr(A.x0 + 20, A.top - 1, 6, A.h + 2, 1.5); X.fillStyle = G; X.fill(); X.lineWidth = 1.6; X.strokeStyle = GE; X.stroke();           // the gold band
  if (glint > 0) { const gx = A.x0 + 23, gy = A.top + 2; X.save(); X.globalAlpha = glint; const g = X.createRadialGradient(gx, gy, 1, gx, gy, 24); g.addColorStop(0, 'rgba(255,250,215,1)'); g.addColorStop(1, 'rgba(255,240,190,0)'); X.fillStyle = g; X.fillRect(gx - 24, gy - 24, 48, 48);
    X.strokeStyle = 'rgba(255,252,230,1)'; X.lineWidth = 1.4; for (const a of [0, Math.PI / 2]) { X.beginPath(); X.moveTo(gx - Math.cos(a) * 11, gy - Math.sin(a) * 11); X.lineTo(gx + Math.cos(a) * 11, gy + Math.sin(a) * 11); X.stroke(); } X.restore(); }
}
// his left forearm along the arm: the sleeve ends in a blue cuff at the wrist; the skin hand lies on the scroll end, its four fingers
// wrap OVER the scroll's front (grip 0: resting on top; 1: closed round it, down and under), the thumb on the near face of the scroll;
// on the squeeze the row of knuckles rises and pales (lighter skin) and the hand trembles
function c8e_forearmL(t, g, s, dim, grip, trem) {
  const A = C8E_ARM, robe = mixHex(C8E_ZROBE, '#0b0b14', dim), skin = mixHex(C8E_ZSKIN, '#0b0b14', dim), ol = shade(robe, 0.62), ok = shade(skin, 0.48);
  const tr = trem ? (rnd(Math.floor(twos(t) * 12) * 1.7) - 0.5) * trem * 1.2 : 0, ty = trem ? (rnd(Math.floor(twos(t) * 12) * 2.3 + 1) - 0.5) * trem * 0.8 : 0;
  const sx = A.x0 + 9, sy = A.top + A.h / 2, ox = sx + tr, oy = sy + ty - 0.8 * grip;             // the scroll's centre; the hand's frame (trembles)
  const sh = [g.head[0] - 30 * s, g.head[1] + 84 * s], el = [A.x0 + 60, A.top - 2], wr = [ox + 25, oy - 12];
  line(sh[0], sh[1], el[0], el[1], 32 * s + 4, ol); line(sh[0], sh[1], el[0], el[1], 32 * s, robe);
  line(el[0], el[1], wr[0] + 3, wr[1], 28 * s + 4, ol); line(el[0], el[1], wr[0] + 3, wr[1], 28 * s, robe);
  rr(wr[0] - 1, wr[1] - 9, 6, 18, 2); X.fillStyle = mixHex('#3f6fb0', '#0b0b14', dim); X.fill(); X.lineWidth = 1.6; X.strokeStyle = mixHex('#1e3658', '#0b0b14', dim); X.stroke();   // the cuff
  line(wr[0] - 1, wr[1] - 8, wr[0] - 1, wr[1] + 8, 1.6, mixHex('#d8a93a', '#0b0b14', dim));
  ell(ox + 11, oy - 14, 13, 8.5, -0.12); X.fillStyle = skin; X.fill(); X.lineWidth = 2.2; X.strokeStyle = ok; X.stroke();      // the back of the hand on top of the end
  const rf = 14.3, a0 = -Math.PI / 2;
  for (let i = 3; i >= 0; i--) {                                                                                             // the fingers wrap the scroll (far ones peek out behind, darker)
    const span = lerp(0.55, 2.35, grip) - i * 0.14, cx = ox + i * 2.4, fc = shade(skin, 1 - i * 0.06);
    X.lineCap = 'round'; for (const [w, c] of [[7.6, ok], [5.4, fc]]) { X.lineWidth = w; X.strokeStyle = c; X.beginPath(); X.arc(cx, oy, rf, a0, a0 - span, true); X.stroke(); }
  }
  const pale = mixHex(skin, '#f5d8bc', 0.8 * grip);
  for (let i = 0; i < 4; i++) { circ(ox + i * 2.4 + 1, oy - rf - 1.5 - 1.6 * grip, 2.7 + 0.7 * grip); X.fillStyle = pale; X.fill(); X.lineWidth = 1.1; X.strokeStyle = ok; X.stroke(); }   // the row of knuckles
  const th0 = [ox + 15, oy - 7], th1 = [ox + 5 - 1.5 * grip, oy + 1 + 1.5 * grip];                                            // the thumb on the near face of the scroll
  line(th0[0], th0[1], th1[0], th1[1], 7.4, ok); line(th0[0], th0[1], th1[0], th1[1], 5.2, skin);
  ell(th1[0] + 1, th1[1] - 1, 2, 1.4, 0.8); X.fillStyle = mixHex('#f2d6c2', '#0b0b14', dim); X.fill();                           // its nail
  return [sx, sy];
}
// ZEUS ON HIS THRONE in the throne's frame; o: { eyes, brow, mouth, look, lookUp, tilt, dy, grip, trem, flare, boltA, dim, acc, glint, blink }
function c8e_king(t, o = {}) {
  const s = C8E_LS, x = C8E_LX, y = C8E_LY, dim = o.dim || 0;
  c8e_throneLocal(t, dim);
  const R = c8e_arm(x, y + (o.dy || 0), s, 1, 884, 776 + (o.dy || 0), 40 * s);                       // the right fist low by his hip, the bolt standing up from it
  const g = ZEUS({ t, x, y: y + (o.dy || 0), s, flip: true, pose: 'sit', wreath: C8E_WREATH, L: OTH_TUCK, R, eyes: o.eyes || 'half', brow: o.brow ?? -0.3, mouth: o.mouth || 'flat',
    look: o.look || 0, lookUp: o.lookUp ?? 0, tilt: o.tilt || 0, acc: o.acc, blink: o.blink, dim });
  c8e_armrest(dim, o.glint || 0); const grip = c8e_forearmL(t, g, s, dim, o.grip || 0, o.trem || 0);
  const [hx, hy] = g.hands[1], ba = o.boltA ?? 1, sk = mixHex(C8E_ZSKIN, '#0b0b14', dim);
  X.save(); X.globalAlpha = ba; BOLT(t, hx, hy - 4, s * 1.15, -0.06, { flare: o.flare ?? 0.35 }); X.restore();
  circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();          // the fist round the handle
  for (let i = 0; i < 3; i++) line(hx - 7 * s, hy - 6 * s + i * 6 * s, hx + 4 * s, hy - 6 * s + i * 6 * s, 2.2 * s, shade(sk, 0.6));
  return { head: g.head, R: g.R, hands: g.hands, mouth: g.mouth, bolt: [hx, hy - 60 * s], grip };
}
// the unit placed in the world: the seat's frame (845, 845) lands at (wx, wy), Zeus at scale ws; returns world points
function c8e_kingAt(t, wx, wy, ws, o = {}) {
  const k = ws / C8E_LS; X.save(); X.translate(wx - C8E_LX * k, wy - C8E_LY * k); X.scale(k, k); const r = c8e_king(t, o); X.restore();
  const m = ([x, y]) => [wx + (x - C8E_LX) * k, wy + (y - C8E_LY) * k];
  return { head: m(r.head), R: r.R * k, hands: r.hands.map(m), mouth: m(r.mouth), bolt: m(r.bolt), grip: m(r.grip), k };
}
// eyes redrawn with whites and pupils slid sideways (close-ups): g = the figure's return, f = facing (+1 right), shift -1..1 (+ = screen right)
function c8e_eyes(t, g, s, f, skin, shift, o = {}) {
  const [hx, hy] = g.head, ey = hy + 2 * s, seed = o.seed ?? 1, shut = o.closed || (o.blink !== false && blinkAt(t, seed));
  for (const k of [-1, 1]) { const ex = hx + f * 10 * s + k * 20 * s + f * 3 * s;
    ell(ex, ey, 11 * s, 11 * s); X.fillStyle = skin; X.fill();                                                                // cover the cast's eye
    if (shut) { line(ex - 8 * s, ey + 1 * s, ex + 8 * s, ey + 1 * s, 3.4 * s, DARK); continue; }
    const hh = (o.half ? 4.6 : 6.4) * s;
    ell(ex, ey, 8.6 * s, hh); X.fillStyle = '#f6f0e4'; X.fill();
    X.save(); ell(ex, ey, 8.6 * s, hh); X.clip(); circ(ex + shift * 5 * s, ey + (o.down || 0) * 3 * s, 4.6 * s); X.fillStyle = DARK; X.fill(); X.restore();
    X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.beginPath(); X.ellipse(ex, ey, 8.6 * s, hh, 0, Math.PI * 1.05, Math.PI * 1.95); X.stroke();   // the upper lid line
  }
}

// --- the people of the hall as functions of t ---
function c8e_zState(t) {
  const T = c8e_T();
  const o = { eyes: 'half', brow: 0.1, mouth: 'flat', look: 0, lookUp: -0.55, tilt: 0.14, dy: 0, grip: 0, trem: 0, flare: 0.35, boltA: 1, glint: 0, eyeShift: 0 };
  if (t < T.v_warning) {                                                            // alone: looking at the bolt; sits up on "power"; the draft on "catch"
    const up = ease((t - T.sitUp) / 0.35);
    o.tilt = lerp(0.14, -0.03, up); o.lookUp = lerp(-0.55, 0.05, up); o.dy = -3 * up - 3 * c8e_bump(t, T.sitUp, 0.35); o.eyes = up > 0.5 ? 'open' : 'half'; o.brow = lerp(0.1, 0.35, up);
    if (t > T.draft) { o.eyes = 'half'; o.look = -0.7 * ease((t - T.draft) / 0.3); o.brow = lerp(0.35, -0.25, ease((t - T.draft) / 0.4)); }
    return o; }
  if (t < T.v_zeus_face) {                                                          // warning
    o.dy = -6 * c8e_bump(t, T.jolt, 0.3) - 3; o.look = -0.5; o.tilt = 0;
    o.lookUp = c8e_k(t, [[T.v_warning, 0.05], [T.jolt, 0.05], [T.jolt + 0.15, -0.8], [T.zUp, -0.8], [T.zUp + 0.18, 0.75], [T.zDown, 0.75], [T.zDown + 0.25, -0.6]]);
    o.tilt = c8e_k(t, [[T.jolt, 0], [T.jolt + 0.15, 0.08], [T.zUp, 0.08], [T.zUp + 0.18, -0.08], [T.zDown, -0.08], [T.zDown + 0.25, 0.05], [T.flinch, 0.05], [T.flinch + 0.12, 0.12], [T.flinch + 0.5, 0.06]]);
    o.eyes = t > T.jolt && t < T.zDown + 0.3 ? 'big' : t > T.flinch ? 'half' : 'open'; o.blink = t > T.jolt && t < T.zDown + 0.3 ? false : undefined;
    o.brow = c8e_k(t, [[T.jolt, -0.25], [T.jolt + 0.2, -0.65], [T.flinch, -0.65], [T.flinch + 0.15, -0.9]]);
    return o; }
  o.look = -0.5; o.dy = -3; o.tilt = 0.04; o.eyes = 'open'; o.brow = -0.75;
  if (t < T.v_grip + 0.3) {                                                         // zeus_face (and the insert's first moment)
    o.lookUp = c8e_k(t, [[T.v_zeus_face, -0.55], [T.eyesUp, -0.55], [T.eyesUp + 0.25, 0.7], [T.toHand, 0.7], [T.toHand + 0.25, -0.95]]);
    o.tilt = c8e_k(t, [[T.toHand, 0], [T.toHand + 0.3, 0.13]]); o.dy = -3 - 3 * c8e_bump(t, T.breath, 0.6); o.blink = false;
    o.brow = c8e_k(t, [[T.v_zeus_face, -0.7], [T.breath, -0.7], [T.breath + 0.2, -1.0]]);
  } else if (t < T.v_three_kings) {                                                 // grip + echo: looking at his hand, then ahead
    o.lookUp = c8e_k(t, [[T.v_grip, -0.95], [T.v_echo, -0.95], [T.v_echo + 0.3, -0.2], [T.look1, -0.2], [T.look1 + 0.2, -0.95], [T.look2, -0.95], [T.look2 + 0.35, 0.05]]);
    o.tilt = c8e_k(t, [[T.v_echo, 0.13], [T.v_echo + 0.3, 0.02], [T.look1, 0.02], [T.look1 + 0.2, 0.12], [T.look2, 0.12], [T.look2 + 0.35, -0.02]]); o.brow = -0.85; o.eyes = 'half';
  } else {                                                                          // doubt, Prometheus
    o.lookUp = -0.3; o.look = -0.6; o.tilt = 0.04; o.eyes = 'half'; o.brow = -0.95;
    if (t > T.narrow) o.brow = -1.15;
    o.eyeShift = c8e_k(t, [[T.v_zeus_doubt, -0.45], [T.shift, -0.45], [T.shift + 0.25, -0.85], [T.zFlick, -0.85], [T.zFlick + 0.12, -1], [T.zBack, -1], [T.zBack + 0.3, -0.5]]);
    o.lookUp = c8e_k(t, [[T.flick - 0.1, -0.3], [T.flick + 0.1, -0.95], [T.flick + 1.0, -0.95], [T.flick + 1.35, -0.2], [T.zFlick, -0.2], [T.zFlick + 0.12, 0.1], [T.zBack, 0.1], [T.zBack + 0.3, -0.35]]);   // on "fall" his eyes drop to the bolt as it flickers, then back to the dark
    o.tilt = c8e_k(t, [[T.flick - 0.1, 0.04], [T.flick + 0.1, 0.12], [T.flick + 1.0, 0.12], [T.flick + 1.35, 0.0], [T.zFlick, 0.0], [T.zFlick + 0.12, -0.05], [T.zBack, -0.05], [T.zBack + 0.3, 0.05]]); o.blink = false;
    o.look = c8e_k(t, [[T.shift, -0.5], [T.shift + 0.3, -1]]);   // on "clever" his head turns a little more to the dark
  }
  // the grip: closes on "The child who escaped", stays shut; trembles with his father's in the split
  o.grip = ease((t - T.g0) / (T.g1 - T.g0)); o.trem = t > T.g1 && t < T.v_three_kings ? 1.1 : 0;
  o.glint = c8e_bump(t, T.glint, 0.55);
  // the bolt flickers once on "fall": out, a burst, back
  const fd = t - T.flick; if (fd > 0 && fd < 0.5) { if (fd < 0.1) { o.boltA = 0.28; o.flare = 0; } else if (fd < 0.2) { o.flare = 1; } else o.flare = lerp(1, 0.35, (fd - 0.2) / 0.3); }
  if (t > T.flick + 0.5) o.flare = 0.3;
  return o;
}
// Gaia's face in the floor: rings on "Earth", the face rises; she speaks; she sinks back (unseen) during the insert
function c8e_gaiaA(t) { const T = c8e_T(); return ease((t - T.gUp) / 0.6) * (1 - ease((t - T.gDown) / 0.6)); }
function c8e_gaia(t) {
  const T = c8e_T(), G = C8E_G, a = c8e_gaiaA(t);
  X.save(); X.beginPath(); X.rect(-3000, GROUND + 3, 9000, 900); X.clip();
  for (const [t0, n, a0] of [[T.ripple, 3, 1], ...Array.from({ length: 6 }, (_, k) => [T.gUp + 1.0 + k * 1.3, 1, 0.45])]) for (let k = 0; k < n; k++) {
    const d = t - (t0 + k * 0.3); if (d <= 0 || d > 1.8 || t > T.gDown + 0.3) continue; const r = 60 + d * 430;
    X.globalAlpha = a0 * 0.55 * (1 - d / 1.8); X.lineWidth = 6; X.strokeStyle = '#1c1a24'; ell(G.x, G.y, r, r * 0.3); X.stroke(); X.lineWidth = 3; X.strokeStyle = '#8a8698'; ell(G.x, G.y + 6, r, r * 0.3); X.stroke(); }
  X.globalAlpha = 1; let f = null;
  if (a > 0) { const talk = t > T.bub + 0.12 && t < T.bub + 0.17 + 36 / 28, kk = Math.floor(twos(t) * 6);
    X.globalAlpha = a; f = GAIA_FACE(t, G.x, G.y, G.s * (0.92 + 0.08 * a), { kind: 'floor', dark: 0.12, eyes: t < T.gUp + 0.35 ? 'closed' : 'open', look: 0.95, up: 0.85,
      brow: -0.65, mouth: talk ? (rnd(kk * 1.37 + 5) > 0.42 ? 'O' : 'flat') : 'flat' }); }
  X.restore();
  return a > 0.3 ? f : null;
}
// Ouranos's scarred face of stars in the sky between the columns (the place's windowFace): it comes near on "Sky", looks down at Zeus,
// and recedes into the sky (unseen) during the insert. far 1.8 = gone.
function c8e_skyFace(t) {
  const T = c8e_T(); if (t < T.sUp || t > T.sAway + 0.8) return undefined;
  const far = t < T.sAway ? 1 - Math.min(1.02, spring((t - T.sUp) * 0.9)) : lerp(0, 1.8, ease((t - T.sAway) / 0.7));
  return { far: clamp(far, 0.3, 1.8), scar: 1, brow: -0.6, eyes: t < T.sUp + 0.25 ? 'closed' : 'open', look: 0.85, lookDown: 1, mouth: 'flat' };
}
// the faces' light on the throne and on him (green from the floor, starlight from the sky); the far thunder makes the starlight jump
function c8e_faceLightA(t) { const T = c8e_T(); return ease((t - T.sUp - 0.2) / 0.6) * (1 - ease((t - T.sAway) / 0.6)); }
function c8e_faceLight(t, z) {
  const a = c8e_faceLightA(t), T = c8e_T(); if (a <= 0 || !z) return; const [hx, hy] = z.head, R = z.R;
  const th = 1 + 1.3 * Math.max(0, 1 - Math.abs(t - T.thunder - 0.08) / 0.12) + 0.6 * Math.max(0, 1 - Math.abs(t - T.thunder - 0.36) / 0.1);
  X.save(); X.globalCompositeOperation = 'lighter';
  const g1 = X.createRadialGradient(hx - R * 0.7, hy - R * 0.6, 2, hx - R * 0.7, hy - R * 0.6, R * 1.9); g1.addColorStop(0, `rgba(90,110,230,${0.3 * a * th})`); g1.addColorStop(1, 'rgba(90,110,230,0)'); X.fillStyle = g1; circ(hx - R * 0.7, hy - R * 0.6, R * 1.9); X.fill();
  const g2 = X.createRadialGradient(hx - R * 0.6, hy + R * 1.0, 2, hx - R * 0.6, hy + R * 1.0, R * 1.8); g2.addColorStop(0, `rgba(110,200,90,${0.2 * a})`); g2.addColorStop(1, 'rgba(110,200,90,0)'); X.fillStyle = g2; circ(hx - R * 0.6, hy + R * 1.0, R * 1.8); X.fill();
  X.restore();
}
function c8e_beams(t) {                                                             // soft streams of light from the two faces to the throne
  const a = c8e_faceLightA(t) * (0.85 + 0.15 * Math.sin(twos(t) * 3)); if (a <= 0) return;
  X.save(); X.globalCompositeOperation = 'lighter';
  X.globalAlpha = 0.09 * a; P([[C8E_SKY.x + 40, 260], [C8E_SKY.x + 90, 380], [1470, 620], [1450, 470]]); X.fillStyle = '#7a90ff'; X.fill();
  X.globalAlpha = 0.1 * a; P([[C8E_G.x + 90, 975], [C8E_G.x + 140, 1030], [1470, 640], [1440, 560]]); X.fillStyle = '#9adf7a'; X.fill();
  X.restore();
}
// the throne's own light (a throne of light at night)
function c8e_throneGlow(t, x, y, k, a = 1) {
  const p = 0.9 + 0.1 * Math.sin(twos(t) * 2.2), r = 300 * k, g = X.createRadialGradient(x + 20 * k, y - 200 * k, 10, x + 20 * k, y - 200 * k, r);
  g.addColorStop(0, `rgba(255,226,150,${0.3 * a * p})`); g.addColorStop(1, 'rgba(255,214,120,0)'); X.fillStyle = g; X.fillRect(x + 20 * k - r, y - 200 * k - r, 2 * r, 2 * r);
}
// Prometheus: behind the first column, steps out at its right on "Prometheus" and watches the king
function c8e_promX(t) { const T = c8e_T(); return lerp(C8E_P.x0, C8E_P.x1, ease((t - T.step0) / (T.step1 - T.step0))); }
function c8e_prom(t, o = {}) {
  const T = c8e_T(), x = c8e_promX(t), walking = t > T.step0 && t < T.step1, s = C8E_P.s, chinU = ease((t - T.chin0) / 0.4), dim = o.dim ?? 0.12;
  const tap = T.taps.reduce((m, t0) => m + c8e_bump(t, t0, 0.22), 0);
  const L = chinU > 0 ? [lerp(POSE.rest[0], -0.45, chinU), lerp(POSE.rest[1], 0.6, chinU)] : 'rest';      // the other forearm across his middle (folded thinking pose)
  const g = PROMETHEUS({ t, x, y: GROUND, s, flip: false, walk: walking ? 2.6 : 0, L, R: chinU > 0 ? OTH_TUCK : 'rest', eyes: 'half', look: 0.6, lookUp: 0.3, brow: t > T.smile ? -0.4 : -0.2,
    mouth: t > T.smile ? 'smile' : 'flat', tilt: o.tilt ?? (t > T.slide ? -0.04 : 0), dim, blink: false });
  if (chinU > 0) {                                                                    // the near arm drawn over him: elbow down on the folded arm, the hand at his chin
    const robe = mixHex('#c86a2a', '#0b0b14', dim), skin = mixHex('#e0b48c', '#0b0b14', dim), ol = shade(robe, 0.55), ok = shade(skin, 0.55);
    const [hx, hy] = g.head, shY = hy + 72 * s, S = [x + 50 * s, shY + 14 * s], E = [x + 40 * s, shY + 128 * s];
    const rest = [x + 70 * s, shY + 160 * s], chin = [hx + 40 * s, hy + 50 * s - 5 * s * tap], H = [lerp(rest[0], chin[0], chinU), lerp(rest[1], chin[1], chinU)];
    const sl = shade(robe, 0.86);                                                     // the sleeve a shade darker than the robe, so the arm reads over the body
    line(S[0], S[1], E[0], E[1], 30 * s + 5, ol); line(S[0], S[1], E[0], E[1], 30 * s, sl);
    line(E[0], E[1], H[0], H[1] + 10 * s, 26 * s + 5, ol); line(E[0], E[1], H[0], H[1] + 10 * s, 26 * s, sl);
    ell(H[0], H[1], 17 * s, 15 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ok; X.stroke();      // the hand cupping his chin
    if (chinU > 0.6) { for (let i = 0; i < 3; i++) line(H[0] + 10 * s, H[1] - 8 * s + i * 7 * s, H[0] + 15 * s, H[1] - 6 * s + i * 7 * s, 2.6 * s, ok);   // curled fingers' creases
      line(H[0] - 8 * s, H[1] - 6 * s, H[0] - 14 * s, H[1] - 20 * s, 8 * s, ok); line(H[0] - 8 * s, H[1] - 6 * s, H[0] - 14 * s, H[1] - 20 * s, 5 * s, skin); }   // the thumb along his jaw
  }
  return g;
}
function c8e_col0(n = C8E_N) {                                                       // the first column again, in front of him (as the place draws it, rich)
  const x = C8E_COL(0); rr(x - 42, -100, 84, GROUND + 100, 8); X.fillStyle = mixC('#f4efe4', '#5a5a6a', n); X.fill(); X.strokeStyle = mixC('#c8c0b0', '#3a3a48', n); X.lineWidth = 3;
  for (let k = -24; k <= 24; k += 16) { X.beginPath(); X.moveTo(x + k, -100); X.lineTo(x + k, GROUND); X.stroke(); }
  rr(x - 44, 326, 88, 10, 3); X.fillStyle = '#d8a93a'; X.fill();
  rr(x - 54, GROUND - 30, 108, 30, 4); X.fillStyle = '#ece6da'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#b8b0a0'; X.stroke(); rr(x - 49, GROUND - 42, 98, 14, 4); X.fill(); X.stroke();
}
// THE HALL at t: o.prom (Prometheus on), o.zo (overrides for Zeus), o.noZ; returns { z, p, gaia }
function c8e_hall(t, o = {}) {
  const T = c8e_T(), f = c8e_fire(t), out = {}, zs = { ...c8e_zState(t), ...(o.zo || {}) };
  const dk = 0.12 + 0.2 * c8e_bump(t, T.dip, 1.4) * (t < T.v_zeus_face ? 1 : 0);
  PLACES.olympus_hall(t, { ...C8E_HALL, fire: f, windowFace: c8e_skyFace(t),
    back: () => {
      c8e_throneGlow(t, C8E_Z.x, C8E_Z.y, 1, 0.9);
      if (dk > 0) { X.save(); screen(); X.fillStyle = `rgba(6,8,20,${dk})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }   // the hall darkens as the faces come
      out.gaia = c8e_gaia(t); c8e_beams(t);
    },
    cast: () => {
      if (o.prom && t > T.step0 - 0.3) out.p = c8e_prom(t);
      if (!o.noZ) { out.z = c8e_kingAt(t, C8E_Z.x, C8E_Z.y, C8E_Z.s, zs); c8e_faceLight(t, out.z);
        if (zs.eyeShift && o.eyesHi) c8e_eyes(t, out.z, C8E_Z.s, -1, C8E_ZSKIN, zs.eyeShift, { half: true, blink: false, down: clamp(-zs.lookUp, -1, 1) }); }
    },
    front: () => { if (o.prom) c8e_col0(); } });
  return out;
}

// ---- the memory (Othrys): Kronos on his stone throne, as c4_rhea / c4_more draw him, his left hand closing on the arm ----
const C8E_KS = 0.65;
function c8e_kFist(t, g, s, dk, gr, tr) {                                             // c4_rhea's fist (c4r_fist), driven by gr 0..1 here
  const robe = mixHex('#4a5060', '#0b0b14', dk), skin = mixHex('#c9a27e', '#0b0b14', dk), ol = shade(robe, 0.6), ok = shade(skin, 0.55);
  const sh = [g.head[0] - 56 * s, g.head[1] + 84 * s], [ax, ay] = OTH_ARM_REST(-1), el = [ax - 8, ay - 2], hd = [ax + 6 + tr, ay + 14 + tr * 0.4];
  line(sh[0], sh[1], el[0], el[1], 32 * s + 4, ol); line(sh[0], sh[1], el[0], el[1], 32 * s, robe);
  line(el[0], el[1], hd[0], hd[1], 28 * s + 4, ol); line(el[0], el[1], hd[0], hd[1], 28 * s, robe);
  for (let i = 0; i < 4; i++) { const fx = hd[0] - 6 + i * 4.4, len = lerp(10, 5, gr), y0 = hd[1] + 6 - 3 * gr; line(fx, y0, fx + 1.5 * gr, y0 + len, 6.2, ok); line(fx, y0, fx + 1.5 * gr, y0 + len, 4.2, skin); }
  circ(hd[0], hd[1] - 2 * gr, 17 * s * (1 - 0.12 * gr)); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ok; X.stroke();
  if (gr > 0.3) for (let i = 0; i < 4; i++) { ell(hd[0] - 7 + i * 4.6, hd[1] + 4 - 3 * gr, 2.0, 1.2); X.fillStyle = `rgba(236,214,190,${0.22 * gr})`; X.fill(); }
  line(hd[0] - 9, hd[1] - 6, hd[0] - 1 + 3 * gr, hd[1] - 8 - gr, 6.4, ok); line(hd[0] - 9, hd[1] - 6, hd[0] - 1 + 3 * gr, hd[1] - 8 - gr, 4.4, skin);
}
// Kronos seated (othrys frame: THRONE.x, feet on the dais at GROUND - THRONE.step); o: { dk, grip, trem, lookUp, tilt, brow, eyes, mouth }
function c8e_kronos(t, o = {}) {
  const dk = o.dk || 0, s = C8E_KS, tr = o.trem ? (rnd(Math.floor(twos(t) * 12) * 1.3) - 0.5) * 1.6 : 0;
  const g = KRONOS({ t, x: THRONE.x, y: GROUND - THRONE.step, s, flip: true, pose: 'sit', crown: 'dark', L: OTH_TUCK, R: OTH_TUCK, look: o.look ?? -0.2, lookUp: o.lookUp ?? 0,
    tilt: o.tilt || 0, brow: o.brow ?? 0.7, mouth: o.mouth || 'flat', eyes: o.eyes || 'half', blink: o.blink, dim: 0.45 * dk });
  c8e_kFist(t, g, s, 0.45 * dk, o.grip || 0, tr);
  OTH_FOREARM(g, 1, { t, s, dim: 0.45 * dk, fingers: o.grip > 0.5 ? 'grip' : 'still' });
  return g;
}
// the stone throne alone (as PLACES.othrys_hall draws it, with its dais), othrys frame
function c8e_stoneThrone(dk) {
  const T = THRONE; X.fillStyle = mixC('#3a3640', '#121016', dk); rr(T.x - 130, T.y - 430, 260, 330, 30); X.fill(); rr(T.x - 160, T.y - T.seat - 20, 320, 40, 10); X.fill(); rr(T.x - 140, T.y - T.seat, 280, T.seat, 8); X.fill();
  for (const k of [-1, 1]) { const ax = T.x + k * OTH_ARM.dx, a = OTH_ARM;
    rr(ax - a.w / 2, a.top, a.w, T.y - T.seat - 16 - a.top, 8); X.fillStyle = mixC('#2a2830', '#0c0a10', dk); X.fill(); X.lineWidth = 3; X.strokeStyle = mixC('#1c1a22', '#060508', dk); X.stroke();
    rr(ax - a.w / 2 - 5, a.top - 7, a.w + 10, 16, 8); X.fillStyle = mixC('#46424e', '#16141a', dk); X.fill(); X.stroke(); circ(ax, a.top + 26, 7); X.fillStyle = mixC('#3a3640', '#121016', dk); X.fill(); }
  rr(T.x - 230, T.y - T.step, 460, T.step + 6, 6); X.fillStyle = mixC('#5a5562', '#1a1820', dk); X.fill(); X.lineWidth = 4; X.strokeStyle = mixC('#2e2a34', '#0a080e', dk); X.stroke();
}
function c8e_othrys(t, o = {}) {                                                     // the memory: Othrys's hall long ago, at night
  let g = null;
  PLACES.othrys_hall(t, { dark: 0.42, window: 'night', cast: () => { g = c8e_kronos(t, { dk: 0.42, ...o }); } });
  return g;
}

// ---- the row of three thrones on a dark stage ----
const C8E_ROW = { y: 830, x: [430, 960, 1500], k: 0.8 };                            // floor line, throne x, size against the halls
function c8e_rowBack(t) {
  const g = X.createLinearGradient(0, -300, 0, 1200); g.addColorStop(0, '#04050c'); g.addColorStop(1, '#10131e'); X.fillStyle = g; X.fillRect(-2000, -2000, 6000, 5000);
  starsField(t, 90, 0.55, 17);
  X.fillStyle = '#0c0e16'; X.fillRect(-2000, C8E_ROW.y, 6000, 2000); line(-2000, C8E_ROW.y, 6000, C8E_ROW.y, 3, '#1e2230');
}
function c8e_cone(x, y, a, col = '255,238,195') {                                    // a cone of light from above onto a throne
  if (a <= 0) return; X.save(); X.globalAlpha = a; const g = X.createLinearGradient(0, -200, 0, y); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},.42)`);
  P([[x - 36, -200], [x + 36, -200], [x + 230, y], [x - 230, y]]); X.fillStyle = g; X.fill(); ell(x, y + 22, 240, 30); X.fillStyle = `rgba(${col},.3)`; X.fill(); X.restore();
}
// Ouranos's throne of stars: a throne drawn in stars (face of stars above its seat); a = light, rise 0..1 = sinking back into the sky
function c8e_starThrone(t, x, fy, a, rise = 0, o = {}) {
  const tt = twos(t), k = 0.85, up = rise * 420;
  X.save(); X.globalAlpha = (0.25 + 0.75 * a) * (1 - rise);
  X.fillStyle = 'rgba(60,80,170,.14)'; X.strokeStyle = 'rgba(170,190,255,.6)'; X.lineWidth = 3;
  rr(x - 110 * k, fy - 340 * k - up, 220 * k, 300 * k, 24 * k); X.fill(); X.stroke(); rr(x - 130 * k, fy - 70 * k - up * 0.6, 260 * k, 40 * k, 10 * k); X.fill(); X.stroke();
  for (const s2 of [-1, 1]) { rr(x + s2 * 100 * k - 18 * k, fy - 112 * k - up * 0.7, 36 * k, 50 * k, 8 * k); X.fill(); X.stroke(); }
  rr(x - 150 * k, fy - 34 * k - up * 0.3, 300 * k, 34 * k, 6); X.fill(); X.stroke();
  const pts = [[-110, -340], [0, -350], [110, -340], [110, -200], [110, -70], [130, -50], [0, -50], [-130, -50], [-110, -70], [-110, -200], [-100, -118], [100, -118], [-150, 0], [150, 0], [0, -20]];
  pts.forEach(([dx, dy], i) => { const r = 3 + 2.5 * rnd(i), b = 0.55 + 0.45 * Math.abs(Math.sin(tt * 1.5 + i)), yy = fy + dy * k - up * (0.6 + 0.6 * rnd(i * 7)); circ(x + dx * k + (rnd(i * 3) - 0.5) * 60 * rise, yy, r); X.fillStyle = `rgba(255,250,225,${b})`; X.fill(); });
  for (let i = 0; i < 30; i++) { circ(x + (rnd(i * 3.1) - 0.5) * 220 * k, fy - 330 * k + rnd(i * 5.3) * 300 * k - up * (0.5 + rnd(i)), 1.5 + 1.5 * rnd(i)); X.fillStyle = `rgba(230,236,255,${0.3 + 0.4 * Math.abs(Math.sin(tt + i))})`; X.fill(); }
  X.restore();
  const f = OURANOS_FACE(t, x, fy - 400 * k - rise * 330, 0.5, { scar: 0.6, brow: o.brow ?? -0.6, eyes: o.eyes || 'half', look: o.look ?? 0.2, lookDown: o.lookDown ?? 0.5, mouth: o.mouth || 'flat', far: Math.min(1.8, (1 - a) * 0.5 + rise * 1.3) });
  return f;
}
// the row world at t: lit[i] 0..1 (light on each throne), o: { rise, crack, drop (px), oLook, kLook, zo }
function c8e_row(t, lit, o = {}) {
  const R = C8E_ROW, out = {};
  c8e_rowBack(t);
  lit.forEach((a, i) => c8e_cone(R.x[i], R.y, a * (i === 0 ? 1 - (o.rise || 0) : 1) * (i === 1 ? 1 - ease((o.drop || 0) / 120) : 1), i === 0 ? '190,205,255' : i === 1 ? '235,225,205' : '255,232,170'));
  // Ouranos's throne of stars
  out.o = c8e_starThrone(t, R.x[0], R.y, lit[0], o.rise || 0, { look: o.oLook ?? 0.2, lookDown: 0.5 });
  // Kronos's throne of stone, with him on it (othrys frame scaled down onto the row)
  { const k = R.k, dk = 0.55 - 0.4 * lit[1], drop = o.drop || 0, cr = o.crack || 0;
    X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + R.y + 2); X.clip();                                       // it falls below the stage's edge into the dark
    if (cr > 0) { ell(R.x[1], R.y + 6, 240 * k * cr, 22 * cr); X.fillStyle = '#000'; X.fill(); }                          // the dark opening under it
    X.translate(R.x[1] - THRONE.x * k, R.y - GROUND * k + drop); X.scale(k, k);
    const tilt = drop > 0 ? Math.min(0.25, drop / 900) : 0; if (tilt) { X.translate(THRONE.x, GROUND); X.rotate(tilt); X.translate(-THRONE.x, -GROUND); }
    c8e_stoneThrone(dk);
    if (cr > 0) { X.strokeStyle = '#06050a'; X.lineWidth = 5; X.beginPath(); X.moveTo(THRONE.x + 12, GROUND); X.lineTo(THRONE.x - 4, GROUND - 120 * cr); X.lineTo(THRONE.x + 18, GROUND - 230 * cr); X.lineTo(THRONE.x + 2, GROUND - 340 * cr); X.lineTo(THRONE.x + 14, GROUND - 420 * cr); X.stroke();   // the crack up the stone
      X.lineWidth = 3; X.beginPath(); X.moveTo(THRONE.x - 4, GROUND - 120 * cr); X.lineTo(THRONE.x - 60, GROUND - 150 * cr); X.moveTo(THRONE.x + 18, GROUND - 230 * cr); X.lineTo(THRONE.x + 80, GROUND - 260 * cr); X.stroke(); }
    const g = c8e_kronos(t, { dk, grip: 1, look: -0.2, lookUp: o.kUp ?? 0, brow: drop > 0 ? 1.1 : 0.7, eyes: drop > 0 || cr > 0.5 ? 'big' : 'half', mouth: drop > 0 ? 'frown' : 'flat', blink: drop > 0 ? false : undefined, tilt: drop > 0 ? -0.12 : 0 });
    X.restore();
    out.k = { head: [R.x[1] + (g.head[0] - THRONE.x) * k, R.y + (g.head[1] - GROUND) * k + drop], R: g.R * k, g, k, drop };
    if (o.kLook && drop <= 0) { X.save(); X.translate(R.x[1] - THRONE.x * k, R.y - GROUND * k); X.scale(k, k); c8e_eyes(t, g, C8E_KS, -1, mixHex('#c9a27e', '#0b0b14', 0.45 * dk), o.kLook, { half: true, seed: 11 }); X.restore(); }
    if (cr > 0 && drop < 200) for (let i = 0; i < 12; i++) { const u = clamp((t - (o.crackT || t)) * 1.4 - rnd(i) * 0.3); if (u <= 0 || u >= 1) continue;   // dust and chips
      circ(R.x[1] + (rnd(i * 3) - 0.5) * 260 * k, R.y - 10 - Math.sin(u * Math.PI) * 50 * rnd(i * 5) + u * 40, 3 + 3 * rnd(i)); X.fillStyle = `rgba(150,140,150,${1 - u})`; X.fill(); } }
  // Zeus's throne of light
  { const a = lit[2]; c8e_throneGlow(t, R.x[2], R.y, R.k, a);
    out.z = c8e_kingAt(t, R.x[2], R.y, C8E_Z.s * R.k, { dim: 0.55 * (1 - a), eyes: 'half', brow: -0.6, look: -0.3, lookUp: 0, grip: 1, flare: 0.25 + 0.2 * a, ...(o.zo || {}) });
    if (o.zEye) c8e_eyes(t, out.z, C8E_Z.s * R.k, -1, mixHex(C8E_ZSKIN, '#0b0b14', 0.55 * (1 - a)), o.zEye, { half: true, seed: 21 }); }
  return out;
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c8e_f = (z, x, y) => [z, x / 1920, y / 1080];
const C8E_F = {
  alone: [c8e_f(1.5, 1330, 560), c8e_f(1.56, 1340, 560)],             // wide-medium: the king alone on the throne right, the dark hall left, a brazier
  warning: [c8e_f(1.0, 960, 540), c8e_f(1.03, 975, 556)],             // the whole hall: the sky face, the floor face, the king (settle)
  zeus_face: [c8e_f(4.1, 1428, 540), c8e_f(4.45, 1432, 538)],         // close-up: his face, the wreath, the bolt
  grip: [c8e_f(7.2, 1418, 606), c8e_f(8.2, 1414, 604)],               // insert: his left hand on the throne's arm (push in)
  zeus_doubt: [c8e_f(3.9, 1412, 540), c8e_f(4.2, 1420, 538)],         // close-up: his face, the dark hall on his left
  prom: [c8e_f(1.0, 960, 540), c8e_f(1.02, 950, 545)],                // the whole hall: Prometheus at the left edge, the king far right
};

// ---------- 4. views ----------
VIEW('c8_end.alone', (t, V) => {
  viewCam(t, V, C8E_F); c8e_hall(t);
});
VIEW('c8_end.warning', (t, V) => {
  const T = c8e_T(), hh = handheld(t, 1.2 * ease((t - T.earth) / 0.5), 3); viewCam(t, V, C8E_F, hh[0], hh[1]);
  const w = c8e_hall(t);
  if (w.gaia) { const [mx, my] = w2s(w.gaia.mouth[0], w.gaia.mouth[1] - 6); bubbleCue(t, T.bub, T.bubEnd, mx, my, 'A son of yours may take your throne.'); }
});
VIEW('c8_end.zeus_face', (t, V) => {
  viewCam(t, V, C8E_F); const w = c8e_hall(t);
});
VIEW('c8_end.grip', (t, V) => {
  const T = c8e_T(), [kx, ky] = shake(t - T.g1 + 0.1, 3); viewCam(t, V, C8E_F, kx, ky);
  c8e_hall(t);
  screen(); const g = X.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, 'rgba(4,5,12,.55)'); g.addColorStop(1, 'rgba(4,5,12,0)'); X.fillStyle = g; X.fillRect(-10, -10, W + 20, 400);   // his face above, in shadow
});
// the split screen: two panels side by side, each its own world and camera; the left one (the memory) opens from the divide
function c8e_panel(t, x0, w, t0, fn, open = 0.3) {
  const d = t - t0; if (d <= 0) return; const ww = w * easeOut(d / open), xx = x0 < 960 ? x0 + w - ww : x0;
  X.save(); screen(); X.beginPath(); X.rect(xx, 0, ww, 1080); X.clip(); fn(x0 + w / 2 - 960); X.restore();
}
function c8e_memTint(x0, w) {                                                        // a cold, faded memory: less colour, blue-grey, a soft vignette
  X.save(); screen(); X.beginPath(); X.rect(x0, 0, w, 1080); X.clip();
  X.globalCompositeOperation = 'saturation'; X.fillStyle = 'rgba(128,128,128,0.65)'; X.fillRect(x0, 0, w, 1080);
  X.globalCompositeOperation = 'source-over'; X.fillStyle = 'rgba(120,140,190,0.16)'; X.fillRect(x0, 0, w, 1080);
  const g = X.createRadialGradient(x0 + w / 2, 540, 200, x0 + w / 2, 540, 760); g.addColorStop(0, 'rgba(10,12,24,0)'); g.addColorStop(1, 'rgba(10,12,24,.55)'); X.fillStyle = g; X.fillRect(x0, 0, w, 1080);
  X.restore();
}
VIEW('c8_end.echo', (t, V) => {
  const T = c8e_T(), u = clamp((t - V.t) / (V.t1 - V.t));
  screen(); X.fillStyle = '#08070c'; X.fillRect(-10, -10, W + 20, H + 20);
  const kUp = c8e_k(t, [[T.look1, 0], [T.look1 + 0.2, -0.9], [T.look2, -0.9], [T.look2 + 0.35, 0.05]]), kTilt = c8e_k(t, [[T.look1, 0], [T.look1 + 0.2, 0.12], [T.look2, 0.12], [T.look2 + 0.35, -0.02]]);
  c8e_panel(t, 0, 956, T.mem, sx => {                                                // then: Kronos in Othrys, his hand closing the same way
    cam(lerp(2.05, 2.18, u), 1276 / 1920, 694 / 1080, sx);
    c8e_othrys(t, { grip: ease((t - T.kg0) / (T.kg1 - T.kg0)), trem: t > T.kg1, lookUp: kUp, tilt: kTilt, brow: 0.75 });
  });
  c8e_memTint(0, 956);
  c8e_panel(t, 964, 956, V.t - 1, sx => {                                            // now: Zeus, the same grip
    cam(lerp(2.3, 2.42, u), 1420 / 1920, 590 / 1080, sx);
    c8e_hall(t);
  });
  screen(); X.fillStyle = '#08070c'; X.fillRect(956, 0, 8, 1080);
});
VIEW('c8_end.three_kings', (t, V) => {
  const T = c8e_T(); camPath(t, [[V.t, 1.14, 965 / 1920, 600 / 1080], [V.t1, 1.02, 965 / 1920, 560 / 1080]]);   // a slow pull back along the row
  const lit = T.lit.map(t0 => easeOut((t - t0) / 0.3));
  c8e_row(t, lit, { oLook: c8e_k(t, [[T.oLook, 0.2], [T.oLook + 0.25, 1]]), kLook: c8e_k(t, [[T.kLook, 0], [T.kLook + 0.2, 0.9]]),
    zo: { lookUp: 0, look: -0.3, brow: c8e_k(t, [[T.zLook, -0.6], [T.zLook + 0.25, -0.9]]) }, zEye: c8e_k(t, [[T.zLook, 0], [T.zLook + 0.2, -0.9]]) });
});
VIEW('c8_end.two_fell', (t, V) => {
  const T = c8e_T(), u = clamp((t - V.t) / (V.t1 - V.t)), R = C8E_ROW;
  const rise = ease((t - T.rise) / 1.3), cr = easeOut((t - T.crack) / 0.3), dr = t > T.drop ? 0.5 * 2600 * Math.pow(t - T.drop, 2) : 0;
  screen(); X.fillStyle = '#08070c'; X.fillRect(-10, -10, W + 20, H + 20);
  const opt = { rise, crack: cr, crackT: T.crack, drop: dr, oLook: 1, kLook: 0.9, zEye: c8e_k(t, [[T.zEyes, -0.6], [T.zEyes + 0.25, -1]]), zo: { brow: -0.9, look: -0.3 } };
  [0, 1, 2].forEach(i => c8e_panel(t, i * 642, 636, V.t - 1, sx => {
    cam(lerp(1.6, 1.68, u), R.x[i] / 1920, 610 / 1080, sx);
    c8e_row(t, [1, 1, 1], opt);
  }));
  screen(); X.fillStyle = '#08070c'; X.fillRect(636, 0, 6, 1080); X.fillRect(1278, 0, 6, 1080);
});
VIEW('c8_end.zeus_doubt', (t, V) => {                                                // + beat prom ("Prometheus"): out to the whole hall
  const T = c8e_T(), hh = t < T.b_prom ? handheld(t, 1.4, 5) : [0, 0]; viewCam(t, V, C8E_F, hh[0], hh[1]);
  c8e_hall(t, { prom: true, eyesHi: t < T.b_prom + 0.2 });
});
VIEW('c8_end.prom_close', (t, V) => {
  const T = c8e_T(), u = clamp((t - V.t) / (V.t1 - V.t)), pz = c8e_k(t, [[V.t, 0], [T.push, 0], [V.t1, 1]]);
  // far: the hall and the king, long lens (a separate camera), darker and cooler
  cam(lerp(1.56, 1.62, u), 1186 / 1920, 552 / 1080);
  const w = c8e_hall(t, { eyesHi: true });
  screen(); X.fillStyle = 'rgba(8,10,22,.32)'; X.fillRect(-10, -10, W + 20, H + 20);
  // near: Prometheus at the first column, close
  const z = lerp(3.5, 4.3, pz), fx = lerp(330, 300, pz), fy = lerp(700, 690, pz); cam(z, fx / 1920, fy / 1080);
  { const g = X.createRadialGradient(300, 690, 10, 300, 690, 260); g.addColorStop(0, 'rgba(255,170,90,.18)'); g.addColorStop(1, 'rgba(255,170,90,0)'); X.fillStyle = g; X.fillRect(40, 430, 520, 520); }   // the low brazier's warmth on him
  const p = c8e_prom(t, { dim: 0.1 });
  c8e_eyes(t, p, C8E_P.s, 1, '#e0b48c', c8e_k(t, [[V.t, 0.2], [T.slide, 0.2], [T.slide + 0.25, 1]]), { half: true, closed: t > T.blinkP && t < T.blinkP + 0.16, blink: false, down: -0.2 });
  c8e_col0();
  screen(); if (t < T.tagEnd + 0.3) { const [hx, hy] = w2s(p.head[0], p.head[1]); c8e_tag(t, hx, hy, p.R * CAM.z, T.tag, T.tagEnd, 'PROMETHEUS'); }
});
// a name tag whose box sits up-left of the head, the line stopping at the head's edge (as c4_first's tag)
function c8e_tag(t, hx, hy, R, t0, t1, text) {
  const bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98, bx = clamp(hx + R * 0.9, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy - R * 1.2 - bh, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.1, ey = hy - Math.sin(a) * R * 1.1;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

SHOT('c8_end', {
  plan(S) {
    const T = c8e_T();
    sfx(T.sitUp, 'robes-rustle', 1.0);                                                 // he sits up straight on "power"
    sfx(T.draft, 'lamp-gutter-out', 0.35);                                             // the draft bends the brazier flames
    sfx(T.dip, 'lamp-gutter-out', 0.5);                                                // the braziers dip
    sfx(T.ripple - 0.45, 'lore-ouranos-appears-b', 0.6);                                                 // the faces rise on "Earth and Sky"
    sfx(T.bub + 0.02, 'pop-explainer', 0.26); typeTicks('A son of yours may take your throne.', T.bub + 0.19, 28, 0.16);
    EV.push({ t: +(T.breath).toFixed(3), name: 'gasp-breath', gain: 0.45, len: 0.82 });   // his short breath in on "sons" (his close-up)
    sfx(T.thunder, 'thunder-far', 0.4);                                                // far thunder: the starlight jumps on his face
    sfx(T.g0 + 0.35, 'stone-holds', 0.85);                                             // the throne's arm creaks in his grip
    sfx(T.kg0 + 0.15, 'stone-holds', 0.55);                                            // his father's grip, the same sound (the memory)
    T.lit.forEach(t0 => EV.push({ t: +(t0 + 0.02).toFixed(3), name: 'church-bell-hit', gain: 0.42, len: 2.2 }));   // a deep soft bell per throne
    sfx(T.rise + 0.05, 'lore-glow', 0.4);                                            // the star throne's light sinks into the sky
    sfx(T.crack + 0.02, 'rock-crack', 0.85);                                           // the stone throne cracks
    sfx(T.drop + 0.1, 'debris-fall', 0.5);                                             // and falls into the dark
    sfx(T.step0 + 0.12, 'footstep-stone', 0.35); sfx(T.step0 + 0.5, 'footstep-stone', 0.3);   // Prometheus steps out (soft)
    sfx(T.tag + 0.02, 'pop-explainer', 0.28); typeTicks('PROMETHEUS', T.tag + 0.2, 34, 0.2);
    sfx(T.put + 0.08, 'vox-hmm', 0.55);                                                // "hmm": his hand at his chin, thinking
  },
  amb: [{ name: 'stone-hall', gain: 0.28 }, { name: 'fire-crackle', gain: 0.16 }],
});
