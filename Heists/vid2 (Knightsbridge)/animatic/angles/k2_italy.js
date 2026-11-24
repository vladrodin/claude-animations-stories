// k2_italy: Act II "The Customer From Italy" (shots ascoli godfather fled london_life phone branch way_out insurance study gang).
// Uses the shared sets of k0_sets.js (ks_). Every top-level name here starts with k2_.
// ======================================================================================================================
// HELPERS
// ======================================================================================================================
function k2_cam(cx, cy, z, fn) { X.save(); ks_cam(cx, cy, z); fn(); X.restore(); }
const k2_e = u => ease(clamp(u));
const k2_pop = u => u <= 0 ? 0 : easeOutBack(clamp(u));
function k2_wtag(x, y, text, u, size = 24, bg) { tag(x, y, text, u, size, bg); }
// sunglasses drawn by hand so they can slide down the nose: (px,py) = the person's feet (stand pose) or seat (sit), drop 0..1
function k2_shades(px, py, s, f, drop = 0, sit = false) {
  const ey = py + s * (sit ? -138 : -202) + drop * 15 * s, ex = px + 14 * f * s;
  X.save(); X.translate(ex, ey); X.rotate(drop * 0.12 * f); X.scale(s, s);
  for (const k of [-1, 1]) { rr(k * 18 - 14, -9, 28, 17, 6); fs('#111', 2); } line(-4, -4, 4, -4, 3);
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,255,.18)'; X.fillRect(-28, -6, 6, 6); X.fillRect(8, -6, 6, 6); X.restore();
  X.restore();
}
// Viccei behind a tablecloth table, looking seated (standing pose, legs hidden by the cloth): floor = the floor line
// Viccei's cream suit JACKET (lapels, open front, buttons, pocket square) drawn over ks_viccei, so he never reads as Latif's shirt and tie
function k2_jacket(o) {
  const p = Object.assign({}, KS_CAST.viccei, o), s = p.s || 1, m = motionOf(p), pose = p.pose || 'stand', sit = pose === 'sit';
  const hip = sit ? -6 : -70 + m.bob, bh = 84 + m.breathe, by = hip - bh + 6, hx = sit ? 0 : m.shift, f = p.face ?? 1, lap = '#b9a983';
  X.save(); X.translate(p.x, p.y); X.scale(s, s); X.translate(hx, 0);
  for (const k of [-1, 1]) { poly([[k * 12, by + 8], [k * 25, by + 12], [k * 17, by + 22], [k * 22, by + 30], [k * 3, by + 46]]); fs(lap, 2); }
  line(-3, by + 46, -5, by + bh - 4, 2, 'rgba(60,45,25,.55)'); circ(-8, by + 55, 2.6); fs('#5a4a30', 0); circ(-8, by + 67, 2.6); fs('#5a4a30', 0);
  poly([[f * 12, by + 28], [f * 22, by + 28], [f * 20, by + 34], [f * 13, by + 34]]); fs('#1f2a44', 1.5);
  X.restore();
}
function k2_vic(o) { ks_viccei(o); k2_jacket(o); }
function k2_vicTable(x, floor, s, o = {}) { k2_vic(Object.assign({ x, y: floor + 24 * s, s, face: 1 }, o)); }
function k2_table(x, floor, s, cloth = '#f4f1ea', w = 170) {
  X.save(); X.translate(x, floor); X.scale(s, s);
  ell(0, 34, w * 0.6, 10); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill();
  X.beginPath(); X.moveTo(-w / 2, -78); X.lineTo(w / 2, -78); X.lineTo(w / 2 + 12, 34); X.lineTo(-w / 2 - 12, 34); X.closePath(); fs(cloth, 3);
  for (let i = 0; i < 6; i++) line(-w / 2 + 14 + i * (w - 28) / 5, -70, -w / 2 + 6 + i * (w - 12) / 5, 30, 1.5, 'rgba(0,0,0,.12)');
  rr(-w / 2 - 12, 22, w + 24, 12, 3); fs('#c0392b', 2); ell(0, -78, w / 2 + 4, 10); fs(cloth, 3);
  X.restore();
}
function k2_cup(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 18, 5); fs('#f4f1ea', 2); rr(-9, -16, 18, 16, 4); fs('#f4f1ea', 2); X.beginPath(); X.arc(10, -9, 5, -Math.PI / 2, Math.PI / 2); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); X.restore(); }
function k2_glass(x, y, s = 1, wine = '#8a1f2a') { X.save(); X.translate(x, y); X.scale(s, s); line(0, 0, 0, -18, 2.5); ell(0, 0, 9, 3); fs('#e8eef2', 1.5);
  X.beginPath(); X.moveTo(-12, -42); X.quadraticCurveTo(-12, -18, 0, -18); X.quadraticCurveTo(12, -18, 12, -42); X.closePath(); fs('rgba(230,240,245,.75)', 2);
  X.beginPath(); X.moveTo(-10, -32); X.quadraticCurveTo(-9, -20, 0, -20); X.quadraticCurveTo(9, -20, 10, -32); X.closePath(); fs(wine, 0); X.restore(); }
// a little hat drawn on its own so it can be tipped: (px,py) feet of a standing person
function k2_hat(px, py, s, lift = 0, col = '#3a3430') { const hy = py + s * (-200 - 58 + 12) - lift * 34 * s; X.save(); X.translate(px, hy); X.rotate(-lift * 0.25); X.scale(s, s);
  rr(-44, -30, 88, 34, 10); fs(col, 2.5); rr(-62, 0, 124, 10, 5); fs(col, 2.5); rr(-44, -8, 88, 7, 2); fs('#1a1a1a', 0); X.restore(); }
