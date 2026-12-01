// c4_king (othrys_hall), script v2.1: "With the Sky beaten, Kronos was king of the gods. But the Cyclopes and the hundred-armed brothers
// stayed below, still bound where Ouranos had put them. His brother Hyperion and his sister Theia had bright children: the Sun, the Moon
// and the Dawn. They still light the sky today. Hesiod wrote that the first humans lived in Kronos's time: a golden race, without work or
// grief. The earth fed them on its own, and they died as if falling asleep. For humans, it was a golden age. Kronos's own children would
// remember it very differently."
// Round 2 (27 Nov): rebuilt on the v2.1 block (owner's notes: fill the frame, life everywhere, characters interact, faces on the words).
// Views: hall (wide under the banner: clouds and an eagle past the window, the beaten Sky's far scarred face in it, a laden feast table,
//   Hyperion and Theia by the window, three brothers before the dais; on "Kronos was king" a push to the throne: he taps the armrest on
//   "king", the brothers bow low with a fist to the chest, he nods down at them, Hyperion and Theia turn and bow their heads) |
//   below (cutaway: the mountain sliced open, the hall a lit room on top where the brothers feast and bang their cups; each thud sends
//   dust down cracks onto the six bound giants lying in chains far below; a Cyclops eye opens on each thud) | bound_close (one of the
//   Hundred-Handers' hands flexes against its chain, a Cyclops eye opens, looks up, closes) | parents (Hyperion's arm round Theia, her hand
//   at her chin, tags; on "Theia" she smiles up at him) | lights (through the window: the Sun rides up, the pale Moon sinks, the pink Dawn
//   spreads, tags; Hyperion points up; on "the Dawn" Theia leans on his shoulder; on "still light" they smile at each other) |
//   down (outside: tilt from the lit window on the summit, through the clouds, to the golden fields; HESIOD stone tag) | golden (a ring of
//   people dancing and laughing, a piper, a boy chasing a butterfly) | fruit (figs and apples drop into open hands, a boy gives a girl a
//   fig; + beat sleep: the man lies back in the grass, smiles, shuts his eyes; his friend lays a flower by his hand) | sunset (the fields
//   gold at dusk, people walking home with long shadows, Othrys's peak above) | irony (close: Kronos on the throne, eyes cold, the torch
//   shadow sliding over half his face).
// LORE: Hesiod's golden race never grew old (WD 113-114): nobody white-haired (hair forced dark), the sleeper is a man in his prime.
// Who bound the Cyclopes is left open (only their chains); the Hundred-Handers were bound by Ouranos (the narration says so).
// Layout: 1 word times read once, 2 the worlds as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c4k_t = null;
function c4k_T() {
  if (c4k_t) return c4k_t;
  const sh = TL.shots.find(s => s.id === 'c4_king'), w = p => wordAt(p, 1, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, sky: w('Sky beaten'), kronos: w('Kronos was king'), king: w('king of the gods'), gods: w('the gods'),
    cyc: w('the Cyclopes'), hund: w('hundred-armed brothers'), below: w('stayed below'), bound: w('still bound'), ouranos: w('where Ouranos'), put: w('put them'),
    his: w('His brother'), hyp: w('Hyperion'), sister: w('his sister'), theia: w('Theia'), bright: w('bright children'), sun: w('the Sun'), moon: w('the Moon'),
    dawn: w('the Dawn'), still: w('They still'), today: w('sky today'), hes: w('Hesiod'), humans: w('first humans'), ktime: w("Kronos's time"),
    golden: w('golden race'), without: w('without work'), grief: w('grief'), earth: w('The earth'), fed: w('fed them'), own: w('its own'),
    died: w('they died'), falling: w('falling asleep'), asleep: w('asleep'), forh: w('For humans'), gage: w('golden age'),
    kown: w("Kronos's own"), remember: w('remember'), diff: w('differently') };
  for (const n of ['hall', 'below', 'bound_close', 'parents', 'lights', 'down', 'golden', 'fruit', 'sunset', 'irony']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  T.b_sleep = view('fruit').beats.find(b => b.v === 'sleep').t;
  // hall: the tap, the bow, the nod
  T.tapUp = T.king - 0.12; T.tap = T.king + 0.06; T.bow = T.king + 0.02; T.nod = T.gods + 0.1; T.glance = T.sky + 0.5;
  // below: the feast's thuds (a cup banged on the table) and the dust they shake down
  T.thuds = [T.cyc + 0.04, T.hund + 0.3, T.below + 0.2];
  // bound_close: the hand flexes, the eye opens, looks up, closes
  T.flex1 = T.bound + 0.05; T.flex2 = T.ouranos + 0.2; T.eyeOpen = T.bound + 0.45; T.eyeUp = T.ouranos + 0.35; T.thudC = T.ouranos + 0.25; T.eyeShut = T.put + 0.05;
  // parents and lights
  T.tagH = T.v_parents + 0.12; T.tagT = T.v_parents + 0.42; T.tagEnd = T.e_parents - 0.27; T.turnT = T.theia + 0.06;
  T.point = T.bright + 0.02; T.sunUp = T.sun + 0.08; T.moonIn = T.moon + 0.06; T.dawnUp = T.dawn + 0.1; T.lean = T.dawn + 0.12; T.share = T.still + 0.1;
  T.tagS = T.sun + 0.12; T.tagSEnd = T.tagS + 1.52; T.tagM = T.moon + 0.1; T.tagMEnd = T.tagM + 1.6; T.tagD = T.tagSEnd + 0.27; T.tagDEnd = T.e_lights - 0.28;
  // down, golden, fruit, sleep, sunset
  T.card = T.v_down + 0.12; T.cardEnd = T.e_down - 0.27; T.land = T.humans + 0.1;
  T.laugh = T.golden + 0.05;
  T.drops = [T.fed + 0.02, T.fed + 0.3, T.own + 0.05]; T.give = T.earth - 0.05; T.take = T.give + 0.75;
  T.lie0 = T.died + 0.02; T.lie1 = T.lie0 + 0.8; T.shut = T.falling + 0.12; T.sigh = T.falling + 0.16; T.flower0 = T.asleep - 0.05; T.flower1 = T.flower0 + 0.5;
  T.glow = T.gage;
  // irony
  T.cold = T.kown + 0.05; T.drum = T.diff + 0.02;
  return (c4k_t = T);
}

// ---------- 2. the worlds ----------
const C4K_KS = 0.65, C4K_TS = 0.72;                                  // Kronos seated on the throne (as c4_first) / a standing Titan (Kronos = 0.9x)
const C4K_K = { x: THRONE.x, y: GROUND - THRONE.step };
const C4K_HYP = { x: 512, y: GROUND + 4 }, C4K_THEIA = { x: 604, y: GROUND };   // before the great window, turned up to its sky (left)
const C4K_BROS = [{ i: 4, x: 818, y: 884 }, { i: 1, x: 928, y: 896 }, { i: 2, x: 1030, y: 884 }];   // Iapetus, Coeus, Crius before the dais
const C4K_FEAST = [{ i: 4, x: 150, y: 902 }, { i: 1, x: 260, y: 906 }, { i: 2, x: 370, y: 902 }];   // the same brothers behind the feast table (below)
const C4K_TABLE = { x0: 96, x1: 470, top: 948 };
const C4K_HAIRS = ['#3b2a20', '#7a5a2a', '#2a1a14', '#5a3a1a'];      // the golden race: never white-haired
const c4k_rot = (p, cx, cy, a) => [cx + (p[0] - cx) * Math.cos(a) - (p[1] - cy) * Math.sin(a), cy + (p[0] - cx) * Math.sin(a) + (p[1] - cy) * Math.cos(a)];

// a Titan bowing at the waist: the legs drawn upright, the upper body rotated forward about the waist (f = facing, ang radians)
function c4k_bow(draw, x, y, s, ang, f, robe, kneel = 0) {
  const px = x, py = y - (kneel ? 120 : 182) * s;
  X.save(); X.beginPath(); X.rect(x - 400 * s, py - 2, 800 * s, 1000); X.clip(); draw(); X.restore();
  if (ang > 0.02) { circ(px, py, 62 * s); X.fillStyle = robe; X.fill(); }
  X.save(); X.translate(px, py); X.rotate(ang * f); X.translate(-px, -py); X.beginPath(); X.rect(x - 500 * s, py - 1200, 1000 * s, 1200 + 2); X.clip(); const g = draw(); X.restore();
  const a = ang * f; return { ...g, head: c4k_rot(g.head, px, py, a), hands: g.hands.map(h => c4k_rot(h, px, py, a)), mouth: c4k_rot(g.mouth, px, py, a) };
}
// Kronos on his throne, forearms on the armrests (place.js OTH_FOREARM); o: lookUp, look, tilt, mouth, brow, lift (left hand tap), dim, eyes
function c4k_kronos(t, o = {}) {
  const g = KRONOS({ t, x: C4K_K.x, y: C4K_K.y, s: C4K_KS, flip: true, pose: 'sit', crown: 'dark', L: OTH_TUCK, R: OTH_TUCK, lookUp: o.lookUp || 0, look: o.look || 0,
    tilt: o.tilt || 0, mouth: o.mouth || 'flat', brow: o.brow, eyes: o.eyes || 'half', dim: o.dim || 0, blink: o.blink });
  OTH_FOREARM(g, -1, { t, s: C4K_KS, dim: o.dim || 0, lift: o.lift || 0, fingers: o.fingers || 'still' });
  OTH_FOREARM(g, 1, { t, s: C4K_KS, dim: o.dim || 0, fingers: o.fingers || 'still' });
  return g;
}
function c4k_cup(x, y, s = 1) { P([[x - 9 * s, y - 16 * s], [x + 9 * s, y - 16 * s], [x + 5 * s, y], [x - 5 * s, y]]); X.fillStyle = '#c89a3a'; X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = '#6a4a14'; X.stroke(); line(x, y, x, y + 8 * s, 3 * s, '#8a6418'); line(x - 6 * s, y + 8 * s, x + 6 * s, y + 8 * s, 3 * s, '#8a6418'); }
function c4k_fruit(x, y, r = 8, kind = 0) {
  if (kind === 1) { ell(x, y, r * 0.85, r * 1.05); X.fillStyle = '#6a3a6a'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#3a1a3a'; X.stroke(); line(x, y - r * 1.05, x + 2, y - r * 1.5, 2.5, '#4a6a2a'); return; }   // a fig
  circ(x, y, r); X.fillStyle = '#d8442a'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#7a1a10'; X.stroke(); ell(x + r * 0.5, y - r * 1.05, r * 0.55, r * 0.25, -0.5); X.fillStyle = '#4a8a34'; X.fill();   // an apple
}
// the feast table (foreground left): bread, a bowl of fruit, two jars, cups (o.cups false when the brothers hold them)
function c4k_table(t, dk, o = {}) {
  const { x0, x1, top } = C4K_TABLE, wood = mixC('#7a5432', '#22160e', dk), dark = mixC('#4a3220', '#120c08', dk);
  for (const lx of [x0 + 26, x1 - 48]) { rr(lx, top + 12, 22, 96, 4); X.fillStyle = dark; X.fill(); }
  JAR(x0 + 58, top - 17, 0.58); JAR(x1 - 66, top - 15, 0.5);
  ell(x0 + 175, top - 10, 40, 14); X.fillStyle = '#c8b07a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#7a5a2a'; X.stroke();          // bread
  ell(x0 + 175, top - 14, 30, 8); X.fillStyle = '#dcc690'; X.fill();
  rr(x0 + 262, top - 20, 92, 20, 10); X.fillStyle = '#9a6a3a'; X.fill(); X.stroke();                                                       // the fruit bowl
  [[x0 + 276, top - 26, 0], [x0 + 300, top - 30, 1], [x0 + 322, top - 27, 0], [x0 + 342, top - 24, 1], [x0 + 310, top - 44, 0]].forEach(([fx, fy, k]) => c4k_fruit(fx, fy, 11, k));
  if (o.cups !== false) { c4k_cup(x0 + 120, top - 8, 1.3); c4k_cup(x1 - 130, top - 8, 1.3); }
  rr(x0, top, x1 - x0, 18, 6); X.fillStyle = wood; X.fill(); X.lineWidth = 4; X.strokeStyle = dark; X.stroke();
  if (dk < 0.6) { const tt = twos(t); for (let i = 0; i < 3; i++) { const u = (tt * 0.4 + i / 3) % 1; X.fillStyle = `rgba(255,255,255,${0.25 * Math.sin(u * Math.PI)})`; ell(x0 + 175 + Math.sin(u * 5 + i) * 8, top - 30 - u * 50, 6 + u * 8, 4 + u * 4); X.fill(); } }   // steam off the bread
}
// an eagle crossing (wings flap on twos): x, y centre, s size, k 0..1 flap phase source
function c4k_eagle(t, x, y, s, dir = 1, col = '#2e2a30') {
  const tt = twos(t), f = Math.sin(tt * 7) * 0.5 + 0.5, wy = lerp(-16, 12, f) * s;
  X.save(); X.translate(x, y); X.scale(dir * s, s); X.fillStyle = col;
  P([[-4, 0], [-30, wy / s - 4], [-62, wy / s * 1.4 - 2], [-36, 4], [-6, 6]]); X.fill(); P([[4, 0], [30, wy / s - 4], [62, wy / s * 1.4 - 2], [36, 4], [6, 6]]); X.fill();
  ell(0, 3, 14, 6); X.fill(); circ(14, 0, 6); X.fill(); P([[18, -2], [26, 1], [18, 3]]); X.fillStyle = '#c8962a'; X.fill(); P([[-12, 2], [-24, -2], [-24, 8]]); X.fillStyle = col; X.fill();
  X.restore();
}
// the window's sky: more drifting clouds, the eagle (hall), the Sun, the Moon and the Dawn (lights)
function c4k_window(t, o) {
  const T = c4k_T(), tt = twos(t);
  X.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 4; i++) { const cx = 120 + ((i * 210 + t * 26) % 760); ell(cx, 220 + i * 70, 70, 14); X.fill(); }   // faster high wisps: the hall is high up
  if (o.eagle) { const u = clamp((t - T.t0 - 0.2) / 3.6); if (u > 0 && u < 1) c4k_eagle(t, lerp(170, 740, u), 330 - 50 * Math.sin(u * Math.PI), 1.1, 1); }
  if (!o.lights) return;
  const dw = ease((t - T.dawnUp) / 0.8);
  if (dw > 0) {                                                                        // the Dawn: a pink glow and rosy rays spreading up from the horizon
    const g = X.createLinearGradient(0, 300, 0, 700); g.addColorStop(0, 'rgba(255,170,190,0)'); g.addColorStop(1, `rgba(255,150,170,${0.7 * dw})`); X.fillStyle = g; X.fillRect(200, 300, 500, 420);
    const s = Math.min(pop(t - T.dawnUp), 1.08); X.save(); X.globalAlpha = 0.5 * Math.min(1, s);
    for (let k = 0; k < 9; k++) { const a = -Math.PI * (0.1 + 0.8 * k / 8) + Math.sin(tt * 1.4 + k) * 0.03; P([[450, 650], [450 + Math.cos(a - 0.045) * 420 * s, 650 + Math.sin(a - 0.045) * 420 * s], [450 + Math.cos(a + 0.045) * 420 * s, 650 + Math.sin(a + 0.045) * 420 * s]]); X.fillStyle = '#ffc6d0'; X.fill(); }
    X.restore(); const gg = X.createRadialGradient(450, 640, 10, 450, 640, 220 * s); gg.addColorStop(0, 'rgba(255,200,210,.95)'); gg.addColorStop(1, 'rgba(255,170,190,0)'); X.fillStyle = gg; circ(450, 640, 220 * s); X.fill();
    if (dw > 0.3) { X.strokeStyle = `rgba(60,50,70,${dw})`; X.lineWidth = 3; for (let i = 0; i < 3; i++) { const u = ((t - T.dawnUp) * 0.22 + i * 0.3) % 1, bx = lerp(260, 660, u), by = 520 - i * 40 + Math.sin(tt * 3 + i) * 6, fl = Math.sin(tt * 11 + i) * 6;   // morning birds
      X.beginPath(); X.moveTo(bx - 10, by - fl); X.quadraticCurveTo(bx - 4, by - 5, bx, by); X.quadraticCurveTo(bx + 4, by - 5, bx + 10, by - fl); X.stroke(); } }
  }
  if (t > T.moonIn) { const [mx, my] = c4k_moonAt(t), r = 36;                        // the pale Moon sinking on the right
    const g2 = X.createRadialGradient(mx, my, r * 0.6, mx, my, r * 2.4); g2.addColorStop(0, 'rgba(230,236,255,.55)'); g2.addColorStop(1, 'rgba(230,236,255,0)'); X.fillStyle = g2; circ(mx, my, r * 2.4); X.fill();
    circ(mx, my, r * Math.min(1, pop(t - T.moonIn))); X.fillStyle = '#eef0f6'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#a8acc0'; X.stroke(); circ(mx - 11, my - 9, 6); X.fillStyle = '#d4d8e6'; X.fill(); circ(mx + 12, my + 11, 5); X.fill(); }
  if (t > T.sunUp) { const [sx, sy] = c4k_sunAt(t), r = 48;                          // the Sun riding up in a blaze
    const g3 = X.createRadialGradient(sx, sy, r * 0.5, sx, sy, r * 3.2); g3.addColorStop(0, 'rgba(255,240,170,.9)'); g3.addColorStop(1, 'rgba(255,230,150,0)'); X.fillStyle = g3; circ(sx, sy, r * 3.2); X.fill();
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + tt * 0.5, L2 = r * (1.6 + 0.14 * Math.sin(tt * 6 + k)); line(sx + Math.cos(a) * r * 1.22, sy + Math.sin(a) * r * 1.22, sx + Math.cos(a) * L2, sy + Math.sin(a) * L2, 7, '#ffd860'); }
    circ(sx, sy, r); X.fillStyle = '#ffe070'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#e0a020'; X.stroke(); }
}
function c4k_sunAt(t) { const T = c4k_T(), u = spring(t - T.sunUp), d = Math.max(0, t - T.sunUp); return [lerp(330, 360, Math.min(u, 1)) + d * 10, lerp(720, 330, Math.min(u, 1.05)) - d * 12]; }
function c4k_moonAt(t) { const T = c4k_T(), d = Math.max(0, t - T.moonIn); return [585 + d * 9, 230 + d * 52]; }
function c4k_sunlight(t) { const T = c4k_T(); return ease((t - T.sunUp) / 0.6); }

// Hyperion and Theia at the window. mode: 'court' (they turn to the throne and bow their heads on "king"), 'window' (his arm round her,
// her hand at her chin, then she smiles up at him), 'lights' (he points up, she leans on his shoulder, they share a smile)
function c4k_pair(t, mode, dk = 0) {
  const T = c4k_T(), tt = twos(t), lit = mode === 'lights' ? c4k_sunlight(t) : 0, glow = lit > 0 ? `rgba(255,226,150,${0.32 * lit})` : null;
  const th = C4K_THEIA, hy = C4K_HYP, s = C4K_TS;
  if (mode === 'court') {
    const turn = t > T.kronos + 0.1, bowU = ease((t - T.bow - 0.1) / 0.4) * (1 - ease((t - T.nod - 0.2) / 0.5));
    const a = TITAN(5, { t, x: th.x, y: th.y, s, flip: !turn, lookUp: turn ? -0.2 : 0.55, L: 'rest', R: turn ? 'rest' : 'chin', mouth: 'flat', tilt: 0.25 * bowU, dim: dk });
    const b = TITAN(3, { t, x: hy.x, y: hy.y, s, flip: !turn, lookUp: turn ? -0.2 : 0.5, L: 'rest', R: turn ? [0.1, 0.5] : 'rest', mouth: 'flat', tilt: 0.3 * bowU, dim: dk });
    return [b, a];
  }
  // his arm round her: his right arm (towards her) goes behind her back, his hand shows on her far shoulder (drawn after her); his left
  // arm (towards the window) is free to point up at the sky
  const lean = mode === 'lights' ? ease((t - T.lean) / 0.45) : 0, share = mode === 'lights' ? ease((t - T.share) / 0.4) : 0;
  const turnT = mode === 'window' ? ease((t - T.turnT) / 0.35) : 1;
  const thx = th.x - 10 * lean;
  const b = TITAN(3, { t, x: hy.x, y: hy.y, s, flip: true, lookUp: mode === 'window' ? 0.5 : lerp(0.65, -0.1, share), look: 0,
    R: [0.62, 0.32], L: mode === 'lights' ? poseAt(t, [[0, [0.1, 0.95]], [T.point, [0.8, -0.78]], [T.share, [0.25, 0.75]]], 0.4) : [0.1, 0.95], mouth: 'smile', glow, dim: dk });
  const chin = mode === 'window' || (mode === 'lights' && lean < 0.5);
  const a = TITAN(5, { t, x: thx, y: th.y, s, flip: true, lookUp: mode === 'window' ? lerp(0.6, 0.15, turnT) : lerp(0.6, 0.1, share), look: 0,
    L: 'rest', R: chin ? 'chin' : [0.3, 0.55], mouth: (mode === 'window' && turnT < 0.5) ? 'flat' : 'smile', tilt: 0.24 * lean + (mode === 'window' ? 0.12 * turnT : 0) + (mode === 'lights' ? 0.1 * share : 0), glow, dim: dk });
  const hand = [thx + 54 * s, th.y - 290 * s + 10 * s]; circ(hand[0], hand[1], 17 * s); const sk = mixHex('#e0b48c', '#0b0b14', dk); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();   // his hand on her far shoulder
  return [b, a];
}
// the three brothers. mode 'court': bowing low on "king", a fist to the chest; 'feast': behind the table, cups, banging them on the thuds
function c4k_bros(t, mode, dk = 0) {
  const T = c4k_T(), s = C4K_TS, out = [];
  if (mode === 'court') {
    C4K_BROS.forEach((b, k) => {
      const bowU = ease((t - T.bow - k * 0.07) / 0.45), glance = k === 2 ? ease((t - T.glance) / 0.3) * (1 - ease((t - T.glance - 0.9) / 0.3)) : 0;
      const robe = mixHex(TITANS[b.i].robe, '#0b0b14', dk);
      const kn = t > T.bow + 0.1 + k * 0.07, drop = kn ? 0 : 10 * Math.sin(clamp((t - T.bow - k * 0.07) / 0.1) * Math.PI / 2);   // down onto one knee
      out.push(c4k_bow(() => TITAN(b.i, { t, x: b.x, y: b.y + drop, s, flip: glance > 0.5, pose: kn ? 'kneel' : 'stand', look: glance > 0.5 ? 0.6 : 0, lookUp: -0.6 * bowU, L: poseAt(t, [[0, 'rest'], [T.bow - 0.05, 'fist']], 0.35), R: kn ? [0.35, 0.75] : 'rest',
        tilt: 0.4 * bowU, mouth: 'flat', eyes: bowU > 0.6 ? 'half' : 'open', dim: dk }), b.x, b.y, s, 0.32 * bowU, 1, robe, kn));
    });
    return out;
  }
  C4K_FEAST.forEach((b, k) => {
    const th = T.thuds[k], bang = t > th - 0.3 && t < th + 0.35 ? (t < th ? ease((t - th + 0.3) / 0.3) : 1 - ease((t - th) / 0.35)) : 0;
    const up = Math.sin(twos(t) * 2.2 + k * 2) * 0.5 + 0.5;
    const R = bang > 0 ? [lerp(0.5, 0.62, bang), lerp(-0.5, 0.55, bang)] : [0.5, lerp(-0.35, -0.6, up)];
    const g = TITAN(b.i, { t, x: b.x, y: b.y, s, flip: k === 2, L: k === 1 ? 'cheer' : 'rest', R, mouth: bang > 0.3 || k === 1 ? 'O' : 'smile', lookUp: 0.1, dim: dk });
    c4k_cup(g.hands[1][0], g.hands[1][1] - 12, 1.5); out.push(g);
  });
  return out;
}
// the whole hall at t. o: mode ('court'|'feast'|'window'|'lights'|'irony'), dark, face (the Sky's far face in the window), table
function c4k_hall(t, o = {}) {
  const T = c4k_T(), dk = o.dark || 0, mode = o.mode || 'court', out = {};
  const tapG = mode === 'court' ? Math.max(0, 1 - Math.abs(t - T.tap - 0.12) / 0.35) : 0;
  PLACES.othrys_hall(t, { dark: dk, glint: tapG, windowFace: o.face, windowSky: tt => c4k_window(tt, { eagle: mode === 'court', lights: mode === 'lights' }),
    back: () => {
      if (mode === 'lights') { const a = c4k_sunlight(t); if (a > 0) { X.save(); X.globalAlpha = 0.2 * a; P([[260, 220], [660, 220], [1200, GROUND + 140], [380, GROUND + 140]]); X.fillStyle = '#ffe6a0'; X.fill(); X.restore(); } }
    },
    cast: () => {
      if (mode !== 'irony') out.pair = c4k_pair(t, mode === 'feast' ? 'court' : mode, dk * 0.6);
      if (mode === 'court' || mode === 'feast') out.bros = c4k_bros(t, mode, dk * 0.6);
      out.k = c4k_kronos(t, { ...(o.k || {}), dim: (o.k && o.k.dim) || dk * 0.4 });
    },
    front: () => { if (o.table !== false) c4k_table(t, dk, { cups: mode !== 'feast' });
      if (o.shadow != null) { const x = o.shadow; const g = X.createLinearGradient(x - 26, 0, x + 26, 0); g.addColorStop(0, 'rgba(10,8,16,0)'); g.addColorStop(1, `rgba(10,8,16,${o.shadowA || 0.5})`); X.fillStyle = g; X.fillRect(x - 26, 200, 2000, 900); }   // the torch's shadow sliding over him
      if (o.front) o.front(); } });
  return out;
}
// Kronos's acting in the hall view: proud, chin up; taps the armrest on "king"; looks down at the bowing brothers and nods on "gods"
function c4k_kCourt(t) {
  const T = c4k_T(), tap = t < T.tapUp ? 0 : t < T.tap ? ease((t - T.tapUp) / (T.tap - T.tapUp)) : 1 - ease((t - T.tap) / 0.08);
  const down = ease((t - T.bow) / 0.4), nod = t > T.nod && t < T.nod + 0.55 ? Math.sin((t - T.nod) / 0.55 * Math.PI) : 0;
  return { lift: tap, tilt: -0.08 + 0.05 * down + 0.16 * nod, lookUp: -0.55 * down, mouth: down > 0.5 ? 'smile' : 'flat', brow: 0.3 };
}

// ---- below: the mountain cut open; the hall a lit room on its summit, the six bound giants far down in the dark ----
const C4K_BOX = { x: 640, y: 20, w: 640, k: 640 / 1920 };               // the hall drawn small (hall world y 60..960 shows: screen y 40..340)
const C4K_CRACKS = [[700, 342, 500, 604], [960, 342, 945, 610], [1220, 342, 1395, 604]];
const C4K_BOUND = [                                                        // back row: the Hundred-Handers slumped against the rock, arms pinned; front row: the Cyclopes lying, head left
  { kind: 'h', i: 0, x: 250, floor: 972, s: 0.6, f: 1 }, { kind: 'h', i: 1, x: 1000, floor: 972, s: 0.6, f: -1 }, { kind: 'h', i: 2, x: 1690, floor: 972, s: 0.6, f: -1 },
  { kind: 'c', i: 0, hx: 420, floor: 1070, s: 0.58 }, { kind: 'c', i: 1, hx: 870, floor: 1070, s: 0.58 }, { kind: 'c', i: 2, hx: 1320, floor: 1070, s: 0.58 }];
function c4k_mountain(t, tt) {
  skyGrad('#6a98d8', '#b8d0ec', '#e8dcc0', -200, 500);
  X.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 6; i++) { const cx = ((i * 420 + t * 22) % 2800) - 400; ell(cx, 90 + (i % 3) * 70, 140, 24); X.fill(); }
  c4k_eagle(t, 300 + ((t - 340) * 60) % 500, 150, 0.9, 1);
  // the mountain's cut face: layered rock under the hall
  P([[-400, 1400], [-400, 640], [200, 470], [560, 350], [1360, 350], [1720, 470], [2340, 640], [2340, 1400]]); X.fillStyle = '#6a6070'; X.fill();
  P([[560, 350], [600, 330], [1320, 330], [1360, 350], [1300, 372], [620, 372]]); X.fillStyle = '#e8eaf0'; X.fill();   // snow on the summit round the hall's foot
  X.strokeStyle = 'rgba(40,34,44,.45)'; X.lineWidth = 5; for (let r = 0; r < 5; r++) { X.beginPath(); for (let x = -400; x <= 2340; x += 80) X.lineTo(x, 430 + r * 40 + Math.sin(x * 0.006 + r) * 12); X.stroke(); }   // strata
  for (let i = 0; i < 22; i++) { const x = rnd(i * 3.7) * 2600 - 300, y = 400 + rnd(i * 5.1) * 180; ell(x, y, 18 + 16 * rnd(i), 10 + 8 * rnd(i * 2)); X.fillStyle = 'rgba(90,82,94,.9)'; X.fill(); }
  // the hall's roof over its room
  P([[612, 40], [960, -40], [1308, 40]]); X.fillStyle = '#4a4652'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#2a2630'; X.stroke();
  // the cavern far below
  X.save(); P([[60, 1200], [40, 760], [180, 640], [420, 612], [700, 626], [960, 600], [1240, 618], [1520, 606], [1760, 640], [1880, 760], [1880, 1200]]); X.fillStyle = '#1c1714'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#2e2620'; X.stroke(); X.clip();
  const g = X.createRadialGradient(960, 1000, 50, 960, 1000, 1000); g.addColorStop(0, 'rgba(120,70,40,.55)'); g.addColorStop(1, 'rgba(30,20,16,0)'); X.fillStyle = g; X.fillRect(0, 600, 1920, 600);
  X.lineWidth = 5; for (let i = 0; i < 7; i++) { const x = 120 + i * 260 + rnd(i) * 80, p = 0.4 + 0.6 * Math.abs(Math.sin(tt * 0.9 + i)); X.strokeStyle = `rgba(255,150,70,${0.45 * p})`; X.beginPath(); X.moveTo(x, 650); X.lineTo(x + 30, 700); X.lineTo(x + 10, 760); X.lineTo(x + 50, 820); X.stroke(); }
  rr(0, 972, 1920, 10, 0); X.fillStyle = 'rgba(60,48,40,.6)'; X.fill();                                   // the back ledge the Hundred-Handers lie on
  rr(0, 1070, 1920, 200, 0); X.fillStyle = '#2c241e'; X.fill();
  X.restore();
}
// one bound giant lying on his back, head left, chained across chest and shins to pegs in the rock; o: { open 0..1, up 0..1 } (Cyclops eye)
function c4k_slumped(t, b) {                                              // a Hundred-Hander sitting slumped against the rock, his fan of arms chained to it
  const s = b.s, sp = 0.5, n = 12, seed = 70 + b.i, tt = twos(t), f = b.f;
  const g = HUNDRED(b.i, { t, x: b.x, y: b.floor, s, pose: 'sit', flip: f < 0, spread: sp, arms: n, heads: 6, tilt: 0.32, eyes: 'half', mouth: 'frown', dim: 0.3, L: [0.4, 0.75], R: [0.4, 0.75] });
  const shY = b.floor - 290 * s + 40 * s, hx = b.x;
  for (let i = 0; i < n; i++) { const k = i % 2 ? 1 : -1, j = Math.floor(i / 2) / Math.max(1, n / 2 - 1); if (j < 0.3) continue;   // the outer arms are chained to rings in the rock
    const a = -Math.PI / 2 + k * (0.35 + j * (0.5 + 1.6 * sp)) + Math.sin(tt * 1.6 + i) * 0.05, L = (190 + 40 * rnd(i + seed)) * s, ax = hx + k * 50 * s, ay = shY + 30 * s;
    const ex = ax + Math.cos(a + k * 0.25) * L, ey = ay + Math.sin(a + k * 0.25) * L, rx = ex + Math.cos(a) * 34, ry = ey + Math.sin(a) * 34;
    CHAIN(ex, ey, rx, ry, 0.45); circ(rx, ry, 7); X.lineWidth = 4; X.strokeStyle = '#5a5a62'; X.stroke(); }
  return g;
}
function c4k_lying(t, b, o = {}) {
  if (b.kind === 'h') return c4k_slumped(t, b);
  const s = b.s, L = 420 * s * 0.96, fx = b.hx + L, fy = b.floor - 66 * s - 4, a = -Math.PI / 2;
  X.save(); X.translate(fx, fy); X.rotate(a); X.translate(-fx, -fy);
  const opt = { t, x: fx, y: fy, s, L: [0.1, 0.95], R: [0.1, 0.95], dim: 0.32 + (o.dim || 0) };
  let g;
  if (b.kind === 'c') g = CYCLOPS(b.i, { ...opt, blink: false, eyes: (o.open || 0) > 0.4 ? 'open' : 'closed', look: o.up || 0 });
  else g = HUNDRED(b.i, { ...opt, spread: 0.12 + 0.05 * Math.sin(twos(t) * 1.3 + b.i), heads: 6, arms: 10 });
  X.restore();
  const P2 = p => c4k_rot(p, fx, fy, a);
  const top = fy - 76 * s, bot = b.floor + 4;
  for (const cx of [b.hx + L * 0.3, b.hx + L * 0.8]) { CHAIN(cx, top, cx, bot, 0.6); for (const y of [top, bot]) { rr(cx - 9, y - 6, 18, 12, 4); X.fillStyle = '#4a4a52'; X.fill(); } }
  return { head: P2(g.head), R: g.R, hands: g.hands.map(P2) };
}
// dust shaken down a crack by a thud at th: a trickle and a puff on what lies below
function c4k_dust(t, cx, cy0, cy1, th) {
  const d = t - th; if (d < 0 || d > 1.6) return; const tt = twos(t);
  for (let i = 0; i < 18; i++) { const u = d * 1.5 - i * 0.05; if (u < 0 || u > 1.2) continue; const y = lerp(cy0, cy1, Math.min(1, u * u)), x = cx + (rnd(i * 3 + cx) - 0.5) * 22 + Math.sin(tt * 4 + i) * 2;
    circ(x, y, 2.6 + rnd(i) * 2.6); X.fillStyle = `rgba(214,196,170,${0.9 * (1 - clamp((u - 0.9) / 0.3))})`; X.fill(); }
  const p = clamp((d - 0.42) / 1.0); if (p > 0 && p < 1) { ell(cx, cy1 - 6, 30 + 44 * p, 10 + 14 * p); X.fillStyle = `rgba(200,182,156,${0.5 * (1 - p)})`; X.fill(); }
}
function c4k_below(t) {
  const T = c4k_T(), tt = twos(t), B = C4K_BOX;
  c4k_mountain(t, tt);
  // the hall, small, on top (a lit room): the brothers feast at the table, Kronos on his throne
  X.save(); X.beginPath(); X.rect(B.x, B.y + 60 * B.k, B.w, 900 * B.k); X.clip(); X.translate(B.x, B.y); X.scale(B.k, B.k);
  c4k_hall(t, { mode: 'feast', k: { tilt: -0.06, mouth: 'smile', lookUp: -0.1 } });
  X.restore();
  rr(B.x, B.y + 60 * B.k, B.w, 900 * B.k, 4); X.lineWidth = 8; X.strokeStyle = '#3a3440'; X.stroke();
  // cracks in the rock from the hall's floor to the cavern; each thud puffs dust out of them
  X.strokeStyle = '#2a2430'; X.lineWidth = 5; for (const [x0, y0, x1, y1] of C4K_CRACKS) { X.beginPath(); X.moveTo(x0, y0); for (let k = 1; k <= 6; k++) X.lineTo(lerp(x0, x1, k / 6) + (k % 2 ? 12 : -10) * (k < 6 ? 1 : 0), lerp(y0, y1, k / 6)); X.stroke(); }
  for (const th of T.thuds) { const d = t - th; if (d > 0 && d < 0.35) { X.save(); X.globalAlpha = 0.6 * (1 - d / 0.35); for (const [x0, y0] of C4K_CRACKS) { ell(x0, y0 + 4, 40 + 60 * d, 8 + 10 * d); X.fillStyle = '#d8c8a8'; X.fill(); } X.restore(); } }
  // the six bound brothers (back row first); the Cyclops under each crack opens his eye when its dust lands on him
  const out = [];
  C4K_BOUND.forEach((b, k) => {
    let open = 0, up = 0;
    if (b.kind === 'c') { const th = T.thuds[b.i], d = t - th - 0.6; open = d > 0 && d < 1.3 ? 1 : 0; up = open; }
    out.push(c4k_lying(t, b, { open, up }));
  });
  T.thuds.forEach((th, k) => { const [, , x1, y1] = C4K_CRACKS[k]; c4k_dust(t, x1, y1, 1000, th + 0.08); });
  // on "Cyclopes" / "hundred-armed brothers" a warm glow picks each row out of the dark
  const gc = Math.max(0, 1 - Math.abs(t - T.cyc - 0.4) / 0.8), gh = Math.max(0, 1 - Math.abs(t - T.hund - 0.4) / 0.8);
  X.save(); X.globalCompositeOperation = 'lighter';
  for (const [a, y, h] of [[gc, 1030, 70], [gh, 920, 110]]) if (a > 0) { X.save(); X.translate(960, y); X.scale(1, h / 800); const g = X.createRadialGradient(0, 0, 40, 0, 0, 800); g.addColorStop(0, `rgba(255,170,90,${0.26 * a})`); g.addColorStop(1, 'rgba(255,170,90,0)'); X.fillStyle = g; X.fillRect(-900, -800, 1800, 1600); X.restore(); }
  X.restore();
  return out;
}

// ---- bound_close: one of the hundred bound hands, a Cyclops eye beside it ----
function c4k_chainPath(pts, w = 1) {                                      // links along a polyline, alternating edge-on and flat
  let k = 0;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / (34 * w))), a = Math.atan2(y1 - y0, x1 - x0);
    for (let j = 0; j < n; j++, k++) { const x = lerp(x0, x1, (j + 0.5) / n), y = lerp(y0, y1, (j + 0.5) / n);
      ell(x, y, 22 * w, k % 2 ? 5 * w : 12 * w, a); X.lineWidth = 7 * w; X.strokeStyle = '#2a2a30'; X.stroke(); X.lineWidth = 4 * w; X.strokeStyle = '#6e6e78'; X.stroke(); } }
}
function c4k_bigHand(t, x, y, R, curl, skin) {
  const ol = shade(skin, 0.5);
  const fingers = [-2.55, -2.2, -1.85, -1.5].map((a, i) => { const L1 = R * (0.8 + (i === 1 || i === 2 ? 0.12 : 0)), L2 = R * 0.62, b = a - curl * 1.7;
    const p0 = [x + Math.cos(a) * R * 0.78, y + Math.sin(a) * R * 0.78], p1 = [p0[0] + Math.cos(a) * L1, p0[1] + Math.sin(a) * L1], p2 = [p1[0] + Math.cos(b) * L2, p1[1] + Math.sin(b) * L2]; return [p0, p1, p2]; });
  for (const [p0, p1, p2] of fingers) { line(p0[0], p0[1], p1[0], p1[1], R * 0.42 + 8, ol); line(p1[0], p1[1], p2[0], p2[1], R * 0.38 + 8, ol); }
  const ta = -0.55 - curl * 0.6, tp = [x + R * 0.55, y - R * 0.55], tq = [tp[0] + Math.cos(ta) * R * 0.75, tp[1] + Math.sin(ta) * R * 0.75];   // the thumb
  line(tp[0], tp[1], tq[0], tq[1], R * 0.44 + 8, ol);
  circ(x, y, R); X.fillStyle = skin; X.fill(); X.lineWidth = 8; X.strokeStyle = ol; X.stroke();
  line(tp[0], tp[1], tq[0], tq[1], R * 0.44, skin);
  for (const [p0, p1, p2] of fingers) { line(p0[0], p0[1], p1[0], p1[1], R * 0.42, skin); line(p1[0], p1[1], p2[0], p2[1], R * 0.38, skin); line(p1[0] - 4, p1[1], p1[0] + 4, p1[1] + 2, 3, ol); }
  X.strokeStyle = shade(skin, 0.72); X.lineWidth = 5; X.beginPath(); X.arc(x - R * 0.1, y + R * 0.05, R * 0.55, -2.6, -1.2); X.stroke();   // a crease in the palm
}
// the Cyclops's head, cheek on the ground (left of the frame): one round eye that opens (open 0..1) and looks up (up 0..1)
function c4k_cycHead(t, x, y, R, open, up) {
  const a = -0.32, skin = '#cfa584', ol = shade(skin, 0.5);
  X.save(); X.translate(x, y); X.rotate(a);
  P([[-R * 0.92, R * 0.25], [-R * 0.72, R * 1.3], [0, R * 1.62], [R * 0.72, R * 1.3], [R * 0.92, R * 0.25], [R * 0.45, R * 0.52], [-R * 0.45, R * 0.52]]); X.fillStyle = '#a8442a'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#5a2010'; X.stroke();   // the red beard
  circ(0, 0, R); X.fillStyle = skin; X.fill(); X.lineWidth = 9; X.strokeStyle = ol; X.stroke();
  ell(-R * 0.98, 0, R * 0.12, R * 0.2); X.fillStyle = shade(skin, 0.9); X.fill(); X.stroke();          // an ear
  ell(0, R * 0.3, R * 0.12, R * 0.09); X.fillStyle = shade(skin, 0.85); X.fill();                      // the nose
  const ex = 0, ey = -R * 0.12, ew = R * 0.38, eh = R * 0.32;
  ell(ex, ey, ew, eh); X.fillStyle = '#fbf6e8'; X.fill();
  X.save(); ell(ex, ey, ew, eh); X.clip();
  const px = ex + R * 0.04 + up * R * 0.02, py = ey + R * 0.04 - up * R * 0.17;                         // the pupil rolls up toward the thud
  circ(px, py, R * 0.15); X.fillStyle = DARK; X.fill(); circ(px + R * 0.05, py - R * 0.05, R * 0.045); X.fillStyle = '#fff'; X.fill();
  const lid = 1 - open; if (lid > 0.001) { rr(ex - ew - 10, ey - eh - 10, 2 * ew + 20, 10 + 2 * eh * lid, 0); X.fillStyle = shade(skin, 0.92); X.fill(); }
  X.restore();
  ell(ex, ey, ew, eh); X.lineWidth = 9; X.strokeStyle = DARK; X.stroke();
  if (lid > 0.001) { const ly = ey - eh + 2 * eh * lid; X.save(); ell(ex, ey, ew + 6, eh + 6); X.clip(); line(ex - ew - 6, ly, ex + ew + 6, ly, 8, ol); X.restore();
    if (lid > 0.95) for (let k = -2; k <= 2; k++) line(ex + k * ew * 0.38, ey + eh * 0.95, ex + k * ew * 0.45, ey + eh * 1.22, 5, ol); }   // lashes when shut
  const bl = R * 0.08 * up; line(-ew * 1.15, ey - eh - R * 0.12 - bl, ew * 1.15, ey - eh - R * 0.08 - bl * 1.4, 14, '#7a4022');   // the brow lifts as he looks up
  X.restore();
}
function c4k_boundClose(t) {
  const T = c4k_T(), tt = twos(t);
  X.fillStyle = '#16120f'; X.fillRect(-300, -300, 2600, 1700);
  const g = X.createRadialGradient(1100, 520, 60, 1100, 520, 1100); g.addColorStop(0, 'rgba(110,64,36,.5)'); g.addColorStop(1, 'rgba(20,14,10,0)'); X.fillStyle = g; X.fillRect(-300, -300, 2600, 1700);
  X.lineWidth = 7; for (let i = 0; i < 5; i++) { const x = 120 + i * 420 + rnd(i * 5) * 120, p = 0.4 + 0.6 * Math.abs(Math.sin(tt * 0.8 + i)); X.strokeStyle = `rgba(255,140,60,${0.35 * p})`; X.beginPath(); X.moveTo(x, -40); X.lineTo(x + 40, 140); X.lineTo(x + 6, 260); X.lineTo(x + 60, 380); X.stroke(); }
  // more bound hands in the dark behind (a hundred of them)
  for (let i = 0; i < 6; i++) { const x = 880 + i * 190 + rnd(i) * 40, y = 180 + (i % 2) * 120; X.save(); X.globalAlpha = 0.35; c4k_bigHand(t, x, y, 46, 0.6 + 0.3 * Math.sin(tt * 1.2 + i), '#5a5048'); X.restore();
    X.save(); X.globalAlpha = 0.3; c4k_chainPath([[x + 30, y + 50], [x + 90, y + 160]], 0.6); X.restore(); }
  // the chain: from a ring in the rock (top right) to the cuff; a flex pulls it taut
  const f1 = t > T.flex1 && t < T.flex1 + 0.8 ? Math.sin((t - T.flex1) / 0.8 * Math.PI) : 0, f2 = t > T.flex2 && t < T.flex2 + 0.9 ? Math.sin((t - T.flex2) / 0.9 * Math.PI) : 0;
  const flex = Math.max(f1, f2), jerk = flex > 0.6 ? Math.sin(t * 80) * 3 : 0;
  const hx = 1230 + 14 * flex, hy = 560 + 16 * flex + jerk, R = 150, skin = '#9a8a78';
  const cuff = [hx + R * 0.55, hy + R * 1.0], ring = [1720, 150], sag = lerp(160, 10, flex);
  const mid = [(cuff[0] + ring[0]) / 2 + 30, (cuff[1] + ring[1]) / 2 + sag];
  line(hx + R * 0.3, hy + R * 0.6, hx + R * 2.4, hy + R * 3.2, R * 1.45 + 10, shade(skin, 0.5)); line(hx + R * 0.3, hy + R * 0.6, hx + R * 2.4, hy + R * 3.2, R * 1.45, skin);   // the forearm, off the frame's bottom right
  c4k_bigHand(t, hx, hy, R, 0.25 + 0.7 * flex, skin);
  X.save(); X.translate(cuff[0], cuff[1]); X.rotate(-0.86); rr(-R * 0.95, -32, R * 1.9, 64, 12); X.fillStyle = '#3a3a42'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#18181e'; X.stroke(); for (let k = -2; k <= 2; k++) { circ(k * R * 0.36, 0, 7); X.fillStyle = '#8a8a96'; X.fill(); } X.restore();
  c4k_chainPath([[cuff[0] + 40, cuff[1] - 50], mid, ring]);
  circ(ring[0], ring[1], 30); X.lineWidth = 14; X.strokeStyle = '#4a4a52'; X.stroke(); rr(ring[0] - 26, ring[1] - 70, 52, 42, 8); X.fillStyle = '#3a3a42'; X.fill();
  // the Cyclops beside it: the eye opens, looks up at the thud above, closes again
  const open = t < T.eyeOpen ? 0 : t < T.eyeShut ? ease((t - T.eyeOpen) / 0.3) : 1 - ease((t - T.eyeShut) / 0.35), up = ease((t - T.eyeUp) / 0.3) * (t < T.eyeShut ? 1 : 1 - ease((t - T.eyeShut) / 0.3));
  c4k_cycHead(t, 470, 700, 300, open, up);
  CHAIN(80, 1010, 820, 1000, 1.6); CHAIN(820, 1000, 900, 1140, 1.6);                                                           // a chain across his neck
  c4k_dust(t, 860, -40, 760, T.thudC);                                                       // dust from the thud above
  for (let i = 0; i < 18; i++) { const x = (rnd(i * 7) * 1900 + Math.sin(tt * 0.7 + i) * 20), y = ((rnd(i * 3) * 1100 + tt * (14 + 10 * rnd(i))) % 1100); circ(x, y, 2 + 2 * rnd(i * 5)); X.fillStyle = 'rgba(210,190,160,.35)'; X.fill(); }
}

