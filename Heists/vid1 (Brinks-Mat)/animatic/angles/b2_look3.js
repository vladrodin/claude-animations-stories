// LOOK 3 (15 Nov): the art sheet v3 + camera sheet applied to the guard-room test (artsheet/sheet.png, artsheet/cameras.png).
// Light shading on every figure (window.LIGHT, see kit/flat.js LIGHT SHADING), a CCTV view, silhouettes in the doorway, an extreme close-up on a mask.
window.LIGHT = -2.1;                                   // default key light: the strip lights, up and to the left
function litBy(key, ang, rim) {                       // per-angle light: set before the draw, put back after
  const a = A[key]; if (!a) return; const d0 = a.draw;
  a.draw = c => { const L0 = window.LIGHT, R0 = window.RIM_COL; window.LIGHT = ang; window.RIM_COL = rim; try { d0(c); } finally { window.LIGHT = L0; window.RIM_COL = R0; } };
}
litBy('guards_arrive:black_cu', Math.PI + 0.35, 'rgba(140,240,225,.95)');      // the CCTV monitors at his left: a teal edge
litBy('burst_in:black_floor', -2.6, 'rgba(190,215,240,.9)');                      // cold light from the open door
litBy('petrol:guard_face', -1.9, RIM);

// 1. the morning shift seen on the guard room's own CCTV: still camera, green, scan lines, date, REC
{ const a = A['guards_arrive:guard_room'], d0 = a.draw;
  a.draw = c => {
    X.save(); X.filter = 'grayscale(1) sepia(1) hue-rotate(70deg) saturate(1.6) brightness(.82) contrast(1.25)'; d0(c); X.restore();
    for (let y = -40; y < 760; y += 6) { X.fillStyle = 'rgba(0,0,0,.2)'; X.fillRect(-200, y, W + 400, 2); }
    const roll = ((c.t * 0.3) % 1) * 800 - 40; X.fillStyle = 'rgba(220,255,230,.06)'; X.fillRect(-200, roll, W + 400, 46);
    X.font = 'bold 30px monospace'; X.fillStyle = '#d8ffe0'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('CAM 2    26-11-83', 50, 56);
    if (Math.sin(c.t * 5) > -0.2) { circ(1180, 56, 11); fs('#e33', 0); X.fillStyle = '#e33'; X.fillText('REC', 1080, 56); }
    tag(420, 110, 'THE MORNING SHIFT', c.since('morning') / 0.35, 30);
  };
  Object.assign(a, { push: [1.0, 1.0], cam: null, hand: 0 });
}

// 2. the door: the six come in as silhouettes against the cold light, then take the room's light;
//    on "masks" an extreme close-up of the leader's eye slot, back to the door on "through"
def('burst_in:guard_door', c => {
  const bang = c.start + 0.15; u7_shake(c, bang, 16, 0.4);
  const e0 = c.w('masks'), e1 = c.w('through');
  if (c.t >= e0 && c.t < e1) {
    plBg('gr_low', 2.8, 140, 300, 9, 0.45); glow(120, 300, 700, 'rgba(170,200,235,A)', 0.25);
    const k = ease((c.t - e0) / (e1 - e0)); robber({ x: 640 + k * 12, y: 1650 + k * 20, s: 6.2 + k * 0.25, face: 1, look: -1, col: u7_COLS[5], t: c.t, light: Math.PI - 0.2 });
    return;
  }
  plBg('gr_low'); const op = ease((c.t - bang) / 0.15), D = [67, 129, 170, 359];
  if (op > 0) { rr(D[0], D[1], D[2], D[3], 2); fs('#c4d6ea', 2); glow(D[0] + 85, D[1] + 180, 380, 'rgba(180,210,240,A)', 0.45 * op);
    poly([[D[0], D[1] + D[3]], [D[0] + D[2], D[1] + D[3]], [D[0] + D[2] + 420, 720], [D[0] - 60, 720]]); X.fillStyle = `rgba(190,210,235,${0.14 * op})`; X.fill();   // the light spilling across the floor
    const w = lerp(D[2], 26, op); X.beginPath(); X.moveTo(D[0], D[1]); X.lineTo(D[0] - (D[2] - w) * 0.3, D[1] - 20); X.lineTo(D[0] - (D[2] - w) * 0.3, D[1] + D[3] + 30); X.lineTo(D[0], D[1] + D[3]); X.closePath(); fs('#59626e'); }
  for (let i = 5; i >= 0; i--) {
    const st = bang + 0.15 + (5 - i) * 0.3, u = c.t - st; if (u < 0) continue;
    const k = clamp(u / 1.6) * (0.55 + i * 0.09), x = lerp(150, 330 + i * 150, k), y = lerp(488, 520 + i * 36, k), s = lerp(0.62, 0.95 + i * 0.07, k);
    const sil = lerp(0.05, 1, ease((k - 0.08) / 0.3));                    // black against the doorway, lit once inside
    shadowAt(x, y + 2, 120 * s); robber({ x, y, s, face: 1, walk: k < 0.55 + i * 0.09 - 0.01 ? u * 10 : 0, col: u7_COLS[i], arms: 'point', look: 1, t: c.t + i, sil, light: -2.7 });
  }
  tag(640, 110, 'SIX ARMED MEN IN MASKS', c.since('six') / 0.35, 32);
}, { push: [1.03, 1.0], focus: [400, 400], cam: c => ({ rot: c.t >= c.w('masks') && c.t < c.w('through') ? 0 : -0.07 }), hand: 3, whipIn: 1 });

