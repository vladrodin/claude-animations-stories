// c5_plea (earth_night), script v2.1: "Rhea could not bear to lose another child. When her last baby was almost due, she went to her
// parents, Earth and Sky. RHEA: Help me hide this baby. And make Kronos pay for what he has done. NARRATOR: Her parents listened, and
// agreed to help. They also told her what fate had in store for Kronos, and for the son she was carrying."
// Round 2 (27 Nov), rebuilt on the v2.1 block (owner notes: fill the frame, life everywhere, faces that feel, characters that interact).
// Staging: night on Gaia's hills, stars slowly turning, crickets, long grass in the wind, fireflies, far Othrys a dark peak on the left
// with one warm light; a dead tree on the slope at the right with an owl that turns its head after Rhea, then up at the faces.
// Views: descend (wide under the banner: Rhea, belly round, comes down the slope from the right, a hand on her belly, the other at her
// back; on "another child" she falters, both hands to her belly, a held-back sob; the camera closes in) | kneel (medium: two more
// steps in the windblown grass, she stops, breathes, sinks to her knees on "almost due", both hands on her belly, head bowed) | faces
// (wide: she lifts her head on "she went"; on "parents" Gaia's face wakes in her hill (stone straining, dust, green light, tag EARTH);
// on "Earth and Sky" a shooting star crosses and the Sky's scarred face of stars brightens and comes down (blue light, tag SKY); both
// look down at her; the owl looks up) | rhea_line (close: looking up, eyes wet, starlight on her face, bubble; both palms open to them
// on "Help me", one hand back to her belly on "this baby"; + beat pay: big close-up, her fists close on her knees, the tear stops, the
// brows drop, the eyes narrow, the jaw sets) | listen (wide: the two faces trade one long look, then lean in over her; Gaia nods on
// "listened" and the grass round Rhea's knees curls over her fists (green glow); she glances down at it; + beat scar: close on the Sky's
// face, the dark seam where he was cut, a cold frown, the eyes narrow toward far-off Othrys on "agreed to help", far thunder ripples
// through his stars) | fate (tilt up from Rhea: motes stream from both faces and the stars gather into a crowned king between them;
// on "what fate had in store" the picture flares; on "for Kronos" the dark crown slips and falls from his head; the Sky's mouth
// tightens into a cold smile) | son (close: she looks down, her hand goes back to her belly on "the son", her eyes go wide (a soft gasp);
// one small bright star lights above her head and her face lifts to it).
// LORE: Ouranos is never afraid (cold, frowning); his scar is a dark seam in the stars, no wound. Who helps: both parents (Hesiod).
// Layout: 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c5p_t = null;
function c5p_T() {
  if (c5p_t) return c5p_t;
  const sh = TL.shots.find(s => s.id === 'c5_plea'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, rhea: w('Rhea could'), bear: w('bear'), another: w('another child'), child: w('child'), when: w('When her'),
    almost: w('almost due'), due: w('due'), went: w('she went'), parents: w('her parents'), parentsW: w('parents'), earth: w('Earth and Sky'), sky: w('Sky'),
    help: w('Help me'), hide: w('hide this'), babyW: w('baby', 2), and: w('And make'), make: w('make Kronos'), kronos: w('Kronos pay'), pay: w('pay for'),
    what: w('what he'), done: w('done'), her2: w('her parents', 2), listened: w('listened'), agreed: w('agreed'), toHelp: w('to help'),
    they: w('They also'), told: w('told her'), whatF: w('what fate'), fate: w('fate had'), store: w('store'), forK: w('for Kronos'), kronos2: w('Kronos', 2),
    theSon: w('the son'), son: w('son she'), carrying: w('carrying') };
  for (const n of ['descend', 'kneel', 'faces', 'rhea_line', 'listen', 'fate', 'son']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  T.b_pay = view('rhea_line').beats.find(b => b.v === 'pay').t; T.b_scar = view('listen').beats.find(b => b.v === 'scar').t;
  // Rhea: walks down the slope; falters with a sob on "another child"; walks on, stops, breathes, sinks to her knees on "almost due"
  T.falter = T.another - 0.02; T.sob = T.another + 0.14; T.resume = T.child + 0.42; T.stop = T.resume + 0.8;
  T.breath = T.stop + 0.05; T.sink = T.almost + 0.04; T.knee = T.sink + 2 / 12;
  T.lift = T.went + 0.04;                                         // she lifts her head
  T.wake = T.parentsW + 0.02; T.bright = T.wake + 0.08;            // on "parents" Gaia's eyes open and the Sky's face comes down out of the high dark, brightening
  T.skyEyes = T.sky + 0.02; T.shoot = T.earth + 0.04;              // his eyes open on "Sky"; a shooting star crosses
  T.tagE = T.wake + 0.12; T.tagS = T.bright + 0.44; T.tagEnd = T.e_faces - 0.26;   // both tags at least 1.5 s; his eyes open on "Sky"
  T.palms = T.help - 0.02; T.bub = T.help; T.bubEnd = T.b_pay - 0.12; T.belly1 = T.babyW + 0.02;
  T.fists = T.make + 0.02; T.hard = T.kronos + 0.02; T.set = T.done + 0.12;
  T.trade = T.her2 + 0.04; T.lean = T.listened + 0.02; T.curl = T.listened + 0.12; T.glance = T.curl + 0.2;
  T.narrow = T.agreed + 0.02; T.thunder = T.toHelp + 0.02;
  T.gather = T.they + 0.05; T.lines = T.told + 0.02; T.flare = T.fate + 0.02; T.slip = T.forK + 0.06; T.fall = T.kronos2 + 0.02; T.coldSmile = T.fall + 0.1;
  T.toBelly = T.theSon + 0.04; T.wide = T.son + 0.06; T.spark = T.son + 0.2; T.star = T.spark + 0.55; T.up = T.spark + 0.12;   // a spark leaves her belly and rises; her eyes follow it up
  return (c5p_t = T);
}
const c5p_tick = x => (Math.floor(x * 12) + 1) / 12;               // the first frame (characters on twos) that shows a change made at x

// ---------- 2. the world ----------
const C5P_K = { x: 1840, y: 962, s: 0.5 };                          // where Rhea kneels, facing LEFT toward both faces
const C5P_X0 = 2010, C5P_V1 = 52, C5P_STEP = 1.6;                   // she is already walking down the slope at the right (52 px/s = 1.6 steps of 34 px: no sliding feet)
const C5P_SKY0 = { x: 1420, y: -300, S: 0.6 }, C5P_SKY = { x: 1370, y: 250, S: 0.8 }, C5P_LEAN = { dx: 34, dy: 30, k: 1.06 };   // the Sky's face: out of sight above, then down and near
const C5P_PIC = { x: 920, y: 300, k: 1.3 };                         // the star picture between the faces (world plane)
const C5P_TREE = { x: 2008, y: 902 }, C5P_OWL = { x: 1946, y: 676 }; // the dead tree on the slope and the owl on its branch
const C5P_OTH = { x: 300, y: 340 };                                 // far Othrys's peak (layer 0.3)
const C5P_RSKIN = '#e0b48c', C5P_ROBE = '#9c3b32';
const c5p_gy = x => C5P_K.y - Math.max(0, x - 1850) * 0.3;          // the slope's foot line (she comes down it from the right)
const c5p_mix = (a, b, u) => { u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.1]; };   // an arm blend on an arc
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c5p_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }

