// c3_curse (earth_dawn), script v2.1: "Ouranos was beaten, but he still had the last word. From high above, he looked down at his sons
// and gave them a name. / OURANOS: Titans! You strained so hard to do this terrible thing. One day, you will pay for it. / In Greek,
// Titan sounds like the word for straining, and he meant it as an insult. Kronos had his father's throne now. But in time, he would
// become the same kind of father."
// Round 2 (27 Nov), rebuilt on the v2.1 block after the owner's Gate 1 notes (fill the frame, more life, faces and interaction).
// Staging: day on Gaia's hills (her shoulder hills, the sea Pontus right, the sun over the sea). The twelve Titans stand free in the
// open for the first time: Kronos in front at the left with the jagged sickle on his shoulder, the five brothers behind him (Oceanus,
// Coeus, Crius, Hyperion, Iapetus), the six sisters on the right (Rhea nearest the brothers), facing the sun. High above, the Sky's
// far, scarred face of stars (far 1, scar 1; never afraid).
// Views: free (wide: the brothers stretch, Crius claps Coeus on the shoulder on "beaten", the sisters shade their eyes at the sun,
// Theia points out to sea; swallows over the grass; on "but" Rhea lowers her hand and looks up, Hyperion stops on "still", the far
// face frowns on "the last word" and the first grey clouds form round it) | face (TiltUp from their heads to the face on "From high
// above": the swallows flee, the thunder rolls, the brows come down and grey clouds close round him; his eyes drop on "looked down";
// + beat down: a whip down to his view from the sky, the tiny Titans on the hills turn their faces up one by one, the grass flattens
// in a ring on "a name") | curse (low angle: the hand of stars shoots down out of the clouds and points on "Titans!", thunder,
// lightning in the clouds; the brothers flinch, gasp and close up, Kronos does not move; the stars flicker with every word; bubble) |
// titans_hear (wide under the dark clouds: they look at each other, Rhea pulls her robe tight, the hand jabs again on "you will pay";
// Kronos alone keeps his eyes on the sky; + beat kronos_up: a push into his face, jaw set; he shifts the sickle on "In Greek", a flicker
// of lightning on "Titan", the stone tag TITANS · "THE STRAINERS" lands on "straining") | insult (medium: Hyperion and Iapetus trade a
// look and a small shrug, Iapetus's dry "hmph"; the sisters behind them look at Kronos) | kronos_turn (medium, following: he lowers his
// eyes, turns his back on the sky (the sickle swings over to his back) and walks off left; his brothers turn and fall in behind him;
// Rhea's hand goes to her chest as she watches him go, Theia's hand on her shoulder; + beat shadow: tracking close on his face, a
// cloud's cold shadow slides over it from the right, his eyes narrow on "the same kind of father").
// Layout (as the pilot c4_first): 1 word times read once, 2 the world as pure functions of t (every view draws the same world), the
// view from the sky, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c3c_t = null;
function c3c_T() {
  if (c3c_t) return c3c_t;
  const sh = TL.shots.find(s => s.id === 'c3_curse'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, our: w('Ouranos was'), beaten: w('beaten'), but: w('but he still'), still: w('still had'), last: w('the last word'),
    from: w('From high above'), above: w('above'), looked: w('he looked'), downw: w('down at his'), sons: w('his sons'), gave: w('gave them'), name: w('a name'),
    titans: w('Titans'), strained: w('strained'), hard: w('so hard'), terrible: w('terrible'), thing: w('thing'),
    oneday: w('One day'), pay: w('you will pay'), it: w('for it'),
    greek: w('In Greek'), titanw: w('Titan sounds'), straining: w('straining'),
    meant: w('and he meant'), insult: w('insult'),
    kronos: w('Kronos had'), had: w('had his'), fathers: w("father's throne"), now: w('now'), butT: w('But in time'), time: w('time'), become: w('become'),
    same: w('the same kind'), father: w('of father') };
  for (const n of ['free', 'face', 'curse', 'titans_hear', 'insult', 'kronos_turn']) T['v_' + n] = view(n).t;
  T.b_down = view('face').beats.find(b => b.v === 'down').t; T.b_kup = view('titans_hear').beats.find(b => b.v === 'kronos_up').t;
  T.b_shadow = view('kronos_turn').beats.find(b => b.v === 'shadow').t;
  // free: the brothers' stretch and the clap; Rhea notices first, Hyperion on "still"; the far face frowns on "the last word"
  T.clap = T.beaten + 0.06; T.rheaUp = T.but + 0.06; T.hypUp = T.still + 0.04; T.frown1 = T.last + 0.08;
  // face: the thunder; the tilt lands on "above"; the brows drop; the eyes drop on "looked"; the whip down to the view from the sky
  T.rumble = T.from + 0.04; T.tilt1 = T.above + 0.06; T.frown2 = T.above + 0.1; T.eyesDown = T.looked + 0.06;
  T.whip0 = T.b_down - 0.16; T.whip1 = T.b_down + 0.14;
  T.up0 = T.sons + 0.02; T.up1 = T.gave + 0.3; T.gust = T.name + 0.04;      // the faces turn up in a ripple; the grass flattens on "a name"
  // curse: the hand shoots down and lands on "Titans!"; the flinch; lightning on the stressed words
  T.hand = T.titans + 0.04; T.hand0 = T.hand - 0.24; T.flinch = T.titans + 0.08; T.speak0 = T.titans + 0.02; T.speak1 = T.it + 0.24;
  T.flash = [[T.titans + 0.05, 1], [T.strained + 0.06, 0.45], [T.terrible + 0.06, 0.65], [T.pay + 0.06, 0.6], [T.titanw + 0.08, 0.4]];
  // titans_hear: they look at each other; Rhea pulls her robe tight; the hand jabs on "you will pay"; it withdraws after the line
  T.each = T.oneday + 0.08; T.robe = T.oneday + 0.3; T.jab = T.pay + 0.04; T.handOut0 = T.it + 0.45; T.handOut1 = T.handOut0 + 0.7;
  // kronos_up: the sickle shifted on "In Greek"; brows lower on "Titan"; the tag lands on "straining"
  T.shift = T.greek + 0.05; T.kbrow = T.titanw + 0.06; T.tag0 = T.straining - 0.05; T.narrow1 = T.straining + 0.06; T.tag1 = T.v_kronos_turn - 0.3;
  // insult: Hyperion and Iapetus trade a look on "meant", shrug on "insult"; Iapetus's hmph
  T.trade = T.meant + 0.14; T.shrug = T.insult + 0.02; T.hmph = T.insult + 0.12;
  // kronos_turn: he lowers his eyes, turns his back, walks; the brothers fall in; Rhea's hand to her chest; Theia's hand on her shoulder
  T.lower = T.kronos + 0.06; T.turn0 = T.had - 0.02; T.walk0 = T.fathers + 0.06; T.rheaHand = T.fathers + 0.04; T.theia = T.now + 0.04;
  T.bro = [0.22, 0.4, 0.58, 0.78, 0.96].map(d => T.fathers + d);      // each brother turns after him (Oceanus first), then walks
  // shadow: a cloud's cold shadow crosses his face on "the same"; his eyes narrow
  T.narrow2 = T.father;                                               // as the shadow takes his face
  return (c3c_t = T);
}

// ---------- 2. the world ----------
const C3C_FACE = { x: 1120, y: 205, s: 0.72 };                     // the Sky's far face (far 1, scar 1), in the world plane
const C3C_K = { x: 640, y: 1000, s: 0.45 };                        // Kronos in front, 0.9x his brothers
const C3C_BRO = [{ i: 0, x: 760, y: 940 }, { i: 1, x: 865, y: 962 }, { i: 2, x: 970, y: 936 }, { i: 3, x: 1075, y: 964 }, { i: 4, x: 1185, y: 950 }];
const C3C_SIS = [{ i: 10, x: 1290, y: 918 }, { i: 5, x: 1385, y: 932 }, { i: 6, x: 1480, y: 914 }, { i: 7, x: 1570, y: 930 }, { i: 8, x: 1660, y: 916 }, { i: 9, x: 1750, y: 928 }];
const C3C_BS = 0.5, C3C_SS = 0.47, C3C_SPD = 72, C3C_STEP = 2.2, C3C_SK = 0.6;   // brothers' / sisters' scale; the walk (px/s, steps/s); the sickle
const C3C_KSKIN = '#c9a27e', C3C_SKIN = '#e0b48c';
const C3C_SUN = { x: 1640, y: 250 };                               // the sun over the sea (layer 0.2)
const c3c_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c3c_P = p => typeof p === 'string' ? POSE[p] : p;
// brow for god(): fr > 0 an angry frown, fr < 0 worried (inner ends up), whatever the figure faces (cast.js NOTE)
const c3c_br = (fr, flip) => flip ? fr : -fr;
// the arm vector (arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c3c_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const c3c_head = (x, y, s) => [x, y - 362 * s];                     // a standing figure's head centre (god())

// the light: a cold, darkening grey as the clouds close in (0 day .. ~0.5)
function c3c_gloom(t) { const T = c3c_T();
  return 0.08 * ease((t - T.last) / 0.8) + 0.22 * ease((t - T.from) / 1.2) + 0.12 * ease((t - T.titans) / 0.4) + 0.08 * ease((t - T.oneday) / 1) - 0.04 * ease((t - T.v_insult) / 0.6); }
