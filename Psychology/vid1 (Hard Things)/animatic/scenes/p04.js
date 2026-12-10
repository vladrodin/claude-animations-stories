// p04 (paragraph 4, the verdict): "Here's the strange part. You didn't avoid work. You scrubbed a whole kitchen. What you avoided was the
// hard kind of work, the kind with a payoff days or months away. The dishes paid off straight away: one wipe, one clean plate, done.
// Something in your head ran a calculation, and the answer came back: anything but this."
// 3D sketch (8 Dec 2026), structure after the 3D pilot scenes/p14.js: word times from the engine, one world function per place.
// home: the hero stands BEHIND the island (sink side, x -6.2, z -1.95) in every kitchen view, towel on his right shoulder; the desk is
// dark (lamp 0), only the laptop glows; the kitchen ceiling light is on. room: first glimpse, pans bare (the reveal is p11), lamp clicks
// on, a dark weight drops onto the left pan, the beam slams to cost (SHAKE 1 of 3), 'anything but this' chalks onto the back wall.
// Views: c_kitchen_verdict (wide push, counters gleam on 'scrubbed') -> c_desk_dark (through the doorway to the dark desk) -> c_far_point
// (glide past the laptop to the window: one far lit point) -> c_plate_rack (insert: a gleam crosses a plate) -> c_three_beats (wipe /
// plate onto the rack / towel set down, zoom pulse on 'done') -> c_curl (behind his head, push into the hair, iris to black) ->
// c_scale_flash (the room).

// ---------- 1. word times (asked of the engine) ----------
let p04_t = null;
function p04_T() {
  if (p04_t) return p04_t;
  const sh = TL.shots.find(s => s.id === 'p04'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, strange: w('strange part'), didnt: w("didn't avoid"), scrubbed: w('scrubbed'), kitchen: w('whole kitchen'),
    avoided: w('What you avoided'), hard: w('hard kind'), payoff: w('payoff'), months: w('months away'), dishes: w('dishes paid'), paid: w('paid off'),
    wipe: w('wipe'), plate: w('clean plate'), done: w('done'), something: w('Something in'), head: w('your head'), answer: w('the answer'),
    came: w('came back'), anything: w('anything but') };
  T.lampOn = T.answer - 0.12;                 // the room's lamp clicks on just before "answer"
  T.drop0 = T.anything - 0.36; T.slam = T.anything - 0.05;   // the dark weight falls, lands and the beam slams on "anything"
  T.towelDown = T.done - 0.12;                // the towel leaves his shoulder and drops onto the island edge on "done"
  return (p04_t = T);
}