function c5p_rx(t) {
  const T = c5p_T(), x1 = C5P_X0 - C5P_V1 * (T.falter - T.t0), v2 = (x1 - C5P_K.x) / (T.stop - T.resume);
  if (t < T.falter) return C5P_X0 - C5P_V1 * Math.max(0, t - T.t0);
  return x1 - v2 * clamp(t - T.resume, 0, T.stop - T.resume);
}
// Rhea at t: everything RHEA() takes, plus what the scene draws over her (hands, tear, light)
function c5p_r(t) {
  const T = c5p_T(), s = C5P_K.s, x = c5p_rx(t), y = c5p_gy(x), tt = twos(t);
  const walking = t < T.falter || (t >= T.resume && t < T.stop);
  const body = t < T.sink ? 'stand' : t < T.knee ? 'crouch' : 'kneel', drop = body === 'kneel' ? 62 * s : body === 'crouch' ? 88 * s : 0;
  const A = (side, tx, ty) => c5p_arm(x, y, s, side, tx, ty, drop), bc = [x - 40 * s, y - 180 * s + drop];
  const bellyL = A(-1, bc[0] - 24 * s, bc[1] + 16 * s), bellyR = A(1, bc[0] + 6 * s, bc[1] - 28 * s), backR = A(1, x + 46 * s, y - 150 * s);
  const palmL = A(-1, x - 150 * s, y - 262 * s), palmR = A(1, x - 82 * s, y - 236 * s), palmL2 = A(-1, x - 138 * s, y - 238 * s);
  const fistL = A(-1, x - 96 * s, y - 84 * s), fistR = A(1, x - 30 * s, y - 104 * s);
  let L = bellyL, R = backR, hL = 'belly', hR = null;
  if (t >= T.falter) { R = c5p_mix(backR, bellyR, (t - T.falter) / 0.35); hR = t > T.falter + 0.3 ? 'belly' : null; }
  if (t >= T.palms) { const u = (t - T.palms) / 0.3; L = c5p_mix(bellyL, palmL, u); R = c5p_mix(bellyR, palmR, u); hL = hR = u > 0.6 ? 'open' : 'belly'; }
  if (t >= T.belly1) { const u = (t - T.belly1) / 0.3; L = c5p_mix(palmL, palmL2, u); R = c5p_mix(palmR, bellyR, u); hR = u > 0.7 ? 'belly' : 'open'; }
  if (t >= T.fists) { const u = (t - T.fists) / 0.24; L = c5p_mix(palmL2, fistL, u); R = c5p_mix(bellyR, fistR, u); hL = hR = u > 0.6 ? 'fist' : u > 0.2 ? null : hL; }
  if (t >= T.toBelly) { const u = (t - T.toBelly) / 0.35; R = c5p_mix(fistR, bellyR, u); hR = u > 0.7 ? 'belly' : null; }
  // the face
  let eyes = 'open', brow = -0.9, mouth = 'frown', lookUp = -0.45, tilt = 0.1, look = 0, talk, dy = 0, blink;
  if (t >= T.falter && t < T.resume + 0.1) {                                           // the falter: head bowed, a held-back sob
    const u = ease((t - T.falter) / 0.25); tilt = 0.1 + 0.22 * u; lookUp = -0.8; brow = -1.3;
    if (t > T.sob - 0.05 && t < T.sob + 0.55) { eyes = 'closed'; dy = Math.sin((t - T.sob) * 44) * 1.6 * Math.sin(clamp((t - T.sob) / 0.6) * Math.PI); }
  }
  if (t >= T.resume + 0.1 && t < T.breath) { tilt = 0.24; lookUp = -0.7; brow = -1.1; }
  if (t >= T.breath && t < T.sink) { const u = ease((t - T.breath) / 0.8); tilt = lerp(0.24, -0.1, u); eyes = u > 0.1 && u < 0.98 ? 'closed' : 'open'; lookUp = lerp(-0.7, 0.1, u); brow = -1.1; }   // a long breath, eyes shut, chin up
  if (t >= T.sink) { const u = ease((t - T.sink) / 0.3); tilt = lerp(-0.06, 0.26, u); lookUp = -0.8; eyes = t > T.knee + 0.25 ? 'half' : 'open'; brow = -1.2; }
  if (t >= T.lift) {                                                                   // she lifts her head; Gaia wakes; the Sky comes
    const u = ease((t - T.lift) / 0.5), v = ease((t - T.skyEyes) / 0.45); tilt = lerp(0.26, -0.02, u) - 0.16 * v; lookUp = lerp(-0.8, 0.3, u) + 0.6 * v; eyes = 'open'; brow = -1.0; look = lerp(0, -0.6, u);
    if ((t > T.wake + 0.05 && t < T.wake + 0.4) || (t > T.skyEyes + 0.04 && t < T.skyEyes + 0.4)) { eyes = 'big'; mouth = 'O'; }
  }
  if (t >= T.v_rhea_line) { tilt = -0.17; lookUp = 0.85; brow = -1.35; mouth = 'flat'; talk = 'RHEA'; eyes = 'open'; look = -0.4;
    if (t > T.belly1 && t < T.belly1 + 0.5) tilt += 0.06 * Math.sin(clamp((t - T.belly1) / 0.5) * Math.PI); }
  if (t >= T.fists) { const h = ease((t - T.hard) / 0.25); brow = lerp(-1.35, 1.6, h); eyes = h > 0.5 ? 'half' : 'open'; lookUp = lerp(0.85, 0.5, h); tilt = lerp(-0.17, -0.06, h); blink = h > 0.5 ? false : undefined;
    if (t > T.set) { mouth = 'flat'; talk = undefined; } }
  if (t >= T.v_listen) { const g = t > T.glance && t < T.glance + 0.55; brow = lerp(1.6, 0.4, ease((t - T.v_listen) / 0.5)); eyes = 'open'; mouth = 'flat'; lookUp = g ? -0.7 : 0.85; tilt = g ? 0.16 : -0.12; blink = undefined; }
  if (t >= T.v_fate) { const u = ease((t - T.v_fate - 0.15) / 0.5); lookUp = 1; tilt = lerp(-0.12, -0.24, u); brow = -0.5; eyes = t > T.gather + 0.3 ? 'big' : 'open'; mouth = t > T.flare && t < T.flare + 0.8 ? 'O' : 'flat'; }
  if (t >= T.v_son) {
    const d = ease((t - T.v_son) / 0.4), w = ease((t - T.wide) / 0.12), up = ease((t - T.up) / 0.5);
    lookUp = lerp(lerp(1, -0.6, d), 1, up); tilt = lerp(lerp(-0.24, 0.16, d), -0.3, up); brow = lerp(-0.6, -1.1, w); eyes = t > T.wide ? 'big' : 'open';
    mouth = t > T.wide && t < T.wide + 0.5 ? 'O' : 'flat'; blink = t > T.wide - 0.1 ? false : undefined;
  }
  const wet = t < T.hard + 0.1 ? 1 : t < T.v_son ? 0.5 : 1;
  return { x, y: y + dy, s, body, walk: walking ? C5P_STEP : 0, L, R, hL, hR, eyes, brow, mouth, lookUp, tilt, look, talk, blink, wet };
}
function c5p_rhea(t, o = {}) {
  const p = c5p_r(twos(t));                                                          // her acting changes on twos, as the cast moves (sounds sit on c5p_tick frames)
  const g = RHEA({ t, x: p.x, y: p.y, s: p.s, flip: true, belly: 1, body2: p.body, walk: p.walk, L: p.L, R: p.R, eyes: p.eyes, brow: p.brow, mouth: p.mouth,
    lookUp: p.lookUp, tilt: p.tilt, look: p.look, talk: p.talk, blink: p.blink, dim: o.dim ?? 0.24 });
  c5p_hands(t, g, p, o.dim ?? 0.24);
  return { g, p };
}
// her hands: an open palm (four fingers and a thumb), a fist (knuckles), or fingers spread on her belly
function c5p_hands(t, g, p, dim) {
  const s = p.s, sk = mixHex(C5P_RSKIN, '#0b0b14', dim), ol = shade(sk, 0.55);
  [[g.hands[0], p.hL, -1], [g.hands[1], p.hR, 1]].forEach(([h, kind, side]) => {
    if (!kind) return; const [hx, hy] = h;
    if (kind === 'open') {                                                             // palm up and out toward the faces (up-left)
      for (let i = 0; i < 4; i++) { const a = -2.55 + i * 0.32, x1 = hx + Math.cos(a) * 30 * s, y1 = hy + Math.sin(a) * 30 * s;
        line(hx + Math.cos(a) * 12 * s, hy + Math.sin(a) * 12 * s, x1, y1, 10 * s, ol); line(hx + Math.cos(a) * 12 * s, hy + Math.sin(a) * 12 * s, x1, y1, 6.5 * s, sk); }
      const a2 = -1.0; line(hx, hy, hx + Math.cos(a2) * 24 * s, hy + Math.sin(a2) * 24 * s, 10 * s, ol); line(hx, hy, hx + Math.cos(a2) * 24 * s, hy + Math.sin(a2) * 24 * s, 6.5 * s, sk);
      circ(hx, hy, 15 * s); X.fillStyle = sk; X.fill(); circ(hx - 3 * s, hy - 2 * s, 7 * s); X.fillStyle = shade(sk, 0.88); X.fill();
    } else if (kind === 'fist') {
      rr(hx - 24 * s, hy - 15 * s, 40 * s, 30 * s, 12 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ol; X.stroke();   // knuckles to the front (left)
      line(hx - 22 * s, hy - 2 * s, hx - 8 * s, hy - 2 * s, 2.4 * s, ol); line(hx - 22 * s, hy + 7 * s, hx - 10 * s, hy + 7 * s, 2.4 * s, ol);   // the curled fingers
      X.beginPath(); X.moveTo(hx - 6 * s, hy - 13 * s); X.quadraticCurveTo(hx - 16 * s, hy - 9 * s, hx - 20 * s, hy - 4 * s); X.lineWidth = 3 * s; X.strokeStyle = ol; X.stroke();   // the thumb over them
    } else if (kind === 'belly') {                                                     // fingers spread on the round belly
      for (let i = 0; i < 4; i++) { const a = 2.0 + i * 0.32 + (side > 0 ? -0.9 : 0), x1 = hx + Math.cos(a) * 26 * s, y1 = hy + Math.sin(a) * 26 * s;
        line(hx, hy, x1, y1, 9 * s, ol); line(hx, hy, x1, y1, 5.8 * s, sk); }
      circ(hx, hy, 16 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 3.4 * s; X.strokeStyle = ol; X.stroke();
    }
  });
}
// her hair in the close-ups: the head's rim over her hair is painted as hair with a soft dark edge (the grey rim read as a helmet)
function c5p_hair(g, p, dim) {
  const s = p.s, R = g.R, hc = mixHex('#4a2a1a', '#0b0b14', dim); X.save(); X.translate(g.head[0], g.head[1]); X.rotate(-p.tilt);
  X.lineCap = 'butt'; X.lineWidth = 7 * s; X.strokeStyle = hc; X.beginPath(); X.arc(0, 0, R, 2.39, 0.75 + Math.PI * 2); X.stroke();
  X.lineWidth = 2.6 * s; X.strokeStyle = shade(hc, 0.62); X.beginPath(); X.arc(0, 0, R + 3.6 * s, 2.39 + 0.12, 0.75 + Math.PI * 2 - 0.12); X.stroke();
  X.restore();
}
// her eyes in the close-ups: wet (a glint on each, a bright lower lid) and a tear on the front cheek (d 0..1 down the cheek)
function c5p_eyeAt(g, p, k) {                                         // world px of eye k (-1 front, 1 back), after the head's tilt
  const s = p.s, f = -1, tl = p.tilt * f, dx = f * 10 * s + k * 20 * s + f * 3 * s, dy = 2 * s - p.lookUp * 5 * s;
  return [g.head[0] + dx * Math.cos(tl) - dy * Math.sin(tl), g.head[1] + dx * Math.sin(tl) + dy * Math.cos(tl)];
}
function c5p_wet(t, g, p, a, tear) {
  if (a <= 0 || p.eyes === 'closed' || blinkAt(t, 10) && p.blink !== false) return; const s = p.s;
  for (const k of [-1, 1]) { const [ex, ey] = c5p_eyeAt(g, p, k), h = p.eyes === 'big' ? 13 : p.eyes === 'half' ? 5 : 9;
    circ(ex + 2 * s, ey - h * 0.45 * s, 2.3 * s); X.fillStyle = `rgba(255,255,255,${0.95 * a})`; X.fill();
    X.beginPath(); X.ellipse(ex, ey + h * 0.85 * s, 6.5 * s, 2 * s, 0, 0, Math.PI); X.strokeStyle = `rgba(170,215,245,${0.85 * a})`; X.lineWidth = 1.6 * s; X.stroke(); }
  if (tear == null || tear < 0) return;
  const [ex, ey] = c5p_eyeAt(g, p, -1), ty = ey + 10 * s + tear * 26 * s, tx = ex + 1 * s + tear * 2 * s;
  X.strokeStyle = 'rgba(170,215,245,.5)'; X.lineWidth = 2 * s; X.beginPath(); X.moveTo(ex, ey + 8 * s); X.lineTo(tx, ty); X.stroke();   // the wet track
  ell(tx, ty, 3.2 * s, 4.6 * s); X.fillStyle = 'rgba(190,228,250,.95)'; X.fill(); circ(tx - 0.8 * s, ty - 1.6 * s, 1.1 * s); X.fillStyle = '#fff'; X.fill();
}
// starlight on a face: blue from the Sky above, green from Earth on the left (lighter blend: it only brightens)
function c5p_faceLight(t, g, blue, green, tilt = 0) {
  if (!g) return; const [hx, hy] = g.head, R = g.R; X.save();
  X.save(); X.translate(hx, hy); X.rotate(-tilt); X.beginPath(); X.rect(-0.72 * R, -0.28 * R, 1.44 * R, 1.3 * R); X.restore(); X.clip(); circ(hx, hy, R); X.clip();   // only on the skin of her face
  X.globalCompositeOperation = 'lighter';
  if (blue > 0) { const q = X.createRadialGradient(hx - R * 0.6, hy - R * 1.6, 2, hx - R * 0.6, hy - R * 1.6, R * 3.4); q.addColorStop(0, `rgba(90,120,220,${0.3 * blue})`); q.addColorStop(1, 'rgba(90,120,220,0)'); X.fillStyle = q; circ(hx - R * 0.6, hy - R * 1.6, R * 3.4); X.fill(); }
  if (green > 0) { const q = X.createRadialGradient(hx - R * 2.2, hy + R * 0.4, 2, hx - R * 2.2, hy + R * 0.4, R * 3.4); q.addColorStop(0, `rgba(70,140,70,${0.26 * green})`); q.addColorStop(1, 'rgba(70,140,70,0)'); X.fillStyle = q; circ(hx - R * 2.2, hy + R * 0.4, R * 3.4); X.fill(); }
  X.restore();
}

// Gaia's face in her hill: asleep, wakes on "parents", looks down at her daughter; a long look up at the Sky, then a slow nod
function c5p_gaia(t) {
  const T = c5p_T();
  if (t < T.wake) return { eyes: 'closed', mouth: 'flat', brow: 0, look: 0, up: 0, lean: 0 };
  const w = ease((t - T.wake) / 0.4);
  let o = { eyes: t < T.wake + 0.12 ? 'half' : t < T.wake + 0.5 ? 'big' : 'open', mouth: 'flat', brow: lerp(0, 0.6, w), look: lerp(0.2, 1, w), up: lerp(0, -0.6, w), lean: 0 };
  if (t >= T.trade) { const u = ease((t - T.trade) / 0.3); o = { ...o, eyes: 'open', look: 1, up: lerp(-0.6, 0.9, u), brow: 0.45 }; }   // the long look up at him
  if (t >= T.lean) { const d = t - T.lean, nod = d < 0.75 ? Math.sin(clamp(d / 0.75) * Math.PI) : 0;            // a slow nod, eyes back on her
    o = { ...o, eyes: d > 0.15 ? 'half' : 'open', up: lerp(0.9, -0.7, ease(d / 0.35)), look: 1, lean: 0.22 * nod + 0.08 * ease(d / 0.75), brow: 0.35 }; }
  if (t >= T.v_fate) { const u = ease((t - T.gather) / 0.4), f = ease((t - T.fall) / 0.4); o = { ...o, eyes: 'open', look: lerp(1, 0.7, u), up: lerp(lerp(-0.7, 0.85, u), 0.1, f), brow: 0.4, lean: 0.08 }; }
  return o;
}
// the Sky: high and faint (far), brightens and comes down on "Earth and Sky"; trades a look with Earth; leans in; cold frown; eyes to Othrys
function c5p_sky(t) {
  const T = c5p_T(), b = ease((t - T.bright) / 0.6), e = ease((t - T.skyEyes) / 0.3);
  let x = lerp(C5P_SKY0.x, C5P_SKY.x, b), y = lerp(C5P_SKY0.y, C5P_SKY.y, b), S = lerp(C5P_SKY0.S, C5P_SKY.S, b), far = lerp(1, 0.3, b);
  let eyes = e > 0.3 ? 'open' : 'closed', look = lerp(-0.8, 0.35, e), lookDown = lerp(0.3, 1, e), brow = lerp(-0.7, -0.4, e), mouth = 'flat', flare = 0;
  if (t >= T.trade) { const u = ease((t - T.trade) / 0.3); look = lerp(0.35, -1, u); lookDown = lerp(1, 0.7, u); }
  if (t >= T.lean) { const u = ease((t - T.lean) / 0.6); x += C5P_LEAN.dx * u; y += C5P_LEAN.dy * u; S *= lerp(1, C5P_LEAN.k, u); look = lerp(-1, 0.35, ease((t - T.lean) / 0.3)); lookDown = 1; }
  if (t >= T.b_scar) { const u = ease((t - T.b_scar) / 0.25), n = ease((t - T.narrow) / 0.3); brow = lerp(-0.4, -1.6, u); mouth = 'frown'; eyes = n > 0.4 ? 'half' : 'open'; look = lerp(0.35, -1, n); lookDown = lerp(1, 0.1, n); }
  if (t >= T.thunder) { const d = t - T.thunder; flare = d < 0.12 ? d / 0.12 : Math.max(0, 1 - (d - 0.12) / 0.9); }
  if (t >= T.v_fate) { const u = ease((t - T.gather) / 0.4); look = lerp(-1, -0.7, u); lookDown = lerp(0.1, 0.4, u); eyes = 'half'; brow = lerp(-1.2, -0.7, ease((t - T.coldSmile) / 0.3)); mouth = 'flat'; lookDown = lerp(lookDown, 1, ease((t - T.fall) / 0.4)); }   // cold: he watches the crown fall
  return { x, y, S, far, eyes, look, lookDown, brow, mouth, flare };
}
// the second pass of his features, so the frown and the narrowed eyes read while the face of stars stays faint (as c3_blood / c3_curse)
function c5p_skyFeatures(t, p) {
  const sc = p.S, a = lerp(0.35, 0.8, 1 - p.far); X.save(); X.globalAlpha = a; X.translate(p.x, p.y); X.scale(sc, sc);
  X.strokeStyle = 'rgba(230,236,255,.95)'; X.lineWidth = 7; X.lineCap = 'round';
  for (const k of [-1, 1]) { const ex = k * 75, ey = -40;
    X.beginPath(); X.moveTo(ex + k * 50, ey - 50); X.lineTo(ex - k * 40, ey - 50 - p.brow * 18); X.stroke();
    if (p.eyes === 'closed') { X.beginPath(); X.moveTo(ex - 36, ey); X.lineTo(ex + 36, ey); X.stroke(); }
    else { const h = p.eyes === 'half' ? 9 : 17; ell(ex, ey, 36, h); X.fillStyle = 'rgba(240,244,255,.95)'; X.fill(); circ(ex + p.look * 12, ey + p.lookDown * 6, Math.min(h, 12)); X.fillStyle = '#141c3a'; X.fill(); } }
  X.beginPath(); const c = p.mouth === 'frown' ? -18 : p.mouth === 'smile' ? 12 : 0; X.moveTo(-62, 88); X.quadraticCurveTo(0, 88 + c, 62, 88); X.stroke();
  X.restore();
}
// the dark seam where he was cut (no wound, no blood): a jagged starless gap across the foot of the beard, rimmed with cold light
function c5p_scar(t, p, a) {
  if (a <= 0) return; const sc = p.S; X.save(); X.translate(p.x, p.y); X.scale(sc, sc);
  const pts = [[-84, 212], [-58, 234], [-44, 224], [-14, 252], [2, 242], [32, 272], [48, 262], [82, 292]];   // a jagged slash across the foot of the beard
  X.lineCap = 'round'; X.lineJoin = 'miter';
  X.globalAlpha = a; X.strokeStyle = 'rgba(170,190,255,.5)'; X.lineWidth = 22; X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke();
  X.strokeStyle = 'rgba(4,5,14,.95)'; X.lineWidth = 11; X.stroke();
  X.restore();
}
// the Sky's whole face, drawn by the scene (the place's own is off) so his one blink is acted and the far hills stay in front of him
function c5p_skyDraw(t, sp, o) {
  const T = c5p_T(); let tf = t; for (let k = 0; k < 4 && blinkAt(tf, 9); k++) tf -= 0.15;
  const bl = t > T.skyEyes + 1.0 && t < T.skyEyes + 1.14;                         // one slow blink after he opens his eyes
  const p = { ...sp, eyes: bl ? 'closed' : sp.eyes };
  X.save(); c5p_skyClip();
  c5p_halo(p.x, p.y + 60 * p.S, 280 * p.S, '120,150,255', ease((t - T.bright) / 0.6) * (o.halo ?? 1));
  OURANOS_FACE(tf, p.x, p.y, p.S / (1 - 0.45 * p.far), { far: p.far, scar: 1, eyes: p.eyes, look: p.look, lookDown: p.lookDown, brow: p.brow, mouth: p.mouth });
  c5p_skyFeatures(t, p); c5p_scar(t, p, 0.4 + 0.6 * (o.scar ?? 0)); c5p_skyFlare(t, p);
  X.restore();
}
// the stars of his face ripple and flare with the far thunder
function c5p_skyFlare(t, p) {
  if (p.flare <= 0) return; const tt = twos(t); X.save(); X.translate(p.x, p.y); X.scale(p.S, p.S); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const a = rnd(i * 3.3) * Math.PI * 2, r = 80 + rnd(i * 5.1) * 190, f = p.flare * (0.4 + 0.6 * Math.abs(Math.sin(tt * 7 + i)));
    const x = Math.cos(a) * r * 0.8, y = Math.sin(a) * r * 1.05 + 40; X.globalAlpha = f; X.strokeStyle = '#dfe8ff'; X.lineWidth = 4;
    X.fillStyle = '#e8eeff'; P([[x, y - 12], [x + 3, y - 3], [x + 12, y], [x + 3, y + 3], [x, y + 12], [x - 3, y + 3], [x - 12, y], [x - 3, y - 3]]); X.fill(); }
  X.globalAlpha = 0.35 * p.flare; const g = X.createRadialGradient(0, 40, 20, 0, 40, 250); g.addColorStop(0, 'rgba(150,170,255,1)'); g.addColorStop(1, 'rgba(150,170,255,0)'); X.fillStyle = g; circ(0, 40, 250); X.fill();
  X.restore();
}
// a soft light round a face as it wakes (lighter blend, so it only brightens)
function c5p_halo(x, y, r, col, a) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 10, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.32 * a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; circ(x, y, r); X.fill(); X.restore(); }
// dust and pebbles falling from her brow as the hill wakes (layer 0.6, her face's own coordinates)
function c5p_wakeDust(t) {
  const T = c5p_T(), d = t - T.wake; if (d < 0 || d > 1.4) return; const G = GAIA_HILL;
  for (let i = 0; i < 12; i++) { const x0 = G.x + (rnd(i * 4.3) - 0.5) * 300 * G.s, y0 = G.y - (60 + 50 * rnd(i * 2.1)) * G.s, dl = rnd(i * 1.7) * 0.3, u = d - dl; if (u < 0) continue;
    const y = y0 + 260 * u * u + 30 * u, a = Math.max(0, 1 - u / 1.1); circ(x0 + Math.sin(i) * 6 * u, y, 2.5 + 2.5 * rnd(i * 6)); X.fillStyle = `rgba(150,140,120,${a})`; X.fill(); }
  for (let i = 0; i < 4; i++) { const u = d - 0.05 * i; if (u < 0) continue; const x = G.x + (i - 1.5) * 110 * G.s, y = G.y - 70 * G.s + u * 50;
    ell(x, y, 30 + 40 * u, 8 + 10 * u); X.fillStyle = `rgba(120,130,110,${0.3 * Math.max(0, 1 - u / 1.2)})`; X.fill(); }
}