function c3c_cover(t) { const T = c3c_T(); return 0.18 * ease((t - T.last) / 1.0) + 0.55 * ease((t - T.from) / 1.6) + 0.27 * ease((t - T.titans + 0.2) / 0.8); }
// lightning: a flash 0..1 now (fast rise, quick decay), and which flash
function c3c_flashA(t) { const T = c3c_T(); let a = 0; for (const [f0, k] of T.flash) { const d = t - f0; if (d > 0 && d < 0.5) a = Math.max(a, k * (d < 0.04 ? d / 0.04 : Math.exp(-(d - 0.04) * 8) * (0.75 + 0.25 * Math.cos(d * 60)))); } return a; }
function c3c_flashK(t) { const T = c3c_T(); let n = -1; T.flash.forEach(([f0], k) => { if (t > f0 && t < f0 + 0.5) n = k; }); return n; }

// the Sky: brows down on "the last word", harder on "above"; eyes drop on "looked down"; talking from "Titans!" to "it."
function c3c_sky(t) {
  const T = c3c_T();
  let fr = 0.45, eyes = 'half', mouth = 'flat', lookDown = 0.6;
  if (t > T.frown1) { fr = lerp(0.45, 1.1, ease((t - T.frown1) / 0.3)); mouth = 'frown'; }
  if (t > T.frown2) fr = lerp(1.1, 1.55, ease((t - T.frown2) / 0.3));
  if (t > T.eyesDown) { eyes = 'open'; lookDown = lerp(0.6, 1.2, ease((t - T.eyesDown) / 0.25)); }
  const talk = t > T.titans - 0.05 && t < T.it + 0.25;
  if (t > T.titans - 0.05) fr = 1.8;
  return { ...C3C_FACE, brow: -fr, eyes, mouth, lookDown, talk };
}
// the face of stars, plus a second pass of its features so the frown and the shouting read while the far face stays faint (c3_blood)
function c3c_face(t) {
  const p = c3c_sky(t); let tf = t; for (let k = 0; k < 4 && blinkAt(tf, 9); k++) tf -= 0.15;   // no random blinks: he glares
  const mo = p.talk ? mouthOf('OURANOS', t) : 0, deck = ease((c3c_cover(t) - 0.2) / 0.6);
  if (deck > 0) { X.save(); X.translate(p.x, p.y + 24); X.scale(1, 0.62); const g = X.createRadialGradient(0, 0, 30, 0, 0, 240);   // the clouds lit cold round his face (an oval, inside every frame)
    g.addColorStop(0, `rgba(206,214,242,${0.6 * deck})`); g.addColorStop(0.6, `rgba(186,194,228,${0.35 * deck})`); g.addColorStop(1, 'rgba(186,194,228,0)'); X.fillStyle = g; X.fillRect(-250, -250, 500, 500); X.restore(); }
  const far = lerp(1, 0.5, deck);
  OURANOS_FACE(tf, p.x, p.y, p.s * 0.55 / (1 - 0.45 * far), { far, scar: 1, brow: p.brow, eyes: p.eyes, mouth: p.mouth, look: 0, lookDown: p.lookDown, talk: p.talk ? 'OURANOS' : undefined });
  const sc = p.s * 0.55; X.save(); X.globalAlpha = 0.5 + 0.3 * deck; X.translate(p.x, p.y); X.scale(sc, sc); X.strokeStyle = 'rgba(230,236,255,.95)'; X.lineWidth = 7; X.lineCap = 'round';
  for (const k of [-1, 1]) { const ex = k * 75, ey = -40;
    X.beginPath(); X.moveTo(ex + k * 50, ey - 50); X.lineTo(ex - k * 40, ey - 50 - p.brow * 18); X.stroke();
    const h = p.eyes === 'half' ? 9 : 17; ell(ex, ey, 36, h); X.fillStyle = 'rgba(240,244,255,.95)'; X.fill(); circ(ex, ey + p.lookDown * 6, Math.min(h, 12)); X.fillStyle = '#141c3a'; X.fill(); }
  if (mo > 0.08) { ell(0, 90, 40 + 24 * mo, 8 + 36 * mo); X.fillStyle = '#0c1028'; X.fill(); X.stroke(); }
  else { X.beginPath(); const c = p.mouth === 'frown' ? -18 : 0; X.moveTo(-62, 88); X.quadraticCurveTo(0, 88 + c, 62, 88); X.stroke(); }
  X.restore();
  if (p.talk) { const tt = twos(t); X.save(); X.translate(p.x, p.y); X.scale(sc, sc);     // the stars flare with each word
    for (let i = 0; i < 16; i++) { const a = rnd(i * 3.3) * Math.PI * 2, r = 120 + rnd(i * 5.1) * 120, f = mo * (0.5 + 0.5 * Math.abs(Math.sin(tt * 9 + i)));
      if (f < 0.12) continue; const x = Math.cos(a) * r * 0.9, y = Math.sin(a) * r * 1.1 + 40; X.globalAlpha = f;
      X.strokeStyle = '#fffbe8'; X.lineWidth = 4; X.beginPath(); X.moveTo(x - 12, y); X.lineTo(x + 12, y); X.moveTo(x, y - 12); X.lineTo(x, y + 12); X.stroke(); }
    X.restore(); }
  return p;
}
// storm clouds: puffs gathering into a ring round his face, then a heavy deck over the whole upper sky; lit from inside by lightning
const C3C_PUFF = Array.from({ length: 14 }, (_, k) => { const a = lerp(-Math.PI - 0.45, 0.45, k / 13) + (rnd(k * 1.7) - 0.5) * 0.15, r = 0.82 + 0.4 * rnd(k * 2.9);
  return { tx: C3C_FACE.x + Math.cos(a) * 255 * r, ty: C3C_FACE.y + Math.sin(a) * 150 * r, side: Math.cos(a) < 0 ? -1 : 1, w: 95 + 45 * rnd(k * 4.3), d: rnd(k * 6.1) }; });
function c3c_puff(x, y, w, a, fl) {                               // a storm cloud: one union of round tops over a darker underside, flat at the bottom
  const top = fl > 0 ? mixHex('#9a9cb4', '#f2f4ff', fl * 0.85) : '#9a9cb4', bot = fl > 0 ? mixHex('#5a5c74', '#c8cce8', fl * 0.7) : '#5a5c74';
  const B = [[-0.62, -0.08, 0.3], [-0.28, -0.26, 0.38], [0.14, -0.3, 0.36], [0.5, -0.12, 0.3], [0.8, 0, 0.2], [-0.9, 0.02, 0.18]];
  const blob = (dy, k) => { X.beginPath(); for (const [ox, oy, r] of B) { X.moveTo(x + ox * w + r * w * k, y + (oy + dy) * w); X.arc(x + ox * w, y + (oy + dy) * w, r * w * k, 0, Math.PI * 2); } X.fill(); };
  X.save(); X.globalAlpha = a; X.beginPath(); X.rect(x - 1.2 * w, y - 1.2 * w, 2.4 * w, 1.2 * w + 0.06 * w); X.clip();
  X.fillStyle = bot; blob(0.02, 1); X.fillStyle = top; blob(-0.05, 0.9); X.fillStyle = mixHex(top, '#ffffff', 0.16); X.beginPath(); circ(x - 0.3 * w, y - 0.42 * w, 0.17 * w); X.fill();
  X.restore();
}
function c3c_cloudsBack(t) {                                       // the deck behind the face
  const cv = c3c_cover(t), fl = c3c_flashA(t), tt = twos(t); if (cv <= 0.02) return;
  const deck = ease((cv - 0.35) / 0.65); if (deck > 0) {
    const g = X.createLinearGradient(0, -300, 0, 470); g.addColorStop(0, `rgba(58,60,82,${0.9 * deck})`); g.addColorStop(0.7, `rgba(84,86,110,${0.75 * deck})`); g.addColorStop(1, 'rgba(84,86,110,0)');
    X.fillStyle = g; X.fillRect(-1200, -600, 4400, 1070);
    for (let i = 0; i < 18; i++) { const x = -500 + i * 170 + Math.sin(tt * 0.3 + i) * 10 - (t * 6 % 170), y = 392 + 36 * rnd(i * 3.7); c3c_puff(x, y, 140 + 50 * rnd(i), 0.85 * deck, fl * 0.6); }
  }
  if (fl > 0) { const g = X.createRadialGradient(C3C_FACE.x - 260, C3C_FACE.y + 80, 20, C3C_FACE.x - 260, C3C_FACE.y + 80, 700); g.addColorStop(0, `rgba(235,240,255,${0.5 * fl})`); g.addColorStop(1, 'rgba(235,240,255,0)'); X.fillStyle = g; X.fillRect(C3C_FACE.x - 1000, C3C_FACE.y - 700, 1500, 1300); }
}
function c3c_cloudsFront(t) {                                      // the ring of puffs closing round the face (never over its features)
  const T = c3c_T(), fl = c3c_flashA(t), tt = twos(t);
  C3C_PUFF.forEach((p, k) => { const g = ease((t - (T.last + 0.15 + p.d * 1.1)) / 1.4) * 0.6 + 0.4 * ease((t - (T.from + p.d * 0.8)) / 1.2); if (g <= 0) return;
    const x = lerp(p.tx + p.side * 520, p.tx, g) + Math.sin(tt * 0.5 + k) * 8, y = lerp(p.ty - 40, p.ty, g); c3c_puff(x, y, p.w, 0.92 * Math.min(1, g * 1.6), fl); });
  const k = c3c_flashK(t), a = c3c_flashA(t);                      // the bolt inside the clouds (never reaching the ground)
  if (k >= 0 && a > 0.15) { const sd = k * 7 + 3, x0 = C3C_FACE.x + (k % 2 ? 420 : -520) + rnd(sd) * 120, y0 = 70;
    const pts = [[x0, y0]]; for (let j = 1; j <= 6; j++) pts.push([x0 + (rnd(sd + j) - 0.5) * 90 + (k % 2 ? -1 : 1) * j * 30, y0 + j * 52]);
    X.save(); X.globalAlpha = Math.min(1, a * 1.3); X.lineJoin = 'round'; X.lineCap = 'round';
    P(pts, false); X.strokeStyle = 'rgba(200,210,255,.55)'; X.lineWidth = 16; X.stroke(); P(pts, false); X.strokeStyle = '#fffdf0'; X.lineWidth = 5; X.stroke();
    P([pts[2], [pts[2][0] + 60, pts[2][1] + 40], [pts[2][0] + 70, pts[2][1] + 90]], false); X.lineWidth = 3; X.stroke(); X.restore(); }
}
// the sun over the sea, swallowed by the clouds from "From high above"
function c3c_sun(t) { const T = c3c_T(), a = 1 - ease((t - T.from) / 0.9); if (a <= 0) return; const tt = twos(t);
  layer(0.2, () => { const { x, y } = C3C_SUN; X.save(); X.globalAlpha = a;
    const g = X.createRadialGradient(x, y, 30, x, y, 330); g.addColorStop(0, 'rgba(255,236,180,.6)'); g.addColorStop(1, 'rgba(255,236,180,0)'); X.fillStyle = g; X.fillRect(x - 340, y - 340, 680, 680);
    for (let k = 0; k < 10; k++) { const an = k * Math.PI / 5 + tt * 0.15; line(x + Math.cos(an) * 62, y + Math.sin(an) * 62, x + Math.cos(an) * 92, y + Math.sin(an) * 92, 6, 'rgba(255,238,170,.7)'); }
    circ(x, y, 52); X.fillStyle = '#ffe9a8'; X.fill(); circ(x, y, 40); X.fillStyle = '#fff5d2'; X.fill(); X.restore(); }); }