// ---- outside: the golden fields far below the summit (the golden race; HUMAN(i) with dark hair always) ----
const C4K_HS = 0.25;                                                     // a grown human (0.35x a Titan)
const C4K_KIDS = 0.16;
function c4k_hum(i, o) { const hair = C4K_HAIRS[i % 4]; return HUMAN(i, { hair, hairLong: o.woman ? hair : undefined, ...o, woman: undefined }); }
const C4K_RING = { x: 556, y: 996, rx: 150, ry: 30, ids: [0, 1, 3, 4, 6, 8] };
function c4k_ring(t, laugh = 1) {                                        // six people dancing in a ring, hands up, laughing
  const R = C4K_RING, tt = twos(t), list = R.ids.map((id, i) => { const a = i / R.ids.length * Math.PI * 2 + t * 0.85; return { id, i, a, x: R.x + Math.cos(a) * R.rx, y: R.y + Math.sin(a) * R.ry }; });
  list.sort((p, q) => p.y - q.y);
  for (const p of list) { const hop = Math.abs(Math.sin(tt * 5 + p.i * 1.3)) * 6, sc = C4K_HS * (0.94 + 0.12 * (p.y - R.y + R.ry) / (2 * R.ry));
    c4k_hum(p.id, { t, x: p.x, y: p.y - hop, s: sc, flip: Math.sin(p.a) > 0, walk: 2.2, L: 'cheer', R: 'up', woman: p.i % 2 === 1,
      mouth: laugh && Math.floor(tt * 3 + p.i) % 3 !== 0 ? 'O' : 'smile', eyes: laugh && Math.floor(tt * 3 + p.i) % 3 !== 0 ? 'closed' : 'open', blink: false }); }
}
function c4k_piper(t, x, y) {                                            // a man sitting in the grass playing a pipe (leisure, not work)
  const g = c4k_sitter(t, 5, { x, y, f: 1, lie: 0, L: [0.55, -0.15], R: [0.75, -0.2], mouth: 'flat' });
  const m = [g.head[0] + 12 * C4K_HS, g.head[1] + 28 * C4K_HS]; line(m[0], m[1], m[0] + 46, m[1] + 16, 6, '#8a6a3a'); for (let k = 0; k < 3; k++) circ(m[0] + 18 + k * 9, m[1] + 6 + k * 3, 1.6);
  const tt = twos(t); for (let k = 0; k < 2; k++) { const u = (tt * 0.5 + k / 2) % 1, nx = m[0] + 52 + u * 40, ny = m[1] - 8 - u * 60;   // little notes drifting up from the pipe
    X.save(); X.globalAlpha = Math.sin(u * Math.PI); ell(nx, ny, 5, 4, -0.4); X.fillStyle = '#3a3040'; X.fill(); line(nx + 4, ny - 1, nx + 4, ny - 18, 2.5, '#3a3040'); line(nx + 4, ny - 18, nx + 10, ny - 13, 2.5, '#3a3040'); X.restore(); }
  return g;
}
function c4k_runner(t, x0, x1, y) {                                      // a boy chasing a butterfly
  const u = ((t - 300) * 0.11) % 1, x = lerp(x0, x1, Math.sin(u * Math.PI * 2) * 0.5 + 0.5), dir = Math.cos(u * Math.PI * 2) > 0;
  c4k_hum(9, { t, x, y, s: C4K_KIDS, headK: 1.25, flip: !dir, walk: 3.2, L: 'reach', R: 'rest', mouth: 'smile' });
  const tt = twos(t), bx = x + (dir ? 1 : -1) * 44, by = y - 92 + Math.sin(tt * 4) * 10, fl = Math.abs(Math.sin(tt * 14)); ell(bx - 5, by, 6 * fl + 1, 4); X.fillStyle = '#f6e080'; X.fill(); ell(bx + 5, by, 6 * fl + 1, 4); X.fill();
}
function c4k_far(t) {                                                    // far people in the middle fields
  const s = 0.1;
  for (let i = 0; i < 3; i++) c4k_hum(15 + i, { t, x: 1300 + ((t * 12) % 300) + i * 30, y: 832 + i * 3, s, walk: 1.6, L: i ? 'hold' : 'rest', R: 'rest', mouth: 'smile' });
  c4k_hum(18, { t, x: 790, y: 818, s, flip: false, L: 'wave', R: 'rest', mouth: 'smile' }); c4k_hum(19, { t, x: 848, y: 820, s, flip: true, L: 'rest', R: 'cheer', mouth: 'O', woman: true });
}
function c4k_grassTufts(x0, x1, y, seed, h = 22) {
  X.strokeStyle = '#6f9a40'; X.lineWidth = 3; X.beginPath(); for (let i = 0; i < 26; i++) { const x = lerp(x0, x1, rnd(i * 3.3 + seed)), hh = h * (0.6 + 0.6 * rnd(i + seed)); X.moveTo(x, y); X.lineTo(x + (rnd(i * 7 + seed) - 0.5) * 10, y - hh); } X.stroke();
}
function c4k_tunic(i) { return ['#c8a040', '#e8d8a8', '#a07a3a', '#d8c070', '#b8a060'][i % 5]; }
// someone sitting in the grass, legs out in front, leaning back by lie 0..1 (1 = lying on the back); f = +1 faces right
function c4k_sitter(t, id, o) {
  const s = C4K_HS, f = o.f, lie = o.lie || 0, x = o.x, yG = o.y, base = { t, s, flip: f < 0, blink: o.blink, eyes: o.eyes, mouth: o.mouth, L: o.L || 'rest', R: o.R || 'rest', ...(o.extra || {}) };
  const bend = lerp(34, 8, lie) * s, kx = x + f * 78 * s, ky = yG - 16 * s - bend, fx = x + f * 160 * s, fy = yG - 8 * s;
  for (const k of [-1, 1]) { line(x, yG - 12 * s + k * 6 * s, kx, ky + k * 6 * s, 30 * s, '#3a3a48'); line(kx, ky + k * 6 * s, fx, fy + k * 4 * s, 27 * s, '#3a3a48'); ell(fx + f * 10 * s, fy + k * 4 * s, 22 * s, 10 * s); X.fillStyle = '#2a2a30'; X.fill(); }
  const py = yG - lerp(14, 44, lie) * s, a = -f * lie * 1.42;
  X.save(); X.translate(x, py); X.rotate(a); X.translate(-x, -py); X.beginPath(); X.rect(x - 600 * s, py - 800 * s, 1200 * s, 800 * s + 6 * s); X.clip();
  const g = c4k_hum(id, { ...base, x, y: py + 150 * s }); X.restore();
  P([[x - 50 * s, yG - 48 * s], [x + f * 70 * s, ky - 20 * s], [x + f * 90 * s, ky + 10 * s], [x - 40 * s, yG - 4 * s]]); X.fillStyle = c4k_tunic(id); X.fill();
  const r = p => c4k_rot(p, x, py, a);
  return { head: r(g.head), R: g.R, hands: g.hands.map(r), mouth: r(g.mouth) };
}
function c4k_flower(x, y, s = 1, a = 0) { X.save(); X.translate(x, y); X.rotate(a); line(0, 0, 0, -26 * s, 3 * s, '#4a7a2a'); for (let k = 0; k < 5; k++) { const an = k * Math.PI * 2 / 5; circ(Math.cos(an) * 6 * s, -30 * s + Math.sin(an) * 6 * s, 5 * s); X.fillStyle = '#f2f0f6'; X.fill(); } circ(0, -30 * s, 4 * s); X.fillStyle = '#e8b830'; X.fill(); X.restore(); }