// a low rocky point where the sea Pontus meets the land (layer 0.45, behind the ridge), reeds swaying on it
function c5p_shore(t) {
  const tt = twos(t); X.save(); c5p_skyClip(0.5);
  layer(0.45, () => {
    P([[1168, 920], [1172, 668], [1186, 646], [1198, 640], [1212, 620], [1226, 624], [1240, 610], [1256, 618], [1270, 614], [1286, 630], [1304, 640], [1322, 664], [1338, 700], [1346, 920]]);   // craggy rocks
    const g = X.createLinearGradient(0, 600, 0, 760); g.addColorStop(0, '#222c38'); g.addColorStop(1, '#141c24'); X.fillStyle = g; X.fill(); X.lineWidth = 3; X.strokeStyle = '#0c1218'; X.stroke();
    line(1200, 640, 1232, 626, 2, 'rgba(140,160,200,.35)'); line(1250, 616, 1282, 628, 2, 'rgba(140,160,200,.3)');           // starlight on its rocks
    X.strokeStyle = '#0e1a16'; X.lineWidth = 2.5; X.beginPath();
    for (let i = 0; i < 10; i++) { const x = 1290 + i * 5 + rnd(i * 3) * 3, y = 632 + (x - 1290) * 0.9, sw = Math.sin(tt * 2.1 + i * 0.7) * 4; X.moveTo(x, y + 4); X.lineTo(x + sw, y - 14 - 8 * rnd(i)); }
    X.stroke(); });
  X.restore();
}
// far Othrys: a dark peak on the left horizon with a small hall and one warm light, behind every nearer hill (clipped to the sky above them)
const c5p_hl = (r, x) => r.y + Math.sin(x * r.f + r.ph) * r.a + Math.sin(x * r.f * 2.3 + r.ph) * r.a * 0.3;
function c5p_skyClip(minP = 0) {
  const rows = [[0.35, x => c5p_hl({ y: 640, a: 50, f: 0.002, ph: 2 }, x), 60], [0.45, x => c5p_hl({ y: 700, a: 26, f: 0.0042, ph: 3.1 }, x), 60], [0.6, x => Math.min(RIDGE_Y(x), earthLandY(x)), 8]];
  for (const [p, f, st] of rows) { if (p <= minP) continue; layer(p, () => { X.beginPath(); X.moveTo(-2000, -3000); for (let x = -2000; x <= 4000; x += st) X.lineTo(x, f(x) - 3); X.lineTo(4000, -3000); X.closePath(); }); X.clip(); }
}
function c5p_othrys(t) {
  const tt = twos(t), O = C5P_OTH; X.save(); c5p_skyClip();
  layer(0.3, () => {
    P([[O.x - 330, 760], [O.x - 250, 560], [O.x - 180, 520], [O.x - 120, 450], [O.x - 60, 410], [O.x - 26, O.y + 6], [O.x + 26, O.y + 6], [O.x + 70, 400], [O.x + 140, 470], [O.x + 210, 500], [O.x + 300, 600], [O.x + 380, 760]]);
    const g = X.createLinearGradient(0, O.y, 0, 700); g.addColorStop(0, '#26304a'); g.addColorStop(1, '#1a2236'); X.fillStyle = g; X.fill(); X.lineWidth = 3; X.strokeStyle = '#121828'; X.stroke();
    X.fillStyle = '#121626'; rr(O.x - 24, O.y - 18, 48, 24, 2); X.fill(); P([[O.x - 28, O.y - 18], [O.x, O.y - 32], [O.x + 28, O.y - 18]]); X.fill();   // the hall on the peak
    const fl = 0.75 + 0.25 * Math.sin(tt * 9) * Math.sin(tt * 3.7 + 1); X.save(); X.globalCompositeOperation = 'lighter';
    const q = X.createRadialGradient(O.x + 6, O.y - 8, 1, O.x + 6, O.y - 8, 26); q.addColorStop(0, `rgba(255,170,80,${0.8 * fl})`); q.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = q; circ(O.x + 6, O.y - 8, 26); X.fill(); X.restore();
    circ(O.x + 6, O.y - 8, 2.6); X.fillStyle = '#ffd890'; X.fill();
  });
  X.restore();
}
// the slope she comes down (a grassy rise at the right, in front of the place's ground) and the dead tree with the owl on its branch
function c5p_slope(t) {
  const tt = twos(t);
  const top = x => x >= 1850 ? c5p_gy(x) - 8 : C5P_K.y - 8 + Math.pow((1850 - x) / 260, 2) * 160;   // a bank whose crest she walks down; it falls away to the left
  X.beginPath(); X.moveTo(1560, 1300); for (let x = 1560; x <= 2400; x += 10) X.lineTo(x, top(x) - Math.sin(x * 0.02) * 2); X.lineTo(2400, 1300); X.closePath();
  const g = X.createLinearGradient(0, 860, 0, 1080); g.addColorStop(0, '#1c2e26'); g.addColorStop(1, '#121e19'); X.fillStyle = g; X.fill();
  X.strokeStyle = 'rgba(120,150,190,.22)'; X.lineWidth = 3; X.beginPath(); for (let x = 1580; x <= 2400; x += 10) { const y = top(x) - Math.sin(x * 0.02) * 2; x === 1580 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke();   // starlight on its crest
  X.strokeStyle = '#0e1a16'; X.lineWidth = 3; X.beginPath();                               // grass along its crest, swaying
  for (let i = 0; i < 90; i++) { const x = 1580 + i * 9 + rnd(i) * 6, y = top(x) - Math.sin(x * 0.02) * 2, sw = Math.sin(tt * 2.2 - x * 0.012) * 5; X.moveTo(x, y + 2); X.lineTo(x + sw - 3, y - 12 - 8 * rnd(i * 3)); }
  X.stroke();
}
function c5p_tree(t) {
  const Tr = C5P_TREE, col = '#2a2a2e', ol = '#141418';
  const seg = (x0, y0, x1, y1, w) => { line(x0, y0, x1, y1, w + 4, ol); line(x0, y0, x1, y1, w, col); };
  seg(Tr.x, Tr.y, Tr.x - 6, Tr.y - 120, 15); seg(Tr.x - 6, Tr.y - 120, Tr.x - 14, Tr.y - 250, 11); seg(Tr.x - 14, Tr.y - 250, Tr.x - 10, Tr.y - 300, 6);
  seg(Tr.x - 10, Tr.y - 214, Tr.x - 78, Tr.y - 226, 7); seg(Tr.x - 60, Tr.y - 224, Tr.x - 82, Tr.y - 250, 4);           // the owl's branch
  seg(Tr.x - 12, Tr.y - 180, Tr.x + 50, Tr.y - 250, 6); seg(Tr.x + 30, Tr.y - 228, Tr.x + 62, Tr.y - 226, 3); seg(Tr.x - 4, Tr.y - 90, Tr.x + 40, Tr.y - 118, 5);
  ell(Tr.x, Tr.y + 2, 26, 6); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
}
// the owl: turns its head (look -1 left .. 1 right, up 0..1), blinks now and then; big pale eyes catch the starlight
function c5p_owlLook(t) {
  const T = c5p_T(); let look = clamp((c5p_rx(t) - C5P_OWL.x) / 140, -1, 1), up = 0;
  if (t > T.wake) { const u = ease((t - T.wake) / 0.3); look = lerp(look, -1, u); up = 0.2 * u; }
  if (t > T.skyEyes) { const u = ease((t - T.skyEyes) / 0.3); look = lerp(-1, -0.5, u); up = lerp(0.2, 1, u); }
  if (t > T.v_listen) { look = -0.3 + 0.2 * Math.sin(t * 0.8); up = 0.8; }
  if (t > T.spark) { const u = ease((t - T.spark) / 0.3); look = lerp(look, -1, u); up = lerp(up, 0.3, u); }   // it turns to the rising star
  return { look, up };
}
function c5p_owl(t) {
  const O = C5P_OWL, tt = twos(t), { look, up } = c5p_owlLook(t), s = 1;
  X.save(); X.translate(O.x, O.y);
  ell(0, -14, 11, 15); X.fillStyle = '#3e362e'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#1c1814'; X.stroke();
  ell(look * 2, -10, 6.5, 9); X.fillStyle = '#5a5044'; X.fill();
  for (const k of [-1, 1]) { line(k * 4, -1, k * 5, 2, 2.4, '#8a7a50'); }
  const hx = look * 3.5, hy = -31 - up * 1.5; circ(hx, hy, 10); X.fillStyle = '#463d34'; X.fill(); X.stroke();
  for (const k of [-1, 1]) { P([[hx + k * 6, hy - 6], [hx + k * 9, hy - 15], [hx + k * 2, hy - 8]]); X.fillStyle = '#463d34'; X.fill(); }
  const side = Math.abs(look) > 0.85;                                                       // a full turn: only one eye and the beak in profile
  const closed = blinkAt(t, 77);
  for (const k of [-1, 1]) { if (side && k === -Math.sign(look)) continue; const ex = hx + k * 4.2 + look * 3.2, ey = hy - 1 - up * 2;
    if (closed) { line(ex - 3, ey, ex + 3, ey, 1.6, '#e8d890'); continue; }
    circ(ex, ey, 3.6); X.fillStyle = '#f0dc8a'; X.fill(); circ(ex + look * 0.8, ey - up * 0.8, 1.9); X.fillStyle = '#141010'; X.fill(); }
  P([[hx + look * 6 - 1.6, hy + 2], [hx + look * 6 + 1.6, hy + 2], [hx + look * 6.6, hy + 6]]); X.fillStyle = '#c8a860'; X.fill();
  X.restore();
}
// long grass round where she walks and kneels, rippling in waves of wind (front: blades in front of her knees)
function c5p_grass(t, front) {
  const tt = twos(t), n = front ? 70 : 90;
  X.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = 1560 + rnd(i * 2.7 + (front ? 9 : 0)) * 620, y0 = front ? c5p_gy(x) + 14 + rnd(i * 5.3) * 90 : c5p_gy(x) - 30 + rnd(i * 4.1) * 34;
    if (front && Math.abs(x - C5P_K.x + 30) < 40 && y0 < C5P_K.y + 40) continue;           // keep her hands and lap clear
    const h = (front ? 34 : 46) + rnd(i * 7.7) * 30, wv = Math.sin(tt * 2.3 - x * 0.011) + 0.4 * Math.sin(tt * 3.7 - x * 0.03 + i), b = 0.32 + 0.24 * wv;
    const col = front ? (i % 3 ? '#1d3226' : '#24402e') : (i % 3 ? '#1a2c24' : '#22382c');
    X.strokeStyle = col; X.lineWidth = front ? 4.2 : 3.4;
    X.beginPath(); X.moveTo(x, y0); X.quadraticCurveTo(x + b * h * 0.3, y0 - h * 0.6, x + b * h * 0.85 - 4, y0 - h * (1 - 0.25 * Math.abs(b))); X.stroke();
  }
}
// fireflies drifting round her (soft green-gold dots, some in front)
function c5p_flies(t, front, a = 1) {
  const tt = twos(t), n = front ? 5 : 9;
  for (let i = 0; i < n; i++) { const k = i + (front ? 40 : 0), x = 1600 + rnd(k * 3.1) * 460 + Math.sin(tt * 0.6 + k) * 40, y = (front ? 915 + rnd(k * 5.7) * 90 : 780 + rnd(k * 5.7) * 200) + Math.sin(tt * 0.9 + k * 2) * (front ? 12 : 24);   // in front only low in the grass, never over her face
    if (Math.hypot(x - 1830, y - 800) < 150) continue;                                   // none round her face (in the close-ups they would be big blobs on it)
    const f = 0.25 + 0.75 * Math.abs(Math.sin(tt * 1.7 + k)); X.save(); X.globalCompositeOperation = 'lighter';
    const g = X.createRadialGradient(x, y, 0.5, x, y, 9); g.addColorStop(0, `rgba(220,255,150,${0.9 * f * a})`); g.addColorStop(1, 'rgba(220,255,150,0)'); X.fillStyle = g; circ(x, y, 9); X.fill(); X.restore();
    circ(x, y, 1.8); X.fillStyle = `rgba(240,255,190,${f * a})`; X.fill(); }
}
// the grass round her knees curls up over her fists (Gaia's comfort): bright blades and a soft green glow
function c5p_curl(t, g, p) {
  const T = c5p_T(), u = ease((t - T.curl) / 0.6) * (1 - 0.55 * ease((t - T.toBelly) / 0.4)); if (u <= 0 || !g) return; const tt = twos(t), s = p.s;
  X.save(); X.globalCompositeOperation = 'lighter'; for (const [hx, hy] of g.hands) { if (p.hR === 'belly' && hx === g.hands[1][0]) continue;
    const q = X.createRadialGradient(hx, hy, 2, hx, hy, 60 * s); q.addColorStop(0, `rgba(80,170,90,${0.32 * u})`); q.addColorStop(1, 'rgba(80,170,90,0)'); X.fillStyle = q; circ(hx, hy, 60 * s); X.fill(); } X.restore();
  g.hands.forEach(([hx, hy], j) => {
    if (j === 1 && p.hR === 'belly') return;
    for (let i = 0; i < 4; i++) {                                                     // tapered blades from the ground at her knees, bending over the back of the fist
      const rx = hx + (8 + i * 7) * s, ry = C5P_K.y - 4 + (i % 2) * 6 * s, h = (26 + 8 * (i % 3)) * s, sw = Math.sin(tt * 2 + i + j * 2) * 1.5 * s;
      const tipx = lerp(rx + 4 * s, hx - (4 + 5 * i) * s, u) + sw, tipy = lerp(ry - h, hy - (6 + 3 * (i % 2)) * s, u);
      const cx = lerp(rx + 2 * s, hx + (14 + i * 3) * s, u), cy = lerp(ry - h * 0.6, hy - 26 * s, u), wd = 4.5 * s;
      X.beginPath(); X.moveTo(rx - wd, ry); X.quadraticCurveTo(cx - wd * 0.6, cy, tipx, tipy); X.quadraticCurveTo(cx + wd * 0.6, cy + wd, rx + wd, ry); X.closePath();
      X.fillStyle = i % 2 ? '#4e8a3e' : '#68a84e'; X.fill(); X.lineWidth = 1.4 * s; X.strokeStyle = '#2a4e22'; X.stroke(); }
  });
}
// a shooting star across the upper sky (layer 0.1), on "Earth and Sky"
function c5p_shoot(t) {
  const T = c5p_T(), d = t - T.shoot; if (d < 0 || d > 0.7) return; const u = easeOut(d / 0.7), x = 160 + 560 * u, y = 60 + 170 * u, a = Math.sin(clamp(d / 0.7) * Math.PI);
  layer(0.1, () => { const g = X.createLinearGradient(x - 200, y - 60, x, y); g.addColorStop(0, 'rgba(255,250,230,0)'); g.addColorStop(1, `rgba(255,250,230,${0.95 * a})`);
    X.strokeStyle = g; X.lineWidth = 3.5; X.beginPath(); X.moveTo(x - 200, y - 60); X.lineTo(x, y); X.stroke(); circ(x, y, 3.5); X.fillStyle = `rgba(255,255,240,${a})`; X.fill(); });
}