// swallows over the grass; they scatter up and away when the thunder rolls ("From high above")
function c3c_birds(t) {
  const T = c3c_T(), tt = twos(t), d = t - T.rumble; if (d > 1.4) return;
  X.strokeStyle = '#3a3036'; X.lineWidth = 4; X.lineCap = 'round';
  for (let i = 0; i < 7; i++) { let x = ((rnd(i * 2.3) * 2000 + tt * (110 + 40 * rnd(i))) % 2300) - 200, y = 590 + rnd(i * 3.1) * 170 + Math.sin(tt * 2.2 + i * 1.7) * 26;
    if (d > 0) { const u = easeIn(d / 1.0); x += (i % 2 ? 1 : -1) * 500 * u; y -= 900 * u; }
    const f = Math.sin(tt * 11 + i) * 9 * (d > 0 ? 1.5 : 1); X.beginPath(); X.moveTo(x - 16, y - f); X.quadraticCurveTo(x - 7, y - 7, x, y); X.quadraticCurveTo(x + 7, y - 7, x + 16, y - f); X.stroke(); }
}
// the hand of stars: shoots down out of the clouds on "Titans!", points down at them; jabs again on "you will pay"; withdraws
const C3C_HAND = { x: 1225, y: 455, s: 0.52, rot: 0.42 };
function c3c_handState(t) { const T = c3c_T();
  const inn = easeOut((t - T.hand0) / (T.hand - T.hand0)), out = ease((t - T.handOut0) / (T.handOut1 - T.handOut0)), u = inn * (1 - out); if (u <= 0) return null;
  const d = t - T.hand, bounce = d > 0 ? -22 * Math.exp(-7 * d) * Math.sin(18 * d) : 0, dj = t - T.jab, jab = dj > 0 && dj < 0.5 ? 34 * Math.sin(dj / 0.5 * Math.PI) * (dj < 0.12 ? 1 : Math.exp(-(dj - 0.12) * 3)) : 0;
  const y = lerp(-320, C3C_HAND.y, u) + bounce + jab, x = C3C_HAND.x + (1 - u) * 160 + jab * 0.42;
  return { x, y, s: C3C_HAND.s, rot: C3C_HAND.rot, u };
}
function c3c_hand(t) {
  const h = c3c_handState(t); if (!h) return; const tt = twos(t), mo = mouthOf('OURANOS', t);
  X.save(); X.globalAlpha = 0.88;
  X.save(); X.translate(h.x, h.y); X.rotate(h.rot); X.scale(h.s, h.s);                              // the forearm runs on up into the clouds
  X.beginPath(); X.rect(-3000, -3000, 6000, 6000); X.roundRect(-70, -330, 140, 260, 60); X.clip('evenodd');
  const g = X.createLinearGradient(0, -1300, 0, -260); g.addColorStop(0, 'rgba(80,100,180,0)'); g.addColorStop(0.35, 'rgba(80,100,180,.5)'); g.addColorStop(1, 'rgba(80,100,180,.55)');
  X.fillStyle = g; X.fillRect(-70, -1300, 140, 1030);
  for (let i = 0; i < 16; i++) { circ((rnd(i * 4.3) - 0.5) * 120, -1150 + rnd(i * 2.9) * 850, 2 + 2 * rnd(i)); X.fillStyle = `rgba(255,250,225,${0.5 + 0.5 * Math.abs(Math.sin(tt * 1.6 + i))})`; X.fill(); }
  X.restore();
  SKY_HAND(t, h.x, h.y, h.s, { point: true, rot: h.rot });
  if (mo > 0.1) { X.save(); X.translate(h.x, h.y); X.rotate(h.rot); X.scale(h.s, h.s);             // its stars flare with each word
    for (let i = 0; i < 10; i++) { const x = (rnd(i * 7.7) - 0.5) * 180, y = -260 + rnd(i * 3.9) * 330, f = mo * Math.abs(Math.sin(tt * 8 + i * 2)); if (f < 0.15) continue;
      X.globalAlpha = f; X.strokeStyle = '#fffbe8'; X.lineWidth = 5; X.beginPath(); X.moveTo(x - 14, y); X.lineTo(x + 14, y); X.moveTo(x, y - 14); X.lineTo(x, y + 14); X.stroke(); }
    X.restore(); }
  X.restore();
}
// the cloud's cold shadow crossing the land from the right in the close-up (beat shadow): it fades in as the camera pushes in, slides over
// his face on "father" and on to the left; on the land only (below the far hills), never on the sky
function c3c_shadowX(t) { const T = c3c_T(); return c3c_kx(T.father) + 10 + (T.father - t) * 220; }
function c3c_shadowDraw(t) {
  const T = c3c_T(), a = ease((t - T.b_shadow) / 0.35); if (a <= 0) return; const ex = c3c_shadowX(t), c = k => `rgba(132,140,182,${a * k})`;
  X.save(); X.globalCompositeOperation = 'multiply';
  const g = X.createLinearGradient(ex - 18, 0, ex + 22, 0); g.addColorStop(0, c(0)); g.addColorStop(1, c(1)); X.fillStyle = g; X.fillRect(ex - 18, 660, 6000, 1800);
  const v = X.createLinearGradient(0, 600, 0, 660); v.addColorStop(0, c(0)); v.addColorStop(1, c(1)); X.fillStyle = v; X.fillRect(ex + 22, 600, 6000, 60);
  X.restore();
}
// the storm wind: grass seeds and torn leaves blowing in from the right over the land, from "From high above" on (more as it builds)
function c3c_leaves(t) {
  const T = c3c_T(), d = t - T.from; if (d <= 0) return; const tt = twos(t), n = Math.min(26, Math.floor(8 + d * 3));
  for (let i = 0; i < n; i++) { const sp = 70 + 50 * rnd(i * 1.3), x = ((rnd(i * 2.7) * 2600 - d * sp) % 2600 + 2600) % 2600 - 300, y = 872 + rnd(i * 4.1) * 140 + Math.sin(tt * 2.3 + i) * 12;   // low over the grass, under the faces
    const r = tt * (3 + 3 * rnd(i)) + i, w = 7 + 5 * rnd(i * 3.3); X.save(); X.translate(x, y); X.rotate(r); X.globalAlpha = Math.min(1, d * 2);
    ell(0, 0, w, w * 0.42 * Math.abs(Math.cos(r * 0.7)) + 1); X.fillStyle = ['#7a9a42', '#a8a040', '#5e7c34'][i % 3]; X.fill(); X.lineWidth = 1.6; X.strokeStyle = '#3e5222'; X.stroke(); X.restore(); }
}
function c3c_gloomDraw(t) { const g = c3c_gloom(t); if (g <= 0) return; X.save(); screen(); X.globalCompositeOperation = 'multiply'; X.fillStyle = `rgba(118,128,168,${g})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
function c3c_flashDraw(t) { const a = c3c_flashA(t); if (a <= 0) return; X.save(); screen(); X.globalCompositeOperation = 'screen'; X.fillStyle = `rgba(190,200,240,${0.32 * a})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }

