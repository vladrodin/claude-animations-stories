// a0: Cold open + title (shots vault_door, lid_lift, hook, title). Also the shared Unit 7 sets used by a1_unit7.js:
//   setUnit7Ext(t, {lit, dawn, later}), setVault(t, {empty}), vaultDoor(x,y,r,open)
function vaultDoor(x, y, r, open) {
  circ(x, y, r + 14); fs('#3d4350'); circ(x, y, r); fs('#0d0f15', 0);
  const sx = lerp(1, 0.28, open), dx = -lerp(0, r * 1.15, open);
  X.save(); X.translate(x + dx, y); X.scale(sx, 1); circ(0, 0, r); fs('#9aa0aa', 4); circ(0, 0, r * 0.72); fs(null, 3);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + open * 2; line(0, 0, Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, 6); }
  circ(0, 0, 14); fs('#c9a24a'); X.restore();
}
function setUnit7Ext(t, o = {}) {   // front-on Unit 7: warehouse, roller door, BRINK'S-MAT sign, fence, sodium lamp, drizzle
  if (o.dawn) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b3656'); g.addColorStop(0.6, '#c97b5a'); g.addColorStop(1, '#e8b27a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400); }
  else nightSky();
  for (let i = 0; i < 26; i++) { circ(40 + i * 48, 418 + (i % 2) * 4, 2.5); fs(i % 3 ? '#e9d9a0' : '#d65a4a', 0); }
  rr(250, 230, 780, 300, 4); fs(o.dawn ? '#59617a' : '#3a4252'); poly([[240, 236], [640, 170], [1040, 236]]); fs(o.dawn ? '#4a5168' : '#2f3644');
  for (let i = 0; i < 9; i++) { rr(560, 330 + i * 22, 230, 20, 2); fs('#59616f', 2); }
  if (o.lit !== false) { rr(300, 320, 110, 70, 3); fs('#e8c770'); glow(355, 355, 150, 'rgba(255,200,110,A)', 0.35); } else { rr(300, 320, 110, 70, 3); fs('#1c2230'); }
  rr(560, 258, 230, 46, 4); fs('#1f3a6b'); bigText(675, 282, "BRINK'S-MAT", 30); bigText(900, 282, 'UNIT 7', 22, '#e9edf2');
  if (o.later) { rr(1000, 240, 30, 20, 3); fs('#333'); line(1015, 236, 1015, 230, 3); glow(1015, 252, 30, 'rgba(255,40,40,A)', Math.sin(t * 4) > 0 ? 0.8 : 0); }
  X.fillStyle = o.dawn ? '#3a3540' : '#151b27'; X.fillRect(-200, 530, W + 400, 400);
  fence(560, o.later ? '#55607a' : '#2b3342'); if (o.later) fence(600, '#55607a');
  if (!o.dawn) { streetLamp(1120, 640, t); rain(t, 160, 0.35); }
  ell(900, 640, 120, 14); X.fillStyle = 'rgba(255,160,60,.18)'; X.fill();
}
function setVault(t, o = {}) {   // front-on vault: open round door left, steel shelves of grey boxes, a caged lamp
  room(470, '#2a3140', '#1c212b'); vaultDoor(150, 300, 150, 1);
  shelves(560, 150, 6, 3, 96, 64, '#7d848f', o.empty ? (r, c) => true : null);
  ceilingLamp(780, t, 1);
}
// --- vault_door ---
def('vault_door:vault_low', c => {     // low angle on the closed door's wheel; a gloved hand spins it
  room(560, '#232a37', '#171b23'); const spin = ease(c.tc / 1.2) * 2.4;
  circ(640, 420, 420); fs('#8d939d', 5); circ(640, 420, 320); fs(null, 4);
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; circ(640 + Math.cos(a) * 380, 420 + Math.sin(a) * 380, 12); fs('#6d737d', 2.5); }
  X.save(); X.translate(640, 420); X.rotate(spin); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(0, 0, Math.cos(a) * 170, Math.sin(a) * 170, 16); circ(Math.cos(a) * 170, Math.sin(a) * 170, 18); fs('#c9a24a', 3); } circ(0, 0, 40); fs('#c9a24a', 4); X.restore();
  const a = spin + Math.PI / 3; glovedHand(640 + Math.cos(a) * 170, 420 + Math.sin(a) * 170, 1, a + Math.PI / 2);
  glow(640, 120, 500, 'rgba(255,214,140,A)', 0.18);
}, { push: [1.0, 1.08], focus: [640, 420] });
def('vault_door:estate_wide', c => {
  setUnit7Ext(c.t);
  tag(200, 70, 'HEATHROW, LONDON', (c.t - c.w('november')) / 0.35);
  tag(200, 130, 'SAT 26 NOV 1983', (c.t - c.w('november') - 0.4) / 0.35, 24);
  tag(1090, 200, '6:40 AM', c.since('twenty') / 0.35, 28);
}, { push: [1.0, 1.05] });
def('vault_door:estate_low', c => {    // worm's-eye from a puddle: gutter drips, the jet's lights slide over
  nightSky('#0b1120', '#1a2436'); rr(-40, -40, 900, 330, 0); fs('#3a4252'); for (let i = 0; i < 6; i++) line(-40, 40 + i * 50, 860, 40 + i * 50, 2, 'rgba(0,0,0,.25)');
  rr(-40, 280, 920, 24, 4); fs('#2f3644'); for (let i = 0; i < 6; i++) { const u = ((c.t * 1.2 + i * 0.37) % 1); circ(120 + i * 140, 304 + u * 360, 4); fs('rgba(190,205,230,.7)', 0); }
  plane(lerp(-250, 1500, (c.t - c.start + 0.2) / 3.4), lerp(260, 140, c.u), 1.6, 1, c.t);
  X.fillStyle = '#10141e'; X.fillRect(-200, 600, W + 400, 300); ell(640, 640, 520, 40); X.fillStyle = 'rgba(160,180,210,.15)'; X.fill();
  rain(c.t, 120, 0.3); tag(1090, 90, '6:40 AM', 1, 28);
}, { push: [1.0, 1.04] });
def('vault_door:vault_wide', c => {
  setVault(c.t); const t0 = c.start - 0.6;
  const cols = ['#2c3f63', '#3a4a3a', '#4a3a52', '#2c3f63', '#55402e', '#34495e'];
  for (let i = 0; i < 6; i++) {
    const stopX = 300 + i * 132, start = t0 + (5 - i) * 0.12, u = Math.max(0, c.t - start), x = Math.min(stopX, stopX - 860 + u * 330);
    if (x < -80) continue; shadowAt(x, 640, 100);
    robber({ x, y: 640, s: 0.95, walk: x < stopX ? u * 9 : 0, face: 1, col: cols[i], look: 1, t: c.t + i, arms: i === 1 ? 'torch' : 'down' });
  }
  tag(1080, 70, 'SIX MEN', c.since('six') / 0.35, 28);
}, { push: [1.0, 1.05] });
def('vault_door:vault_shelves', c => {
  room(560, '#283040', '#1b2029'); X.save(); X.translate(640, 330); X.scale(1.5, 1.5); X.translate(-640, -330); shelves(330, 140, 6, 3, 96, 64); X.restore();
  robber({ x: 230, y: 690, s: 1.1, face: 1, arms: 'torch', look: 1, t: c.t });
  const ang = Math.sin(c.tc * 1.6) * 0.25 - 0.1; X.save(); X.globalCompositeOperation = 'lighter'; X.translate(322, 430); X.rotate(ang);
  const g = X.createLinearGradient(0, 0, 900, 0); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(0, -8); X.lineTo(900, -150); X.lineTo(900, 150); X.lineTo(0, 8); X.fill(); X.restore();
  tag(1030, 80, 'PLAIN GREY BOXES', c.since('plain') / 0.35, 26);
}, { push: [1.02, 1.08] });
// --- lid_lift: one box seen from the front (top-down reads poorly in this flat style: front-on keeps the faces) ---
def('lid_lift:box_top', c => {
  room(470, '#252c39', '#1a1f28'); shelves(80, 120, 10, 2, 96, 64); X.fillStyle = 'rgba(10,12,18,.45)'; X.fillRect(0, 0, W, 470);
  const lid = ease(c.since('found') / 0.45), gold = ease((c.since('found') - 0.1) / 0.5), peak = 1 + 0.35 * Math.max(0, 1 - Math.abs(c.since('gold')) / 0.5);
  // "they came for cash": a thought bubble with a cash bag, before the lid moves
  shadowAt(640, 640, 520, 0.4);
  robber({ x: 640, y: 560, s: 1.6, face: 1, arms: 'lift', liftU: lid, eyes: 1 + 0.5 * gold, lean: 0.12 * (1 - lid) - 0.05 * lid, gold: gold * peak, t: c.t });
  greyBox(460, 470, 360, 170, lid, gold * peak);
  if (gold > 0) for (let i = 0; i < 10; i++) { const a = i * 0.63 + c.t * 2, r = 120 + 40 * Math.sin(c.t * 3 + i); X.save(); X.translate(640 + Math.cos(a) * r * 1.6, 430 + Math.sin(a) * r * 0.5); X.rotate(c.t * 2 + i); X.fillStyle = `rgba(255,230,140,${0.8 * gold})`; X.fillRect(-1.5, -9, 3, 18); X.fillRect(-9, -1.5, 18, 3); X.restore(); }
  const ub = c.since('cash') / 0.3, out = c.since('found');
  if (ub > 0 && out < 0) { X.save(); X.translate(900, 170); X.scale(ease(ub), ease(ub)); circ(-150, 120, 10); fs('#f3f0e8', 2.5); circ(-120, 92, 15); fs('#f3f0e8', 2.5); ell(0, 20, 120, 80); fs('#f3f0e8'); rr(-40, -10, 80, 70, 18); fs('#c9b27a'); bigText(0, 28, '£', 44, INK); X.restore(); }
  if (out >= 0 && out < 0.5) { X.save(); X.translate(900, 170); X.scale(1 - out * 2, 1 - out * 2); ell(0, 20, 120, 80); fs('#f3f0e8'); bigText(0, 20, '£', 44, INK); X.restore(); }
  tag(640, 90, '3 TONS OF GOLD', c.since('three') / 0.35, 34);
}, { push: [1.0, 1.1], focus: [640, 420] });
// --- hook: the desk under the lamp. Bars drop and click into a stack; the counter builds £26,000,000 ---
function hookStack(c, n) { barStack(640, 560, n, 0.9); }
def('hook:desk_top', c => {
  deskTop('#2f5a45', c.t);
  if (c.start < c.w('problem')) {      // first visit: bars rain into a pyramid, the counter climbs
    const n = Math.min(21, Math.floor(c.tc * 7)); hookStack(c, n);
    const u = clamp(c.tc / 3); const drop = (c.tc * 7) % 1; if (n < 21) goldBar(640 + ((n * 37) % 5 - 2) * 90, lerp(-60, 560 - 14 - Math.floor(n / 6) * 34, ease(drop)), 0.9);
    counter(640, 150, 26000000, u, 84, '#f2c14e', '£'); tag(640, 230, 'ABOUT', clamp(c.tc / 0.35), 20);
    return;
  }
  {
    if (c.start < c.w('furnace')) {                                        // "That's the story": the stack with a ? card slapped on top
      hookStack(c, 21); const u = clamp(c.tc / 0.25); idCard(640, lerp(-200, 300, ease(u)), 220, 150, '?', [], '#f4efe2', -0.08 * u); counter(640, 120, 26000000, 1, 60, '#f2c14e', '£'); return; }
    // the teaser: a £1 coin slides up to a tiny bank
    X.save(); X.translate(820, 470); rr(-110, -150, 220, 150, 4); fs('#d9d2c0'); poly([[-125, -150], [0, -215], [125, -150]]); fs('#c9c0aa'); for (let i = 0; i < 4; i++) { rr(-90 + i * 50, -130, 22, 110, 2); fs('#efeadb', 2); } bigText(0, -168, 'BANK', 22, '#333'); X.restore();
    coin(lerp(250, 650, ease(c.tc / 1.6)), 440, 46); tag(820, 210, 'SOLD FOR £1', c.since('pound') / 0.35, 28); return;
  }
}, { push: [1.0, 1.04] });
def('hook:desk_bar', c => {
  deskTop('#2f5a45', c.t, true); X.save(); X.translate(640, 380); X.scale(4.2, 4.2); goldBar(0, 0, 1, 'Nº 4917'); X.restore();
  if (c.start >= c.w('when') - 0.01) {       // the magnifier slides over the stamp
    const x = lerp(1050, 640, ease(c.tc / 0.9)), ly = 388;           // the lens lands centred on the stamp (bar stamp centre = 640, 388)
    line(x + 106, ly + 106, x + 220, ly + 220, 22, '#3a2618');
    X.save(); circ(x, ly, 150); X.clip(); X.translate(x, ly); X.scale(1.4, 1.4); X.translate(-x, -ly); X.translate(640, 380); X.scale(4.2, 4.2); goldBar(0, 0, 1, 'Nº 4917'); X.restore();   // magnified
    circ(x, ly, 150); fs('rgba(220,240,255,.12)', 10);
    tag(640, 120, 'EVERY BAR IS NUMBERED', c.since('stamped') / 0.35, 30);
  } else { tag(640, 120, 'A PROBLEM', c.since('problem') / 0.35, 30); tag(640, 620, 'HOW DO YOU SELL 3 TONS OF STOLEN GOLD?', c.since('how') / 0.35, 30); }
}, { push: [1.0, 1.08], focus: [640, 380] });
def('hook:smelter_wide', c => {
  room(470, '#3a2a24', '#22180f', false); for (let r = 0; r < 12; r++) for (let i = 0; i < 14; i++) { rr(i * 100 - (r % 2) * 50, r * 40, 96, 36, 2); fs('rgba(120,60,40,.35)', 1); }
  furnace(640, 600, 1.4, c.t); tag(640, 90, 'A BACKYARD FURNACE', c.since('furnace') / 0.35, 30);
}, { push: [1.0, 1.06] });
def('hook:desk_card', c => {
  deskTop('#2f5a45', c.t); X.save(); X.translate(640, 380); X.rotate(-0.05); rr(-300, -180, 600, 360, 18); fs('#e9edf2'); rr(-300, -180, 600, 70, 18); fs('#c0392b');
  bigText(0, -145, 'SWISS BANK  ·  ZÜRICH', 26, '#fff'); const name = 'BURTON', n = Math.floor(clamp(c.since('ordinary') / 1.0) * name.length);
  bigText(0, 20, name.slice(0, n) + (Math.sin(c.t * 8) > 0 ? '|' : ''), 90, '#222', 'center', 'Anton'); bigText(0, 120, 'ACCOUNT CODE NAME', 22, '#666'); X.restore();
  tag(640, 80, 'A VERY ORDINARY NAME', c.since('ordinary') / 0.35, 28);
}, { push: [1.0, 1.05] });
// --- title: a stamp comes down on a big gold bar ---
def('title', c => {   // centred (15 Nov): the bar's face is the frame's centre, the title sits on the face
  X.fillStyle = '#050608'; X.fillRect(-200, -200, W + 400, H + 400); glow(640, 360, 520, 'rgba(255,200,90,A)', 0.35);
  X.save(); X.translate(640, 372); X.scale(6.6, 6.6); goldBar(0, 0, 1); X.restore();      // front face spans y 280..491, centre 385
  const hit = clamp(c.tc / 0.3), y = hit < 1 ? lerp(-300, 300, ease(hit)) : lerp(300, -320, ease((c.tc - 0.55) / 0.45));
  if (c.tc > 0.3) { bigText(640, 352, 'THREE TONS', 86, '#7a5410', 'center', 'Anton'); bigText(640, 438, 'OF GOLD', 68, '#7a5410', 'center', 'Anton'); }
  rr(520, y - 200, 240, 160, 10); fs('#3b2a20'); rr(600, y - 360, 80, 170, 10); fs('#5a4030');
  if (c.tc > 0.3 && c.tc < 0.5) glow(640, 380, 700, 'rgba(255,240,200,A)', 0.4 * (1 - (c.tc - 0.3) / 0.2));
}, { push: [1.0, 1.04], focus: [640, 385] });