// ---------- 2. home: the kitchen (hero behind the island), the dark desk ----------
const P04_HX = -6.2, P04_HZ = -1.95;
function p04_hero(t, o = {}) {
  return S3D.person('hero', HERO, [o.x ?? P04_HX, 0, P04_HZ], { towel: o.towel ?? true, pose: o.pose || 'stand', blend: 0.4, look: o.look ?? 0,
    lookY: o.lookY ?? 0, brow: o.brow ?? 'flat', lid: o.lid ?? 0.5, mouth: 0, back: !!o.back, hold: o.hold });
}
// a modest moving gleam along a world segment a -> b (screen space, after the render)
function p04_gleam(t, a, b, t0, dur, k = 1) {
  const u = (t - t0) / dur; if (u < 0 || u > 1) return;
  const P = [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)], s = S3D.toScreen(P); if (!(s[2] > 0.1)) return;
  const A = S3D.toScreen(a), r = 0.16 * S3D.ppm(P), al = 0.3 * k * Math.sin(Math.PI * u);
  X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createRadialGradient(s[0], s[1], 0, s[0], s[1], r); g.addColorStop(0, `rgba(205,212,218,${al})`); g.addColorStop(1, 'rgba(205,212,218,0)');
  X.fillStyle = g; X.beginPath(); X.ellipse(s[0], s[1], r, r * 0.35, 0, 0, 2 * Math.PI); X.fill();
  X.strokeStyle = `rgba(200,206,212,${0.22 * k * Math.sin(Math.PI * u)})`; X.lineWidth = 2; X.beginPath(); X.moveTo(lerp(A[0], s[0], 0.55), lerp(A[1], s[1], 0.55)); X.lineTo(s[0], s[1]); X.stroke();
  X.restore();
}
// the counters gleam one after another on "scrubbed": back counter left, the island's front edge, back counter right
function p04_counterGleams(t) {
  const T = p04_T(), s = T.scrubbed;
  p04_gleam(t, [-8.2, 0.93, -2.36], [-6.9, 0.93, -2.36], s - 0.05, 0.5);
  p04_gleam(t, [-7.8, 0.93, -0.81], [-5.3, 0.93, -0.81], s + 0.22, 0.6);
  p04_gleam(t, [-5.9, 0.93, -2.36], [-4.6, 0.93, -2.36], s + 0.55, 0.5);
}
// a gleam band crossing one plate on the rack (plate i, its centre; the plates stand nearly upright facing the camera)
function p04_plateGleam(t, i, t0, dur) {
  const u = (t - t0) / dur; if (u < 0 || u > 1) return;
  const C = [-6.02 + i * 0.175, 1.5, -2.87], c = S3D.toScreen(C), r = 0.145 * S3D.ppm(C); if (!(c[2] > 0.1)) return;
  X.save(); X.beginPath(); X.ellipse(c[0], c[1], r, r * 0.97, 0, 0, 2 * Math.PI); X.clip(); X.globalCompositeOperation = 'lighter';
  const bx = c[0] + lerp(-1.6, 1.6, ease(u)) * r, al = 0.32 * Math.sin(Math.PI * u);
  const g = X.createLinearGradient(bx - 0.35 * r, c[1] - 0.2 * r, bx + 0.35 * r, c[1] + 0.2 * r);
  g.addColorStop(0, 'rgba(215,220,224,0)'); g.addColorStop(0.5, `rgba(215,220,224,${al})`); g.addColorStop(1, 'rgba(215,220,224,0)');
  X.fillStyle = g; X.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); X.restore();
}
// the calendar on the end wall: the shared HOME.calChalk (p03's 'report' wiped to a faint smear, 'fri', the Friday ring); 'the hard thing' comes in p05
function p04_calendar() { HOME.calChalk(0, { report: 'smear' }); }
// the held cloth (design px at the hand; k = world px per design px)
// a pale tea cloth bunched under the right hand (the wipe): soft wavy edges, two drooping corners, wrinkles from the fist and the
// towel's dark band, so it reads as cloth and not a block; r = a small turn with the stroke
function p04_cloth(x, y, k, r = 0) {
  const R = ([a, b]) => [x + (a * Math.cos(r) - (b - 44) * Math.sin(r)) * k, y + (a * Math.sin(r) + (b - 44) * Math.cos(r)) * k];
  const P = [[-70, -18], [-40, -32], [-12, -22], [18, -36], [52, -24], [80, -8], [72, 16], [88, 46], [52, 32], [20, 40], [-14, 30], [-50, 42], [-84, 34], [-66, 8]].map(R);
  castPoly(wobPts(densify(P, 8), 1.4 * k, 61), '#A8A39A', 3.5 * k, '#5E5B56');
  X.save(); X.lineCap = 'round';
  X.strokeStyle = '#5E5B56'; X.lineWidth = 9 * k; X.beginPath(); const b0 = R([44, -26]), b1 = R([50, 34]); X.moveTo(...b0); X.lineTo(...b1); X.stroke();
  X.strokeStyle = '#7A766F'; X.lineWidth = 3 * k; X.beginPath();
  for (const [a, b, c, d] of [[-24, 4, -62, 30], [-22, -10, -40, -26], [24, -6, 70, 10], [10, 14, 20, 36], [-6, 16, -16, 30]]) { X.moveTo(...R([a, b])); X.lineTo(...R([c, d])); }
  X.stroke(); X.restore();
}
// the tea towel lying folded on the island (drawn into a camera-facing card, cw x ch canvas px = 0.36 x 0.1 m): a soft low heap,
// a wavy outline, the fold line and the two dark bands of the shoulder towel
function p04_towelCard(q, cw, ch) {
  const pt = (u, v) => [u * cw, v * ch];
  const top = [], n = 14; for (let i = 0; i <= n; i++) { const u = 0.04 + 0.92 * i / n; top.push(pt(u, 0.22 + 0.1 * Math.sin(i * 1.7) * Math.sin(Math.PI * i / n) + 0.25 * (1 - Math.sin(Math.PI * i / n)))); }
  q.save(); q.lineJoin = 'round'; q.lineCap = 'round'; q.beginPath(); q.moveTo(...pt(0.02, 0.94));
  top.forEach(p => q.lineTo(...p)); q.lineTo(...pt(0.98, 0.94)); q.closePath();
  q.fillStyle = '#7E7B75'; q.fill(); q.lineWidth = ch * 0.05; q.strokeStyle = '#3E3D3A'; q.stroke(); q.clip();
  q.fillStyle = '#57544F'; for (const u of [0.2, 0.74]) q.fillRect(u * cw, 0, 0.07 * cw, ch);
  q.strokeStyle = '#5E5B56'; q.lineWidth = ch * 0.04; q.beginPath(); q.moveTo(...pt(0.06, 0.62)); q.quadraticCurveTo(...pt(0.5, 0.5), ...pt(0.94, 0.64)); q.stroke();
  q.restore();
}
// the night beyond the window: a dim sky, far roofs with a few lit windows, one far lit point (fp 0..1; a touch bigger when it brightens)
function p04_night(q, cw, ch, fp) {
  const g = q.createLinearGradient(0, 0, 0, ch); g.addColorStop(0, '#1B2029'); g.addColorStop(0.7, '#2A303B'); g.addColorStop(1, '#343A45'); q.fillStyle = g; q.fillRect(0, 0, cw, ch);
  const r = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  q.fillStyle = 'rgba(210,214,225,0.5)'; for (let i = 0; i < 14; i++) q.fillRect(r(i) * cw, r(i + 40) * ch * 0.42, 3, 3);
  const roofs = [[0, 0.62, 0.12, 0.55], [0.12, 0.7, 0.2, 0.68], [0.2, 0.6, 0.3, 0.5], [0.3, 0.72, 0.43, 0.7], [0.43, 0.64, 0.5, 0.58], [0.5, 0.74, 0.66, 0.72], [0.66, 0.66, 0.78, 0.6], [0.78, 0.7, 0.9, 0.66], [0.9, 0.6, 1, 0.56]];
  roofs.forEach(([x0, y0, x1, y1], k) => { q.fillStyle = k % 2 ? '#14161B' : '#0F1115'; q.beginPath(); q.moveTo(x0 * cw, ch); q.lineTo(x0 * cw, y0 * ch); q.lineTo((x0 + x1) / 2 * cw, (y0 - 0.04) * ch); q.lineTo(x1 * cw, y1 * ch); q.lineTo(x1 * cw, ch); q.fill(); });
  q.fillStyle = '#0A0B0E'; q.fillRect(0, ch * 0.9, cw, ch * 0.1);
  for (let i = 0; i < 16; i++) { q.fillStyle = `rgba(196,184,150,${0.25 + 0.25 * r(i + 7)})`; q.fillRect((0.04 + r(i) * 0.9) * cw, (0.74 + r(i + 20) * 0.14) * ch, 4, 5); }
  const px = 0.78 * cw, py = 0.66 * ch, rad = 26 + 34 * fp, gg = q.createRadialGradient(px, py, 0, px, py, rad);
  gg.addColorStop(0, `rgba(255,236,196,${0.55 * fp})`); gg.addColorStop(1, 'rgba(255,236,196,0)'); q.fillStyle = gg; q.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  q.fillStyle = `rgba(255,240,205,${0.5 + 0.5 * fp})`; q.fillRect(px - 4, py - 4, 8, 8);
}
const P04_TOWEL0 = [-6.15, 0.95, -0.79];
function p04_kitchen(t, cam, o = {}) {
  PLACES.home(t, { area: 'kitchen', cam, light: o.light ?? 1, dishes: 0, rack: o.rack ?? 5, tap: 'drip', clock: 20.0, towel: !!o.islandTowel,
    props: () => { const R = HOME.S.R;
      if (o.towelU != null) { const tw = S3D.pool(HOME.S, 'p04towel', () => { const g = S3D.group([0, 0, 0]);
          S3D.box(1, 1, 1, '#8E8B85', [0, 0, 0], { parent: g, idg: 'p04towel' }); S3D.box(1.0, 0.2, 0.06, '#5E5B56', [0, -0.28, 0.5], { parent: g, noInk: true });
          return g; });
        // u 0: hanging flat off the right shoulder (as the 2D towel: 0.13 x 0.3 m); u 1: folded on the island top (0.32 x 0.05 x 0.17 m)
        const u = o.towelU, e = ease(u), w = lerp(0.13, 0.32, e), h = lerp(0.3, 0.05, e), d = lerp(0.012, 0.17, e), hx = o.towelX ?? P04_HX;
        tw.scale.set(w, h, d);
        tw.position.set(lerp(hx + 0.17, -5.9, u), lerp(1.14, 0.93 + h / 2, u) + 0.1 * Math.sin(Math.PI * u), lerp(-1.9, -1.36, u));
        tw.rotation.set(0, 0.2 * u, 0.5 * Math.sin(Math.PI * u)); if (u >= 1) tw.visible = false;
        if (u >= 1) { const lie = S3D.pool(HOME.S, 'p04towelLie', () => S3D.card(0.36, 0.1, p04_towelCard, [0, 0, 0], { transparent: true, noInk: true }));
          lie.position.set(-5.9, 0.93 + 0.05, -1.36); } }
      if (o.plateY != null) { const pl = S3D.pool(HOME.S, 'p04plate', () => S3D.cyl(0.15, 0.15, 0.014, '#9E9A92', [0, 0, 0], { rot: [Math.PI / 2 - 0.1, 0, 0.06], seg: 32, idg: 'p04plate' }));
        pl.position.set(-6.02 + 5 * 0.175, o.plateY, -3.0 + 0.13); } },
    behind: () => { if (o.hero !== false) p04_ref.hero = p04_hero(t, o.hero || {}); },
    front: () => { HOME.S.R.towel.position.set(...P04_TOWEL0); if (o.front) o.front(); } });
}
const p04_ref = { hero: null };