// ---------- the people as functions of t ----------
function c3c_kx(t) { const T = c3c_T(); return C3C_K.x - Math.max(0, t - T.walk0) * C3C_SPD; }
// Kronos: cold; eyes on the sky from the start; never flinches; shifts the sickle on "In Greek"; turns his back and walks off left
function c3c_kState(t) {
  const x = c3c_kx(t); t = twos(t);                                   // poses on twos; his walk slides smoothly (the camera tracks it)
  const T = c3c_T(), s = C3C_K.s, y = C3C_K.y, turn = ease((t - T.turn0) / 0.34);
  let lookUp = 0.7, tilt = -0.18, fr = 0.6;
  if (t > T.frown1) fr = lerp(0.6, 0.95, ease((t - T.frown1) / 0.3));
  lookUp = lerp(lookUp, 1, ease((t - T.titans) / 0.3)); tilt = lerp(tilt, -0.26, ease((t - T.titans) / 0.3));
  if (t > T.kbrow) fr = lerp(0.95, 1.2, ease((t - T.kbrow) / 0.3));
  if (t > T.narrow1) fr = lerp(1.2, 1.4, ease((t - T.narrow1) / 0.25));
  const low = ease((t - T.lower) / 0.4); lookUp = lerp(lookUp, 0, low); tilt = lerp(tilt, 0.05, low);
  if (t > T.narrow2) fr = lerp(1.4, 1.75, ease((t - T.narrow2) / 0.3));
  const ds = t - T.shift, hitch = ds > 0 && ds < 0.7 ? Math.sin(ds / 0.7 * Math.PI * 2) * Math.exp(-ds * 3) : 0;
  const dt = t - T.turn0, swing = dt > 0 && dt < 0.9 ? -0.22 * Math.sin(dt / 0.9 * Math.PI * 2) * Math.exp(-dt * 2.5) : 0;   // the blade swings as he turns
  return { x, y, s, flip: turn > 0.5, turn, walk: t > T.walk0 ? C3C_STEP : 0, lookUp, tilt, fr, hitch, swing };
}
// the sickle on his right shoulder (screen right, every view): his fist low on the handle in front of his chest, the handle up over the
// shoulder, the jagged blade (mirrored, as CONTINUITY) arching up behind his head, clear of his face and of Oceanus (s 0.6 at Kronos s 0.45)
function c3c_fist(x, y, s, tone) { circ(x, y, 17 * s); X.fillStyle = tone; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(tone, 0.55); X.stroke(); line(x - 11 * s, y - 4 * s, x + 9 * s, y - 4 * s, 3 * s, shade(tone, 0.55)); }
function c3c_kronos(t, o = {}) {
  const k = c3c_kState(t), s = k.s, dim = o.dim || 0, T = c3c_T(), t2 = twos(t), ss = C3C_SK * s / 0.45;
  const br = Math.sin(t2 * 2.4 + 11) * 3 * s, bob = k.walk ? Math.abs(Math.sin(t2 * k.walk * Math.PI)) * 9 * s : 0;   // god()'s breath and walk bob (KRONOS seed 11)
  const fx = k.x + 30 * s, fy = k.y - 222 * s + br * 0.5 - k.hitch * 12 * s, lean = 0.36 + k.hitch * 0.1 + k.swing;
  const glint = Math.max(0, 1 - Math.abs(t - T.flinch - 0.05) / 0.3) * 0.7 + Math.max(0, 1 - Math.abs(t - T.shift - 0.15) / 0.25) * 0.6;
  X.save(); X.translate(fx, fy - bob); X.rotate(lean); X.scale(-1, 1); SICKLE(0, -90 * ss, ss, 0, { glint }); X.restore();   // behind him: mirrored, the blade arches behind his head
  const sx = k.x + 58 * s, sy = k.y - 290 * s + br * 0.5 + 12 * s, R = [(fx - sx) / (150 * s), (fy - sy) / (150 * s)];
  const sw = k.walk ? Math.sin(t2 * k.walk * Math.PI) : 0, L = k.walk ? [0.12 + 0.14 * sw, 0.96] : 'rest';
  const kg = KRONOS({ t, x: k.x, y: k.y, s, flip: k.flip, walk: k.walk, L, R, tilt: k.tilt, lookUp: k.lookUp, brow: c3c_br(k.fr, k.flip), mouth: 'flat', eyes: 'half', blink: o.blink, dim });
  const tone = dim > 0 ? mixHex(C3C_KSKIN, '#0b0b14', dim) : C3C_KSKIN;
  X.save(); X.translate(fx, fy - bob); X.rotate(lean); rr(-14 * ss, -46 * ss, 28 * ss, 66 * ss, 10 * ss); X.fillStyle = '#4a3222'; X.fill(); X.lineWidth = 4 * ss; X.strokeStyle = '#22160e'; X.stroke(); X.restore();
  c3c_fist(fx, fy - bob, s, tone);                                                                    // the handle in front of his chest, his fist on it
  kg.k = k; kg.fist = [fx, fy - bob]; return kg;
}
// the Titans' acting, each a pure function of t. e = { i, x, y } (C3C_BRO / C3C_SIS); returns god() options
function c3c_up(t, e) { const T = c3c_T(), ord = [4, 1, 3, 0, 2, 5, 9, 7, 11, 6, 10, 8][e.i] ?? 0; return T.up0 + ord * ((T.up1 - T.up0 - 0.3) / 11); }   // when each turns his face up (the view from the sky)
function c3c_bro(t, e) {
  const tc = t; t = twos(t);                                          // poses on twos; the walk slides smoothly
  const T = c3c_T(), s = C3C_BS, tt = twos(t), i = e.i, seed = i * 1.37;
  let x = e.x, flip = false, L = 'rest', R = 'rest', lookUp = 0, tilt = 0, fr = -0.2, mouth = 'smile', eyes = 'open', walk = 0, look = 0, sh = 0;
  // free: stretching in the sun, free for the first time
  const st = [[['cheer', 'cheer']], [['up', 'up']], [['up', 'rest']], [['up', 'up']], [['rest', 'up']]][i][0];
  const breathe = 0.5 + 0.5 * Math.sin(tt * 1.7 + seed);                                              // a slow stretch, up and back
  const stA = c3c_mix(c3c_P(st[0]), c3c_mix(c3c_P(st[0]), [0.45, -0.55], 0.35), breathe), stB = c3c_mix(c3c_P(st[1]), c3c_mix(c3c_P(st[1]), [0.45, -0.55], 0.35), 1 - breathe);
  L = st[0] === 'rest' ? 'rest' : stA; R = st[1] === 'rest' ? 'rest' : stB;
  if (i === 0) { flip = false; tilt = -0.1; }                                                            // Oceanus: arms wide, face to the sun
  if (i === 2) { flip = true; const c = ease((t - T.clap + 0.25) / 0.25) * (1 - ease((t - T.clap - 0.9) / 0.4));   // Crius claps Coeus on the shoulder on "beaten"
    L = c3c_mix(L, c3c_arm(x, e.y, s, -1, C3C_BRO[1].x + 30, e.y - 262 * s + (C3C_BRO[1].y - e.y) - 2 + (t > T.clap && t < T.clap + 0.12 ? 6 : 0)), c); }
  if (i === 1) { flip = t > T.clap + 0.05 && t < T.from; if (t > T.clap && t < T.clap + 0.18) sh = 3; }   // Coeus turns to him, laughing
  if (i === 3 || i === 4) flip = i === 4;                                                                 // Hyperion and Iapetus stretch side by side
  if (t > T.beaten - 0.1 && t < T.from) mouth = 'smile';
  if (i === 3) { const u = ease((t - T.hypUp) / 0.4); L = c3c_mix(c3c_P(L), POSE.rest, u); R = c3c_mix(c3c_P(R), POSE.rest, u); lookUp = 0.8 * u; tilt = -0.18 * u; if (u > 0.3) { mouth = 'flat'; fr = -0.6; } if (u > 0.3) flip = false; }
  // "From high above": the thunder rolls; the stretch stops, the smiles go; they look round, then up
  const stop = ease((t - T.rumble - 0.08 - (i % 3) * 0.1) / 0.35);
  if (stop > 0) { L = c3c_mix(c3c_P(L), POSE.rest, stop); R = c3c_mix(c3c_P(R), POSE.rest, stop); mouth = 'flat'; fr = -0.7; eyes = 'big';
    flip = i === 0 || i === 2 || i === 4 ? (t < T.rumble + 0.6 ? i !== 0 : false) : false; lookUp = Math.max(lookUp, 0.35 * stop); tilt = -0.08 * stop; }
  const up = ease((t - c3c_up(t, e)) / 0.25); if (up > 0) { lookUp = lerp(lookUp, 1, up); tilt = lerp(tilt, -0.26, up); flip = i >= 3 ? false : true; eyes = 'open'; }
  // "Titans!": they flinch, gasp and close up together
  const df = t - T.flinch, fl = df > 0 && df < 0.45 ? Math.exp(-df * 6) : 0, huddle = ease(df / 0.4);
  if (df > 0) { x = e.x + (975 - e.x) * 0.16 * huddle; sh = Math.max(sh, 8 * fl); eyes = df < 0.6 ? 'big' : 'open'; mouth = df < 0.45 ? 'O' : 'frown'; fr = -0.9; tilt = lerp(-0.26, -0.12, fl);
    const blk = (i === 1 || i === 4) ? ease(df / 0.12) * (1 - ease((df - 0.55) / 0.35)) : 0; if (blk > 0) { if (i === 1) R = c3c_mix(POSE.rest, POSE.block, blk); else L = c3c_mix(POSE.rest, POSE.block, blk); }
    if (i === 3) { const a = ease(df / 0.15); R = c3c_mix(POSE.rest, c3c_arm(x, e.y, s, 1, C3C_BRO[4].x - 28 + (975 - C3C_BRO[4].x) * 0.16 * huddle, e.y - 205 * s), a); }   // Hyperion grabs Iapetus's arm
  }
  { const d2 = t - T.terrible - 0.06; if (d2 > 0 && d2 < 0.45 && t < T.each) { sh = Math.max(sh, 4 * Math.exp(-d2 * 7)); eyes = 'big'; } }   // the lightning on "terrible": a smaller flinch
  // "One day": they look at each other (Coeus <-> Crius, Hyperion <-> Iapetus; Oceanus to Kronos); "you will pay": a smaller flinch, eyes back up
  const de = t - T.each;
  if (de > 0 && t < T.jab + 0.1) { flip = [true, false, true, false, true][i]; lookUp = 0; tilt = 0.04; eyes = 'open'; mouth = 'frown'; if (i === 3) R = 'rest'; }
  const dj = t - T.jab; if (dj > 0) { const f2 = dj < 0.35 ? Math.exp(-dj * 7) : 0; sh = Math.max(sh, 5 * f2); lookUp = lerp(0, 0.9, ease(dj / 0.3)); tilt = -0.2 * ease(dj / 0.3); flip = i >= 3 ? false : true; mouth = 'frown'; }
  // insult: Hyperion and Iapetus, deadpan: front, then a look at each other on "meant" and a small shrug on "insult"; the others look at Kronos
  if (t > T.v_insult) { lookUp = 0.15; tilt = 0; mouth = 'flat'; eyes = 'half'; fr = 0; flip = true;
    if (i === 3 || i === 4) { flip = t > T.trade ? i === 4 : true;
      const sg = t - T.shrug, su = sg > 0 && sg < 0.75 ? Math.sin(Math.min(1, sg / 0.6) * Math.PI) : 0; L = c3c_mix(POSE.rest, POSE.shrug, su * 0.75); R = c3c_mix(POSE.rest, POSE.shrug, su * 0.75);
      if (i === 4 && t > T.hmph && t < T.hmph + 0.3) { mouth = 'frown'; sh = 1.5; } } }
  // kronos_turn: each turns after Kronos and falls in behind him
  if (t > T.v_kronos_turn) { const bt = T.bro[i]; eyes = 'open'; mouth = 'flat'; fr = 0.3; lookUp = 0; tilt = 0.02;
    flip = t > bt ? true : flip; if (tc > bt + 0.2) { walk = C3C_STEP; x -= (tc - bt - 0.2) * C3C_SPD; } L = 'rest'; R = 'rest'; }
  // worried, they stay close: Oceanus, Coeus and Crius hold their hands together in front of them (from the close-up on Kronos, unseen) until they turn to follow
  const cl = i <= 2 ? ease((t - T.b_kup - 0.6) / 0.4) * (1 - ease((t - T.bro[i]) / 0.25)) : 0;
  if (cl > 0) { const cy = e.y - 200 * s; L = c3c_mix(c3c_P(L), c3c_arm(x, e.y, s, -1, x + 8 * s, cy), cl); R = c3c_mix(c3c_P(R), c3c_arm(x, e.y, s, 1, x - 6 * s, cy + 8 * s), cl); }
  const y = e.y + (sh ? Math.sin(tt * 61) * sh * 0.3 : 0);
  return { x: x + (sh ? Math.sin(tt * 53 + i) * sh : 0), y, s, flip, L, R, lookUp, tilt, brow: c3c_br(fr, flip), mouth, eyes, walk, look };
}
function c3c_sis(t, e) {
  t = twos(t);                                                        // poses on twos
  const T = c3c_T(), s = C3C_SS, tt = twos(t), i = e.i, rhea = i === 10, seed = i * 1.91;
  let x = e.x, flip = false, L = 'rest', R = 'rest', lookUp = 0.45, tilt = -0.1, fr = -0.15, mouth = 'smile', eyes = 'half', sh = 0;
  const [hx, hy] = c3c_head(e.x, e.y, s);
  const shade = c3c_arm(e.x, e.y, s, 1, hx + 14 * s, hy - 22 * s);                                    // a hand shading the eyes (they face the sun)
  if (rhea || i === 6 || i === 9) R = shade;
  if (i === 5) { R = c3c_mix(POSE.point, [0.95, -0.35], 0.5 + 0.5 * Math.sin(tt * 1.3)); mouth = 'smile'; eyes = 'open'; }   // Theia points out to sea
  if (i === 6) { flip = false; }                                                                         // Tethys looks where Theia points
  if (i === 7 || i === 8) {                                                                              // Themis and Mnemosyne hold hands
    const mid = (C3C_SIS[3].x + C3C_SIS[4].x) / 2, hy2 = e.y - 150 * s; if (i === 7) R = c3c_arm(e.x, e.y, s, 1, mid - 4, hy2); else L = c3c_arm(e.x, e.y, s, -1, mid + 4, hy2 - 8); }
  // Rhea notices first, on "but": her hand comes down, she turns to the frowning sky
  if (rhea) { const u = ease((t - T.rheaUp) / 0.35); if (u > 0) { R = c3c_mix(c3c_P(R), POSE.rest, u); flip = u > 0.5; lookUp = 0.9; tilt = -0.2; mouth = 'flat'; fr = -0.7 * u; eyes = 'open'; } }
  const stop = ease((t - T.rumble - 0.15 - (i % 4) * 0.08) / 0.35);
  if (stop > 0) { R = c3c_mix(c3c_P(R), POSE.rest, stop); L = c3c_mix(c3c_P(L), POSE.rest, stop); mouth = 'flat'; fr = -0.75; eyes = 'big'; flip = true; lookUp = Math.max(lookUp * (rhea ? 1 : 0.4), 0.3); tilt = -0.1; }
  if (stop > 0 && i === 7) L = c3c_mix(c3c_P(L), POSE.rest, stop);
  const up = ease((t - c3c_up(t, e)) / 0.25); if (up > 0) { lookUp = lerp(lookUp, 1, up); tilt = lerp(tilt, -0.24, up); eyes = 'open'; }
  const df = t - T.flinch; if (df > 0) { const fl = df < 0.45 ? Math.exp(-df * 6) : 0; sh = 6 * fl; eyes = df < 0.6 ? 'big' : 'open'; mouth = df < 0.45 ? 'O' : 'frown'; fr = -0.9;
    const cover = ease(df / 0.15) * (1 - ease((df - 1.1) / 0.4)); if (i === 9 || i === 8) R = c3c_mix(POSE.rest, POSE.face, cover * 0.85); }   // two sisters' hands fly to their mouths
  { const d2 = t - T.terrible - 0.06; if (d2 > 0 && d2 < 0.45 && t < T.each) { sh = Math.max(sh, 4 * Math.exp(-d2 * 7)); eyes = 'big'; } }   // the lightning on "terrible": a smaller flinch
  if (rhea && t > T.strained + 0.1 && t < T.terrible + 0.06) { flip = true; lookUp = 0.05; tilt = 0.02; eyes = 'open'; }   // Rhea glances at Kronos (so calm), then back up
  // "One day": they look at each other; Rhea pulls her robe tight round her (a shiver)
  const de = t - T.each;
  if (de > 0 && t < T.v_insult) { flip = { 5: false, 6: true, 7: false, 8: true, 9: true, 10: true }[i];   // Theia <-> Tethys, Themis <-> Mnemosyne, Phoebe to Mnemosyne, Rhea to her brothers
    lookUp = 0; tilt = 0.04; mouth = 'frown'; eyes = 'open'; R = 'rest'; L = 'rest'; }
  if (rhea && t > T.robe - 0.1) { const u = ease((t - T.robe) / 0.35), [cx, cy] = [e.x, e.y - 230 * s];
    L = c3c_mix(POSE.rest, c3c_arm(e.x, e.y, s, -1, cx + 22 * s, cy), u); R = c3c_mix(POSE.rest, c3c_arm(e.x, e.y, s, 1, cx - 22 * s, cy + 10 * s), u); tilt = 0.12 * u; flip = true;
    if (t < T.v_insult) { sh = 1.6 * u; lookUp = t > T.jab ? 0.8 : 0.2; eyes = t > T.jab ? 'big' : 'open'; } }
  const dj = t - T.jab; if (dj > 0 && t < T.v_insult && !rhea) { lookUp = lerp(0, 0.85, ease(dj / 0.3)); tilt = -0.18 * ease(dj / 0.3); flip = true; }
  // insult and after: they look at Kronos (to the left), worried; Rhea's hand to her chest as he goes; Theia's hand on her shoulder
  if (t > T.v_insult) { flip = true; lookUp = 0; tilt = 0.03; mouth = 'frown'; eyes = 'open'; fr = -0.6; if (!rhea) { L = 'rest'; R = 'rest'; } }
  if (rhea && t > T.v_insult) { const u = ease((t - T.rheaHand) / 0.3), [cx, cy] = [e.x, e.y - 236 * s];
    R = c3c_mix(c3c_P(R), POSE.rest, u); L = c3c_mix(c3c_P(L), c3c_arm(e.x, e.y, s, -1, cx + 20 * s, cy), Math.max(u, 0)); fr = -0.85; tilt = 0.06 + 0.05 * u;
    if (t > T.rheaHand && t < T.rheaHand + 0.35) { mouth = 'O'; eyes = 'big'; } }   // a caught breath as he passes
  if (i === 5 && t > T.v_kronos_turn) { const u = ease((t - T.theia) / 0.35), r0 = C3C_SIS[0];         // Theia: a hand on Rhea's shoulder
    L = c3c_mix(POSE.rest, c3c_arm(e.x, e.y, s, -1, r0.x + 44 * s, r0.y - 278 * s + 4), u); }
  const cl = i >= 6 ? ease((t - T.b_kup - 0.6) / 0.4) : 0;            // Tethys, Themis, Mnemosyne and Phoebe: hands together, worried
  if (cl > 0) { const cy = e.y - 200 * s; L = c3c_mix(c3c_P(L), c3c_arm(x, e.y, s, -1, x + 8 * s, cy), cl); R = c3c_mix(c3c_P(R), c3c_arm(x, e.y, s, 1, x - 6 * s, cy + 8 * s), cl); }
  return { x: x + (sh ? Math.sin(tt * 53 + i) * sh : 0), y: e.y, s, flip, L, R, lookUp, tilt, brow: c3c_br(fr, flip), mouth, eyes, walk: 0 };
}
// everyone, back to front; o.dim darkens (silhouette-ish backgrounds); returns { k: Kronos, [i]: each Titan }
function c3c_cast(t, o = {}) {
  const all = [...C3C_BRO.map(e => ({ e, b: true })), ...C3C_SIS.map(e => ({ e, b: false }))].map(a => ({ ...a, st: a.b ? c3c_bro(t, a.e) : c3c_sis(t, a.e) }));
  const g = {}; let kDone = false;
  all.sort((a, b) => a.st.y - b.st.y);
  for (const a of all) {
    if (!kDone && a.st.y > C3C_K.y) { if (!o.noK) g.k = c3c_kronos(t, o); kDone = true; }
    const st = a.st, opt = { t, ...st, dim: o.dim || 0 };
    g[a.e.i] = a.e.i === 10 ? RHEA(opt) : TITAN(a.e.i, opt);
  }
  if (!kDone && !o.noK) g.k = c3c_kronos(t, o);
  return g;
}