// the fate picture: stars gather between the faces into a king with a dark crown; it flares; the crown slips and falls
const C5P_KING = { pts: { head: [0, -95], neck: [0, -70], shL: [-46, -60], shR: [46, -60], elL: [-60, -6], elR: [60, -6], haL: [-50, 48], haR: [50, 48],
  beL: [-40, 18], beR: [40, 18], hemL: [-66, 150], hemR: [66, 150], hemM: [0, 158], bdL: [-18, -80], bdM: [0, -46], bdR: [18, -80] },
  lines: [['neck', 'shL'], ['neck', 'shR'], ['shL', 'elL'], ['elL', 'haL'], ['shR', 'elR'], ['elR', 'haR'], ['shL', 'hemL'], ['shR', 'hemR'], ['hemL', 'hemM'], ['hemM', 'hemR'], ['beL', 'beR'], ['bdL', 'bdM'], ['bdM', 'bdR']] };
const C5P_CROWN = [[-30, -112], [-34, -156], [-15, -132], [0, -166], [15, -132], [34, -156], [30, -112]];
function c5p_crownXf(t) {                                             // the crown's offset and turn: slips on "for Kronos", falls on "Kronos"
  const T = c5p_T(), sl = ease((t - T.slip) / 0.25), d = Math.max(0, t - T.fall);
  return { dx: 10 * sl - 90 * d, dy: 6 * sl + 40 * d + 900 * d * d, rot: 0.34 * sl - 2.4 * d, a: 1 - ease((d - 0.35) / 0.25) };
}
function c5p_picture(t, a0 = 1) {
  const T = c5p_T(); if (t < T.gather - 0.05) return; const tt = twos(t), P0 = C5P_PIC, k = P0.k;
  const gat = ease((t - T.gather) / 1.1), ln = clamp((t - T.lines) / 0.8), fl = t > T.flare ? Math.max(0.35, 1 - (t - T.flare) / 1.2) * ease((t - T.flare) / 0.12) : 0;
  const fade = 1 - 0.35 * ease((t - T.fall) / 0.5), A = a0 * fade;
  X.save(); X.translate(P0.x, P0.y); X.scale(k, k);
  if (gat > 0.3) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(0, 0, 20, 0, 0, 260); g.addColorStop(0, `rgba(120,140,230,${(0.14 + 0.2 * fl) * A})`); g.addColorStop(1, 'rgba(120,140,230,0)'); X.fillStyle = g; circ(0, 0, 260); X.fill(); X.restore(); }
  // the lines (drawn in order as the telling goes on)
  const L = C5P_KING.lines, n = L.length; X.lineCap = 'round';
  X.strokeStyle = `rgba(200,215,255,${(0.55 + 0.4 * fl) * A})`; X.lineWidth = 3 + 2 * fl;
  L.forEach(([a, b], i) => { const u = clamp(ln * (n + 2) - i - 1); if (u <= 0) return; const [x1, y1] = C5P_KING.pts[a], [x2, y2] = C5P_KING.pts[b];
    X.beginPath(); X.moveTo(x1, y1); X.lineTo(lerp(x1, x2, u), lerp(y1, y2, u)); X.stroke(); });
  if (ln > 0) { const [hx, hy] = C5P_KING.pts.head; X.beginPath(); X.arc(hx, hy, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(ln * 1.6)); X.stroke(); }
  const skl = clamp((ln - 0.6) / 0.4); if (skl > 0) { X.beginPath(); X.moveTo(50, 48); X.lineTo(56, 34); X.arc(86, 4, 42, Math.PI * 0.75, Math.PI * (0.75 + 1.05 * skl)); X.stroke(); }   // his jagged sickle in his hand: the king is Kronos
  // the stars (they drift in from scattered places)
  const star = (x, y, r, a, i) => { const tw = 0.7 + 0.3 * Math.sin(tt * 3 + i); X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 0.5, x, y, r * 3.2); g.addColorStop(0, `rgba(255,250,230,${a * tw})`); g.addColorStop(1, 'rgba(255,250,230,0)'); X.fillStyle = g; circ(x, y, r * 3.2); X.fill(); X.restore();
    circ(x, y, r * 0.8); X.fillStyle = `rgba(255,252,240,${a})`; X.fill(); };
  if (ln > 0.95) { star(56, 34, 3.4, A, 70); star(86 + 42 * Math.cos(Math.PI * 1.8), 4 + 42 * Math.sin(Math.PI * 1.8), 3.4, A, 71); }
  Object.values(C5P_KING.pts).forEach(([x, y], i) => { const ox = (rnd(i * 3.7) - 0.5) * 420, oy = (rnd(i * 5.9) - 0.5) * 360; star(lerp(x + ox, x, gat), lerp(y + oy, y, gat), 4 + 2 * fl, (0.35 + 0.65 * gat) * A, i); });
  // the dark crown (iron, outlined by its own stars), slipping and falling
  const c = c5p_crownXf(t), ca = A * c.a * ease((t - T.lines - 0.4) / 0.4);
  if (ca > 0) { X.save(); X.translate(c.dx, -130 + c.dy); X.rotate(c.rot);              // turns about its own middle as it slips and falls
    if (t > T.fall) { const d = t - T.fall; X.save(); X.globalAlpha = ca * 0.5; X.strokeStyle = 'rgba(200,215,255,.8)'; X.lineWidth = 3; X.beginPath(); X.moveTo(0, -30); X.lineTo(0, -30 - Math.min(90, 300 * d)); X.stroke(); X.restore(); }   // a short streak above it as it drops
    X.globalAlpha = ca; P(C5P_CROWN.map(([x, y]) => [x, y + 130])); X.fillStyle = '#3a3a4a'; X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(200,215,255,.85)'; X.stroke();
    for (const i of [1, 3, 5]) { const [x, y] = C5P_CROWN[i]; star(x, y + 130, 3.6, ca, 50 + i); }
    X.restore(); }
  X.restore();
}
// motes streaming from both faces into the picture while they tell her (green from Earth, blue from the Sky)
function c5p_motes(t) {
  const T = c5p_T(), u0 = t - T.gather; if (u0 < 0 || u0 > 2.4) return; const tt = twos(t), sp = c5p_sky(t);
  const gx = GAIA_HILL.x + (CAM.cx - 960) * 0.4, gy = GAIA_HILL.y - 40 + (CAM.cy - 540) * 0.24;   // her face (layer 0.6) in this frame's world coordinates
  const src = [[gx, gy, '120,220,130'], [sp.x - 40, sp.y + 10, '150,175,255']], end = [C5P_PIC.x, C5P_PIC.y];
  X.save(); X.globalCompositeOperation = 'lighter';
  src.forEach(([sx, sy, col], j) => { for (let i = 0; i < 14; i++) { const ph = ((tt * 0.55 + i / 14 + j * 0.3) % 1), a = Math.sin(ph * Math.PI) * Math.min(1, u0 / 0.3) * (1 - ease((u0 - 1.8) / 0.6));
    const mx = (sx + end[0]) / 2 + (j ? 30 : -40), my = Math.min(sy, end[1]) - 90 - 30 * rnd(i), x = (1 - ph) * (1 - ph) * sx + 2 * (1 - ph) * ph * mx + ph * ph * end[0] + (rnd(i * 3) - 0.5) * 30, y = (1 - ph) * (1 - ph) * sy + 2 * (1 - ph) * ph * my + ph * ph * end[1] + (rnd(i * 7) - 0.5) * 30;
    const g = X.createRadialGradient(x, y, 0.5, x, y, 8); g.addColorStop(0, `rgba(${col},${0.9 * a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; circ(x, y, 8); X.fill(); } });
  X.restore();
}
// the small bright star that lights above her head (the son she carries)
function c5p_sonStar(t, g, p) {
  const T = c5p_T(), d = t - T.spark; if (d < 0 || !g) return; const tt = twos(t), s = p.s;
  const b = [p.x - 52 * s, p.y - 160 * s + 62 * s], top = [g.head[0] - 18 * s, g.head[1] - 150 * s], r = ease(d / (T.star - T.spark));   // from her belly up past her face
  const x = lerp(b[0], top[0], r) + Math.sin(r * Math.PI) * 30 * s, y = lerp(b[1], top[1], r), k = d < T.star - T.spark ? 0.55 : Math.min(pop(t - T.star) * 1.0, 1.1), tw = 0.85 + 0.15 * Math.sin(tt * 6);
  X.save(); X.globalCompositeOperation = 'lighter';
  if (r < 1) for (let i = 1; i < 6; i++) { const rr2 = Math.max(0, r - i * 0.05), x2 = lerp(b[0], top[0], rr2) + Math.sin(rr2 * Math.PI) * 30 * s, y2 = lerp(b[1], top[1], rr2);   // its trail
    circ(x2, y2, (5 - i * 0.7) * s); X.fillStyle = `rgba(255,240,190,${0.5 - i * 0.08})`; X.fill(); }
  let q = X.createRadialGradient(x, y, 1, x, y, 70 * s * k); q.addColorStop(0, `rgba(255,245,200,${0.8 * tw})`); q.addColorStop(1, 'rgba(255,245,200,0)'); X.fillStyle = q; circ(x, y, 70 * s * k); X.fill();
  const gl = ease((t - T.star) / 0.4); if (gl > 0) { q = X.createRadialGradient(g.head[0], g.head[1] - g.R * 0.3, 2, g.head[0], g.head[1] - g.R * 0.3, g.R * 1.6); q.addColorStop(0, `rgba(255,230,170,${0.2 * gl})`); q.addColorStop(1, 'rgba(255,230,170,0)'); X.fillStyle = q; circ(g.head[0], g.head[1] - g.R * 0.3, g.R * 1.6); X.fill(); }   // its warm light on her face
  X.restore();
  X.save(); X.translate(x, y); X.rotate(0.1 * Math.sin(tt * 2)); X.scale(k * s * 2, k * s * 2); X.fillStyle = '#fffbe8';
  P([[0, -16 * tw], [3, -3], [16 * tw, 0], [3, 3], [0, 16 * tw], [-3, 3], [-16 * tw, 0], [-3, -3]]); X.fill(); circ(0, 0, 3.4); X.fill(); X.restore();
  return [x, y];
}

// the whole world at t (every view draws this same night); o.rhea false = she is not drawn; o.dim = her night dim; returns { r, sky }
function c5p_place(t, o = {}) {
  const T = c5p_T(), sp = c5p_sky(t), out = { sky: sp };
  PLACES.earth_night(t, { sky: 'far', starTurn: 0.0016 * (t - T.t0), gaia: c5p_gaia(twos(t)), skyFace: false,
    back: () => {
      c5p_othrys(t); c5p_shore(t); c5p_shoot(t); c5p_skyDraw(t, sp, o);
      const wk = ease((t - T.wake) / 0.6);
      layer(0.6, () => { c5p_halo(GAIA_HILL.x, GAIA_HILL.y - 10, 230, '110,200,120', wk * (o.halo ?? 1)); c5p_wakeDust(t); });
      if (o.picture) { c5p_motes(t); c5p_picture(t); }
      c5p_slope(t); c5p_tree(t); c5p_owl(t);
      c5p_grass(t, false); c5p_flies(t, false);
    },
    cast: () => {
      if (o.rhea !== false) { const r = c5p_rhea(t, { dim: o.dim }); out.r = r; c5p_curl(t, r.g, r.p);
        if (o.close) { c5p_hair(r.g, r.p, o.dim ?? 0.24); c5p_faceLight(t, r.g, ease((t - T.bright) / 0.6), ease((t - T.wake) / 0.6), r.p.tilt); c5p_wet(t, r.g, r.p, r.p.wet, o.tear); }
        if (o.sonStar) c5p_sonStar(t, r.g, r.p); }
    },
    front: () => { c5p_grass(t, true); c5p_flies(t, true); if (o.front) o.front(); } });
  return out;
}
// a name tag whose box sits in empty sky (dx, dy from the head on screen) and whose line leaves the box's nearest edge and stops at the head's edge
function c5p_tag(t, hx, hy, R, t0, t1, text, dx, dy) {
  if (t < t0 || t > t1 + 0.3) return; screen();
  const bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98, bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.05, ey = hy - Math.sin(a) * R * 1.05;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}
// her speech bubble: the box in the sky left of her face, the tail from its right side to her mouth
const C5P_LINE = 'Help me hide this baby.';
function c5p_bubble(t, g) {
  const T = c5p_T(); if (!g || t < T.bub || t > T.bubEnd + 0.3) return; screen();
  const [mx, my] = w2s(g.mouth[0], g.mouth[1]), [hx] = w2s(g.head[0], g.head[1]), Rs = g.R * CAM.z, w = Math.min(txtW(C5P_LINE, PL.hand, 54) + 128, 1200), h = 120;
  const tx = hx - Rs - 10, ty = my, x = clamp(tx - 90 - w, SAFE_X, 1920 - SAFE_X - w), y = clamp(my - 190, SAFE_Y, 1080 - SAFE_Y - h);
  cueIn(t, T.bub, T.bubEnd, x + w, y + h / 2, () => {
    X.lineWidth = 5; X.strokeStyle = PL.edge; X.fillStyle = '#fff'; const by = y + h - 30;
    P([[x + w - 50, by - 18], [tx, ty], [x + w - 6, by + 4]]); X.fill(); X.stroke();
    rr(x, y, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[x + w - 46, by - 16], [x + w - 10, by + 1]], false); X.lineWidth = 9; X.strokeStyle = '#fff'; X.stroke();
    TYPE = { t, t0: T.bub + 0.17, cps: 28 }; txt(C5P_LINE, x + w / 2, y + 79, PL.hand, 54, PL.ink, 'center'); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c5p_f = (z, x, y) => [z, x / 1920, y / 1080];
const c5p_k3 = (t, f) => [t, ...f];
const C5P_F = {
  descend: [c5p_f(1.15, 1235, 600), c5p_f(1.24, 1270, 640)],      // wide hold: the hills under the banner, Gaia asleep whole at the left, Rhea coming down at the right
  kneel0: c5p_f(2.3, 1700, 800), kneel: [c5p_f(2.45, 1696, 812), c5p_f(2.6, 1690, 818)],   // the owl stays whole at the top   // medium: her last steps in the windblown grass, pushing in as she sinks
  faces: [c5p_f(1.0, 1110, 548), c5p_f(1.03, 1104, 534)],           // the whole night: Gaia's hill left, the Sky above right, Rhea small right
  rhea_line: [c5p_f(3.55, 1800, 840), c5p_f(3.72, 1800, 834)],      // close: her face looking up, her hands, her belly
  pay: [c5p_f(9.0, 1840, 813), c5p_f(9.4, 1840, 813)],               // big close-up: her eyes and jaw
  listen: [c5p_f(1.12, 1150, 546), c5p_f(1.16, 1160, 540)],         // wide: the two faces above, Rhea small below right
  scar: [c5p_f(2.0, 1404, 326), c5p_f(2.08, 1406, 330)],             // close on the Sky's face and the seam at his beard's foot
  fate0: c5p_f(2.0, 1590, 870), fate1: c5p_f(1.3, 1070, 398), fate2: c5p_f(1.34, 1060, 396),   // tilt up from Rhea to the picture between the faces
  son: [c5p_f(3.2, 1770, 792), c5p_f(3.36, 1774, 770)],              // close: Rhea, her hand on her belly, room above her head for the star
};

// ---------- 4. views ----------
VIEW('c5_plea.descend', (t, V) => {
  const T = c5p_T(), F = C5P_F;
  camPath(t, [c5p_k3(V.t, F.descend[0]), c5p_k3(V.t1, F.descend[1])]);
  c5p_place(t);
});
VIEW('c5_plea.kneel', (t, V) => {
  const T = c5p_T(), F = C5P_F.kneel; camPath(t, [c5p_k3(V.t, C5P_F.kneel0), c5p_k3(T.sink, F[0]), c5p_k3(V.t1, F[1])]);
  c5p_place(t, { close: true, dim: 0.2 });
});
VIEW('c5_plea.faces', (t, V) => {
  const T = c5p_T(), F = C5P_F.faces; camPath(t, [c5p_k3(V.t, F[0]), c5p_k3(V.t1, F[1])]);
  const w = c5p_place(t), sp = w.sky;
  screen();
  { const [hx, hy] = w2s(GAIA_HILL.x, GAIA_HILL.y, 0.6); c5p_tag(t, hx, hy, 150 * GAIA_HILL.s * CAM.z, T.tagE, T.tagEnd, 'EARTH', 250, -300); }
  { const [hx, hy] = w2s(sp.x, sp.y); c5p_tag(t, hx, hy, 205 * sp.S * CAM.z, T.tagS, T.tagEnd, 'SKY', 360, -120); }
});
VIEW('c5_plea.rhea_line', (t, V) => {                                   // + beat pay ("make Kronos pay"): the big close-up
  const T = c5p_T(), F = C5P_F, hh = t > T.b_pay ? handheld(t, 1.2, 5) : [0, 0];
  camPath(t, [c5p_k3(V.t, F.rhea_line[0]), c5p_k3(T.b_pay - 0.02, F.rhea_line[1]), c5p_k3(T.b_pay + 0.5, F.pay[0]), c5p_k3(V.t1, F.pay[1])], hh[0], hh[1]);
  const tear = t < T.bub + 0.1 ? -1 : t < T.hard ? clamp((t - T.bub - 0.1) / 1.6) : clamp((T.hard - T.bub - 0.1) / 1.6);   // the tear runs, then stops
  const w = c5p_place(t, { close: true, dim: 0.12, tear });
  if (w.r) c5p_bubble(t, w.r.g);
});
VIEW('c5_plea.listen', (t, V) => {                                       // + beat scar ("agreed to help"): close on the Sky's face
  const T = c5p_T(), F = C5P_F, sh = shake(t - T.thunder, 5);
  camPath(t, [c5p_k3(V.t, F.listen[0]), c5p_k3(T.b_scar - 0.02, F.listen[1]), c5p_k3(T.b_scar + 0.5, F.scar[0]), c5p_k3(V.t1, F.scar[1])], sh[0], sh[1]);
  c5p_place(t, { scar: ease((t - T.b_scar) / 0.4) });
});
VIEW('c5_plea.fate', (t, V) => {
  const T = c5p_T(), F = C5P_F;
  camPath(t, [c5p_k3(V.t, F.fate0), c5p_k3(T.gather + 0.26, F.fate0), c5p_k3(T.lines + 0.55, F.fate1), c5p_k3(V.t1, F.fate2)]);   // she looks up; on "told" the camera tilts up to the picture
  c5p_place(t, { picture: true });
});
VIEW('c5_plea.son', (t, V) => {
  const T = c5p_T(), F = C5P_F.son; camPath(t, [c5p_k3(V.t, F[0]), c5p_k3(T.up, F[0]), c5p_k3(V.t1, F[1])]);
  c5p_place(t, { close: true, dim: 0.12, sonStar: true });
});

SHOT('c5_plea', {
  plan(S) {
    const T = c5p_T();
    // her steps down the slope (a footfall each half cycle of the walk), quieter in the wide
    const steps = []; for (let n = Math.floor(T.t0 * C5P_STEP); n < T.stop * C5P_STEP + 1; n++) { const ft = (0.5 + n) / C5P_STEP;   // a foot lands each half cycle of the cast's walk (ph = t * walk * PI)
      if ((ft > T.t0 + 0.35 && ft < T.falter) || (ft > T.resume && ft < T.stop + 0.05)) steps.push(ft); }
    for (const ft of steps) sfx(ft, 'grass-step', ft < T.v_kneel ? 0.16 : 0.3);
    sfx(c5p_tick(T.stop), 'grass-step', 0.22);                                     // she stops: her feet come together
    sfx(c5p_tick(T.sob), 'woman-sob-quiet', 1.2);                                   // a held-back sob on "another child" (her face shuts)
    sfx(T.sink, 'robes-rustle', 1.0); sfx(c5p_tick(T.knee), 'grass-step', 0.42);    // she sinks; a soft knee thud in the grass on "almost due"
    sfx(c5p_tick(T.wake), 'stone-whisper', 0.4);                                                 // the hill wakes (Gaia's eyes open, dust falls)
    sfx(T.tagE, 'pop-explainer', 0.28); typeTicks('EARTH', T.tagE + 0.2, 34, 0.2);
    sfx(T.tagS, 'pop-explainer', 0.28); typeTicks('SKY', T.tagS + 0.2, 34, 0.2);
    sfx(T.skyEyes + 0.1, 'eyes-activate', 0.22);                                            // the Sky's eyes open in a shimmer of stars
    sfx(T.palms, 'robes-rustle', 0.8);                                               // her palms open to them
    sfx(T.bub, 'pop-explainer', 0.3); typeTicks(C5P_LINE, T.bub + 0.17, 28, 0.18);
    sfx(T.fists + 0.1, 'cloth-knot-tug', 0.45);                                      // her fists close on her knees
    // "Her parents listened": the hill's slow nod (low stone)
    sfx(T.curl, 'leaves-rustle', 0.35);                                              // the grass curls over her fists
    sfx(T.thunder - 0.45, 'lore-ouranos-appears-b', 0.22);                                             // far thunder very low on "agreed to help" (his stars ripple)
    sfx(T.flare, 'spirit-ring', 0.4);                                                // the picture flares on "what fate had in store"
    sfx(T.fall, 'short-wind-swoosh', 0.14);                                          // the crown falls
    sfx(c5p_tick(T.wide), 'gasp-female-surprised', 0.3);                             // a soft gasp on "the son she was carrying"
    sfx(T.spark, 'sparkle-magic', 0.18);                                             // a spark of light leaves her belly and rises
    sfx(T.star, 'magic-glitter', 0.12);                                              // it settles above her head as a small bright star
  },
  amb: [{ name: 'bed-night-crickets', gain: 0.32 }, { name: 'wind-hills', gain: 0.13 }],
});