function k2_old(x, y, s, i, o = {}) { person(Object.assign({ x, y, s, t: 0, col: ['#5a5040', '#4a4a52', '#6a4a3a'][i % 3], col2: '#e8e2d3', hair: i % 2 ? 'grey' : 'bald', tache: i !== 1, hairCol: '#9a9a9a', legCol: '#3a342c' }, o)); }
// an Italian police car (no real livery): dark blue, white stripe, light bar; the officer's head in the window looks at lookX
function k2_polizia(x, y, s, f, t, look = 1) {
  X.save(); X.translate(x, y); X.scale(s * f, s);
  ell(0, 2, 120, 12); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-110, -64, 220, 44, 12); fs('#1d2f5a'); X.beginPath(); X.moveTo(-62, -64); X.lineTo(-38, -104); X.lineTo(52, -104); X.lineTo(76, -64); X.closePath(); fs('#1d2f5a');
  poly([[-30, -98], [8, -98], [8, -66], [-52, -66]]); fs('#a9c0d4', 2); poly([[14, -98], [48, -98], [66, -66], [14, -66]]); fs('#a9c0d4', 2);
  X.save(); poly([[14, -98], [48, -98], [66, -66], [14, -66]]); X.clip(); X.scale(f, 1);
  circ(36 * f, -78, 16); fs(SKIN, 2); X.beginPath(); X.arc(36 * f, -80, 16, Math.PI, 0); fs('#1d2540', 2); rr(36 * f - 20, -86, 40, 6, 2); fs('#111', 0);
  for (const k of [-1, 1]) { circ(36 * f + k * 6 + look * 3, -76, 1.8); fs(INK, 0); } X.restore();
  rr(-110, -48, 220, 10, 0); fs('#f4f1ea', 1.5);
  X.save(); X.scale(f, 1); bigText(-10 * f, -32, 'POLIZIA', 14, '#f4f1ea', 'center', 'Anton'); X.restore();
  rr(-10, -116, 40, 12, 4); fs('#3a6ad0', 2); wheel(-66, -22, 20, t * 3); wheel(66, -22, 20, t * 3);
  X.restore();
  const on = Math.sin(t * 9) > 0; glow(x + 10 * s * f, y - 112 * s, 90 * s, 'rgba(80,130,255,A)', on ? 0.7 : 0.2);
}
// a low red sports car (no brand); door 0..1 open (the near door swings out toward camera = gets wider/lighter)
function k2_sports(x, y, s, f, t, o = {}) {
  X.save(); X.translate(x, y); X.scale(s * f, s);
  ell(0, 2, 150, 14); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  X.beginPath(); X.moveTo(-150, -26); X.lineTo(-146, -56); X.lineTo(-60, -66); X.lineTo(-24, -96); X.lineTo(50, -96); X.lineTo(100, -64); X.lineTo(150, -54); X.lineTo(154, -26); X.closePath(); fs(o.col || '#c42a22', 3);
  poly([[-18, -90], [20, -90], [20, -66], [-48, -66]]); fs('#9fb6c9', 2); poly([[26, -90], [48, -90], [86, -66], [26, -66]]); fs('#9fb6c9', 2);
  if (o.inside) { X.save(); poly([[-18, -90], [20, -90], [20, -66], [-48, -66]]); X.clip(); X.scale(f, 1); o.inside(); X.restore(); }
  line(-140, -44, 140, -44, 2, 'rgba(0,0,0,.25)'); rr(140, -50, 14, 8, 3); fs('#f4e8b0', 1.5); rr(-152, -50, 10, 8, 3); fs('#ff5a3a', 1.5);
  const d = o.door || 0;
  if (d > 0) { X.save(); X.translate(-46, -26); poly([[0, 0], [lerp(66, 30, d), 0], [lerp(66, 34, d), -40 - d * 10], [0, -40]]); fs('#e24a3a', 2.5); X.restore(); }
  else { line(-46, -64, -46, -28, 2, 'rgba(0,0,0,.4)'); line(20, -64, 20, -28, 2, 'rgba(0,0,0,.4)'); }
  wheel(-96, -22, 22, t * (o.spin || 0)); wheel(96, -22, 22, t * (o.spin || 0));
  X.restore();
}
function k2_burst(x, y, r, u, col = '#fff3c0', n = 10) { if (u <= 0 || u >= 1) return; const k = Math.sin(Math.PI * u); for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n; line(x + Math.cos(a) * r * 0.4, y + Math.sin(a) * r * 0.4, x + Math.cos(a) * r * (0.6 + 0.6 * k), y + Math.sin(a) * r * (0.6 + 0.6 * k), 4, col); } }
function k2_flash(u) { if (u <= 0 || u >= 1) return; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(255,255,250,${0.75 * Math.pow(1 - u, 2)})`; X.fillRect(0, 0, C.width, C.height); X.restore(); }
function k2_keyRing(x, y, s = 1, t = 0, n = 5) { X.save(); X.translate(x, y); X.rotate(Math.sin(t * 2.5) * 0.15); X.scale(s, s); circ(0, 0, 16); X.lineWidth = 4; X.strokeStyle = '#c9c9c9'; X.stroke();
  for (let i = 0; i < n; i++) { X.save(); X.rotate(0.5 + i * 0.42 + Math.sin(t * 3 + i) * 0.05); rr(-4, 14, 8, 40, 2); fs(i % 2 ? '#d8b45a' : '#b8bec6', 2); rr(-8, 44, 6, 6, 1); fs(i % 2 ? '#d8b45a' : '#b8bec6', 1.5); X.restore(); } X.restore(); }
function k2_cat(x, y, s, t, look = 0) {   // a cat sitting on a wall; look -1..1 turns the head (1 = toward screen right)
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, -22, 26, 22); fs('#3a3a40'); X.beginPath(); X.moveTo(-22, -10); X.quadraticCurveTo(-50, -6 + Math.sin(t * 2) * 6, -44, 10); X.lineWidth = 6; X.strokeStyle = '#3a3a40'; X.stroke();
  X.save(); X.translate(4 + look * 8, -52); X.rotate(look * 0.15); circ(0, 0, 16); fs('#3a3a40'); poly([[-12, -8], [-10, -26], [-2, -12]]); fs('#3a3a40', 2); poly([[2, -12], [10, -26], [12, -8]]); fs('#3a3a40', 2);
  for (const k of [-1, 1]) { circ(k * 6 + look * 6, -2, 3); fs('#e8d050', 1); circ(k * 6 + look * 7, -2, 1.3); fs(INK, 0); } X.restore(); X.restore(); }
// paper cut-out building card for the desk (top-down): label under a small drawing
function k2_bldCard(x, y, s, rot, label, col = '#a8644c', o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 300, 220, 0.35);
  rr(-150, -110, 300, 220, 6); fs('#f4efe2', 2.5);
  rr(-110, -90, 220, 110, 3); fs(col, 2.5); for (let i = 0; i < 4; i++) { rr(-96 + i * 52, -78, 36, 30, 2); fs('#ece6d6', 2); } rr(-110, -40, 220, 60, 2); fs(o.shop || '#1f3a48', 2); rr(-16, -30, 32, 50, 2); fs('#2a4555', 2);
  if (o.sign) ks_fit(0, -34, o.sign, 200, 11, '#e3c26a', 'Anton');
  ks_fit(0, 62, label, 270, 30, '#2a2a2a', 'Anton'); X.restore();
}
function k2_boxKey(x, y, s = 1, rot = 0, label = '') {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(10, 4, 160, 50, 0.3);
  circ(-50, 0, 20); fs('#d8b45a', 3); circ(-50, 0, 8); fs('#2f5a45', 2); rr(-32, -6, 90, 12, 3); fs('#d8b45a', 3); rr(40, 4, 8, 14, 1); fs('#d8b45a', 2); rr(24, 4, 8, 10, 1); fs('#d8b45a', 2);
  if (label) { X.beginPath(); X.moveTo(-60, 14); X.quadraticCurveTo(-70, 60, -40, 80); X.lineWidth = 2; X.strokeStyle = '#8a7a5a'; X.stroke(); ks_tagProp(10, 96, label, 0.7, 0.1); }
  X.restore();
}
function k2_paperHand(x, y, s, rot, sleeve, skin, shake = 0) {   // flat paper cut-out of a mitten hand on a sleeve, pointing along +x
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(-80, 0, 260, 90, 0.3);
  rr(-260, -40, 200, 80, 10); fs(sleeve, 3); rr(-70, -44, 26, 88, 6); fs('#f4f1ea', 2.5);
  rr(-48, -36, 96, 72, 30); fs(skin, 3); ell(-14, -40, 22, 13, -0.4); fs(skin, 3); X.restore();
}
function k2_pen(x, y, ang, s = 1) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); poly([[0, 0], [24, -7], [24, 7]]); fs('#c9a24a', 2); rr(24, -9, 170, 18, 6); fs('#1f2a4a', 2.5); rr(70, -12, 80, 5, 2); fs('#c9a24a', 1.5); X.restore(); }
// the insurance policy (top-down). st: {cross 0..1, write 0..1, tick 0..1, hi 0..1}
const k2_POL = { robY: 190 };
function k2_policy(x, y, s, rot, st = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 520, 680, 0.35);
  rr(-260, -340, 520, 680, 4); fs('#fbf8ee', 2.5); rr(-240, -320, 480, 640, 2); X.lineWidth = 2; X.strokeStyle = '#8aa0b8'; X.stroke();
  bigText(0, -286, 'INSURANCE POLICY', 34, '#1f2a4a', 'center', 'Anton'); bigText(0, -250, 'SAFE DEPOSIT CENTRE · LONDON', 14, '#555', 'center', 'Anton'); line(-200, -232, 200, -232, 2, 'rgba(0,0,0,.3)');
  bigText(-210, -196, 'SUM INSURED', 18, '#333', 'left', 'Anton');
  bigText(-60, -150, '£1,000,000', 44, '#222', 'center', KS_TYPE);
  if (st.cross > 0) { X.save(); line(-200, -150, lerp(-200, 80, clamp(st.cross)), -150 + (st.cross > 0.5 ? 0 : 0), 6, '#1f3aa0'); if (st.cross > 0.5) line(-200, -136, lerp(-200, 80, clamp(st.cross * 2 - 1)), -164, 5, '#1f3aa0'); X.restore(); }
  if (st.write > 0) { const txt = '£3,500,000', n = Math.ceil(txt.length * clamp(st.write)); X.save(); X.translate(30, -92); X.rotate(-0.04); bigText(-150, 0, txt.slice(0, n), 52, '#1f3aa0', 'left', 'Hand'); X.restore(); }
  for (let i = 0; i < 12; i++) { const yy = -40 + i * 22; if (Math.abs(yy - k2_POL.robY) < 14) continue; line(-210, yy, 210 - (i % 4) * 34, yy, 3, 'rgba(0,0,0,.2)'); }
  if (st.hi) { X.fillStyle = 'rgba(255,236,80,.6)'; X.fillRect(-214, k2_POL.robY - 14, 150 * clamp(st.hi), 28); }
  bigText(-210, k2_POL.robY, 'ROBBERY', 22, '#111', 'left', KS_TYPE); line(-60, k2_POL.robY, 210, k2_POL.robY, 3, 'rgba(0,0,0,.2)');
  if (st.tick > 0) { const k = clamp(st.tick); X.save(); X.lineCap = 'round'; X.lineWidth = 7; X.strokeStyle = '#2f8a4a'; X.beginPath(); X.moveTo(150, k2_POL.robY - 2); X.lineTo(150 + 14 * clamp(k * 2), k2_POL.robY + 14 * clamp(k * 2)); if (k > 0.5) X.lineTo(164 + 30 * clamp(k * 2 - 1), k2_POL.robY + 14 - 34 * clamp(k * 2 - 1)); X.stroke(); X.restore(); }
  line(-200, 296, -20, 296, 2); bigText(-110, 312, 'SIGNED', 12, '#777', 'center', 'Anton'); X.restore();
}
function k2_mag(x, y, s, drawIn) { X.save(); X.translate(x, y); X.scale(s, s); X.save(); X.rotate(0.6); rr(80, -16, 160, 32, 12); fs('#3a2a22', 3); X.restore();
  circ(0, 0, 96); fs('#c9ccd2', 5); X.save(); circ(0, 0, 86); X.clip(); X.fillStyle = '#fbf8ee'; X.fillRect(-100, -100, 200, 200); if (drawIn) drawIn(); X.restore();
  circ(0, 0, 86); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.arc(0, 0, 70, 3.6, 4.4); X.lineWidth = 8; X.strokeStyle = 'rgba(255,255,255,.35)'; X.stroke(); X.restore(); X.restore(); }
// ======================================================================================================================
// ASCOLI
// ======================================================================================================================
function k2_vicScooter(x, y, s, f, t) { shadowAt(x, y, 180 * s); ks_scooter(x, y, s, f, '#7ab0a0', (sx, sy) => { ks_viccei({ x: sx + 12 * f * s / 0.8, y: sy - 75 * s, s: 0.62 * s, pose: 'sit', face: f, t, mouth: 'smile', shades: 1 }); }); }
function k2_ascoliSquare(c, o = {}) {
  const t = c.t;
  ks_ascoli(t, { scooter: false, chair: o.chair, behind: () => {
    k2_table(330, 640, 0.5); k2_old(300, 640 + 12, 0.5, 0, { face: 1, t }); k2_table(330, 640, 0.5); k2_cup(320, 600, 0.6);
    if (o.behind) o.behind();
  }, front: o.front });
}
def('ascoli:square_wide', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) {   // crane down from the bell tower into the square; the scooter crosses right to left
    const z = lerp(1.35, 1.12, k2_e(clamp(c.u * 1.7))), cy = lerp(220, 380, k2_e(clamp(c.u * 1.7)));
    k2_cam(700, cy, z, () => k2_ascoliSquare(c, { behind: () => k2_vicScooter(1350 - c.tc * 260, 640, 0.8, -1, t) }));
  } else if (n === 1) {   // high over the square: the scooter far below, "a man from Italy"
    k2_cam(640, lerp(330, 360, c.u), 1.02, () => k2_ascoliSquare(c, { behind: () => k2_vicScooter(760 - c.tc * 150, 640, 0.8, -1, t) }));
    ks_tag(1010, 120, 'ITALY', ks_cu(c, 0.35, 0.3), 30);
  } else {   // "he started young, at sixteen": the scooter weaves off between the houses
    const x = 700 - c.tc * 240, wob = Math.sin(c.tc * 5) * 14;
    k2_cam(640, 380, 1.1, () => k2_ascoliSquare(c, { behind: () => k2_vicScooter(x, 640 + wob, 0.8, -1, t) }));
    ks_tag(300, 120, 'AGE 16', ks_u(c, 'sixteen'), 34);
  }
}, { push: [1, 1] });
def('ascoli:viccei_cu', c => {   // lowers his sunglasses on "Viccei", a grin
  k2_cam(560, 470, 1.9, () => ks_ascoli(c.t, { scooter: false, chair: false }));
  shade(0.12);
  const s = 2.3, px = 640, py = 860, drop = k2_e(ks_u(c, 'viccei', 0.4));
  k2_vic({ x: px, y: py, s, t: c.t, face: 1, eyes: 'sly', mouth: drop > 0.5 ? 'smile' : '' });
  k2_shades(px, py, s, 1, drop);
  ks_tag(300, 600, 'VALERIO VICCEI', ks_u(c, 'viccei', 0.35), 32);
}, { push: [1, 1.06], focus: [640, 300] });
def('ascoli:ascoli_sign', c => {   // a road sign, ASCOLI, swallows passing
  const t = c.t, g = X.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#8fc0e0'); g.addColorStop(1, '#f2e6c8'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  X.fillStyle = '#9ab07a'; X.beginPath(); X.moveTo(-200, 470); X.quadraticCurveTo(400, 380, 800, 440); X.quadraticCurveTo(1100, 480, 1500, 420); X.lineTo(1500, 900); X.lineTo(-200, 900); X.closePath(); X.fill();
  X.fillStyle = '#d8a05a'; for (let i = 0; i < 8; i++) { rr(780 + i * 54, 360 - (i % 3) * 20, 46, 120, 2); fs(i % 2 ? '#d8a05a' : '#e6c07a', 2); }
  rr(940, 250, 40, 150, 2); fs('#e2cfa8', 2.5); poly([[934, 250], [960, 222], [986, 250]]); fs('#b8573a', 2.5);
  X.fillStyle = '#7f9a66'; X.beginPath(); X.moveTo(-200, 560); X.quadraticCurveTo(500, 500, 1500, 580); X.lineTo(1500, 900); X.lineTo(-200, 900); X.closePath(); X.fill();
  X.fillStyle = '#5a5a60'; X.beginPath(); X.moveTo(380, 900); X.lineTo(600, 560); X.lineTo(680, 560); X.lineTo(1000, 900); X.closePath(); X.fill();
  rr(400, 300, 14, 460, 3); fs('#9aa0aa', 2.5); rr(560, 300, 14, 460, 3); fs('#9aa0aa', 2.5);
  rr(250, 150, 480, 190, 10); fs('#fbfaf6', 5); rr(266, 166, 448, 158, 6); X.lineWidth = 6; X.strokeStyle = '#1b1c26'; X.stroke();
  bigText(490, 236, 'ASCOLI', 96, '#1b1c26', 'center', 'Anton');
  for (let i = 0; i < 5; i++) { const x = ((c.tc * (260 + i * 40) + i * 300) % 1700) - 200, y = 120 + i * 70 + Math.sin(c.tc * 3 + i) * 20; ks_swallow(x, y, 1.1, t, i); }
  ks_sunWash(0.2);
}, { push: [1, 1.08], focus: [490, 240] });
// ======================================================================================================================
// GODFATHER (the cafe in the square)
// ======================================================================================================================
function k2_cafe(c, o = {}) {
  const t = c.t;
  ks_ascoli(t, { scooter: false, chair: false, bell: 0.6, behind: () => {
    if (o.car) o.car();
    k2_old(330, 650 + 15, 0.62, 0, { face: 1, t, eyes: o.oldEyes, mouth: o.oldMouth });
    k2_old(440, 650 + 15, 0.62, 1, { face: 1, t, eyes: o.oldEyes, hair: 'bald', tache: 1 });
    if (o.hat !== undefined) k2_hat(330, 665, 0.62, o.hat);
    k2_table(385, 650, 0.62); k2_cup(360, 595, 0.7); k2_cup(410, 597, 0.7);
    if (o.back) o.back();
    k2_vicTable(650, 650, 0.62, Object.assign({ t, pose: 'carry', mouth: 'smile', shades: 1, hold: (hx, hy) => k2_cup(hx, hy + 6, 1.4) }, o.vic || {}));
    k2_table(650, 650, 0.62);
    if (o.paper) ks_news(700, 598, 0.12, 0.15, 'GODFATHER', '', '');
    if (o.mid) o.mid();
  }, front: o.front });
}
def('godfather:cafe_mid', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) {   // "small but effective local godfather": a passer-by stops to greet him; the old men nod
    const wx = lerp(120, 520, k2_e(c.tc / 2.2)), walking = c.tc < 2.2;
    k2_cam(lerp(620, 640, c.u), 470, lerp(1.4, 1.52, k2_e(c.u)), () => k2_cafe(c, { oldEyes: 'shut', mid: () => {
      shadowAt(wx, 690, 70); ks_holder({ x: wx, y: 690, s: 0.62, t, walk: walking ? 1 : 0, face: 1, pose: walking ? 'stand' : 'wave', mouth: 'smile', hair: 'hat', hatCol: '#4a4036' }, 4);
    } }));
    ks_tag(1040, 110, 'AGE 20', ks_u(c, 'twenty'), 32);
    ks_tag(1000, 190, 'LOCAL GODFATHER', ks_u(c, 'godfather'), 30);
  } else if (n === 1) {   // two young men lean in to hear his instructions, nodding (seen from behind)
    k2_cam(650, 480, 1.6, () => k2_cafe(c, { vic: { pose: 'point', face: 1, mouth: 'talk' }, front: () => {
      for (const [x, k] of [[500, 0], [800, 1]]) { X.save(); X.translate(x, 760); X.rotate((k ? -1 : 1) * (0.1 + 0.05 * Math.max(0, Math.sin(t * 4 + k * 1.3)))); shadowAt(0, 0, 90); ks_gang({ x: 0, y: 0, s: 0.72, t, col: k ? '#3a3f4a' : '#2f3a33', hairCol: '#1a1512' }); X.restore(); }
    } }));
  } else {   // a waiter brings a coffee on the house; an old man tips his hat
    const arrive = k2_e(c.tc / 1.8), wx = lerp(1150, 790, arrive), set = c.tc > 1.9, tip = clamp(Math.sin(clamp((c.tc - 2.2) / 1.6) * Math.PI));
    k2_cam(620, 470, 1.45, () => k2_cafe(c, { hat: tip, oldMouth: 'smile', mid: () => {
      if (set) k2_cup(690, 600, 0.9);
      shadowAt(wx, 690, 70); person({ x: wx, y: 690, s: 0.62, t, walk: c.tc < 1.8 ? 1 : 0, face: -1, pose: set ? 'stand' : 'carry', col: '#f4f1ea', col2: '#1b1c26', tie: '#111', hair: 'side', hairCol: '#2a1a10', legCol: '#1b1c26', mouth: 'smile',
        hold: set ? null : (hx, hy) => { rr(hx - 34, hy - 4, 68, 8, 3); fs('#c9ccd2', 2); k2_cup(hx, hy - 4, 1.4); } });
    } }));
    ks_tag(1000, 130, 'FOLK HERO', ks_u(c, 'hero'), 32);
  }
}, { push: [1, 1] });
def('godfather:paper_cu', c => {   // the newspaper clipping on the cafe table, words circled
  X.fillStyle = '#f4f1ea'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 30; i++) line(-200 + i * 70, -200, -200 + i * 70 + 300, 920, 10, 'rgba(192,57,43,.08)');
  k2_cup(1080, 560, 3.2);
  X.save(); X.translate(560, 380); X.rotate(-0.05); ks_shadow(0, 0, 760, 520, 0.3); rr(-380, -260, 760, 520, 3); fs('#efeadb', 2.5);
  bigText(0, -222, 'THE LAMPLIGHT GAZETTE', 28, '#333', 'center', 'Anton'); line(-340, -196, 340, -196, 2);
  bigText(-340, -160, 'AS REPORTED BY THE TIMES', 24, '#111', 'left', 'Anton');
  for (let i = 0; i < 8; i++) line(-340, -112 + i * 44, 340 - (i % 3) * 60, -112 + i * 44, 4, 'rgba(0,0,0,.25)');
  const words = [['CHARMING', -200, -68], ['RUTHLESS', 60, 20], ['INTELLIGENT', -140, 108]];
  words.forEach(([w, x, y], i) => { rr(x - 110, y - 22, 220, 44, 4); X.fillStyle = '#efeadb'; X.fill(); bigText(x, y, w, 34, '#111', 'center', KS_TYPE);
    const k = clamp(c.tc / 0.25 - i * 0.9); if (k > 0) { X.beginPath(); X.ellipse(x, y, 130, 34, -0.04, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2.1 * k); X.lineWidth = 6; X.strokeStyle = '#c0392b'; X.stroke(); } });
  X.restore();
}, { push: [1.05, 1.12], focus: [560, 380] });
def('godfather:viccei_cu', c => {   // charming, ruthless and intelligent: the grin, then the sunglasses go back on
  k2_cam(640, 460, 2.0, () => ks_ascoli(c.t, { scooter: false, chair: false }));
  shade(0.15);
  const s = 2.2, px = 760, py = 860, on = 1 - k2_e((c.t - (c.start + c.dur - 0.9)) / 0.45);
  k2_vic({ x: px, y: py, s, t: c.t, face: -1, eyes: 'sly', mouth: 'smile' });
  k2_shades(px, py, s, -1, on);
  ks_tag(260, 200, 'CHARMING', ks_u(c, 'charming'), 34);
  ks_tag(250, 340, 'RUTHLESS', ks_u(c, 'ruthless'), 34, '#c0392b');
  ks_tag(280, 480, 'INTELLIGENT', ks_u(c, 'intelligent'), 34);
}, { push: [1, 1.05], focus: [760, 300] });
def('godfather:police_car', c => {   // a police car crawls past; the officer stares; Viccei raises his glass on "differently"
  const t = c.t, cx = lerp(240, 640, c.u), raise = c.t >= c.w('differently') - 0.1;
  k2_cam(640, 480, 1.45, () => k2_cafe(c, { car: () => k2_polizia(cx, 610, 1.25, 1, t, 1), vic: { pose: raise ? 'point' : 'carry', face: -1, hold: raise ? null : (hx, hy) => k2_glass(hx, hy + 10, 1.2) },
    mid: () => { if (raise) { const s = 0.62, hx = 650 - 92 * s, hy = 650 + 24 * s + (-136) * s; k2_glass(hx, hy + 10, 1.3); } } }));
}, { push: [1, 1.04] });
// ======================================================================================================================
// FLED (the map of Europe)
// ======================================================================================================================
const k2_BEL = [578, 352];
function k2_prison(x, y, s, door = 0, t = 0) {   // a little prison icon: walls, barred windows, a door that swings open
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, 2, 64, 9); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-60, -64, 120, 64, 2); fs('#8a8f97', 2.5); for (let i = 0; i < 5; i++) { rr(-56 + i * 24, -74, 16, 12, 1); fs('#8a8f97', 2); }
  for (const k of [-1, 1]) { rr(k * 36 - 12, -50, 24, 20, 1); fs('#2a2e36', 1.5); for (let j = 0; j < 3; j++) line(k * 36 - 6 + j * 6, -50, k * 36 - 6 + j * 6, -30, 1.5, '#c9ccd2'); }
  rr(-12, -34, 24, 34, 1); fs('#0e1014', 2); X.save(); X.translate(-12, -34); X.scale(1 - door * 0.8, 1); rr(0, 0, 24, 34, 1); fs('#5a4636', 2); X.restore();
  X.restore();
}
function k2_mapFig(x, y, s, t, walk, f = -1) { shadowAt(x, y, 70 * s, 0.3); ks_viccei({ x, y, s, t, walk: walk ? 1 : 0, face: f, shades: 1 }); }
function k2_files(x, y, n, s = 1) { for (let i = 0; i < n; i++) { const col = i % 6, row = Math.floor(i / 6); X.save(); X.translate(x + (col - 2.5) * 30 * s + (rnd(i) - 0.5) * 4, y - row * 7 * s); X.rotate((rnd(i + 3) - 0.5) * 0.12); rr(-14 * s, -4 * s, 28 * s, 8 * s, 1); fs(i % 5 === 0 ? '#c9a24a' : '#d9b97a', 1.2); X.restore(); } }
function k2_fledMap(c, o = {}) {   // the whole map state at time c.t
  const t = c.t, place = ks_mapEU(t), L = place('London'), A = place('Ascoli');
  const tLine = c.w('never'), tLon = c.w('london'), lineU = clamp((t - tLine) / 3.2);
  const pr = k2_pop((t - c.w('convicted')) / 0.4), doorU = k2_e((t - c.w('let') - 0.2) / 0.5);
  if (pr > 0) k2_prison(A[0] + 30, A[1] + 8, 0.42 * pr, doorU, t);
  if (lineU > 0) { const mx = (A[0] + L[0]) / 2, my = (A[1] + L[1]) / 2 - 60; X.save(); X.setLineDash([12, 10]); X.lineDashOffset = -t * 20; X.beginPath(); X.moveTo(A[0], A[1]);
    const N = 40, k = lineU; for (let i = 1; i <= N * k; i++) { const u = i / N; X.lineTo((1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * mx + u * u * L[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * my + u * u * L[1]); } X.lineWidth = 5; X.strokeStyle = '#c0392b'; X.stroke(); X.restore(); }
  const fileU = clamp((t - c.w('fifty')) / 1.3); if (fileU > 0) k2_files(A[0] - 50, A[1] - 40, Math.round(57 * fileU), 1);
  for (const [nm, p, w] of [['FRANCE', place('Paris'), 'france'], ['BELGIUM', k2_BEL, 'belgium']]) { const u = k2_pop((t - c.w(w)) / 0.35); if (u > 0) { X.save(); X.translate(p[0], p[1]); X.scale(u, u); circ(0, 0, 22); fs('#f4efe2', 2.5); bigText(0, 2, '?', 32, '#c0392b', 'center', 'Anton'); X.restore(); } }
  // the tiny figure: walks out of the prison door, then along the line to London
  const tOut = c.w('let') + 0.5, figU = clamp((t - tOut) / (tLon - tOut));
  if (t > tOut - 0.05) { const doorX = A[0] + 30, mx = (A[0] + L[0]) / 2, my = (A[1] + L[1]) / 2 - 60;
    let fx, fy; if (t < tLine) { const k = clamp((t - tOut) / (tLine - tOut)); fx = lerp(doorX, A[0], k); fy = A[1] + 8; }
    else { const u = clamp((t - tLine) / (tLon - tLine)); fx = (1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * mx + u * u * L[0]; fy = (1 - u) * (1 - u) * (A[1] + 8) + 2 * (1 - u) * u * my + u * u * (L[1] + 8); }
    k2_mapFig(fx, fy, 0.11, t, t < tLon, -1); }
  const st = k2_pop((t - tLon) / 0.4); if (st > 0) { X.save(); X.translate(L[0], L[1] - 4); X.scale(st, st); X.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 9 : 22; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); fs('#f2c14e', 2.5); X.restore(); }
  circ(L[0], L[1], 6); fs('#1b1c26', 0); bigText(L[0] - 4, L[1] + 26, 'LONDON', 16, 'rgba(40,30,20,.85)', 'center', 'Anton');
  circ(A[0], A[1], 5); fs('#1b1c26', 0); bigText(A[0] + 70, A[1] - 22, 'ASCOLI', 14, 'rgba(40,30,20,.85)', 'center', 'Anton');
  if (o.after) o.after(place);
}
def('fled:map_eu', c => {
  const n = ks_n(c);
  if (n === 0) {   // 1985: convicted in Italy; glide in over Italy
    k2_cam(lerp(820, 900, k2_e(c.u)), lerp(470, 540, k2_e(c.u)), lerp(1.35, 1.9, k2_e(c.u)), () => k2_fledMap(c, { after: () => {
      const A = KS_EU.places.Ascoli; k2_wtag(A[0] - 120, A[1] - 120, '1985', ks_u(c, '1985'), 22); k2_wtag(A[0] - 150, A[1] - 70, 'ARMS', ks_u(c, 'arms'), 16, '#c0392b'); k2_wtag(A[0] - 60, A[1] - 70, 'ROBBERY', ks_u(c, 'robbery'), 16, '#c0392b'); } }));
  } else if (n === 1) {   // the dotted line runs right to left to London; the camera follows it
    k2_cam(lerp(860, 640, k2_e(c.u)), lerp(500, 400, k2_e(c.u)), lerp(1.6, 1.15, k2_e(c.u)), () => k2_fledMap(c));
  } else if (n === 2) {   // France and Belgium: two question marks
    k2_cam(600, 420, 1.3, () => k2_fledMap(c));
  } else {   // he moved to London: the figure arrives, the line ends in a star
    k2_cam(lerp(600, 440, k2_e(c.u)), lerp(420, 340, k2_e(c.u)), lerp(1.3, 1.9, k2_e(c.u)), () => k2_fledMap(c));
  }
}, { push: [1, 1] });
def('fled:map_prison', c => {   // close on the prison: the door opens with a TEMPORARY RELEASE tag, the figure strolls out
  const A = KS_EU.places.Ascoli;
  k2_cam(A[0] + 20, A[1] + 4, lerp(3.4, 3.7, c.u), () => { k2_fledMap(c, { after: () => {
    const d = k2_e((c.t - c.w('let') - 0.2) / 0.5); X.save(); X.translate(A[0] + 42, A[1] + 2); X.rotate(0.1 + Math.sin(c.t * 3) * 0.06 * d); line(-12, -6, 0, 10, 0.8, '#8a7a5a');
    X.translate(10, 18); rr(-26, -6, 52, 12, 2); fs('#e8d6a8', 0.8); bigText(0, -1, 'TEMPORARY', 5, '#2a2a2a', 'center', 'Anton'); bigText(0, 4, 'RELEASE', 5, '#2a2a2a', 'center', 'Anton'); X.restore(); } }); });
}, { push: [1, 1] });
def('fled:map_italy', c => {   // 57 tiny case files pop up over Italy
  const A = KS_EU.places.Ascoli;
  k2_cam(A[0] - 60, A[1] - 40, lerp(2.3, 2.5, c.u), () => k2_fledMap(c));
  const u = ks_u(c, 'fifty', 0.35); if (u > 0) { ks_screen(() => { X.save(); X.translate(330, 160); X.rotate(-0.04); rr(-120, -70, 240, 140, 6); fs('#f4efe2', 3); counter(0, -10, 57, clamp(c.since('fifty') / 1.3), 80, '#c0392b'); bigText(0, 46, 'ROBBERIES', 24, '#2a2a2a', 'center', 'Anton'); X.restore(); }); }
}, { push: [1, 1] });
// ======================================================================================================================
// LONDON LIFE (a party doorway at night)
// ======================================================================================================================
function k2_party(c, o = {}) {
  const t = c.t; nightSky('#0b1020', '#1f2740', 40);
  rr(60, 30, 1160, 580, 2); fs('#7a7568', 3); for (let r = 0; r < 3; r++) { rr(50, 150 + r * 130, 1180, 10, 0); fs('#6a665a', 1.5); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = 110 + i * 190, y = 60 + r * 130; if (i === 3 && r === 1) continue; rr(x, y, 80, 90, 3); fs('#f2c46a', 2.5); glow(x + 40, y + 45, 90, 'rgba(255,200,110,A)', 0.35);
    const bob = Math.sin(t * 5 + i * 2 + r) * 4; X.fillStyle = 'rgba(60,30,30,.55)'; circ(x + 30, y + 54 + bob, 12); X.fill(); rr(x + 18, y + 64 + bob, 24, 30, 8); X.fill(); circ(x + 58, y + 50 - bob, 11); X.fill(); }
  for (let i = 0; i < 18; i++) { const x = 480 + i * 18, y = 312 + Math.sin(i / 17 * Math.PI) * 26; circ(x, y, 5); fs(['#f2c14e', '#e85a5a', '#6ad0a0'][i % 3], 1); glow(x, y, 16, 'rgba(255,220,140,A)', 0.4 + 0.2 * Math.sin(t * 6 + i)); }
  for (const x of [470, 790]) { rr(x, 300, 26, 300, 4); fs('#b8b4a8', 2.5); rr(x - 8, 290, 42, 16, 3); fs('#b8b4a8', 2); }
  rr(530, 330, 220, 270, 3); fs('#2a1a14', 3); X.save(); rr(546, 346, 188, 254, 2); X.clip(); X.fillStyle = '#f2b45a'; X.fillRect(546, 346, 188, 254); glow(640, 470, 200, 'rgba(255,230,160,A)', 0.6);
  for (let i = 0; i < 4; i++) { const x = 570 + i * 46 + Math.sin(t * 2 + i) * 8; X.fillStyle = 'rgba(70,30,30,.6)'; circ(x, 470, 16); X.fill(); rr(x - 16, 486, 32, 90, 10); X.fill(); } X.restore();
  glow(640, 520, 360, 'rgba(255,200,110,A)', 0.35);
  for (let i = 0; i < 3; i++) { rr(500 - i * 20, 600 + i * 8, 280 + i * 40, 10, 2); fs('#d8d2c2', 2); }
  for (const x of [430, 850]) { rr(x - 22, 560, 44, 40, 4); fs('#7a4a2e', 2); circ(x, 520, 40); fs('#2f6a4a', 2.5); line(x, 560, x, 540, 4); }
  X.fillStyle = '#8a8478'; X.fillRect(-200, 600, W + 400, 40); rr(-200, 636, W + 400, 6, 0); fs('#6a665c', 1.5); X.fillStyle = '#23262e'; X.fillRect(-200, 642, W + 400, 200);
  for (let i = 0; i < 8; i++) { ell(80 + i * 170, 690, 60, 5); X.fillStyle = 'rgba(255,190,100,.1)'; X.fill(); }
  X.fillStyle = 'rgba(10,14,40,.38)'; X.fillRect(-200, -200, W + 400, 840); glow(640, 470, 200, 'rgba(255,220,150,A)', 0.4);
  streetLamp(120, 610, t);
  if (o.behind) o.behind();
  if (o.doorman !== false) { shadowAt(890, 612, 70); person({ x: 890, y: 610, s: 0.62, face: -1, t, col: '#1b1c26', col2: '#f4f1ea', tie: '#111', hair: 'bald', mouth: '' }); }
  if (o.front) o.front();
}
function k2_guest(x, y, s, t, i, o = {}) { person(Object.assign({ x, y, s, t, face: i % 2 ? -1 : 1, col: ['#b0306a', '#2f7a9a', '#d8a030'][i % 3], hair: i % 2 ? 'long' : 'bob', hairCol: ['#2a1a10', '#8a5a2a', '#1a1a1a'][i % 3], legCol: '#2a2a2a', mouth: 'smile' }, o)); }
def('london_life:party_door', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) {   // he steps out of the red car and walks to the door
    const out = k2_e(c.tc / 0.5), wx = c.tc < 0.6 ? 330 : lerp(330, 600, k2_e((c.tc - 0.6) / 2.2)), walking = c.tc > 0.6 && c.tc < 2.8;
    k2_cam(640, lerp(420, 400, c.u), lerp(1.08, 1.16, k2_e(c.u)), () => k2_party(c, { front: () => {
      k2_guest(700, 610, 0.62, t, 0); k2_guest(780, 610, 0.62, t, 1);
      shadowAt(wx, 625, 80); ks_viccei({ x: wx, y: 622, s: 0.66, t, walk: walking ? 1 : 0, face: 1, mouth: 'smile', keys: !walking ? 1 : 0 });
      k2_sports(260, 712, 1.25, 1, t, { door: 1 - k2_e((c.tc - 0.8) / 0.3) * 0 });
    } }));
    ks_tag(1040, 110, 'LONDON', ks_u(c, 'london', 0.35, c.start - 1), 32);
  } else {   // three beats: a cork pops (parties), the car door slams (fast cars), the women laugh
    const tp = c.w('parties'), tc_ = c.w('fast'), tw = c.w('women'), spread = k2_e((t - tp) / 0.3);
    const doorU = 1 - k2_e((t - tc_ + 0.15) / 0.2), laugh = t > tw - 0.1;
    k2_cam(640, 410, lerp(1.14, 1.2, c.u), () => k2_party(c, { front: () => {
      const cu = (t - tp) / 0.9; k2_guest(390, 612, 0.62, t, 2, { pose: 'carry', mouth: cu > 0 ? 'o' : 'smile', hold: (hx, hy) => { X.save(); X.translate(hx, hy); X.rotate(-0.5); rr(-6, -46, 12, 50, 4); fs('#2f5a2a', 2); rr(-5, -56, 10, 12, 2); fs('#d8b45a', 1.5); X.restore(); } });
      if (cu > 0 && cu < 1) { const bx = 390 + 22 + cu * 120, by = 470 - Math.sin(cu * Math.PI) * 200 - cu * 40; rr(bx - 5, by - 7, 10, 14, 3); fs('#c9a07a', 2); for (let i = 0; i < 6; i++) { circ(412 + i * 6 + rnd(i) * 10, 470 - i * 9 - cu * 20, 6 - i * 0.6); fs('rgba(255,250,230,.85)', 1); } k2_burst(412, 470, 40, cu * 2); }
      const jig = laugh ? Math.abs(Math.sin(t * 12)) * 5 : 0;
      k2_guest(530, 612 - jig, 0.62, t, 0, { eyes: laugh ? 'shut' : 'dot', mouth: laugh ? 'o' : 'smile', face: 1 });
      k2_guest(760, 612 - jig, 0.62, t, 1, { eyes: laugh ? 'shut' : 'dot', mouth: laugh ? 'o' : 'smile', face: -1 });
      shadowAt(640, 625, 80); ks_viccei({ x: 640, y: 622, s: 0.66, t, pose: spread > 0 ? 'handsUp' : 'stand', up: spread * 0.75, mouth: 'smile', face: 1 });
      k2_sports(230, 712, 1.25, 1, t, { door: doorU }); if (t > tc_ - 0.15 && t < tc_ + 0.35) k2_burst(160, 650, 60, (t - tc_ + 0.15) / 0.5, '#f4f1ea');
    } }));
    ks_tag(260, 90, 'PARTIES', ks_u(c, 'parties'), 30); ks_tag(640, 90, 'FAST CARS', ks_u(c, 'fast'), 30); ks_tag(1020, 90, 'WOMEN', ks_u(c, 'women'), 30);
  }
}, { push: [1, 1] });
def('london_life:viccei_cu', c => {   // smiling into a flashbulb
  k2_cam(640, 470, 2.1, () => k2_party(c, { doorman: false })); shade(0.3);
  const s = 2.25, px = 640, py = 880, fl = [0.25, 1.05, 1.6].map(x => (c.tc - x) / 0.35), on = fl.some(u => u > 0 && u < 0.25);
  ks_viccei({ x: px, y: py, s, t: c.t, face: 1, eyes: on ? 'shut' : 'dot', mouth: 'smile' });
  for (const u of fl) { k2_burst(170, 140, 140, u * 1.4); if (u > 0 && u < 1) glow(170, 140, 300, 'rgba(255,255,240,A)', 0.9 * (1 - u)); }
  for (const u of fl) k2_flash(u);
}, { push: [1, 1.05], focus: [640, 300] });
// ======================================================================================================================
// PHONE (the night street; the far door)
// ======================================================================================================================
const K2_CAR = { x: 760, y: 700, s: 1.35 };
function k2_street(c, o = {}) {
  const t = c.t;
  ks_road(t, { cat: false, behind: () => {
    if (o.officers) o.officers();
    if (o.police !== undefined) ks_policeCar(o.police, 700, 1.15, 1, t, 1);
    k2_sports(K2_CAR.x, K2_CAR.y, K2_CAR.s, 1, t, { door: 0, inside: o.inside });
    if (o.after) o.after();
  } });
  rr(180, 470, 260, 30, 2); fs('#4a4040', 2.5); k2_cat(300, 470, 0.9, t, o.catLook || 0);
}
def('phone:street_night', c => {
  const n = ks_n(c), t = c.t, vicIn = () => { circ(-6, -76, 13); fs(KS_CAST.viccei.skin, 1.5); X.beginPath(); X.arc(-6, -78, 13, Math.PI * 1.05, Math.PI * 1.95); fs(KS_CAST.viccei.hairCol, 0); circ(-1, -78, 1.5); fs(INK, 0); circ(4, -78, 1.5); fs(INK, 0); };
  const officers = (look) => { for (const [x, i] of [[830, 0], [930, 1]]) { person({ x, y: 640, s: 0.66, t, face: -1, col: '#1c2540', col2: '#cfdbe8', tie: '#111', hair: 'cap', badge: '#c9c9c9', legCol: '#1c2540', eyes: look ? 'down' : 'dot', pose: i && look ? 'phone' : 'stand' }); } };
  if (n === 0) {   // the quiet street, his red car at the kerb; Italian police have sent his prints to Scotland Yard
    k2_cam(640, 400, lerp(1.0, 1.06, c.u), () => k2_street(c, { inside: vicIn }));
    ks_tag(900, 110, 'ITALY → SCOTLAND YARD', ks_u(c, 'scotland'), 26); ks_tag(900, 175, 'HIS FINGERPRINTS', ks_u(c, 'fingerprints'), 26);
  } else if (n === 1) {   // one day: a police car pulls in behind his car
    k2_cam(640, 400, 1.04, () => k2_street(c, { inside: vicIn, police: lerp(-120, 330, k2_e(c.tc / 0.6)) }));
  } else if (n === 2) {   // two officers at the driver's window
    k2_cam(700, 420, 1.12, () => k2_street(c, { inside: vicIn, police: 330, officers: () => officers(false) }));
    ks_bub(c, Math.max(0.2, c.w('stopped') - c.start), 1060, 230, ['Wait there, sir.'], { tail: [930, 450] });
  } else {   // and ran: the car empty, a figure sprinting off right; the cat's head follows
    const rx = lerp(820, 1500, clamp(c.tc / 1.0));
    k2_cam(640, 400, 1.0, () => k2_street(c, { police: 330, officers: () => officers(true), catLook: clamp(c.tc * 2) * 1, after: () => {
      shadowAt(rx, 712, 80); ks_viccei({ x: rx, y: 710, s: 0.62, t, walk: 1, face: 1, eyes: 'wide' }); } }));
  }
}, { push: [1, 1] });
def('phone:squad_board', c => {   // a telex from Italy lands on a Scotland Yard desk: probably in London
  const t = c.t, land = k2_e(c.tc / 0.8), py = lerp(-120, 478, land), rot = lerp(0.6, -0.06, land) + (land < 1 ? Math.sin(c.tc * 9) * 0.15 * (1 - land) : 0);
  k2_cam(lerp(860, 950, k2_e(c.u)), lerp(420, 450, k2_e(c.u)), lerp(1.4, 1.9, k2_e(c.u)), () => {
    ks_squad(c, { behind: () => { ks_det({ x: 1075, y: 560, s: 0.7, pose: 'sit', face: -1, t, eyes: land >= 1 ? 'down' : 'dot' }); } });
    X.save(); X.translate(900, py); X.rotate(rot); X.scale(0.75, 0.75); ks_shadow(0, 0, 200, 150, 0.3); rr(-100, -75, 200, 150, 2); fs('#f6efd2', 2);
    bigText(-86, -56, 'TELEX · ROMA', 15, '#555', 'left', KS_TYPE); bigText(-86, -24, 'RE: VICCEI', 18, '#1d1d22', 'left', KS_TYPE); bigText(-86, 6, 'PROBABLY IN', 18, '#1d1d22', 'left', KS_TYPE); bigText(-86, 34, 'LONDON', 22, '#c0392b', 'left', KS_TYPE); X.restore();
  });
  ks_tag(250, 110, 'FROM ITALY', ks_cu(c, 0.35, 0.6), 30);
}, { push: [1, 1] });
def('phone:radio_cu', c => {   // an officer speaking into his radio
  const t = c.t; k2_cam(800, 430, 1.9, () => ks_road(t, { cat: false })); shade(0.25);
  const s = 2.1, px = 600, py = 860;
  person({ x: px, y: py, s, t, face: 1, col: '#1c2540', col2: '#cfdbe8', tie: '#111', hair: 'cap', badge: '#c9c9c9', mouth: 'talk', eyes: 'down', pose: 'carry',
    hold: (hx, hy) => { rr(hx - 18, hy - 70, 36, 74, 8); fs('#2a2a2e', 2.5); line(hx + 10, hy - 70, hx + 14, hy - 120, 5); rr(hx - 12, hy - 56, 24, 18, 3); fs('#4a4a50', 1.5); circ(hx, hy - 20, 6); fs(Math.sin(t * 8) > 0 ? '#6f6' : '#262', 1.5); } });
  for (let i = 0; i < 3; i++) { const u = ((c.tc * 1.4 + i / 3) % 1); X.beginPath(); X.arc(px + 140, py - 520, 30 + u * 120, -0.6, 0.6); X.lineWidth = 4; X.strokeStyle = `rgba(200,220,255,${0.6 * (1 - u)})`; X.stroke(); }
  const on = Math.sin(t * 10) > 0; glow(1280, 200, 600, 'rgba(60,110,255,A)', on ? 0.35 : 0.1);
}, { push: [1, 1.05], focus: [600, 300] });
def('phone:carphone_cu', c => {   // a mitten hand pointing at a chunky 1980s car phone
  const t = c.t; X.fillStyle = '#14161c'; X.fillRect(-200, -200, W + 400, H + 400);
  X.save(); rr(80, 30, 1120, 300, 30); X.clip(); X.fillStyle = '#1c2638'; X.fillRect(80, 30, 1120, 300); rain(t, 120, 0.35, 300); const on = Math.sin(t * 10) > 0; glow(200, 200, 500, 'rgba(60,110,255,A)', on ? 0.4 : 0.1); X.restore();
  rr(-200, 300, W + 400, 90, 20); fs('#2a2c32', 3); X.beginPath(); X.arc(260, 560, 220, Math.PI * 1.1, Math.PI * 1.9); X.lineWidth = 26; X.strokeStyle = '#1b1c20'; X.stroke();
  rr(560, 400, 300, 340, 20); fs('#24262c', 3);
  X.save(); X.translate(710, 520); rr(-110, -60, 220, 120, 14); fs('#1a1a1e', 3); rr(-92, -84, 184, 50, 20); fs('#2e2e34', 3); rr(-60, -40, 120, 30, 3); fs('#3a6a4a', 2); ks_fit(0, -25, 'CALL', 100, 16, '#9aff9a', KS_TYPE);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { rr(-80 + i * 42, 0 + r * 18, 34, 13, 3); fs('#c9ccd2', 1.5); }
  X.beginPath(); for (let i = 0; i < 40; i++) { const a = i * 0.8; X.lineTo(110 + i * 4, 30 + Math.sin(a) * 10 + i * 2); } X.lineWidth = 4; X.strokeStyle = '#111'; X.stroke(); X.restore();
  const pu = k2_e(ks_u(c, 'car', 0.4, c.start)), hx = lerp(1200, 860, pu), hy = lerp(760, 520, pu) + Math.sin(t * 6) * 3 * pu;
  X.save(); X.translate(hx, hy); X.rotate(-0.785); rr(-28, 20, 56, 420, 18); fs(KS_CAST.viccei.col); rr(-32, 10, 64, 30, 8); fs(KS_CAST.viccei.col2, 2.5); circ(0, 0, 34); fs(KS_CAST.viccei.skin, 3); X.restore();
  X.save(); X.translate(hx, hy); X.rotate(-0.785); rr(-9, -84, 18, 60, 9); fs(KS_CAST.viccei.skin, 3); circ(0, 0, 34); fs(KS_CAST.viccei.skin, 0); X.restore();
}, { push: [1, 1.06], focus: [710, 520] });
def('phone:car_far', c => {   // from the far side: the passenger door opens, a figure slides out low
  const t = c.t, d = k2_e(c.tc / 0.35), sl = k2_e((c.tc - 0.3) / 0.7);
  ks_road(t, { cat: false, behind: () => {} }); shade(0.15);
  const on = Math.sin(t * 10) > 0; glow(1200, 520, 420, 'rgba(60,110,255,A)', on ? 0.45 : 0.15);
  k2_sports(640, 700, 1.9, -1, t, { door: 0 });
  X.save(); X.translate(640 + 46 * 1.9, 700 - 26 * 1.9); X.scale(1.9, 1.9); X.fillStyle = '#0c0e12'; X.fillRect(-66, -40, 66, 40); X.restore();
  shadowAt(lerp(700, 520, sl), 712, 110); ks_viccei({ x: lerp(700, 520, sl), y: 712, s: 0.62, t, pose: 'kneel', face: -1, eyes: 'sly' });
  X.save(); X.translate(640 + 46 * 1.9, 700 - 26 * 1.9); X.scale(1.9, 1.9); poly([[0, 0], [-lerp(66, 20, d), 0 + d * 6], [-lerp(66, 20, d), -40 - d * 8], [0, -40]]); fs('#e24a3a', 2.5); X.restore();
}, { push: [1, 1.04], focus: [640, 600] });
// ======================================================================================================================
// BRANCH (desk)
// ======================================================================================================================
function k2_branchDesk(c) {
  const t = c.t, inK = k2_e((t - c.sh.start) / 0.6), in2 = k2_e((t - c.w('second')) / 0.5), key = (t - c.w('viccei', c.w('london'))) / 0.45, shake = (t - c.w('made')) / 0.4;
  ks_desk(t);
  k2_bldCard(lerp(-300, 380, inK), 330, 1.05, -0.05, 'KNIGHTSBRIDGE', '#a8644c', { sign: 'SAFE DEPOSIT CENTRE' });
  if (in2 > 0) k2_bldCard(lerp(1600, 900, in2), 350, 1.05, 0.05, 'NORTH LONDON BRANCH', '#6a6a5a', { shop: '#2a3a3a', sign: 'SAFE DEPOSIT' });
  if (key > 0) { const k = k2_e(key), s = lerp(2.6, 0.9, k); k2_boxKey(890, lerp(140, 300, k), s, lerp(0.8, 0.25, k), k >= 1 ? "VICCEI'S BOX" : ''); if (key > 1 && key < 1.6) k2_burst(890, 300, 80, (key - 1) / 0.6, '#f2e6a0'); }
  if (shake > 0) { const k = k2_e(shake), sh = k >= 1 ? Math.sin((t - c.w('made')) * 14) * 12 : 0; X.save(); X.translate(640, 560);
    k2_paperHand(lerp(-500, -54, k), sh, 0.75, 0, KS_CAST.viccei.col, KS_CAST.viccei.skin); X.scale(-1, 1); k2_paperHand(lerp(-500, -54, k), sh, 0.75, 0, KS_CAST.latif.col, KS_CAST.latif.skin); X.restore();
    k2_wtag(470, 640, 'VICCEI', shake - 1.2, 28); k2_wtag(810, 640, 'THE OWNER', shake - 1.4, 28); }
}
def('branch:desk_top', c => { const n = ks_n(c); k2_cam(n === 2 ? 640 : 640, n === 2 ? 470 : 360, n === 2 ? 1.25 : n === 1 ? lerp(1.05, 1.08, c.u) : lerp(1, 1.05, c.u), () => k2_branchDesk(c)); }, { push: [1, 1] });
def('branch:key_cu', c => { k2_cam(890, 340, lerp(1.9, 2.05, c.u), () => k2_branchDesk(c)); }, { push: [1, 1] });
// ======================================================================================================================
// WAY OUT (Latif's office after hours)
// ======================================================================================================================
function k2_office(c, o = {}) {
  const t = c.t;
  ks_office(t, Object.assign({ bills: 0.9, intray: 6, latif: o.latif === null ? null : Object.assign({ x: 580, face: 1, eyes: 'worry' }, o.latif || {}), front: () => {
    X.fillStyle = 'rgba(10,14,30,.12)'; X.fillRect(-200, -200, W + 400, H + 400);
    if (o.vic !== false) { const v = Object.assign({ x: 1035, y: 700, s: 0.98, t, face: -1, mouth: 'smile', eyes: 'sly' }, o.vic || {}); X.save(); X.translate(v.x, v.y); X.rotate(-0.1); X.translate(-v.x, -v.y); shadowAt(v.x, v.y, 90); ks_viccei(v); X.restore(); }
    if (o.front) o.front();
  } }, o.set || {}));
}
def('way_out:office_mid', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) {   // after hours: Latif behind the desk, Viccei leaning in
    k2_cam(lerp(760, 780, c.u), 420, lerp(1.1, 1.18, k2_e(c.u)), () => k2_office(c, { vic: { pose: c.tc > 2.5 ? 'point' : 'stand' } }));
    ks_tag(300, 90, 'SPRING 1987', ks_u(c, 'spring'), 30); ks_tag(300, 160, 'DESPERATE', ks_u(c, 'desperate'), 30, '#c0392b');
  } else if (n === 1) {   // rob his own vault: Latif looks down at the bills, then up
    const up = c.tc > 0.6; k2_cam(660, 420, 1.45, () => k2_office(c, { latif: { eyes: up ? 'wide' : 'down' }, vic: { pose: 'point' } }));
  } else {   // heavily in debt: the pen hovers over a sum that won't balance
    const hov = Math.sin(t * 3) * 6;
    k2_cam(lerp(600, 620, c.u), 440, lerp(1.5, 1.65, k2_e(c.u)), () => k2_office(c, { vic: { pose: 'stand' }, set: { tape: 60 + c.tc * 20, calcText: '- 0000 -' }, latif: { eyes: 'worry', sweat: 1, hold: (hx, hy) => { k2_pen(hx + 6, hy - 18 + hov, -1.9, 0.5); } } }));
    ks_tag(260, 100, 'HEAVILY IN DEBT', ks_u(c, 'debt'), 30, '#c0392b'); ks_tag(1000, 100, "OTHER PEOPLE'S VALUABLES", ks_u(c, 'valuables'), 26);
  }
}, { push: [1, 1] });
def('way_out:viccei_cu', c => {   // the grin; the Ferrari key ring spinning on his finger
  const t = c.t; k2_cam(900, 420, 1.9, () => k2_office(c, { latif: null, vic: false })); shade(0.2);
  const s = 2.2, px = 700, py = 860;
  ks_viccei({ x: px, y: py, s, t, face: -1, eyes: 'sly', mouth: 'smile', pose: 'carry', keys: 'spin' });
  ks_tag(1030, 140, 'A WAY OUT', ks_u(c, 'way'), 34);
}, { push: [1, 1.05], focus: [700, 300] });
def('way_out:desk_top', c => {   // Who robs himself? the pencil stops mid-sum on the ledger
  const t = c.t; ks_desk(t);
  X.save(); X.translate(640, 360); X.rotate(-0.04); ks_shadow(0, 0, 560, 600, 0.35); rr(-280, -300, 560, 600, 4); fs('#f2ecd8', 2.5);
  bigText(-240, -262, 'ACCOUNTS', 26, '#5a2e22', 'left', 'Anton'); for (let i = 0; i < 12; i++) line(-250, -220 + i * 42, 250, -220 + i * 42, 1.5, 'rgba(60,90,150,.35)'); line(120, -240, 120, 250, 2, 'rgba(180,60,60,.5)');
  for (let i = 0; i < 7; i++) { const yy = -200 + i * 42; X.save(); X.beginPath(); for (let k = 0; k < 10; k++) X.lineTo(-230 + k * 26, yy + Math.sin(k * 2 + i) * 6); X.lineWidth = 3; X.strokeStyle = '#3a3a5a'; X.stroke(); X.restore(); bigText(150, yy, '−£', 22, '#a8322a', 'left', 'Hand'); X.beginPath(); for (let k = 0; k < 4; k++) X.lineTo(180 + k * 14, yy + Math.sin(k * 3 + i) * 5); X.lineWidth = 3; X.strokeStyle = '#a8322a'; X.stroke(); }
  line(120, 106, 250, 106, 3, '#333'); bigText(-230, 140, 'TOTAL', 24, '#333', 'left', 'Anton');
  const wr = clamp(c.tc / 0.5), px = 150 + wr * 40; if (wr > 0) { X.beginPath(); for (let k = 0; k <= 6 * wr; k++) X.lineTo(150 + k * 7, 140 + Math.sin(k * 2) * 5); X.lineWidth = 3; X.strokeStyle = '#a8322a'; X.stroke(); }
  X.restore();
  ks_pencil(640 + px + (wr < 1 ? Math.sin(t * 30) * 2 : 0), 360 + 140 - 4, -0.7, 1);
  const q = k2_pop((c.tc - 0.55) / 0.3); if (q > 0) { X.save(); X.translate(980, 300); X.scale(q, q); bigText(0, 0, '?', 120, '#a8322a', 'center', 'Anton'); X.restore(); }
}, { push: [1.05, 1.12], focus: [800, 480] });
function k2_nameTags(c, o = {}) {   // little name tags on the rented (lit) side-wall doors of the high vault view
  const v = ks_vview({ high: true }), P = (xw, yw, z) => [v.vx + xw / z, v.vy + yw / z], nz = 12, nr = 9, z0 = 1.0, y0 = v.top + 40, y1 = v.bot - 46, zs = (v.z1 - z0) / nz, ys = (y1 - y0) / nr;
  const names = ['MRS A.', 'MR K.', 'DR S.', 'MR P.', 'MS R.', 'MR J.', 'MRS H.', 'MR D.'];
  for (const side of [-1, 1]) { const xw = side * v.XW; for (let k = nz - 1; k >= -2; k--) for (let r = 0; r < nr; r++) {
    const za = z0 + k * zs + zs * 0.08, zb = z0 + (k + 1) * zs - zs * 0.08, ya = y0 + r * ys + ys * 0.08, yb = y0 + (r + 1) * ys - ys * 0.08; if (zb < 0.62) continue;
    const id = (side + 2) * 1000 + (k + 3) * 20 + r, st = ks_doorState(id, { lit: 1 }); if (!st.rented) continue;
    const a = P(xw, ya, za), b = P(xw, yb, zb), wpx = Math.abs(b[0] - a[0]); if (wpx < 22) continue;
    const cx = (a[0] + b[0]) / 2, cy = lerp(a[1], b[1], 0.75), sc = wpx / 70, sw = Math.sin(c.t * 2 + id) * 0.12;
    X.save(); X.translate(cx, cy); X.rotate(sw); X.scale(sc, sc); line(0, -14, 0, 0, 1.5, '#8a7a5a'); rr(-30, 0, 60, 22, 3); fs('#f4efe2', 1.5); ks_fit(0, 11, names[id % names.length], 52, 13, '#2a2a2a', 'Anton'); X.restore(); } }
}
def('way_out:vault_high', c => {   // the rented boxes, each with a little name tag
  const n = ks_n(c); k2_cam(640, 360, n === 0 ? lerp(1.0, 1.04, c.u) : lerp(1.04, 1.2, k2_e(c.u)), () => { ks_vault(c.t, { high: true, lit: 1 }); k2_nameTags(c); });
  if (n === 1) ks_tag(640, 640, 'HIS CUSTOMERS', ks_u(c, 'customers'), 32, '#c0392b');
}, { push: [1, 1] });
def('way_out:latif_cu', c => {   // Latif with a ring of keys in his hand: the somebody inside is the owner
  const t = c.t; k2_cam(560, 400, 1.9, () => ks_office(t, { latif: null })); shade(0.25);
  const s = 2.2, px = 600, py = 860;
  ks_latif({ x: px, y: py, s, t, face: 1, eyes: c.t > c.w('owner') - 0.2 ? 'down' : 'worry', pose: 'carry', hold: (hx, hy) => k2_keyRing(hx, hy - 6, 1.1, t) });
  ks_tag(1000, 520, 'THE OWNER', ks_u(c, 'owner'), 34);
}, { push: [1, 1.06], focus: [600, 300] });
// ======================================================================================================================
// INSURANCE (desk)
// ======================================================================================================================
const K2_PX = 560, K2_PY = 360, K2_PS = 0.95;
function k2_insurance(c, o = {}) {
  const t = c.t, cr = clamp((t - c.w('three') + 0.1) / 0.5), wr = clamp((t - c.w('three') - 0.35) / 1.4), hi = clamp((t - c.w('robbery') + 0.1) / 0.4), tk = clamp((t - c.w('robbery') - 0.3) / 0.4);
  ks_desk(t); k2_policy(K2_PX, K2_PY, K2_PS, 0, { cross: cr, write: wr, hi, tick: tk });
  if (o.after) o.after();
}
const k2_pp = (x, y) => [K2_PX + x * K2_PS, K2_PY + y * K2_PS];
def('insurance:desk_top', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) {   // the policy under the lamp: one million pounds
    k2_cam(600, 360, lerp(1.0, 1.08, k2_e(c.u)), () => k2_insurance(c, { after: () => { const [x, y] = k2_pp(-60, -150); ks_hand(x + 260 + Math.sin(t) * 6, y + 240, -0.4, 0.8, KS_CAST.latif.col, null, KS_CAST.latif.skin); k2_pen(1000, 520, 2.6, 1); } }));
    ks_tag(1080, 110, 'ONE MILLION', ks_u(c, 'million'), 28);
  } else {   // the pen laid down neatly beside the policy
    const k = k2_e(c.tc / 0.7);
    k2_cam(640, 360, lerp(1.08, 1.0, k2_e(c.u)), () => k2_insurance(c, { after: () => { k2_pen(lerp(900, 880, k), lerp(200, 420, k), lerp(2.2, Math.PI / 2, k), 1.1); if (k < 1) ks_hand(lerp(900, 880, k) + 10, lerp(200, 420, k) + 200, 0.05, 0.75, KS_CAST.latif.col, null, KS_CAST.latif.skin); } }));
    ks_tag(1080, 110, 'A CAREFUL MAN', ks_u(c, 'careful', 0.35, c.start), 28);
  }
}, { push: [1, 1] });
def('insurance:policy_cu', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) {   // the sum crossed out and the new figure written: three and a half million
    const wr = clamp((t - c.w('three') - 0.35) / 1.4), [x0, y0] = k2_pp(-120, -92);
    k2_cam(K2_PX, K2_PY - 120 * K2_PS, 1.9, () => k2_insurance(c, { after: () => { const px = x0 + 240 * wr, py = y0 + Math.sin(t * 24) * 3; k2_pen(px, py, -2.4 + Math.PI, 0.9); ks_hand(px + 40, py + 60, -0.6, 0.55, KS_CAST.latif.col, null, KS_CAST.latif.skin); } }));
  } else if (n === 1) {   // a finger runs down the small print, stops at ROBBERY, a little tick
    const stop = c.w('robbery'), k = clamp((t - c.start) / Math.max(0.3, stop - c.start)), fy = lerp(-40, k2_POL.robY, k2_e(k));
    k2_cam(K2_PX, K2_PY + 90 * K2_PS, 1.7, () => k2_insurance(c, { after: () => { const [fx, fyy] = k2_pp(-120, fy); ks_hand(fx - 120, fyy + 10, -1.2, 0.55, KS_CAST.latif.col, null, KS_CAST.latif.skin); } }));
  } else {   // ROBBERY under a magnifying glass
    const [rx, ry] = k2_pp(-140, k2_POL.robY), mu = k2_e(c.tc / 0.6);
    k2_cam(K2_PX, K2_PY + 140 * K2_PS, 1.5, () => k2_insurance(c, { after: () => {
      k2_mag(lerp(rx + 300, rx + 10, mu), lerp(ry + 200, ry, mu) + Math.sin(t * 2) * 4, 1.1, () => { X.save(); X.scale(1.7, 1.7); bigText(-2, 0, 'ROBBERY', 22, '#111', 'center', KS_TYPE); X.fillStyle = 'rgba(255,236,80,.45)'; X.fillRect(-48, -12, 96, 24); X.restore(); });
    } }));
    ks_tag(1000, 110, 'WHY CHECK?', ks_u(c, 'check'), 30, '#c0392b');
  }
}, { push: [1, 1] });
// ======================================================================================================================
// STUDY (the vault, the lobby)
// ======================================================================================================================
function k2_longBox(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-60, -16, 120, 32, 4); fs('#8a929e', 2.5); rr(-58, -16, 116, 8, 2); fs('#a3aab4', 1.5); rr(44, -8, 10, 16, 2); fs('#5d636c', 1.5); X.restore(); }
def('study:vault_wide', c => {   // down the aisle: Viccei walks left to right with his box, the attendant waits
  const t = c.t, xw = lerp(-320, 120, c.u), p = ks_vaultAt(xw, 1.55), a = ks_vaultAt(260, 2.5);
  k2_cam(lerp(560, 660, c.u), 360, 1.04, () => ks_vault(t, { lit: 0, behind: () => {
    shadowAt(a.x, a.y, 90 * a.s); ks_attendant({ x: a.x, y: a.y, s: a.s, t, face: -1, mouth: 'smile' });
    shadowAt(p.x, p.y, 90 * p.s); ks_viccei({ x: p.x, y: p.y, s: p.s, t, walk: 1, face: 1, pose: 'carry', hold: (hx, hy) => k2_longBox(hx - 10, hy + 6, 1) });
  } }));
  { const a2 = ks_vaultAt(260, 2.5), z = 1.04, sx = 640 + (a2.x - lerp(560, 660, c.u)) * z, sy = 360 + (a2.y - 200 * a2.s - 360) * z; ks_bub(c, Math.max(0.15, c.w('rents') - c.start + 0.2), sx + 170, sy - 120, ['Your box, sir.'], { tail: [sx + 20, sy - 30] }); }
}, { push: [1, 1] });
def('study:street_wide', c => {   // in through the street door, key in hand, a nod to the guard
  const t = c.t, wx = lerp(110, 360, k2_e(c.tc / 2.2)), walking = c.tc < 2.2, nod = Math.max(0, Math.sin(clamp((c.tc - 2.2) / 0.5) * Math.PI)) * 8;
  k2_cam(560, 380, 1.05, () => ks_lobby(t, { door: 1 - k2_e((c.tc - 1.6) / 0.6), behind: () => {
    ks_guard({ x: 800, y: 520, s: 0.82, t, face: -1, pose: c.tc > 2.3 ? 'wave' : 'stand', mouth: 'smile' });
  }, front: () => { shadowAt(wx, 562, 80); ks_viccei({ x: wx, y: 560 + nod, s: 0.82, t, walk: walking ? 1 : 0, face: 1, mouth: 'smile', pose: 'stand', hold: (hx, hy) => k2_boxKey(hx + 6, hy + 4, 0.35, 1.2) }); } }));
  ks_tag(1020, 110, 'COME AND GO', ks_u(c, 'come'), 30);
}, { push: [1, 1] });
def('study:ceiling_cam', c => {   // low angle: a ceiling camera, its red light off
  const t = c.t; X.fillStyle = '#20262f'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = -8; i <= 8; i++) line(640, 900, 640 + i * 220, -200, 2, 'rgba(0,0,0,.25)'); for (let r = 0; r < 6; r++) line(-200, 60 + r * 90 + r * r * 6, W + 200, 60 + r * 90 + r * r * 6, 2, 'rgba(0,0,0,.22)');
  stripLight(300, 80, 260, t, 0); stripLight(1000, 120, 220, t, 0);
  X.save(); X.translate(700, 190); X.rotate(Math.sin(t * 0.7) * 0.03); rr(-20, -140, 40, 110, 4); fs('#5d636c', 3); X.rotate(0.35); rr(-150, -30, 260, 110, 18); fs('#d8dce2', 3); rr(-190, -22, 50, 94, 10); fs('#2a2e36', 3); circ(-178, 25, 26); fs('#0c0e12', 2); circ(-182, 18, 7); fs('rgba(255,255,255,.3)', 0);
  circ(80, -6, 10); fs('#3a1a1a', 2); bigText(80, 22, 'REC', 14, '#555', 'center', 'Anton'); X.restore();
  const vs = 1.9; ks_viccei({ x: 220, y: 1020, s: vs, t, face: 1, eyes: 'sly', mouth: '' });
  ks_tag(980, 600, 'LIGHT OFF', ks_cu(c, 0.35, 0.8), 28, '#c0392b');
}, { push: [1, 1.08], focus: [700, 200] });
def('study:lobby_wide', c => {   // nobody asks: the attendant yawns at the desk; Viccei glances up at the ceiling
  const t = c.t, yawn = clamp(Math.sin(clamp((c.tc - 0.6) / 2.4) * Math.PI) * 1.3), wx = lerp(760, 1010, k2_e(c.tc / 3));
  k2_cam(660, 380, 1.04, () => ks_lobby(t, { behind: () => {
    ks_attendant({ x: 800, y: 520, s: 0.82, t, pose: yawn > 0.05 ? 'handsUp' : 'stand', up: yawn, eyes: yawn > 0.3 ? 'shut' : 'dot', mouth: yawn > 0.3 ? 'o' : '', face: 1 });
  }, front: () => {
    X.save(); X.translate(960, 30); rr(-6, -40, 12, 40, 2); fs('#5d636c', 2); X.rotate(0.3); rr(-50, 0, 100, 40, 8); fs('#d8dce2', 2.5); circ(-50, 20, 12); fs('#0c0e12', 2); circ(30, 10, 4); fs('#3a1a1a', 1.5); X.restore();
    shadowAt(wx, 562, 80); ks_viccei({ x: wx, y: 560, s: 0.82, t, walk: c.tc < 3 ? 1 : 0, face: c.tc < 3 ? 1 : -1, eyes: 'sly' });
  } }));
  ks_tag(300, 110, 'NOBODY ASKS', ks_u(c, 'nobody'), 30);
}, { push: [1, 1] });
def('study:monitor_cu', c => {   // the lobby monitor: nothing but static; the recorder empty
  const t = c.t; X.fillStyle = '#24343e'; X.fillRect(-200, -200, W + 400, H + 400); rr(-200, 560, W + 400, 300, 0); fs('#4e3624', 3);
  ks_static(290, 80, 700, 420, t, 1);
  rr(330, 580, 620, 90, 8); fs('#2a2c32', 3); rr(380, 606, 300, 26, 4); fs('#0c0e12', 2); circ(860, 618, 10); fs('#3a1a1a', 2); bigText(900, 618, 'REC', 18, '#777', 'left', 'Anton');
  ks_tag(640, 300, 'NOT RECORDING', ks_u(c, 'record'), 40, '#c0392b');
}, { push: [1, 1.06], focus: [640, 300] });
def('study:alarm_cu', c => {   // an alarm box with a loose wire that goes nowhere
  const t = c.t; X.fillStyle = '#2c323c'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 12; i++) line(-200 + i * 140, -200, -200 + i * 140, 920, 2, 'rgba(0,0,0,.15)');
  X.save(); X.translate(500, 300); rr(-170, -170, 340, 340, 14); fs('#c0392b', 4); circ(0, -20, 90); fs('#d8b45a', 4); circ(0, -20, 30); fs('#8a6a2a', 3); rr(-120, 100, 240, 46, 6); fs('#f4efe2', 2.5); bigText(0, 124, 'ALARM', 34, '#c0392b', 'center', 'Anton'); X.restore();
  const sw = Math.sin(t * 2.2) * 0.18; X.beginPath(); X.moveTo(670, 360); X.lineTo(820, 360); X.quadraticCurveTo(860, 360, 860, 400); X.lineWidth = 9; X.strokeStyle = '#1b1c26'; X.stroke(); X.lineWidth = 5; X.strokeStyle = '#e8e2d0'; X.stroke();
  X.save(); X.translate(860, 400); X.rotate(sw); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(10, 120, -10, 220); X.lineWidth = 9; X.strokeStyle = '#1b1c26'; X.stroke(); X.lineWidth = 5; X.strokeStyle = '#e8e2d0'; X.stroke();
  for (const [dx, col] of [[-8, '#c0392b'], [0, '#2a6ad0'], [8, '#d8b45a']]) line(-10, 220, -10 + dx, 244, 3, col); X.restore();
  ks_tag(980, 600, 'NOT LINKED', ks_u(c, 'linked'), 40, '#c0392b');
}, { push: [1, 1.05], focus: [700, 360] });
// ======================================================================================================================
// GANG (the floor plan on the desk)
// ======================================================================================================================
const K2_PLAN = { x: 560, y: 360, s: 0.9 };
function k2_figCard(x, y, s, rot, label, col = '#f4efe2', q = false) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 90, 116, 0.35); rr(-45, -58, 90, 116, 5); fs(col, 2.5);
  circ(0, -22, 18); fs('#2a2e36', 0); rr(-24, -2, 48, 30, 12); fs('#2a2e36', 0); if (q) bigText(28, -36, '?', 30, '#c0392b', 'center', 'Anton');
  ks_fit(0, 44, label, 80, 16, '#2a2a2a', 'Anton'); X.restore();
}
function k2_plan(c, o = {}) {
  const t = c.t; ks_desk(t);
  X.save(); X.translate(K2_PLAN.x, K2_PLAN.y); X.scale(K2_PLAN.s, K2_PLAN.s); ks_shadow(0, 0, 900, 520, 0.35); rr(-450, -260, 900, 520, 4); fs('#2a5a8a', 3);
  for (let i = 0; i < 30; i++) line(-450 + i * 30, -260, -450 + i * 30, 260, 1, 'rgba(255,255,255,.07)'); for (let i = 0; i < 18; i++) line(-450, -260 + i * 30, 450, -260 + i * 30, 1, 'rgba(255,255,255,.07)');
  const wl = (pts) => { X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.lineWidth = 5; X.strokeStyle = '#e8f0f8'; X.stroke(); };
  wl([[-370, -40], [-370, -200], [90, -200], [90, -60]]); wl([[-370, 40], [-370, 220], [90, 220], [90, 120]]); wl([[-60, -200], [-60, -90], [90, -90]]);
  wl([[90, -60], [170, -60]]); wl([[90, 120], [170, 120]]); for (let i = 0; i < 6; i++) line(100 + i * 12, -56, 100 + i * 12, 116, 2, 'rgba(232,240,248,.6)');
  wl([[170, -230], [430, -230], [430, 240], [170, 240], [170, -230]]); for (let r = 0; r < 9; r++) { rr(180, -215 + r * 50, 26, 40, 2); X.lineWidth = 1.5; X.strokeStyle = 'rgba(232,240,248,.7)'; X.stroke(); rr(394, -215 + r * 50, 26, 40, 2); X.stroke(); }
  rr(-215, 0, 150, 44, 3); X.lineWidth = 3; X.strokeStyle = '#e8f0f8'; X.stroke();
  const lab = (x, y, s, z = 16) => bigText(x, y, s, z, 'rgba(232,240,248,.9)', 'center', 'Anton');
  lab(-410, 0, 'STREET'); lab(-140, 70, 'DESK', 14); lab(12, -150, 'STAFF', 14); lab(130, 150, 'STAIRS', 13); lab(300, 200, 'VAULT', 22); lab(-140, -170, 'LOBBY', 18);
  const al = [380, -190], ax = clamp((t - c.w('call')) / 0.5);
  X.save(); X.translate(...al); circ(0, 0, 20); fs('#f2c14e', 2.5); bigText(0, 2, '!', 22, '#c0392b', 'center', 'Anton'); X.restore();
  if (ax > 0) { line(al[0] - 34, al[1] - 34, lerp(al[0] - 34, al[0] + 34, clamp(ax * 2)), lerp(al[1] - 34, al[1] + 34, clamp(ax * 2)), 9, '#e0302a'); if (ax > 0.5) line(al[0] + 34, al[1] - 34, lerp(al[0] + 34, al[0] - 34, clamp(ax * 2 - 1)), lerp(al[1] - 34, al[1] + 34, clamp(ax * 2 - 1)), 9, '#e0302a'); }
  const card = (tw, x, y, rot, label, q, fromX, fromY, col) => { const k = k2_e((t - tw) / 0.45); if (k <= 0) return; k2_figCard(lerp(fromX, x, k), lerp(fromY, y, k), 1, lerp(rot + 0.8, rot, k), label, col, q); };
  const tP = c.w('puts'), tG = c.w('gang'), tPl = c.w('plan'), tO = c.w('owner');
  card(tP, -320, -120, -0.08, 'CUSTOMER', false, -900, -300); card(tP + 0.25, -310, 120, 0.06, 'CUSTOMER', false, -900, 400);
  card(tG, 250, -100, 0.05, 'GANG', false, 900, -300, '#d8d0bc'); card(tG + 0.2, 340, 20, -0.06, 'GANG', false, 900, 50, '#d8d0bc'); card(tG + 0.4, 260, 130, 0.08, 'GANG', false, 900, 400, '#d8d0bc');
  card(tPl, -205, -115, 0.05, 'GUARD', true, -200, -700); card(tO, -80, -115, -0.04, 'OWNER', false, 300, -700, '#f2d0c8');
  X.restore();
}
function k2_calPage(x, y, s, big, foot, top = 'JULY 1987') { X.save(); X.translate(x, y); X.scale(s, s); rr(-90, -110, 180, 220, 6); fs('#f4efe2', 3); rr(-90, -110, 180, 46, 6); fs('#c0392b', 3); bigText(0, -86, top, 24, '#fff', 'center', 'Anton'); bigText(0, 0, big, 90, '#222', 'center', 'Anton'); bigText(0, 74, foot, 26, '#c0392b', 'center', 'Anton'); X.restore(); }
def('gang:desk_top', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) { k2_cam(640, 360, lerp(1.0, 1.04, c.u), () => { k2_plan(c); }); }
  else {   // a quiet day: the calendar page turns to SUNDAY 12 JULY
    const tS = c.w('sunday'), fl = clamp((t - tS + 0.5) / 0.5);
    k2_cam(lerp(700, 820, k2_e(c.u)), 360, lerp(1.0, 1.2, k2_e(c.u)), () => { k2_plan(c);
      k2_calPage(1060, 340, 1, '12', 'SUNDAY');
      if (fl < 1) { X.save(); X.translate(1060, 340 - 110); X.scale(1, 1 - fl * 2 < -1 ? -1 : 1 - fl * 2); X.translate(-1060, -(340 - 110)); if (fl < 0.5) k2_calPage(1060, 340, 1, '11', 'SATURDAY'); X.restore(); }
    });
    ks_tag(300, 640, 'A QUIET DAY', ks_u(c, 'quiet'), 30);
  }
}, { push: [1, 1] });
def('gang:plan_cu', c => {
  const n = ks_n(c), P = (x, y) => [K2_PLAN.x + x * K2_PLAN.s, K2_PLAN.y + y * K2_PLAN.s];
  const [cx, cy] = n === 0 ? P(260, 0) : n === 1 ? P(-150, -40) : P(330, -120);
  k2_cam(cx, cy, n === 2 ? 1.9 : 1.6, () => k2_plan(c));
}, { push: [1, 1.05] });