// the whole place at time t (every side view draws this same world)
function c3c_place(t, o = {}) {
  const T = c3c_T(), r = {};
  PLACES.earth_dawn(t, { sky: 'far', skyFace: false, stars: 0, empty: t >= T.from,
    back: () => { c3c_sun(t); c3c_cloudsBack(t); c3c_face(t); c3c_cloudsFront(t); c3c_birds(t); if (o.hand !== false) c3c_hand(t); },
    cast: () => { if (o.bgBlur) { X.save(); X.filter = `blur(${o.bgBlur}px)`; r.g = c3c_cast(t, { ...o, noK: true }); X.restore(); r.g.k = c3c_kronos(t, o); } else r.g = c3c_cast(t, o); },   // close-ups: the crowd behind him soft
    front: () => { c3c_leaves(t); c3c_shadowDraw(t); c3c_gloomDraw(t); c3c_flashDraw(t); } });
  return r;
}

// ---------- the view from the sky (HighAngle Wide): the same twelve, tiny, seen from far above ----------
const c3c_ox = x => 960 + (x - 1195) * 1.25, c3c_oy = y => 540 + (y - 950) * 4.6;
function c3c_overField(t) {
  const tt = twos(t), T = c3c_T();
  X.fillStyle = '#6e9450'; X.fillRect(-400, -400, 2800, 1900);
  for (let k = 0; k < 6; k++) { ell(40, 250, 560 - k * 86, 380 - k * 60, -0.2); X.fillStyle = mixC('#668c48', '#8eb46a', k / 6); X.fill(); }   // Gaia's hill from above: contour rings
  for (let k = 0; k < 4; k++) { ell(380, 1110, 520 - k * 110, 250 - k * 50, 0.1); X.fillStyle = mixC('#62884a', '#82a862', k / 4); X.fill(); }
  // the sea on the right: the shore, the foam, whitecaps
  const sx = y => 1700 + 46 * Math.sin(y * 0.006 + 1.3) + 20 * Math.sin(y * 0.017 + tt * 0.8) - (y - 540) * 0.08;
  X.beginPath(); X.moveTo(2400, -400); for (let y = -400; y <= 1500; y += 20) X.lineTo(sx(y), y); X.lineTo(2400, 1500); X.closePath();
  const sg = X.createLinearGradient(1650, 0, 2100, 0); sg.addColorStop(0, '#7e9098'); sg.addColorStop(1, '#5a6c7a'); X.fillStyle = sg; X.fill();
  X.lineWidth = 10; X.strokeStyle = 'rgba(250,252,255,.85)'; X.beginPath(); for (let y = -400; y <= 1500; y += 14) X.lineTo(sx(y) + 4 + 6 * Math.sin(tt * 3 + y * 0.05), y); X.stroke();
  X.strokeStyle = 'rgba(240,244,248,.7)'; X.lineWidth = 3; for (let i = 0; i < 26; i++) { const y = -100 + rnd(i * 2.3) * 1300, x = sx(y) + 40 + rnd(i * 4.1) * 300; if (Math.sin(tt * 3 + i * 1.7) < -0.2) continue; X.beginPath(); X.moveTo(x - 18, y); X.quadraticCurveTo(x, y - 6, x + 18, y); X.stroke(); }
  // grass: tufts everywhere, bending in the wind; on "a name" a ring of wind flattens them outward from the Titans
  const gr = (t - T.gust) * 1100, cx = c3c_ox(1195), cy = c3c_oy(950);
  X.strokeStyle = '#4e7034'; X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < 420; i++) { const x = rnd(i * 1.7) * 2000 - 40, y = rnd(i * 2.9) * 1180 - 50; if (x > sx(y) - 20) continue;
    let bx = Math.sin(tt * 1.9 + x * 0.01) * 4, by = -9; const dd = Math.hypot(x - cx, (y - cy) * 1.4), w = gr > 0 ? Math.exp(-Math.pow((dd - gr) / 90, 2)) * Math.max(0, 1 - gr / 1800) : 0;
    if (w > 0.02) { bx += (x - cx) / (dd || 1) * 12 * w; by += (y - cy) / (dd || 1) * 8 * w; }
    X.moveTo(x, y); X.lineTo(x + bx, y + by); X.moveTo(x + 5, y + 2); X.lineTo(x + 5 + bx * 0.8, y + 2 + by * 0.8); }
  X.stroke();
  if (gr > 0 && gr < 1800) { X.save(); X.globalAlpha = 0.22 * (1 - gr / 1800); X.lineWidth = 46; X.strokeStyle = '#dfe8c8'; ell(cx, cy, gr, gr / 1.4); X.stroke(); X.restore(); }
  for (let i = 0; i < 30; i++) { const x = rnd(i * 5.3) * 1700, y = rnd(i * 7.1) * 1080; if (x > sx(y) - 40) continue; circ(x, y, 4); X.fillStyle = ['#f2e8a0', '#f0f0f6', '#e8a8c0'][i % 3]; X.fill(); }   // flowers
  for (const [x, y, r] of [[230, 820, 30], [1490, 210, 26], [560, 170, 22], [1560, 940, 28]]) { ell(x - 8, y + 10, r * 1.1, r * 0.7); X.fillStyle = 'rgba(30,50,26,.3)'; X.fill(); ell(x, y, r, r * 0.72); X.fillStyle = '#8a8878'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#4a4a40'; X.stroke(); ell(x + r * 0.3, y - r * 0.25, r * 0.3, r * 0.2); X.fillStyle = '#b0ae9c'; X.fill(); }   // boulders
  for (const [x, y, r] of [[130, 560, 58], [700, 70, 50], [1330, 1000, 54], [1460, 80, 44]]) { circ(x - 16, y + 18, r); X.fillStyle = 'rgba(30,50,26,.32)'; X.fill(); const sw = Math.sin(tt * 1.4 + x) * 3;   // trees from above
    circ(x + sw, y, r); X.fillStyle = '#4a7232'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#2e4a20'; X.stroke(); circ(x + sw + r * 0.25, y - r * 0.25, r * 0.55); X.fillStyle = '#5e8a40'; X.fill(); }
  for (let i = 0; i < 3; i++) { const x = ((i * 900 - t * 70) % 2700 + 2700) % 2700 - 400, y = 200 + i * 330;   // cloud shadows drifting over the field
    const g = X.createRadialGradient(x, y, 30, x, y, 380); g.addColorStop(0, 'rgba(30,40,60,.32)'); g.addColorStop(1, 'rgba(30,40,60,0)'); X.fillStyle = g; X.fillRect(x - 400, y - 400, 800, 800); }
}
// one Titan seen from high above: shadow, robe and feet, arms, (long hair), the head: the top of the head turning into a face looking up (u)
function c3c_topFig(t, o) {
  const { x, y, k, robe, skin, hair, hairLong, beard, beardLen, u, angry, sickle } = o, tt = twos(t), hy = y - 14 * k, R = 15 * k;
  ell(x - 18 * k, y + 30 * k, 26 * k, 12 * k, -0.2); X.fillStyle = 'rgba(20,36,18,.32)'; X.fill();
  for (const f of [-1, 1]) { ell(x + f * 9 * k, y + 34 * k, 7 * k, 5 * k); X.fillStyle = '#2a2a30'; X.fill(); }
  P([[x - 24 * k, y - 4 * k], [x + 24 * k, y - 4 * k], [x + 21 * k, y + 32 * k], [x - 21 * k, y + 32 * k]]); X.fillStyle = robe; X.fill(); X.lineWidth = 3.5 * k; X.strokeStyle = shade(robe, 0.55); X.lineJoin = 'round'; X.stroke();
  for (const f of [-1, 1]) { ell(x + f * 27 * k, y + 8 * k, 7 * k, 16 * k, f * 0.15); X.fillStyle = shade(robe, 0.9); X.fill(); X.stroke(); circ(x + f * 28 * k, y + 24 * k, 6 * k); X.fillStyle = skin; X.fill(); X.lineWidth = 2.5 * k; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
  if (sickle) { X.save(); X.translate(x + 16 * k, y + 6 * k); X.rotate(-0.5); rr(-3 * k, -36 * k, 6 * k, 40 * k, 3 * k); X.fillStyle = '#4a3222'; X.fill();   // the sickle across his shoulder
    X.beginPath(); X.arc(-16 * k, -36 * k, 17 * k, Math.PI * 1.9, Math.PI * 0.85, true); X.lineWidth = 7 * k; X.strokeStyle = '#9aa0a8'; X.stroke(); X.lineWidth = 2 * k; X.strokeStyle = '#3a3e46'; X.stroke(); X.restore(); }
  if (hairLong) { ell(x, hy + 10 * k, R * 1.08, R * 1.5); X.fillStyle = hairLong; X.fill(); }
  circ(x, hy, R); X.fillStyle = skin; X.fill(); X.lineWidth = 3 * k; X.strokeStyle = shade(skin, 0.55); X.stroke();
  X.save(); circ(x, hy, R); X.clip(); X.fillStyle = hair; X.fillRect(x - R, hy - R, 2 * R, 2 * R * lerp(1, 0.3, u)); X.restore();   // the top of the head .. a face turned up
  if (u > 0.05) { X.save(); X.globalAlpha = clamp(u * 1.4);
    if (beard) { X.save(); circ(x, hy, R); X.clip(); X.fillStyle = beard; X.fillRect(x - R, hy + 5 * k, 2 * R, R); X.restore(); if ((beardLen || 0) > 1) { P([[x - 8 * k, hy + 12 * k], [x + 8 * k, hy + 12 * k], [x, hy + 36 * k]]); X.fillStyle = beard; X.fill(); } }
    for (const f of [-1, 1]) { circ(x + f * 5.5 * k, hy - 0.5 * k, 2.4 * k); X.fillStyle = DARK; X.fill();
      line(x + f * 2.5 * k, hy - 5 * k + (angry ? 1.5 : -1.5) * k, x + f * 9 * k, hy - 5 * k - (angry ? 1.5 : -1.5) * k, 1.8 * k, DARK); }
    if (!beard) { ell(x, hy + 7 * k, 2.4 * k, 1.8 * k); X.fillStyle = '#5a1e1e'; X.fill(); }
    X.restore(); }
}
function c3c_overhead(t, sl = 0) {
  const T = c3c_T(), tt = twos(t), z = lerp(1.0, 1.07, ease((t - T.b_down) / (T.v_curse - T.b_down))), cx = 975, cy = 540 + sl;
  X.save(); X.setTransform(z, 0, 0, z, 960 - z * cx + OFFX, 540 - z * cy); X.translate(cx, cy); X.rotate(-0.012 + 0.01 * ease((t - T.b_down) / 2)); X.translate(-cx, -cy);
  c3c_overField(t);
  const figs = [];
  for (const e of C3C_BRO) { const st = c3c_bro(t, e), d = TITANS[e.i]; figs.push({ y: e.y, o: { x: c3c_ox(e.x), y: c3c_oy(e.y), k: 2.0, robe: d.robe, skin: d.skin || C3C_SKIN, hair: d.hair, beard: d.beard, beardLen: d.beardLen, u: ease((t - c3c_up(t, e)) / 0.25) } }); }
  for (const e of C3C_SIS) { const d = e.i === 10 ? { robe: '#9c3b32', hair: '#4a2a1a', hairLong: '#4a2a1a' } : TITANS[e.i];
    figs.push({ y: e.y, o: { x: c3c_ox(e.x), y: c3c_oy(e.y), k: 1.9, robe: d.robe, skin: C3C_SKIN, hair: d.hair, hairLong: d.hairLong, u: ease((t - c3c_up(t, e)) / 0.25) } }); }
  figs.push({ y: C3C_K.y, o: { x: c3c_ox(C3C_K.x), y: c3c_oy(C3C_K.y), k: 1.85, robe: '#4a5060', skin: C3C_KSKIN, hair: '#16141a', beard: '#16141a', u: 1, angry: true, sickle: true } });
  figs.sort((a, b) => a.y - b.y).forEach(f => c3c_topFig(t, f.o));
  X.restore();
  // wisps of cloud sliding past just under the eye (we are the Sky, looking down), and his cold light at the edges
  X.save(); screen();
  for (let i = 0; i < 3; i++) { const x = ((i * 820 + (t - T.b_down) * 520) % 2600) - 400, y = [120, 980, 560][i];
    const g = X.createRadialGradient(x, y, 20, x, y, 300); g.addColorStop(0, 'rgba(230,232,242,.5)'); g.addColorStop(1, 'rgba(230,232,242,0)'); X.fillStyle = g; X.fillRect(x - 320, y - 320, 640, 640); }
  X.restore();
}

// a speech bubble in the look's style, its tail pointing at (tx, ty) from the box's nearest edge (the mouth beside it); typed from t0 + 0.17
function c3c_bubble(t, t0, tEnd, x, y, text, tx, ty) {
  screen(); const w = Math.min(txtW(text, PL.hand, 54) + 128, 1200), h = 120;
  cueIn(t, t0, tEnd, x + w, y + h / 2, () => {
    X.lineWidth = 5; X.strokeStyle = PL.edge; X.fillStyle = '#fff';
    const by = clamp(ty, y + 30, y + h - 30); P([[x + w - 4, by - 22], [tx, ty], [x + w - 4, by + 18]]); X.fill(); X.stroke();
    rr(x, y, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[x + w - 6, by - 18], [x + w - 6, by + 14]], false); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke();
    TYPE = { t, t0: t0 + 0.17, cps: 28 }; txt(text, x + w / 2, y + 79, PL.hand, 54, PL.ink, 'center'); TYPE = null; });
  return w;
}
const C3C_LINE = 'Titans! You will pay for it.';
function c3c_say(t, ks = 0) {                                       // Ouranos's bubble, left of his face, the tail at his mouth
  const T = c3c_T(), p = c3c_sky(t), [mx0, my0] = w2s(p.x, p.y + 90 * p.s * 0.55), [mx, my] = ks ? c3c_ks(mx0, my0, ks) : [mx0, my0];
  const fl = w2s(p.x - 210 * p.s * 0.55, 0)[0], w = txtW(C3C_LINE, PL.hand, 54) + 128, bx = clamp(Math.min(fl, mx - 150) - 60 - w, SAFE_X, 1920 - SAFE_X - w), by = clamp(my - 60, SAFE_Y, 1080 - SAFE_Y - 120);
  c3c_bubble(t, T.speak0, T.speak1, bx, by, C3C_LINE, mx - 30, my);
}
// the low angle's perspective (as c3_blood / c1_kronos): the finished frame redrawn strip by strip, widened toward the bottom
let C3C_OFF = null;
function c3c_keystone(k) {
  if (k <= 0.002) return; if (!C3C_OFF) { C3C_OFF = document.createElement('canvas'); C3C_OFF.width = W; C3C_OFF.height = H; }
  const o = C3C_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); for (let y = 0; y < H; y += 3) { const w = W * (1 + k * y / H); X.drawImage(C3C_OFF, 0, y, W, 3, (W - w) / 2, y, w, 3); } X.restore();
}
const c3c_ks = (x, y, k) => [960 + (x - 960) * (1 + k * y / H), y];
// the stone tag (a meaning card, top-left) for the name
function c3c_tag(t) { const T = c3c_T(); placeCue(t, T.tag0, T.tag1, 'TITANS', '"THE STRAINERS"'); }
// a quick lightning light on a face in a close-up
function c3c_faceFlash(t, x, y, r) { const a = c3c_flashA(t); if (a <= 0) return; X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(200,212,255,${0.5 * a})`); g.addColorStop(1, 'rgba(200,212,255,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c3c_f = (z, x, y) => [z, x / 1920, y / 1080];
const C3C_F = {
  free: [c3c_f(1.0, 960, 540), c3c_f(1.045, 1010, 515)],              // wide: the hills, the twelve, the far face, the sun over the sea; a slow push
  heads: c3c_f(2.0, 1050, 760),                                       // the face view starts on their heads (a clear size change from the wide)
  face: [c3c_f(3.0, 1120, 198), c3c_f(3.25, 1120, 200)],              // low close-up on the face of stars
  whip: c3c_f(2.2, 1120, 640),
  curse: [c3c_f(1.27, 1090, 482), c3c_f(1.31, 1085, 480)],            // low angle: heads at the bottom, the sky, the face and the hand
  hear: [c3c_f(1.0, 975, 545), c3c_f(1.035, 990, 548)],             // the full wide under the clouds (a clear size and angle change from the low curse view)             // wide under the clouds
  kup: [c3c_f(6.0, 640 - 300 / 6.0, 828), c3c_f(6.25, 640 - 300 / 6.25, 828)],   // close: his face on the right third looking up at the sky (off frame, up right); the tag in the space left; Oceanus just out of frame
  insult: [c3c_f(1920 / 717, 1073.5, 828), c3c_f(1920 / 717, 1073.5, 836)],   // medium: the five brothers, Rhea and Theia; edges in the gaps (Kronos | Oceanus, x 715; Theia | Tethys, x 1432); his blade cut at the left
  turnR: 1432,                                                        // kronos_turn: the right edge stays in the gap between Theia and Tethys
};
const c3c_k3 = (t, f) => [t, ...f];
function c3c_kick(t, times, A) { let sx = 0, sy = 0; for (const h of times) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }

// ---------- 4. views ----------
VIEW('c3_curse.free', (t, V) => {
  const F = C3C_F.free; camPath(t, [c3c_k3(V.t, F[0]), c3c_k3(V.t1, F[1])], ...handheld(t, 0.8, 1));
  c3c_place(t);
});
VIEW('c3_curse.face', (t, V) => {                                   // TiltUp from their heads to the face; + beat down: whip to the view from the sky
  const T = c3c_T(), F = C3C_F, [kx, ky] = c3c_kick(t, [T.rumble + 0.1], 5);
  if (t < T.b_down) {
    const wu = clamp((t - T.whip0) / (T.b_down - T.whip0)), tu = clamp((t - V.t) / (T.tilt1 - V.t)), blur = 14 * Math.sin(clamp(tu) * Math.PI) * (tu < 1 ? 1 : 0) + 22 * wu;
    camPath(t, [c3c_k3(V.t, F.heads), c3c_k3(T.tilt1, F.face[0]), c3c_k3(T.whip0, F.face[1]), c3c_k3(T.b_down, F.whip)], kx, ky);
    if (blur > 0.5) X.filter = `blur(${blur}px)`;
    c3c_place(t); X.filter = 'none';
    c3c_keystone(0.06 * ease((t - V.t - 0.2) / 0.3));
  } else {
    const d = t - T.b_down, blur = 18 * (1 - ease(clamp(d / (T.whip1 - T.b_down)))), sl = -260 * (1 - easeOut(clamp(d / 0.3)));
    if (blur > 0.5) X.filter = `blur(${blur}px)`;
    c3c_overhead(t, sl); X.filter = 'none';
    c3c_gloomDraw(t); c3c_flashDraw(t);
  }
});
VIEW('c3_curse.curse', (t, V) => {                                  // low angle: the hand of stars points down; the voice shakes the frame
  const T = c3c_T(), F = C3C_F.curse, [kx, ky] = c3c_kick(t, [T.hand, T.terrible + 0.06], 12), hh = handheld(t, 1.6, 3);
  camPath(t, [c3c_k3(V.t, F[0]), c3c_k3(V.t1, F[1])], kx + hh[0], ky + hh[1]);
  c3c_place(t);
  c3c_keystone(0.07);
  c3c_say(t, 0.07);
});
VIEW('c3_curse.titans_hear', (t, V) => {                            // + beat kronos_up ("In Greek"): push into his face
  const T = c3c_T(), F = C3C_F, hh = handheld(t, lerp(2.2, 0.8, ease((t - T.b_kup) / 0.5)), 6), [kx, ky] = c3c_kick(t, [T.jab + 0.02], 6);
  camPath(t, [c3c_k3(V.t, F.hear[0]), c3c_k3(T.b_kup - 0.02, F.hear[1]), c3c_k3(T.b_kup + 0.5, F.kup[0]), c3c_k3(V.t1, F.kup[1])], hh[0] + kx, hh[1] + ky);
  const mb = 14 * Math.sin(Math.PI * clamp((t - T.b_kup + 0.02) / 0.52)); if (mb > 0.5) X.filter = `blur(${mb}px)`;   // the push: a motion blur
  const r = c3c_place(t, t > T.b_kup ? { bgBlur: Math.max(mb, 5 * ease((t - T.b_kup) / 0.4)) + 0.01 } : {}); X.filter = 'none';
  if (t > T.b_kup && r.g && r.g.k) c3c_faceFlash(t, r.g.k.head[0] + 20, r.g.k.head[1] - 10, 90);
  if (t < T.b_kup + 0.1) c3c_say(t);
  c3c_tag(t);
});
VIEW('c3_curse.insult', (t, V) => {
  const F = C3C_F.insult; camPath(t, [c3c_k3(V.t, F[0]), c3c_k3(V.t1, F[1])], ...handheld(t, 1.0, 4));
  c3c_place(t);
  c3c_tag(t);
});
VIEW('c3_curse.kronos_turn', (t, V) => {                            // + beat shadow ("the same kind of father"): tracking close on his face
  const T = c3c_T(), Rx = C3C_F.turnR, wk = t < T.walk0 ? 0 : (t - T.walk0 < 0.3 ? (t - T.walk0) ** 2 / 0.6 : t - T.walk0 - 0.15);   // eased walk for the camera
  const Lx = 390 - wk * C3C_SPD, z0 = 1920 / (Rx - Lx), cy0 = lerp(790, 770, clamp((1.84 - z0) / 0.3)), hh = handheld(t, 1.2, 7);
  if (t < T.b_shadow) {                                               // medium: the right edge holds Rhea and Theia, the left edge follows him out
    cam(z0, (Lx + Rx) / 2 / 1920, cy0 / 1080, hh[0], hh[1]);
    c3c_place(t);
  } else {                                                            // pushes in to his face as he walks; the cloud's shadow slides over him
    const mv = ease((t - T.b_shadow) / 0.35), Lb = 390 - (T.b_shadow - T.walk0 - 0.15) * C3C_SPD, zb = 1920 / (Rx - Lb), cb = lerp(790, 770, clamp((1.84 - zb) / 0.3));
    const k = c3c_kState(t), hx = k.x, hy = k.y - 362 * k.s, z = lerp(zb, 5.7, mv) + 0.2 * ease((t - T.b_shadow - 0.35) / 1.2), mb = 16 * Math.sin(Math.PI * clamp((t - T.b_shadow) / 0.35));
    cam(z, lerp((Lb + Rx) / 2, hx - 230 / z, mv) / 1920, lerp(cb, hy - 4, mv) / 1080, hh[0], hh[1]);
    if (mb > 0.5) X.filter = `blur(${mb}px)`;
    c3c_place(t, { bgBlur: Math.max(mb, 5 * mv) + 0.01 }); X.filter = 'none';
  }
});

const c3c_tick = x => (Math.floor(x * 12) + 1) / 12;                // the first frame (poses on twos) that shows a change made at x
SHOT('c3_curse', {
  plan(S) {
    const T = c3c_T();
    sfx(T.t0 + 0.25, 'robes-rustle', 1.1);                                                             // the brothers stretch in the sun
    sfx(c3c_tick(T.clap), 'poke-tap', 0.7);                                                                      // Crius claps Coeus on the shoulder
    sfx(T.rheaUp + 0.05, 'robes-rustle', 1.0);                                                         // Rhea lowers her hand and turns to the sky
    sfx(T.frown1 - 0.45, 'lore-ouranos-appears-b', 0.4);                                                                // the far face frowns, the first clouds form
    sfx(T.rumble, 'thunder-rumble', 0.8);                                                              // a long rumble on "From high above"
    sfx(T.rumble + 0.12, 'birds-flutter-up', 0.6);                                                     // the swallows flee
    sfx(T.gust, 'short-wind-swoosh', 0.4);                                                             // the grass flattens in a ring on "a name"
    sfx(T.hand0 + 0.02, 'whoosh-fast', 0.5);                                                           // the hand of stars shoots down
    sfx(T.titans + 0.04, 'thunder-crack', 1.0);                                                        // "Titans!": thunder, lightning
    sfx(c3c_tick(T.flinch), 'gasp-male', 0.5);                                                           // the brothers' startled breath (their 'O' mouths)
    sfx(T.speak0 + 0.02, 'pop-explainer', 0.28); typeTicks(C3C_LINE, T.speak0 + 0.17, 28, 0.12);
    sfx(T.strained + 0.06, 'thunder-build-1', 0.4); sfx(T.terrible + 0.06, 'thunder-build-2', 0.5);  // lightning flickers in the clouds
    sfx(T.oneday, 'thunder-distant', 0.6);                                                             // under "One day, you will pay for it"
    sfx(T.robe, 'robes-rustle', 1.3);                                                                  // Rhea pulls her robe tight
    sfx(T.jab - 0.05, 'whoosh-fast', 0.3);                                                             // the hand jabs again
    sfx(T.shift, 'hilt-grip', 0.6); sfx(T.shift + 0.04, 'robes-rustle', 0.9);                          // Kronos shifts the sickle on his shoulder
    sfx(T.flash[4][0], 'thunder-build-3', 0.3);                                                        // a flicker of lightning on his face on "Titan"
    sfx(T.tag0 + 0.1, 'landing-stone', 0.8); typeTicks('"THE STRAINERS"', T.tag0 + 0.32, 28, 0.2);     // the stone tag lands on "straining"
    sfx(T.shrug, 'robes-rustle', 0.9);                                                                // the small shrug
    sfx(c3c_tick(T.hmph), 'vox-hmph', 0.45);                                                                     // Iapetus's dry hmph
    sfx(T.turn0 + 0.05, 'robes-rustle', 1.2); sfx(T.turn0 + 0.12, 'short-wind-swoosh', 0.25);         // he turns his back; the blade swings on his shoulder
    sfx(c3c_tick(T.rheaHand), 'breath-catch-hold', 0.9);                                                        // Rhea's caught breath (her 'O', hand to her chest)
    sfx(T.theia + 0.05, 'robes-rustle', 0.8);                                                          // Theia's hand on Rhea's shoulder
    // footfalls where god()'s walk cycle puts a foot down (t x steps/s a whole number, on twos): his, then the brothers' while they are seen
    for (let k = Math.ceil(T.walk0 * C3C_STEP + 0.05); k / C3C_STEP < T.t1 - 0.05; k++) sfx(c3c_tick(k / C3C_STEP - 0.04), 'heavy-grass-step', 0.55);
    for (let k = Math.ceil((T.bro[0] + 0.2) * C3C_STEP + 0.05); k / C3C_STEP < T.b_shadow; k++) sfx(c3c_tick(k / C3C_STEP - 0.04) + 0.03, 'grass-step', 0.3);
    sfx(T.b_shadow + 0.05, 'suspense-bass', 0.35);                                                     // the cloud's cold shadow comes over him
  },
  get amb() { const T = c3c_T(); return [{ name: 'wind-hills', gain: 0.3 }, { name: 'birds-morning', gain: 0.25, t1: T.from + 0.3 }]; },   // the birds fall silent as the clouds gather
});