// 3. the hands go up: tilt the frame (the moment it goes wrong)
Object.assign(A['burst_in:guard_room'], { cam: c => ({ rot: lerp(-0.02, -0.08, ease(c.tc / 0.6)) }) });

// 4. small life in the guard room (15 Nov, user: "add some minor details"): dust drifting in the lamp light, a moth at the strip light
function b2_dust(t, n = 26) {
  for (let i = 0; i < n; i++) { const x = 760 + rnd(i) * 460 + Math.sin(t * 0.3 + i) * 30, y = 120 + ((rnd(i + 7) * 420 + t * (6 + rnd(i + 3) * 8)) % 420);
    circ(x, y, 1.2 + rnd(i + 5) * 1.6); fs(`rgba(255,226,170,${0.25 + 0.3 * Math.abs(Math.sin(t * 1.3 + i))})`, 0); }
}
function b2_moth(t, x0 = 700, y0 = 30) {
  const x = x0 + Math.sin(t * 2.3) * 70 + Math.sin(t * 5.1) * 18, y = y0 + Math.cos(t * 3.1) * 20 + Math.sin(t * 7) * 6, w = Math.abs(Math.sin(t * 38)) * 7;
  ell(x - 4, y, 6, w + 1, -0.4); fs('rgba(210,200,180,.9)', 0); ell(x + 4, y, 6, w + 1, 0.4); fs('rgba(210,200,180,.9)', 0); circ(x, y, 2.5); fs('#5a5248', 0);
}
{ const g0 = u7_guardRoom; u7_guardRoom = function (t, o = {}) { g0(t, o); b2_dust(t); b2_moth(t); }; }

// 5. the angled high shot (15 Nov, new plate gr_high34: 45 degrees down from above the kitchen counter, diagonally toward the door)
IMG.gr_high34 = new Image(); IMG.gr_high34.src = '../art/img/gr_high34.jpg';
window.platesReady = Promise.all([window.platesReady, new Promise(r => { IMG.gr_high34.complete ? r() : IMG.gr_high34.onload = r; })]);
const b2_sc = y => lerp(0.55, 1.05, (y - 420) / 280);   // perspective: figures further up the floor are smaller
function b2_floorCast(c, guards, robbers, z = 1) {        // draws back to front by floor y
  const all = [...guards.map(g => ({ y: g[1], g })), ...robbers.map(r => ({ y: r[1], r }))].sort((a, b) => a.y - b.y);
  for (const it of all) {
    if (it.g) { const [x, y, b, eyes] = it.g; u7_lying(x, y, b2_sc(y) * 0.85 * z, Object.assign({ face: 1, eyes: eyes || 'shut', t: c.t + x }, b ? u7_BLACK : {}), Math.sin(c.t * 2 + x) * 0.05); }
    else { const [x, y, f, i] = it.r, s = b2_sc(y) * 0.85 * z; shadowAt(x, y + 2, 110 * s); robber({ x, y, s, face: typeof f === 'function' ? f() : f, arms: 'point', col: u7_COLS[i], look: 1, t: c.t + i }); }
  }
}
def('burst_in:guard_high', c => {
  plBg('gr_high34', 1.0, 640, 360); b2_dust(c.t, 18);
  b2_floorCast(c, [[640, 560, 0], [930, 600, 1, 'dot'], [620, 680, 0], [1110, 665, 0]], [[400, 470, 1, 0], [800, 465, -1, 1], [960, 525, -1, 2], [330, 650, 1, 3]]);
  tag(640, 100, 'TIED UP ON THE FLOOR', c.since('tied') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [700, 520], cam: c => ({ rot: lerp(-0.025, 0.01, ease(c.u)) }), hand: 1.0 });
def('petrol:guard_high', c => {   // closer on the same angle: a robber points from one senior guard to the other
  plBg('gr_high34', 1.35, 760, 450); const k = Math.sin(c.tc * 2.2) > 0 ? -1 : 1;
  b2_floorCast(c, [[560, 580, 0, 'wide'], [1110, 620, 0, 'wide']], [[800, 500, () => k, 0]], 1.25);
  tag(320, 420, 'HALF THE CODE', c.since('split') / 0.35, 24); tag(1010, 440, 'HALF THE CODE', c.since('two') / 0.35, 24);
  tag(640, 100, 'TWO SENIOR GUARDS', c.since('senior') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [700, 480], cam: c => ({ rot: lerp(0.02, -0.01, ease(c.u)) }), hand: 1.2 });