// fruit: the woman and the man under the big tree catch falling fruit; the boy gives the girl a fig
const C4K_W = { x: 1040, y: 968 }, C4K_M = { x: 1172, y: 972 }, C4K_BOY = { x: 992, y: 982 }, C4K_GIRL = { x: 936, y: 984 };
const C4K_SL = { x: 1560, y: 1004 }, C4K_FR = { x: 1470, y: 1010 };    // the sleeper (sits, then lies back, head to the right) and his friend
function c4k_fields(t, o = {}) {
  const T = c4k_T(), g = {};
  PLACES.othrys_hall(t, { outside: 1, dusk: o.dusk || 0,
    mid: () => c4k_far(t),
    back: () => {
      if (o.eagle) { const u = ((t - T.v_down) / 5) % 1; c4k_eagle(t, lerp(1900, 600, u), 260 + 40 * Math.sin(u * 6), 1.0, -1, '#3a3236'); }
    },
    cast: () => {
      if (o.sunset) { c4k_sunsetPeople(t); return; }
      c4k_ring(t, o.laugh ?? 1); c4k_piper(t, 350, 1046); c4k_runner(t, 840, 1000, 952);
      // under the big tree: the woman and the man hold out open hands; figs and apples drop into them
      const reachW = poseAt(t, [[0, 'rest'], [T.earth - 0.2, [0.55, -0.25]]], 0.3), reachM = poseAt(t, [[0, 'rest'], [T.earth - 0.1, [0.5, -0.3]]], 0.3);
      const caughtW = t > T.drops[0] + 0.42, caughtM = t > T.drops[1] + 0.45;
      g.w = c4k_hum(1, { t, x: C4K_W.x, y: C4K_W.y, s: C4K_HS, flip: false, woman: true, R: reachW, L: 'rest', lookUp: t < T.drops[0] + 0.42 ? 0.8 : 0, mouth: caughtW ? 'O' : 'smile', eyes: caughtW && t < T.drops[0] + 1 ? 'closed' : 'open' });
      g.m = c4k_hum(3, { t, x: C4K_M.x, y: C4K_M.y, s: C4K_HS, flip: true, R: reachM, L: 'rest', lookUp: t < T.drops[1] + 0.45 ? 0.8 : 0, mouth: caughtM ? 'smile' : 'O' });
      // the boy gives the girl a fig: his hand goes out, she takes it, both smile
      const give = ease((t - T.give) / 0.45), took = t > T.take;
      g.girl = c4k_hum(2, { t, x: C4K_GIRL.x, y: C4K_GIRL.y, s: C4K_KIDS, headK: 1.25, flip: false, woman: true, R: took ? poseAt(t, [[0, [0.6, 0.2]], [T.take + 0.1, [0.3, -0.45]]], 0.35) : [lerp(0.1, 0.6, ease((t - T.take + 0.35) / 0.3)), lerp(0.95, 0.2, ease((t - T.take + 0.35) / 0.3))], L: 'rest', mouth: took ? 'smile' : 'flat', look: 0.4 });
      g.boy = c4k_hum(4, { t, x: C4K_BOY.x, y: C4K_BOY.y, s: C4K_KIDS, headK: 1.25, flip: true, L: [lerp(0.35, 0.8, give) - 0.4 * ease((t - T.take - 0.2) / 0.3), lerp(0.2, 0.05, give)], R: 'rest', mouth: 'smile' });
      if (!took) { const h = g.boy.hands[0]; c4k_fruit(h[0], h[1] - 6, 6, 1); } else { const h = g.girl.hands[1]; c4k_fruit(h[0], h[1] - 7, 6, 1); }
      // the falling fruit (an apple to her, a fig to him, an apple onto the grass)
      const tops = [[C4K_W.x + 26, 790], [C4K_M.x - 30, 800], [1090, 790]], hands = [g.w.hands[1], g.m.hands[1], [1082, 990]], kinds = [0, 1, 0];
      T.drops.forEach((d, k) => { const land = d + (k === 2 ? 0.55 : 0.42), hd = hands[k];
        if (t < d - 0.05) { c4k_fruit(tops[k][0] + Math.sin(twos(t) * 6 + k) * 1.5, tops[k][1], 8, kinds[k]); return; }
        if (t < land) { const u = (t - d) / (land - d); c4k_fruit(lerp(tops[k][0], hd[0], u), lerp(tops[k][1], hd[1] - 8, u * u), 8, kinds[k]); }
        else c4k_fruit(hd[0], hd[1] - (k === 2 ? 2 : 8) + (k === 2 ? -Math.max(0, Math.sin((t - land) * 12)) * 8 * Math.exp(-(t - land) * 6) : 0), 8, kinds[k]); });
      // the sleeper and his friend (by the second tree)
      const lie = ease((t - T.lie0) / (T.lie1 - T.lie0));
      g.sl = c4k_sitter(t, 7, { x: C4K_SL.x, y: C4K_SL.y, f: -1, lie, blink: false, eyes: t > T.shut ? 'closed' : 'open', mouth: lie > 0.6 ? 'smile' : 'smile',
        L: lie > 0.4 ? 'cradle' : 'rest', R: lie > 0.4 ? 'cradle' : 'rest', extra: { look: lie > 0.5 ? 0 : -0.4 } });
      c4k_grassTufts(C4K_SL.x - 140, C4K_SL.x + 80, C4K_SL.y + 14, 9, 22);
      const fr = ease((t - T.flower0) / (T.flower1 - T.flower0)), hand = g.sl.hands[0], spot = [hand[0] - 10, C4K_SL.y + 2];
      g.fr = c4k_hum(6, { t, x: C4K_FR.x, y: C4K_FR.y, s: C4K_HS, flip: false, woman: true, pose: 'kneel', look: 0.5, lookUp: -0.4,
        R: [lerp(0.55, 0.85, fr), lerp(0.1, 0.75, fr)], L: 'rest', mouth: t > T.shut ? 'smile' : 'smile', tilt: 0.12 + 0.1 * fr });
      const fh = g.fr.hands[1]; if (fr < 1) c4k_flower(lerp(fh[0], spot[0], 0), fh[1], 1, lerp(-0.3, 0.9, fr)); else c4k_flower(spot[0], spot[1], 1, 1.4);
    } });
  return g;
}
// sunset: people walking home along the meadow, their shadows long to the right (the low sun is left)
const C4K_WALKERS = [{ i: 0, x0: 180, y: 1066, v: 26, s: 0.31 }, { i: 1, x0: 250, y: 1060, v: 26, s: 0.3, woman: 1 }, { i: 3, x0: 700, y: 985, v: 30, s: 0.24 }, { i: 6, x0: 980, y: 1070, v: 22, s: 0.31, woman: 1 }, { i: 8, x0: 1150, y: 990, v: 28, s: 0.24, woman: 1 }, { i: 9, x0: 1222, y: 996, v: 28, s: 0.17, kid: 1 }];
function c4k_sunsetPeople(t) {
  const T = c4k_T(), d = t - T.v_sunset;
  for (const w of C4K_WALKERS) { const x = w.x0 + d * w.v, s = w.s, h = 420 * s;
    P([[x - 16, w.y], [x + 16, w.y], [x + h * 2.6 + 30, w.y + 16], [x + h * 2.6 - 10, w.y + 26]]); X.fillStyle = 'rgba(70,36,20,.5)'; X.fill(); }   // long shadows
  for (const w of C4K_WALKERS) { const x = w.x0 + d * w.v;
    c4k_hum(w.i, { t, x, y: w.y, s: w.s, headK: w.kid ? 1.25 : 1, flip: false, walk: 1.8, woman: !!w.woman, L: w.i === 1 ? [0.45, 0.35] : 'rest', R: w.i === 0 ? [0.5, 0.35] : w.i === 8 ? [0.55, 0.3] : 'rest', mouth: 'smile', look: 0.3 }); }
  // two old friends wave across the field
  for (const [x, y, s] of [[580, 1030, 0.27], [1560, 1040, 0.28]]) { P([[x - 14, y], [x + 14, y], [x + 420 * s * 2.6 + 26, y + 14], [x + 420 * s * 2.6 - 8, y + 24]]); X.fillStyle = 'rgba(70,36,20,.5)'; X.fill(); }
  c4k_hum(11, { t, x: 580, y: 1030, s: 0.27, flip: false, L: 'rest', R: poseAt(t, [[0, 'rest'], [T.forh, 'wave']]), mouth: 'smile' });
  c4k_hum(12, { t, x: 1560, y: 1040, s: 0.28, flip: true, woman: true, L: 'rest', R: poseAt(t, [[0, 'rest'], [T.forh + 0.15, 'wave']]), mouth: 'smile' });
}