// ---------- 3. the room (first glimpse) ----------
function p04_tip(t) {
  const T = p04_T(), d = t - T.slam; if (d <= 0) return 0;
  return lerp(0, -1, spring(d * 1.4));
}
function p04_room(t, cam) {
  const T = p04_T(), landed = t >= T.slam, R0 = ROOM.pans ? ROOM.pans(p04_tip(t)) : null;
  const lamp = t < T.lampOn ? 0 : (t < T.lampOn + 0.08 ? 0.55 : 1) * (t < T.lampOn + 0.2 && t > T.lampOn + 0.12 ? 0.85 : 1);
  PLACES.room(t, { cam, lamp, tip: p04_tip(t), left: landed ? [{ shape: 'dark', s: 0.55, hook: false }] : [], right: [], leftFace: null, rightFace: null,
    window: 0, string: false, far: [], dial: false, rack: false, clock: false,
    props: () => { if (landed || t < T.drop0 || !R0) return; const u = clamp((t - T.drop0) / (T.slam - T.drop0)), p = R0.L.p;
      ROOM.weight([p[0], p[1] + 1.7 * (1 - u * u), p[2]], 0.55, { shape: 'dark', hook: false, key: 'p04drop' }); },
    back: () => surfText(ROOM.S, 'wallL', 'anything but this', 0.5, 0.36, 0.3, { align: 'center', col: CN.chalkW, t0: T.anything - 0.04, dur: 0.85, name: 'p04 anything' }),
    front: () => p04_dust(t) });
}
function p04_dust(t) {
  const T = p04_T(), d = t - T.slam; if (d <= 0 || d > 0.9) return; const L = ROOM.pans(p04_tip(t)).L, [sx, sy] = S3D.toScreen(L.rim), k = S3D.ppm(L.rim);
  for (let i = 0; i < 16; i++) { const x = sx + ((rnd(i + 4) - 0.5) * 1.1 + (rnd(i + 11) - 0.5) * 0.25 * d) * k, y = sy + (0.1 * rnd(i + 6) - (0.08 + 0.3 * rnd(i + 8)) * d + 0.25 * d * d) * k;
    X.fillStyle = `rgba(200,196,188,${0.5 * (1 - d / 0.9)})`; X.fillRect(x, y, 3, 3); }
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P04_C = {
  kitchen: cam3([-5.7, 1.75, 5.4], [-6.0, 1.15, -1.8], 42, { range: 3.2 }),            // the whole spotless kitchen, the hero small at the island
  kitchenA: cam3([-3.9, 1.95, 5.9], [-5.9, 1.15, -1.8], 42, { range: 3.2 }),          // opening: high right, glides left and down into the kitchen
  kitchenB: cam3([-6.6, 1.62, 3.7], [-6.15, 1.18, -1.8], 38, { range: 2.6 }),         // on "whole kitchen": glide in and round to the left
  doorway: cam3([-3.6, 1.5, -1.6], [6.6, 1.05, -1.55], 28, { focus: 9.5, range: 4.0, haze: 0.25 }),   // through the doorway to the dark desk
  farA: cam3([4.1, 1.28, -1.1], [6.4, 0.95, -1.55], 34, { range: 2.0 }),                 // the dark desk, the laptop's glow, the window beyond
  farB: cam3([4.7, 1.5, 0.45], [7.6, 1.55, 0.55], 34, { focus: 3.0, range: 2.5 }),       // at the window
  farC: cam3([5.0, 1.53, 0.5], [7.6, 1.55, 0.55], 32, { focus: 2.7, range: 2.5 }),
  rackA: cam3([-5.45, 1.62, -1.2], [-5.6, 1.48, -2.9], 38, { range: 0.8 }),
  rackB: cam3([-5.55, 1.6, -1.55], [-5.65, 1.48, -2.9], 36, { range: 0.7 }),
  beats: cam3([-5.95, 1.38, 0.35], [-6.0, 1.22, -1.95], 34, { focus: 2.3, range: 1.4 }),
  curlA: cam3([-6.15, 1.68, -2.5], [-6.2, 1.5, -1.95], 40, { focus: 0.55, range: 0.6 }),   // behind his head, the head centred
  curlB: cam3([-6.17, 1.84, -2.27], [-6.2, 1.73, -1.95], 40, { focus: 0.33, range: 0.3 }),   // pushed in and tilted up onto the crown curl   // behind his head, between him and the back counter
  scale: cam3([0.25, 1.75, 5.6], [0, 1.5, 0], 40, { range: 3.0 }),
};

// ---------- 5. views ----------
VIEW('c_kitchen_verdict', (t, V) => {      // wide, slow push; "scrubbed": the counters gleam one after another; hands to hips on it
  const T = p04_T(), c = S3D.keys(t, [[V.t, P04_C.kitchenA], [T.scrubbed, S3D.push(P04_C.kitchen, 1, 0.1)], [T.kitchen + 0.5, P04_C.kitchenB], [V.t1, S3D.push(P04_C.kitchenB, 1, 0.04)]]);
  p04_kitchen(t, c, { hero: { pose: [[V.t, 'stand'], [T.scrubbed - 0.15, 'hipsHands']], look: t < T.didnt ? -0.3 : 0 }, front: () => p04_counterGleams(t) });
});
VIEW('c_desk_dark', (t, V) => {            // from the dark kitchen through the doorway: the dark desk, the laptop's glow, the ringed Friday
  const T = p04_T(); let c = S3D.push(P04_C.doorway, ease(V.u), 0.5); c = S3D.pulse(c, t, T.hard, 0.05);
  PLACES.home(t, { area: 'doorway', cam: c, lamp: 0.75, screen: 1, kitchenLight: 0.5, kitchenGlow: 0.7, dishes: 0, back: () => p04_calendar() });
});
VIEW('c_far_point', (t, V) => {            // glide past the laptop to the window: far out in the night one tiny lit point (brightens on "payoff")
  const T = p04_T(), c = S3D.keys(t, [[V.t, P04_C.farA], [V.t + 0.8, S3D.push(P04_C.farA, 1, 0.05)], [T.payoff + 0.15, P04_C.farB], [V.t1, P04_C.farC]]);
  const fp = lerp(0.25, 1, ease(clamp((t - T.payoff + 0.1) / 0.5)));
  const fq = Math.round(fp * 8) / 8;
  PLACES.home(t, { area: 'desk', cam: c, lamp: 0.75, screen: 1, farPoint: fp, back: () => p04_calendar(),
    props: () => { const n = S3D.pool(HOME.S, 'p04night' + fq, () => S3D.card(1.7, 1.2, (q, cw, ch) => p04_night(q, cw, ch, fq), [0, 0, 0], { noInk: true, cw: 1024 })); n.position.set(7.712, 1.55, 0.55); } });
});
VIEW('c_plate_rack', (t, V) => {           // insert: a clean plate on the rack; one gleam crosses it on "paid off"
  const T = p04_T(), c = S3D.keys(t, [[V.t, P04_C.rackA], [V.t1, P04_C.rackB]]);
  p04_kitchen(t, c, { light: 0.5, front: () => p04_plateGleam(t, 2, T.paid - 0.1, 0.7) });
});
VIEW('c_three_beats', (t, V) => {          // close: a wipe ("wipe"), a plate drops into the rack ("plate"), the towel set down ("done") + zoom pulse
  const T = p04_T(); let c = S3D.push(P04_C.beats, V.u, 0.06); c = S3D.pulse(c, t, T.done, 0.07);
  const dw = t - (T.wipe - 0.12), sway = dw > 0 && dw < 0.8 ? Math.sin(2 * Math.PI * dw / 0.8) * Math.sin(Math.PI * dw / 0.8) : 0;
  const wiping = t < T.plate - 0.35, towelOn = t < T.towelDown;
  const pu = clamp((t - (T.plate - 0.2)) / 0.2), plateY = t < T.plate - 0.2 ? null : (pu < 1 ? lerp(1.78, 1.5, pu * pu) : null);
  const towelU = towelOn ? null : clamp((t - T.towelDown) / 0.3);
  p04_kitchen(t, c, {
    light: 0.6, rack: t >= T.plate ? 6 : 5, plateY, towelU,
    hero: { x: P04_HX + 0.2 * sway, towel: towelOn, lookY: wiping ? 0.6 : 0, look: !wiping && t < T.done - 0.6 ? 0.65 : 0,
      pose: wiping ? 'hold' : [[T.plate - 0.35, 'stand'], [T.done - 0.62, 'chin'], [T.towelDown, 'hipsHands']],
      hold: wiping ? { R: (x, y, k) => p04_cloth(x, y, k, 0.18 * sway) } : undefined },
    front: () => { if (dw > 0 && dw < 0.75) p04_gleam(t, [P04_HX - 0.35, 0.93, -1.45], [P04_HX + 0.35, 0.93, -1.45], T.wipe - 0.1, 0.65, 1.2); } });
});
VIEW('c_curl', (t, V) => {                 // from behind his head: the crown curl; push into the dark of the hair, iris to black at the end
  const T = p04_T(), c = S3D.keys(t, [[V.t, P04_C.curlA], [V.t1, P04_C.curlB]]);
  p04_kitchen(t, c, { towelU: 1, hero: { back: true, lookY: 0.2, towel: false },
    front: () => { const h = p04_ref.hero && p04_ref.hero.head; if (!h) return; const s = S3D.toScreen([h[0], h[1] + 0.22, h[2]]);
      S3D.iris(t, V.t1 - 0.42, 0.4, [s[0], s[1]]); } });
});
VIEW('c_scale_flash', (t, V) => {          // the room in the dark: the lamp clicks on over the scale; a dark weight drops, the beam slams to cost (SHAKE 1 of 3)
  const T = p04_T(); let c = S3D.push(P04_C.scale, V.u, 0.1); c = S3D.shake(c, t, T.slam, 0.07);
  p04_room(t, c);
});

SHOT('p04', {
  plan(S) {
    const T = p04_T();
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.scrubbed, 'sweep-small', 0.14);                    // the counters gleam
    sfx(T.scrubbed, 'cloth-wipe', 0.14);  // replacement 10 Dec (owner OK)
    sfx(T.hard - 0.04, 'drum-impact-subtle', 0.12);          // zoom pulse on "hard"
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.payoff + 0.05, 'sparkle-whoosh', 0.08);            // the far point brightens
    sfx(T.payoff + 0.05, 'glass-tone', 0.08);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.paid - 0.1, 'sweep-small', 0.12);                  // the plate gleam
    sfx(T.paid, 'glass-tone', 0.12);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.wipe - 0.1, 'sweep-small', 0.25);                  // the wipe
    sfx(T.wipe - 0.1, 'cloth-wipe', 0.25);  // replacement 10 Dec (owner OK)
    sfx(T.plate, 'metal-tap-pin', 0.22);                     // the plate lands in the rack
    sfx(T.towelDown + 0.2, 'paper-slide', 0.16);             // the towel set down
    sfx(T.done, 'drum-impact-subtle', 0.2);                  // zoom pulse on "done"
    // swoosh cut 10 Dec: sfx(T.something - 0.05, 'whoosh-air', 0.14);             // the push into the hair
    sfx(T.lampOn, 'light-switch', 0.4);                      // the lamp clicks on
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.drop0, 'quick-swoosh-accent', 0.25);               // the weight falls
    sfx(T.slam, 'impact-big', 0.7); sfx(T.slam + 0.02, 'metal-plate-drop', 0.35);   // the beam slams to cost
    sfx(T.anything - 0.04, 'chalk-phrase', 0.22);             // 'anything but this' chalked
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