// a name tag whose box sits in empty space (dx, dy from the head on screen); its line leaves the box's nearest edge and stops at the head
function c4k_tag(t, g, t0, t1, text, dx, dy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c4k_f = (z, x, y) => [z, x / 1920, y / 1080];
const C4K_F = {
  hall0: c4k_f(1.0, 960, 540), hall1: c4k_f(1.02, 970, 546), hall2: c4k_f(1.42, 1345, 586), hall3: c4k_f(1.45, 1350, 584),   // the push to the throne: the bowing brothers whole, the whole sickle above him
  below: [c4k_f(1.0, 960, 540), c4k_f(1.1, 960, 612)],
  bound: [c4k_f(1.0, 960, 540), c4k_f(1.05, 980, 560)],
  parents: [c4k_f(2.15, 566, 652), c4k_f(2.26, 570, 654)],
  lights: [c4k_f(1.4, 536, 540), c4k_f(1.44, 540, 536)],
  down0: c4k_f(1.75, 1360, 360), down1: c4k_f(1.2, 880, 760), down2: c4k_f(1.25, 860, 780),
  golden: [c4k_f(3.0, 580, 944), c4k_f(3.1, 586, 946)],
  fruit: [c4k_f(3.0, 1094, 880), c4k_f(3.06, 1094, 882)],
  sleep: [c4k_f(3.4, 1540, 928), c4k_f(3.5, 1540, 930)],
  sunset: [c4k_f(1.05, 940, 600), c4k_f(1.09, 970, 610)],
  irony: [c4k_f(3.7, 1300, 650), c4k_f(4.0, 1300, 646)],
};
const c4k_k = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c4_king.hall', (t, V) => {
  const T = c4k_T(), F = C4K_F;
  camPath(t, [c4k_k(V.t, F.hall0), c4k_k(T.kronos - 0.1, F.hall1), c4k_k(T.gods + 0.2, F.hall2), c4k_k(V.t1, F.hall3)]);
  const fa = 1 - ease((t - T.kronos + 0.2) / 0.8);
  c4k_hall(t, { mode: 'court', face: fa > 0 ? { far: 1, scar: 1, brow: -0.6, eyes: 'half', mouth: 'frown' } : undefined, k: c4k_kCourt(t) });
});
VIEW('c4_king.below', (t, V) => {
  const T = c4k_T(), F = C4K_F.below, th = T.thuds.find(x => t > x && t < x + 0.6), sh = th ? shake(t - th, 4) : [0, 0];
  camPath(t, [c4k_k(V.t, F[0]), c4k_k(V.t1, F[1])], sh[0], sh[1]);
  c4k_below(t);
});
VIEW('c4_king.bound_close', (t, V) => {
  const T = c4k_T(), F = C4K_F.bound, hh = handheld(t, 2, 5), sh = shake(t - T.thudC, 5);
  camPath(t, [c4k_k(V.t, F[0]), c4k_k(V.t1, F[1])], hh[0] + sh[0], hh[1] + sh[1]);
  c4k_boundClose(t);
});
VIEW('c4_king.parents', (t, V) => {
  const T = c4k_T(); viewCam(t, V, C4K_F);
  const w = c4k_hall(t, { mode: 'window', table: false });
  screen();
  if (w.pair) { c4k_tag(t, w.pair[0], T.tagH, T.tagEnd, 'HYPERION', -380, -170); c4k_tag(t, w.pair[1], T.tagT, T.tagEnd, 'THEIA', 330, -150); }
});
VIEW('c4_king.lights', (t, V) => {
  const T = c4k_T(); viewCam(t, V, C4K_F);
  c4k_hall(t, { mode: 'lights', table: false });
  screen();
  const tagAt = (pos, r, t0, t1, text) => { if (t < t0 || t > t1 + 0.3) return; const [hx, hy] = w2s(pos[0], pos[1]); tagCue(t, t0, t1, hx, hy, r * CAM.z, text); };
  tagAt(c4k_sunAt(t), 48, T.tagS, T.tagSEnd, 'SUN'); tagAt(c4k_moonAt(t), 36, T.tagM, T.tagMEnd, 'MOON'); tagAt([450, 600], 40, T.tagD, T.tagDEnd, 'DAWN');
});
VIEW('c4_king.down', (t, V) => {
  const T = c4k_T(), F = C4K_F;
  camPath(t, [c4k_k(V.t, F.down0), c4k_k(T.land, F.down1), c4k_k(V.t1, F.down2)]);
  c4k_fields(t, { eagle: 1 });
  placeCue(t, T.card, T.cardEnd, 'HESIOD', 'WORKS AND DAYS');
});
VIEW('c4_king.golden', (t, V) => { viewCam(t, V, C4K_F); c4k_fields(t); });
VIEW('c4_king.fruit', (t, V) => { viewCam(t, V, C4K_F, 0, 0, 0.7); c4k_fields(t); });   // + beat sleep: the camera moves to the sleeper on his words
VIEW('c4_king.sunset', (t, V) => {
  const T = c4k_T(); viewCam(t, V, C4K_F);
  c4k_fields(t, { dusk: 1, sunset: 1 });
  screen(); X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = 'rgb(255,226,196)'; X.fillRect(0, 0, W, H); X.restore();   // everyone in the low sun's warm light
  const a = 0.2 * Math.max(0, 1 - Math.abs(t - T.glow - 0.3) / 0.8); if (a > 0) { screen(); const g = X.createRadialGradient(400, 700, 100, 700, 700, 1300); g.addColorStop(0, `rgba(255,210,120,${a})`); g.addColorStop(1, 'rgba(255,190,90,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H); }
});
VIEW('c4_king.irony', (t, V) => {
  const T = c4k_T(); viewCam(t, V, C4K_F);
  const cold = ease((t - T.cold) / 0.4), sx = lerp(1470, 1300, ease((t - V.t - 0.2) / (V.t1 - V.t - 0.6)));
  c4k_hall(t, { mode: 'irony', dark: 0.12 + 0.18 * ease((t - T.drum) / 0.5), table: false, shadow: sx, shadowA: 0.62,
    k: { tilt: lerp(-0.04, 0.06, cold), lookUp: lerp(0, -0.15, cold), mouth: 'flat', brow: lerp(0.3, 1.1, cold), eyes: 'half', blink: cold > 0.5 ? false : undefined } });
  const tt = twos(t); screen(); const [fx, fy] = w2s(1250, 600), f = 0.12 * (0.75 + 0.25 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1));   // the torch's warm flicker on his lit side
  const g = X.createRadialGradient(fx, fy, 10, fx, fy, 520); g.addColorStop(0, `rgba(255,180,100,${f})`); g.addColorStop(1, 'rgba(255,180,100,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
});

SHOT('c4_king', {
  plan(S) {
    const T = c4k_T();
    sfx(T.v_hall + 0.9, 'eagle-cry-far', 0.5);                                                       // the eagle crossing the window
    sfx(T.tap, 'stone-knock-hollow', 0.8);                                                           // his fingers tap the stone armrest on "king"
    sfx(T.bow + 0.02, 'robes-rustle', 1.4);                                                          // the brothers bow
    sfx(T.tap + 0.12, 'sparkle-magic', 0.12);                                                        // the sickle glints
    T.thuds.forEach((th, k) => { sfx(th, k === 1 ? 'goblets-clink' : 'stamp-thud', k === 1 ? 0.5 : 0.55); });   // the feast overhead: cups banged on the table
    // dust down the cracks
    sfx(T.hund + 0.25, 'chains', 0.4);                                                               // the bound giants stir in their chains
    sfx(T.flex1, 'chains', 0.7); sfx(T.flex2, 'chains', 0.85);                                       // the hand flexes against its chain
    sfx(T.thudC - 0.02, 'stamp-thud', 0.3);                                                          // a thud from far above
    sfx(T.eyeUp, 'giant-hum', 0.35);                                                                 // the Cyclops breathes out as he looks up
    sfx(T.tagH, 'pop-explainer', 0.28); typeTicks('HYPERION', T.tagH + 0.2, 34, 0.2);
    sfx(T.tagT, 'pop-explainer', 0.28); typeTicks('THEIA', T.tagT + 0.2, 34, 0.2);
    sfx(T.sunUp, 'choir-shine', 0.4);                                                                // the Sun rides up in a blaze
    sfx(T.moonIn + 0.05, 'sparkle-magic', 0.2);                                                      // the pale Moon
    sfx(T.dawnUp + 0.2, 'birds-flutter-up', 0.5);                                                    // the birds of the Dawn
    [[T.tagS, 'SUN'], [T.tagM, 'MOON'], [T.tagD, 'DAWN']].forEach(([t0, s]) => { sfx(t0, 'pop-explainer', 0.26); typeTicks(s, t0 + 0.2, 34, 0.2); });
    // the tilt down through the clouds
    sfx(T.card, 'pop-explainer', 0.3); typeTicks('WORKS AND DAYS', T.card + 0.32, 28, 0.2);
    sfx(T.laugh, 'nymph-laughter', 0.7);                                                             // the dancers laugh (their open mouths)
    sfx(T.drops[0] + 0.42, 'fruit-thump-grass', 0.35); sfx(T.drops[1] + 0.45, 'fruit-thump-grass', 0.3); sfx(T.drops[2] + 0.55, 'fruit-thump-grass', 0.6);   // fruit into hands, one onto the grass
    sfx(T.drops[0] + 0.5, 'giggle', 0.35);                                                           // the woman laughs as the apple lands
    sfx(T.lie0 + 0.4, 'grass-step', 0.4);                                                            // he lies back in the grass
    sfx(T.sigh, 'vox-sigh', 0.55);                                                                   // a contented sigh as his eyes close
    sfx(T.drum, 'drum-impact-subtle', 0.8);                                                          // the low drum on "differently"
    this.amb = [                                                                                     // beds per view (set here: they need the view times)
      { name: 'stone-hall', gain: 0.3, t0: T.v_hall, t1: T.e_hall }, { name: 'fire-crackle', gain: 0.14, t0: T.v_hall, t1: T.e_hall }, { name: 'wind-blowing', gain: 0.12, t0: T.v_hall, t1: T.e_hall },
      { name: 'bed-cave-drips', gain: 0.5, t0: T.v_below, t1: T.e_bound_close },
      { name: 'stone-hall', gain: 0.28, t0: T.v_parents, t1: T.e_lights }, { name: 'wind-blowing', gain: 0.1, t0: T.v_parents, t1: T.e_lights }, { name: 'birds-morning', gain: 0.2, t0: T.dawn, t1: T.e_lights },
      { name: 'farm-morning', gain: 0.25, t0: T.v_down, t1: T.e_sunset }, { name: 'fair-crowd', gain: 0.12, t0: T.v_golden, t1: T.e_fruit },
      { name: 'stone-hall', gain: 0.3, t0: T.v_irony, t1: T.e_irony }, { name: 'fire-crackle', gain: 0.16, t0: T.v_irony, t1: T.e_irony },
    ];
  },
});
