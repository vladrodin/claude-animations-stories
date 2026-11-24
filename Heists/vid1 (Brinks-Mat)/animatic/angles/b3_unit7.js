// b3_unit7 (15 Nov): Unit 7 outside, the vault and the loading bay redrawn on painted plates (art/img/u7_*.jpg), the way b1/b2 did the guard room.
// Loaded only by index_plates.html, after b2_look3.js (uses plBg, IMG, plPatch, litBy, b2_dust, b2_sc). Every top-level name has the b3_ prefix.
// Plate coordinates = screen units at zoom 1 (plBg paints the picture over -20..1300 x -11..731); every position below was measured on the painting.
// Geography: guard room screen LEFT -> vault -> loading bay (roller door screen RIGHT); robbers always move left to right.

const B3_PL = ['u7_ext_wide', 'u7_ext_low', 'u7_heathrow_high', 'u7_vault_wide', 'u7_vault_low', 'u7_vault_high34', 'u7_bay_wide'];
for (const n of B3_PL) { IMG[n] = new Image(); IMG[n].src = `../art/img/${n}.jpg`; }
window.platesReady = Promise.all([window.platesReady, ...B3_PL.map(n => new Promise(r => { if (IMG[n].complete) r(); else { IMG[n].onload = r; IMG[n].onerror = r; } }))]);

const B3_SODIUM = 'rgba(255,170,80,.95)', B3_WARM = 'rgba(255,212,140,.95)', B3_COLD = 'rgba(205,235,230,.9)', B3_STRIP = 'rgba(220,235,255,.9)', B3_CAGE = 'rgba(235,240,200,.9)';
function b3_def(key, draw, o, ang, rim) { def(key, draw, o); if (ang != null) litBy(key, ang, rim); }
function b3_light(key, ang, rim) { if (A[key]) litBy(key, ang, rim); }
// draw fn in plate coordinates under the same zoom as plBg(name, z, px, py)
function b3_at(z, px, py, fn) { X.save(); X.translate(640, 360); X.scale(z, z); X.translate(-px, -py); fn(); X.restore(); }
function b3_buzz(t, k = 0) { return 0.85 + 0.15 * Math.sin(t * 50 + k) * (Math.sin(t * 3 + k) > 0.6 ? 1 : 0); }
// patch an existing angle's source (background swaps): every patch must hit, or the page logs an error
function b3_src(key, from, to) {
  const a = A[key]; if (!a) { console.error('b3: no angle ' + key); return; }
  const s0 = a.draw.toString(), s1 = s0.split(from).join(to); if (s1 === s0) console.error('b3: patch missed ' + key);
  a.draw = eval('(' + s1 + ')');
}
// the blank board over the personnel door: BRINK'S-MAT in dark on cream, mapped onto the board's three corners (follows its perspective)
function b3_board(tl, tr, bl, text = "BRINK'S-MAT") {
  X.save(); X.transform((tr[0] - tl[0]) / 100, (tr[1] - tl[1]) / 100, (bl[0] - tl[0]) / 28, (bl[1] - tl[1]) / 28, tl[0], tl[1]);
  rr(0, 0, 100, 28, 1.5); X.fillStyle = '#e2d7b8'; X.fill(); X.fillStyle = SHADOW; X.fillRect(0, 0, 100, 4);
  rr(0, 0, 100, 28, 1.5); X.lineWidth = 1.2; X.strokeStyle = INK; X.stroke();
  X.font = 'bold 22px Anton'; const k = Math.min(1, 90 / X.measureText(text).width);
  X.translate(50, 15.5); X.scale(k, k); bigText(0, 0, text, 22, '#1f2a44', 'center', 'Anton'); X.restore();
}
function b3_air(t, pts, s = 1) {   // airport lights blinking on the horizon
  pts.forEach(([x, y], i) => { if (Math.sin(t * 2.2 + i * 1.7) > 0.15) { circ(x, y, 2.6 * s); fs('#ff6a50', 0); glow(x, y, 18 * s, 'rgba(255,90,60,A)', 0.6); } });
}
// warm dawn grade over a night plate: soft-light over everything, the sky lifted (and its reflection when wl is given)
function b3_dawn(sky, wl, hz = 300) {
  X.save(); X.globalCompositeOperation = 'soft-light'; const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8088cc'); g.addColorStop(0.5, '#ffb070'); g.addColorStop(1, '#cf8c6c');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400); X.restore();
  const skyFill = () => { X.globalCompositeOperation = 'screen'; const s = X.createLinearGradient(0, -60, 0, hz); s.addColorStop(0, 'rgba(70,60,120,.55)'); s.addColorStop(1, 'rgba(255,150,90,.9)'); X.fillStyle = s; X.fillRect(-200, -200, W + 400, hz + 220); };
  X.save(); poly(sky); X.clip(); skyFill(); X.restore();
  if (wl) { X.save(); X.translate(0, 2 * wl); X.scale(1, -1); poly(sky); X.clip(); X.globalAlpha = 0.45; skyFill(); X.restore(); }
}
function b3_beam(x, y, ang, len = 700, a = 0.3, spread = 0.22) {   // a torch beam (light, so it may fade)
  X.save(); X.globalCompositeOperation = 'lighter'; X.translate(x, y); X.rotate(ang); const g = X.createLinearGradient(0, 0, len, 0);
  g.addColorStop(0, `rgba(255,240,200,${a})`); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g;
  X.beginPath(); X.moveTo(0, -4); X.lineTo(len, -len * spread); X.lineTo(len, len * spread); X.lineTo(0, 4); X.fill(); X.restore();
}
function b3_dust(t, x0, y0, w, h, n = 22, col = '255,236,190') {
  for (let i = 0; i < n; i++) { const x = x0 + rnd(i) * w + Math.sin(t * 0.3 + i) * 20, y = y0 + ((rnd(i + 7) * h + t * (6 + rnd(i + 3) * 8)) % h);
    circ(x, y, 1.1 + rnd(i + 5) * 1.5); fs(`rgba(${col},${0.22 + 0.3 * Math.abs(Math.sin(t * 1.3 + i))})`, 0); }
}
function b3_redLight(t, x, y, r = 150, k = 1) { const on = Math.sin(t * 5) > 0; if (on) { circ(x, y, 8); fs('#ff4a3a', 0); glow(x, y, r, 'rgba(255,50,35,A)', 0.55 * k); } }
function b3_robberTorch(x, y, s, f = 1) { return [x + 90 * f * s, y - 114 * s]; }   // where a robber({arms:'torch'}) holds the torch tip

// =========================================================== OUTSIDE (u7_ext_wide: eye level; u7_ext_low: worm's eye from a puddle)
const B3_EXT_SKY = [[-60, -60], [1340, -60], [1340, 178], [760, 97], [300, 183], [300, 292], [-60, 292]];
const B3_EXT_AIR = [[28, 281], [88, 280], [133, 281], [160, 280], [235, 282], [278, 282], [200, 238]];
function b3_fence(y, h, x0, x1, col = '#8a96aa') {   // chain-link with posts and a coil of razor wire on top
  X.save(); X.beginPath(); X.rect(x0, y - h, x1 - x0, h); X.clip(); X.strokeStyle = col; X.globalAlpha = 0.45; X.lineWidth = 1.4; X.beginPath();
  for (let x = x0 - h; x < x1 + h; x += 14) { X.moveTo(x, y); X.lineTo(x + h, y - h); X.moveTo(x, y - h); X.lineTo(x + h, y); } X.stroke(); X.restore();
  for (let x = x0; x <= x1; x += 90) line(x, y + 2, x, y - h - 6, 4, col);
  line(x0, y - h, x1, y - h, 3, col); X.lineWidth = 1.5; X.strokeStyle = col; for (let x = x0; x < x1; x += 16) { circ(x, y - h - 9, 8); X.stroke(); }
}
function b3_later(t) {   // after the robbery: a double fence with a gate gap (x 250..470) and cameras on the walls
  for (const [y, h, col] of [[520, 92, '#7c889c'], [552, 106, '#a2aec2']]) { b3_fence(y, h, -30, 250, col); b3_fence(y, h, 470, 1310, col); }
  u7_camera(318, 200, 0.45, Math.sin(t * 0.8) * 0.4, t); u7_camera(1225, 196, 0.45, Math.sin(t * 0.7 + 2) * 0.4, t);
}
function b3_ext(t, o = {}) {
  plBg('u7_ext_wide'); b3_board([349, 246], [480, 246], [349, 281]);
  if (o.lit === false) { rr(403, 356, 15, 34, 1); fs('#1a2533', 2); }
  glow(90, 74, 240, 'rgba(255,150,50,A)', (o.dawn ? 0.08 : 0.24) * b3_buzz(t));            // the sodium lamp buzzing
  glow(408, 318, 110, 'rgba(255,220,140,A)', 0.16 * b3_buzz(t, 2));
  if (!o.dawn) b3_air(t, B3_EXT_AIR);
  if (o.later) b3_later(t);
  if (o.dawn) b3_dawn(B3_EXT_SKY, 0, 292); else rain(t, 150, 0.3);
  u7_ripples(t, 470);
}
setUnit7Ext = function (t, o = {}) { b3_ext(t, o); };
const B3_LOW_SKY = [[-60, -60], [1340, -60], [1340, 342], [830, 148], [400, 131], [345, 250], [345, 385], [-60, 385]], B3_WL = 492;
const B3_LOW_AIR = [[70, 400], [140, 396], [200, 402], [300, 404], [258, 362]];
function b3_low(t, o = {}) {
  plBg('u7_ext_low'); b3_board([462, 217], [591, 238], [460, 264]);
  if (o.lit === false) { rr(500, 357, 21, 47, 1); fs('#1a2533', 2); X.save(); X.globalAlpha = 0.7; rr(499, 566, 22, 56, 1); fs('#141c28', 0); X.restore(); }
  glow(132, 58, 280, 'rgba(255,150,50,A)', (o.dawn ? 0.08 : 0.26) * b3_buzz(t));
  glow(512, 310, 120, 'rgba(255,220,140,A)', 0.16 * b3_buzz(t, 2));
  if (!o.dawn) b3_air(t, B3_LOW_AIR, 0.8);
  for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i * 0.33) % 1; ell(350, 256 + u * 232, 2.5, 5); fs('rgba(200,215,235,.75)', 0); }   // rain off the gutter
  { const u = (t * 1.1) % 1; ell(352, 500, 6 + u * 40, 2 + u * 8); X.lineWidth = 2; X.strokeStyle = `rgba(200,215,235,${0.5 * (1 - u)})`; X.stroke(); }
  if (o.dawn) b3_dawn(B3_LOW_SKY, B3_WL, 385); else rain(t, 150, 0.3);
  u7_ripples(t, B3_WL);
}
function b3_sky(fn, a = 0.35) {   // fn drawn in the sky only (behind the roof and the lamp), then mirrored in the puddle
  X.save(); poly(B3_LOW_SKY); X.clip(); X.beginPath(); X.rect(150, -100, 1300, 900); X.clip(); fn(); X.restore();
  X.save(); X.translate(0, 2 * B3_WL); X.scale(1, -1); poly(B3_LOW_SKY); X.clip(); X.beginPath(); X.rect(150, -100, 1300, 900); X.clip(); X.globalAlpha = a; fn(); X.restore();
}
function b3_reflect(fn, a = 0.3) { X.save(); X.beginPath(); X.rect(-200, B3_WL, W + 400, 600); X.clip(); X.translate(0, 2 * B3_WL); X.scale(1, -1); X.globalAlpha = a; fn(); X.restore(); }
function b3_jet(x, y, s, rot, t, gear = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); plane(0, 0, s, 1, t);
  if (gear) for (const k of [-60, 40]) { line(k * s / 2.6, 40 * s / 2.6, k * s / 2.6, 90 * s / 2.6, 6 * s / 2.6); wheel(k * s / 2.6, 96 * s / 2.6, 12 * s / 2.6); }
  glow(150 * s, 0, 60 * s, 'rgba(255,250,220,A)', 0.7); X.restore();
}

// --- cold open: the yard at 6:40, then from the puddle
def('vault_door:estate_wide', c => {
  b3_ext(c.t);
  tag(480, 52, 'HEATHROW, LONDON', (c.t - c.w('november')) / 0.35);
  tag(480, 106, 'SAT 26 NOV 1983', (c.t - c.w('november') - 0.4) / 0.35, 24);
  tag(1150, 60, '6:40 AM', c.since('twenty') / 0.35, 28);
}, { push: [1.0, 1.06], focus: [640, 360] });
def('vault_door:estate_low', c => {
  b3_low(c.t); const u = clamp((c.tc + 0.2) / 3.4);
  b3_sky(() => plane(lerp(160, 1500, u), lerp(100, 160, u), 0.7, 1, c.t));
  tag(1090, 90, '6:40 AM', 1, 28);
}, { push: [1.0, 1.04], focus: [640, 420], cam: c => ({ y: lerp(-8, 6, ease(c.u)) }) });
// --- heathrow: high over the cargo side, a jet low over the sheds, crates into the van, the sign
const B3_HH_AIR = [...Array(20)].map((_, i) => [40 + i * 62, 58 + (i % 3) * 3]).concat([[612, 104], [826, 108], [1078, 118], [1088, 18]]);
function b3_laneY(x, k = 0.5) { const hw = lerp(38, 72, (x - 300) / 500); return 432 + 0.37 * (x - 300) + k * hw; }   // the diagonal service road: k=-.5 far lane, .5 near lane
function b3_hsc(x) { return clamp(0.21 + (x - 300) / 500 * 0.17, 0.12, 0.6); }                                      // vehicle scale along the road
function b3_vanHigh(x, s, col, t) {   // a van on the road seen from high: a roof band above the side, headlights ahead
  const y = b3_laneY(x); X.save(); X.translate(x, y); X.rotate(0.35); ell(0, 0, 160 * s, 22 * s); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  rr(-150 * s, -200 * s, 220 * s, 52 * s, 6 * s); fs('#d4dbe2', 2); rr(70 * s, -152 * s, 60 * s, 30 * s, 6 * s); fs('#c4ccd4', 2);
  van(0, 0, s, 1, { col, lights: 1, tail: 1 }); glow(260 * s, -60 * s, 140 * s, 'rgba(255,240,200,A)', 0.4); X.restore();
}
function b3_carHigh(x, s, t) {
  const y = b3_laneY(x); X.save(); X.translate(x, y); X.rotate(0.35); ell(0, 0, 100 * s, 18 * s); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  rr(-50 * s, -132 * s, 100 * s, 42 * s, 10 * s); fs('#eef1f4', 2); car(0, 0, s, 1, '#e9edf2');
  const blue = Math.sin(t * 9) > 0; rr(-12 * s, -146 * s, 24 * s, 12 * s, 4 * s); fs(blue ? '#5a8cff' : '#dfe8ff', 2); glow(0, -140 * s, 60 * s, blue ? 'rgba(80,140,255,A)' : 'rgba(255,255,255,A)', 0.9);
  glow(110 * s, -40 * s, 90 * s, 'rgba(255,240,200,A)', 0.35); X.restore();
}
function b3_hhPoles() { for (const [x, y0, y1] of [[454, 374, 560], [897, 522, 730]]) { line(x, y0, x, y1, 6.5, INK); line(x, y0, x, y1, 3.5, '#5a4a3a'); } }   // the near-kerb lamp posts stand in front of the traffic
function b3_hh(t) {
  plBg('u7_heathrow_high'); b3_air(t, B3_HH_AIR, 0.8);
  for (const [x, y, k] of [[455, 368, 0], [240, 290, 1], [915, 515, 2], [50, 240, 3]]) glow(x, y + 4, 90, 'rgba(255,170,70,A)', 0.2 * b3_buzz(t, k));
  rain(t, 90, 0.2);
}
def('heathrow:heathrow_high', c => {
  b3_hh(c.t); const x = lerp(110, 560, ease(c.u * 0.85 + 0.1)); b3_vanHigh(x, b3_hsc(x), '#3b4a5e', c.t); b3_hhPoles();
  tag(250, 110, 'HEATHROW, 1983', c.since('heathrow') / 0.35, 30);
}, { push: [1.06, 1.1], focus: [520, 460], cam: c => ({ y: lerp(16, -16, ease(c.u)) }) });
def('heathrow:heathrow_low', c => {
  b3_low(c.t); const x = lerp(-600, 1800, clamp((c.tc + 0.4) / 3.6));
  b3_sky(() => b3_jet(x, 52, 2.3, 0.02, c.t, 1), 0.3);
  // 16 Nov: a cargo tug pulls crates (cash, diamonds, gold) across the apron, for "not just for people" (was two crew with arms up, read as hostages)
  const tx = lerp(1180, 560, clamp((c.t - c.w('busiest')) / 4.5)), spin = -c.t * 3;
  const crew = () => { const y = 489; shadowAt(tx + 150, y + 2, 330);
    for (const [i, lab] of [[1, 'pound'], [2, 'gem'], [3, 'bar']]) { const bx = tx + i * 105 - 20;
      rr(bx - 46, y - 18, 92, 10, 2); fs('#3b3f48', 2); wheel(bx - 28, y - 4, 9, spin); wheel(bx + 28, y - 4, 9, spin);
      rr(bx - 42, y - 78, 84, 62, 3); fs('#7a5a36', 3); line(bx - 42, y - 58, bx + 42, y - 58, 2); line(bx - 42, y - 38, bx + 42, y - 38, 2);
      rr(bx - 20, y - 66, 40, 30, 3); fs('#f1e6c8', 2);
      if (lab === 'pound') bigText(bx, y - 51, '£', 24, '#2d6b3c');
      else if (lab === 'gem') { poly([[bx, y - 62], [bx + 12, y - 52], [bx, y - 40], [bx - 12, y - 52]]); fs('#6fc3df', 2); }
      else goldBar(bx, y - 50, 0.32); }
    rr(tx - 52, y - 46, 96, 36, 6); fs('#e0a526', 3); rr(tx - 40, y - 86, 46, 42, 4); fs('#2a3140', 3); rr(tx - 34, y - 80, 34, 26, 2); fs('#9fc6d6', 1.5);
    circ(tx - 18, y - 92, 6); fs('#e8452c', 2); wheel(tx - 30, y - 6, 13, spin); wheel(tx + 26, y - 6, 13, spin); };
  b3_reflect(crew, 0.25); crew();
  tag(420, 610, 'ONE OF THE BUSIEST AIRPORTS IN THE WORLD', c.since('busiest') / 0.35, 26);
  tag(930, 620, '...NOT JUST FOR PEOPLE', c.since('people') / 0.35, 24);
}, { push: [1.0, 1.06], focus: [640, 300], hand: 2.2 });
b3_src('heathrow:van_cu', "room(470, '#2c3546', '#3a4652', false); for (let i = 0; i < 6; i++) { rr(-20 + i * 230, 60, 200, 300, 3); fs('#26303f'); } stripLight(640, 30, 600, c.t, 0);",
  "plBg('u7_ext_wide', 1.9, 760, 330, 4, 0.22); glow(760, 120, 360, 'rgba(210,240,235,A)', 0.12); rain(c.t, 110, 0.25);");
function b3_signCU(c, low) {   // the board close, the sodium light from the left, drizzle in front
  if (low) { plBg('u7_ext_low', 3.2, 526, 262, 0, 0.05); b3_at(3.2, 526, 262, () => b3_board([462, 217], [591, 238], [460, 264])); }
  else { plBg('u7_ext_wide', 3.6, 414, 290, 0, 0.05); b3_at(3.6, 414, 290, () => b3_board([349, 246], [480, 246], [349, 281])); }
  glow(-120, 60, 700, 'rgba(255,150,50,A)', 0.3 * b3_buzz(c.t)); glow(640, 470, 380, 'rgba(255,220,140,A)', 0.14 * b3_buzz(c.t, 2));
  for (let i = 0; i < 3; i++) { const u = (c.t * 0.9 + i * 0.33) % 1; ell(420 + i * 210, (low ? 360 : 338) + u * 400, 4, 8); fs('rgba(190,205,230,.7)', 0); }   // drips off the board
  rain(c.t, 200, 0.35);
}
def('heathrow:unit7_sign', c => { b3_signCU(c, false); tag(640, 90, 'ONE OF THE FIRMS', c.since('firms') / 0.35, 28); }, { push: [1.0, 1.08], focus: [640, 270] });

// --- quiet_sat: locking up, the shelves in the dark, the phone box
def('quiet_sat:estate_wide', c => {   // a guard rattles the personnel door's handle; the lit window goes dark
  b3_ext(c.t, { lit: c.tc < 1.4 });
  const rat = Math.sin(c.t * 22) * (c.tc > 0.3 && c.tc < 1.2 ? 1 : 0); shadowAt(342, 467, 50);
  u7_guard({ x: 342 + rat * 2, y: 466, s: 0.42, face: 1, pose: 'point', t: c.t });
  cat(1150, 466, 0.5, c.t);
  tag(640, 60, 'A WEEKEND AT HEATHROW', c.since('weak') / 0.35, 30);
}, { push: [1.55, 1.65], focus: [420, 400], cam: c => ({ x: lerp(8, -8, ease(c.u)) }) }, -1.7, B3_WARM);
def('quiet_sat:estate_phone', c => {   // a guard in a phone box at night, glancing over his shoulder, face half lit by the sodium lamp (left)
  plBg('u7_ext_wide', 4.4, 141.7, 410.7, 6, 0.2); glow(-100, -60, 700, 'rgba(255,150,50,A)', 0.35 * b3_buzz(c.t));
  const px = 560; rr(px - 150, 120, 300, 470, 10); fs('#b8231c', 4); X.beginPath(); X.arc(px, 130, 150, Math.PI, 0); fs('#b8231c', 4);
  rr(px - 110, 70, 220, 34, 4); fs('#f1e6c8', 2.5); bigText(px, 88, 'TELEPHONE', 24, '#222');
  rr(px - 128, 130, 256, 430, 3); fs('#1a2232', 3); glow(px, 260, 220, 'rgba(255,240,200,A)', 0.24);
  const look = Math.sin(c.tc * 2.6) > 0.2 ? -1 : 1;
  X.save(); rr(px - 128, 130, 256, 430, 3); X.clip(); shadowAt(px, 552, 70); u7_guard({ x: px, y: 550, s: 1.05, pose: 'phone', face: look, hair: 'short', hairCol: '#2a1d14', eyes: 'worry', t: c.t });
  X.fillStyle = 'rgba(5,8,16,.5)'; X.fillRect(px, 130, 130, 440); X.restore();       // the side away from the lamp in shadow
  for (let i = 1; i < 3; i++) line(px - 128 + i * 85, 130, px - 128 + i * 85, 560, 6, '#b8231c'); for (let i = 1; i < 5; i++) line(px - 128, 130 + i * 86, px + 128, 130 + i * 86, 6, '#b8231c');
  rr(px - 128, 130, 256, 430, 3); fs(null, 4); rain(c.t, 120, 0.3);
  tag(960, 130, 'TALKING TO THE WRONG PEOPLE', c.since('wrong') / 0.35, 30);
}, { push: [1.0, 1.08], focus: [560, 300] }, -2.5, B3_SODIUM);

// --- estate: the yard, the puddle, the sign, the vault, a jet over the roof
def('estate:estate_wide', c => {
  b3_ext(c.t); const fx = lerp(-60, 1340, clamp(c.tc / 3.4)); shadowAt(fx, 612, 60); fox(fx, 610, 0.55, 1, c.t * 9);
  tag(500, 72, 'UNIT 7', c.since('unit') / 0.35, 30); tag(500, 128, 'HEATHROW TRADING ESTATE', c.since('trading') / 0.35, 24);
}, { push: [1.0, 1.08], focus: [420, 300] });
def('estate:estate_low', c => {
  b3_low(c.t); const u = clamp((c.tc + 0.3) / 3.8); b3_sky(() => plane(lerp(160, 1500, u), lerp(100, 160, u), 0.75, 1, c.t));
  tag(640, 650, 'LOOKS LIKE NOTHING', c.since('nothing') / 0.35, 30); tag(1010, 52, 'A BOX WITH A SIGN ON IT', c.since('box') / 0.35, 24);
}, { push: [1.0, 1.05], focus: [640, 420], cam: c => ({ y: lerp(-10, 6, ease(c.u)) }) });
def('estate:unit7_sign', c => { b3_signCU(c, true); tag(640, 620, 'A SECURITY FIRM', c.since('security') / 0.35, 30); }, { push: [1.02, 1.1], focus: [640, 300] });
def('estate:vault_wide', c => {   // the vault from outside in the dark: the round door shut, a red light blinking
  plBg('u7_vault_low'); shade(0.4, '5,8,16'); const on = Math.sin(c.t * 5) > 0;
  if (on) { circ(628, 36, 16); fs('rgba(255,70,50,.9)', 0); glow(628, 36, 220, 'rgba(255,40,30,A)', 0.6); glow(640, 330, 460, 'rgba(255,40,30,A)', 0.1); poly([[560, 575], [700, 575], [740, 730], [520, 730]]); X.fillStyle = 'rgba(255,60,40,.12)'; X.fill(); }
  tag(1010, 190, 'A VAULT', c.since('vault') / 0.35, 30); tag(1010, 640, 'VALUABLES IN TRANSIT', c.since('valuables') / 0.35, 24);
}, { push: [1.0, 1.06], focus: [640, 330] });
def('estate:heathrow_low', c => {   // a jet taking off over the warehouse roof (it climbs out from behind the roof)
  b3_low(c.t); const u = clamp((c.tc + 0.2) / (c.dur + 0.6));
  b3_sky(() => b3_jet(lerp(300, 1350, u), lerp(330, -40, u), 1.7, -0.36, c.t, 1), 0.3);
  tag(640, 655, 'IN AND OUT OF THE AIRPORT', c.since('way') / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 300], hand: 1.5 });

// =========================================================== THE VAULT (u7_vault_wide inside; u7_vault_low outside the door; u7_vault_high34 down an aisle)
// vault_wide: round doorway at the far left (opening centre 40,326, rx 165, ry 181, hinge at x 205); shelves x 348..1112, box rows 196/270/343/418 (h 49); floor 490; caged lamp 712,88; red light 113,72
const B3_BAYS = [348, 556, 755, 952], B3_ROWS = [196, 270, 343, 418];
function b3_vdoor(op) {   // the steel door in the doorway; op 0 shut .. 1 open: it swings on its right-hand hinge, the free edge going left to right
  const a = op * 1.95, L = 205 - 330 * Math.cos(a), cx = (205 + L) / 2, rx = Math.max(3, Math.abs(205 - L) / 2), ry = 181 * (1 + 0.1 * Math.sin(a)), back = Math.cos(a) < 0;
  const th = 26 * Math.sin(a); if (th > 1) { ell(cx + (back ? th : -th) * 0.6, 326, rx, ry); fs('#2b3139', 3); }
  rr(193, 326 - ry * 0.62, 24, ry * 1.24, 6); fs('#3d4350', 3);                                                   // the hinge block
  ell(cx, 326, rx, ry); fs(back ? '#3a434e' : '#626d79', 3.5);
  if (back && rx > 12) { ell(cx, 326, rx * 0.74, ry * 0.8); fs(null, 2.5); rr(cx - rx * 0.32, 326 - ry * 0.3, rx * 0.64, ry * 0.6, 4); fs('#353d47', 2.5); line(cx, 326 - ry * 0.3, cx, 326 + ry * 0.3, 2, 'rgba(0,0,0,.35)'); }   // the inner face: bolt-work cover
  if (back) for (let k = -2; k <= 2; k++) { rr(L - 3, 326 + k * ry * 0.28 - 6, 16, 12, 4); fs('#8d96a0', 2); }    // the locking bolts on the free edge
  X.save(); ell(cx, 326, rx - 1.5, ry - 1.5); X.clip(); X.fillStyle = SHADOW; X.fillRect(cx - rx, 326 + ry * 0.45, rx * 2, ry); X.restore();
  if (!back && rx > 40) {
    ell(cx, 326, rx * 0.78, ry * 0.78); fs(null, 2.5);
    for (let i = 0; i < 14; i++) { const t = i * Math.PI / 7; circ(cx + Math.cos(t) * rx * 0.89, 326 + Math.sin(t) * ry * 0.89, 5); fs('#5d6670', 2); }
    const wx = cx - rx * 0.12, wr = rx * 0.34; ell(wx, 326, wr, ry * 0.34); X.lineWidth = 6; X.strokeStyle = '#a3abb4'; X.stroke(); ell(wx, 326, wr, ry * 0.34); fs(null, 2);
    for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3 + op * 3; line(wx, 326, wx + Math.cos(t) * wr, 326 + Math.sin(t) * ry * 0.34, 4, '#b9c0c8'); }
    ell(wx, 326, wr * 0.22, ry * 0.07); fs('#c9a24a', 2); ell(cx + rx * 0.45, 330, rx * 0.12, ry * 0.11); fs('#2a2e36', 2.5);
  }
}
function b3_empty() { for (const x of B3_BAYS) for (const y of B3_ROWS) { X.fillStyle = '#03101b'; X.fillRect(x - 3, y - 4, 172, 50); } }
function b3_vault(t, o = {}) {
  plBg('u7_vault_wide'); if (o.empty) b3_empty();
  b3_vdoor(o.door ?? 1);
  glow(712, 100, 260, 'rgba(235,245,215,A)', 0.14 * b3_buzz(t, 1)); b3_dust(t, 560, 110, 320, 380);
  b3_redLight(t, 113, 72, 120, 0.8);
}
setVault = function (t, o = {}) { b3_vault(t, { empty: o.empty }); };
function b3_shelfBg(c, dim = 0.15, blur = 2) { plBg('u7_vault_wide', 1.7, 760, 372, blur, dim); glow(640, 0, 360, 'rgba(235,245,215,A)', 0.12 * b3_buzz(c.t, 1)); }
function b3_boxBg(c) { plBg('u7_vault_wide', 2.0, 760, 395, 5, 0.35); b3_dust(c.t, 300, 60, 700, 420, 18); }
function b3_vsc(y) { return lerp(0.78, 0.98, clamp((y - 505) / 130)); }   // vault_wide: figure scale from the doorway (y 505) to the front (y 635)

// --- cold open
def('vault_door:vault_low', c => {   // close on the shut door's wheel and hinges; a gloved hand turns the wheel
  const spin = ease(c.tc / 1.2) * 2.4;
  plBg('u7_vault_low', 1.9, 480, 330); b3_at(1.9, 480, 330, () => {
    const cx = 593, cy = 330, rx = 83, ry = 93; ell(cx, cy, rx + 4, ry + 4); fs('#34495a', 0);
    for (let i = 0; i < 6; i++) { const a = spin + i * Math.PI / 3; line(cx, cy, cx + Math.cos(a) * rx * 0.86, cy + Math.sin(a) * ry * 0.86, 9, INK); line(cx, cy, cx + Math.cos(a) * rx * 0.86, cy + Math.sin(a) * ry * 0.86, 5.5, '#9aa6ae'); }
    ell(cx, cy, rx * 0.93, ry * 0.93); X.lineWidth = 15; X.strokeStyle = INK; X.stroke(); X.lineWidth = 11; X.strokeStyle = '#a5b0b8'; X.stroke();
    ell(cx + 2, cy - 2, 19, 21); fs('#a5b0b8', 2.5);
    const a = -2.3 + spin * 0.5, hx = cx + Math.cos(a) * rx * 0.93, hy = cy + Math.sin(a) * ry * 0.93;   // the glove grips the rim and goes round with it
    line(hx, hy, hx - 140, hy - 260, 30, INK); line(hx, hy, hx - 140, hy - 260, 25, '#2c3f63');
    circ(hx, hy, 17); fs('#5b4636', 2.5); ell(hx + 12, hy + 6, 7, 11, 0.6); fs('#5b4636', 2.5);
  });
  glow(900, -40, 600, 'rgba(255,235,170,A)', 0.14); b3_dust(c.t, 300, 0, 700, 600, 16);
}, { push: [1.0, 1.08], focus: [640, 360], hand: 0.8 });
def('vault_door:vault_wide', c => {   // six masked silhouettes come out of the doorway and cross left to right through torch beams
  b3_vault(c.t); shade(0.32, '4,8,16'); const t0 = c.start - 0.6, fig = [];
  for (let i = 0; i < 6; i++) {
    const st = t0 + (5 - i) * 0.32, k = clamp((c.t - st) / 2.0); if (c.t < st) continue;
    const stopX = 330 + i * 128, x = lerp(60, stopX, k), y = lerp(508, 612 + (i % 2) * 18, k); fig.push({ i, x, y, k });
  }
  fig.sort((a, b) => a.y - b.y).forEach(({ i, x, y, k }) => {
    const s = b3_vsc(y); shadowAt(x, y + 2, 100 * s);
    robber({ x, y, s, walk: k < 1 ? 1 : 0, face: 1, col: u7_COLS[i], look: 1, t: c.t + i, arms: i === 1 || i === 4 ? 'torch' : 'down', sil: lerp(0.12, 0.6, clamp((x - 160) / 260)) });
    if (i === 1 || i === 4) { const [tx, ty] = b3_robberTorch(x, y, s); b3_beam(tx, ty, Math.sin(c.t * 1.4 + i) * 0.18 - 0.05, 760, 0.3); }
  });
  tag(1080, 70, 'SIX MEN', c.since('six') / 0.35, 28);
}, { push: [1.0, 1.05], focus: [500, 420], cam: c => ({ x: lerp(14, -14, ease(c.u)) }) }, -1.3, B3_CAGE);
b3_src('vault_door:vault_shelves', "X.translate(322, 430)", "X.translate(329, 565)");   // the beam starts at the torch in his hand
b3_src('vault_door:vault_shelves', "room(560, '#283040', '#1b2029'); X.save(); X.translate(640, 330); X.scale(1.5, 1.5); X.translate(-640, -330); shelves(330, 140, 6, 3, 96, 64); X.restore();", "b3_shelfBg(c, 0.4);");
b3_src('the_gold:box_top', "counter(640, 190, 7000,", "if (c.since('nearly') > 0) counter(640, 190, 7000,");
for (const k of ['lid_lift:box_top', 'vault_open:box_top', 'the_gold:box_top'])
  b3_src(k, "room(470, '#252c39', '#1a1f28'); shelves(80, 120, 10, 2, 96, 64); X.fillStyle = 'rgba(10,12,18,.45)'; X.fillRect(0, 0, W, 470);", 'b3_boxBg(c);');

// --- quiet_sat / estate inside
def('quiet_sat:vault_shelves', c => {   // the shelves in the dark, a sliver of gold light under one lid
  const fl = 0.75 + 0.25 * Math.sin(c.t * 3); plBg('u7_vault_wide', 2.0, 640, 300); shade(0.55, '8,10,20');
  b3_at(2.0, 640, 300, () => { X.fillStyle = `rgba(255,200,80,${0.9 * fl})`; X.fillRect(612, 281, 47, 1.8); glow(636, 283, 60, 'rgba(255,190,70,A)', 0.45 * fl); });
  b3_dust(c.t, 300, 100, 700, 500, 14);
  tag(640, 640, 'THE MOST TRUSTED GOLD IN THE WORLD', c.since('trusted') / 0.35, 28);
}, { push: [1.0, 1.1], focus: [632, 314] });

// --- forgot: the dial, the guards at the door, the boot
u7_dialScene = function (c, ang, o = {}) {
  plBg('u7_vault_low', 6.0, 738, 345, 5, 0.25); u7_dial(640, 360, 220, ang, o); X.fillStyle = 'rgba(5,8,16,.35)'; X.fillRect(-200, -200, W + 400, H + 400);
  u7_torch(640 + Math.sin(c.t * 0.9) * 120, 340 + Math.cos(c.t * 0.7) * 60, 360, 0.42);
};
b3_src('forgot:vault_low', "room(720, '#232a37', '#2a2f38', false); X.fillStyle = '#171b23'; X.fillRect(-200, 560, W + 400, 300);", "plBg('u7_vault_low', 2.8, 560, 505, 6, 0.3);");
b3_src('forgot:vault_low', "c.w('understandable') - 0.4", "c.w('combination') + 0.5");   // the boot close-up starts on 'which' (the old test missed this cut)
{ const d0 = A['forgot:vault_low'].draw;
  def('forgot:vault_low', c => {
    const boot = c.start >= c.w('combination') + 0.5; if (boot) return d0(c);
    plBg('u7_vault_low', 1.15, 660, 380); b3_at(1.15, 660, 380, () => {   // low angle: two guards kneel at the dial, a robber looms at the left
      glow(1203, 100, 320, 'rgba(255,235,170,A)', 0.15 * b3_buzz(c.t, 1)); u7_torch(738, 345, 220, 0.3);
      shadowAt(640, 617, 160); person(Object.assign({}, u7_GUARD, { x: 640, y: 615, s: 1.3, pose: 'kneel', face: 1, eyes: 'wide', skin: '#e2b08a', t: c.t }));
      shadowAt(830, 602, 150); person(Object.assign({}, u7_GUARD, { x: 830, y: 600, s: 1.25, pose: 'kneel', face: -1, eyes: 'worry', t: c.t }));
      shadowAt(330, 702, 240); robber({ x: 330, y: 700, s: 1.75, face: 1, arms: 'point', look: 1, t: c.t, lean: 0.06 });
    });
    tag(640, 90, 'AS THE STORY IS USUALLY TOLD', c.since('usually') / 0.35, 28);
  }, { push: c => c.start >= c.w('combination') + 0.5 ? [1.0, 1.04] : [1.0, 1.06], focus: [640, 420], hand: 0.8 });
}
plPatch('forgot:guard_face', "plBg('u7_vault_low', 2.4, 700, 330, 7, 0.3)");

// --- vault_open: the door opens, the robbers come in left to right; a cash bag
def('vault_open:vault_wide', c => {
  const op = ease(c.tc / 1.4); b3_vault(c.t, { door: op }); shade(0.12, '4,8,16');
  if (op > 0.05 && op < 1) glow(60, 330, 260, 'rgba(170,200,235,A)', 0.2 * op);
  const fig = [];
  for (let i = 0; i < 4; i++) { const st = 0.8 + i * 0.3, u = c.tc - st; if (u < 0) continue; const k = clamp(u / 2.2), stopX = 760 - i * 150; fig.push({ i, x: lerp(60, stopX, k), y: lerp(508, 618 + (i % 2) * 16, k), k }); }
  fig.sort((a, b) => a.y - b.y).forEach(({ i, x, y, k }) => {
    const s = b3_vsc(y); shadowAt(x, y + 2, 100 * s);
    robber({ x, y, s, face: 1, walk: k < 1 ? 1 : 0, col: u7_COLS[i], arms: i === 0 ? 'torch' : 'down', look: 1, t: c.t + i, sil: lerp(0.15, 1, clamp((x - 150) / 220)) });
    if (i === 0) { const [tx, ty] = b3_robberTorch(x, y, s); b3_beam(tx, ty, Math.sin(c.t * 1.3) * 0.15 - 0.08, 700, 0.25); }
  });
  tag(1050, 60, 'THEY EXPECT CASH', c.since('expecting') / 0.35, 28);
}, { push: [1.0, 1.08], focus: [420, 400], whipIn: 1 }, -1.3, B3_CAGE);
b3_src('vault_open:vault_shelves', "room(560, '#283040', '#1b2029'); X.save(); X.translate(640, 330); X.scale(1.5, 1.5); X.translate(-640, -330); shelves(330, 140, 6, 3, 96, 64); X.restore();", 'b3_shelfBg(c, 0.15);');

// --- the_gold: two robbers carry a box down the aisle (u7_vault_high34), the gold glow on the mask
// vault_high34: doorway far corner (205,160); the aisle runs from the doorway (230,290) down to (740,720); caged lamp 808,95; red light 210,22
const b3_sc34 = y => lerp(0.62, 1.0, clamp((y - 290) / 400));
def('the_gold:vault_shelves', c => {
  plBg('u7_vault_high34'); glow(808, 110, 300, 'rgba(235,245,215,A)', 0.14 * b3_buzz(c.t, 1)); b3_dust(c.t, 640, 120, 330, 420, 18); b3_redLight(c.t, 210, 22, 110, 0.8);
  const k = ease(c.tc / c.dur), cx = lerp(390, 520, k) + Math.sin(c.t * 6) * 8, cy = lerp(430, 540, k), s = b3_sc34(cy), sep = 124 * s, lift = ease(c.tc / 0.5);
  const xB = cx - sep, xA = cx + sep, hy = cy - 116 * s + Math.sin(c.t * 6) * 4 * s;
  shadowAt(xB, cy + 2, 100 * s); shadowAt(xA, cy + 2, 100 * s); ell(cx, cy + 4, 70 * s, 12 * s); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill();
  robber({ x: xB, y: cy, s, face: 1, arms: 'carry', walk: 1, look: 1, eyes: 1.3, lean: 0.08, col: u7_COLS[0], t: c.t });
  robber({ x: xA, y: cy, s, face: -1, arms: 'carry', walk: 1, eyes: 1.3, lean: -0.08, col: u7_COLS[4], t: c.t + 3 });
  X.save(); X.translate(cx, lerp(cy - 40 * s, hy, lift)); X.scale(s * 0.62, s * 0.62); greyBox(-130, -30, 260, 110, 0.5, 0.8); X.restore();
  for (let i = 0; i < 2; i++) { const u = (c.t * 1.2 + i * 0.5) % 1; circ(xB + (i ? 2 * sep : 0) + (i ? -10 : 10) * s, cy - 250 * s + u * 40 * s, 6 * s); fs('rgba(191,227,255,.8)', 1.5); }   // sweat
  tag(560, 110, 'ABOUT 3 TONS', c.since('three') / 0.35, 32);
}, { push: [1.0, 1.06], focus: [460, 480], cam: c => ({ rot: lerp(-0.02, 0.01, ease(c.u)) }), hand: 2.0 }, -1.0, B3_CAGE);
plPatch('the_gold:mask_cu', "plBg('u7_vault_wide', 2.4, 712, 200, 7, 0.3)");
Object.assign(A['the_gold:mask_cu'], { whipIn: 1 });

// --- no_gold: the same shelves, bare
def('no_gold:vault_shelves', c => {
  plBg('u7_vault_wide', 1.35, 640, 330); b3_at(1.35, 640, 330, () => {
    b3_empty(); b3_vdoor(1); glow(712, 100, 260, 'rgba(235,245,215,A)', 0.12 * b3_buzz(c.t, 1)); b3_redLight(c.t, 113, 72, 120, 0.8);
    X.save(); X.translate(660, 324); X.rotate(Math.sin(c.t * 5) * 0.35); rr(-17, 0, 34, 22, 2); fs('#f4efe2', 2); line(-10, 8, 12, 8, 1.5, 'rgba(0,0,0,.3)'); line(-10, 14, 6, 14, 1.5, 'rgba(0,0,0,.3)'); X.restore();   // a label hanging off the shelf edge
  });
  b3_dust(c.t, 300, 60, 700, 520, 20);
  stamp(850, 520, 'CASE CLOSED', c.since('closed') / 0.6, '#c0392b', -0.12, 50); tag(850, 640, 'EXCEPT FOR ONE THING', c.since('except') / 0.35, 26);
}, { push: [1.0, 1.08], focus: [700, 330] });

// =========================================================== THE LOADING BAY (u7_bay_wide: roller door up on the far right, open to the wet night)
// opening: far jamb x 1066 (top 148, sill 466), near edge off-frame right (top 48, sill 518); floor line 465; strip lights 55/305/708/960 at y ~34; side door far left
const B3_OPEN = [[1066, 148], [1310, 44], [1310, 520], [1066, 466]];
const b3_opTop = x => 148 - (x - 1066) * 100 / 234, b3_opBot = x => 466 + (x - 1066) * 52 / 234;
function b3_shutter(d) {   // the roller door coming down over the opening, slats moving with it
  if (d <= 0) return; const xa = 1066, xb = 1310, ta = b3_opTop(xa), tb = b3_opTop(xb), ba = lerp(ta, b3_opBot(xa), d), bb = lerp(tb, b3_opBot(xb), d);
  poly([[xa, ta], [xb, tb], [xb, bb], [xa, ba]]); fs('#6d7884', 3);
  X.save(); poly([[xa, ta], [xb, tb], [xb, bb], [xa, ba]]); X.clip(); X.fillStyle = SHADOW; poly([[xa, ta], [xb, tb], [xb, tb + 40], [xa, ta + 30]]); X.fill(); X.restore();
  for (let f = d - 1 / 18; f > 0; f -= 1 / 18) line(xa, lerp(ta, b3_opBot(xa), f), xb, lerp(tb, b3_opBot(xb), f), 2, 'rgba(0,0,0,.35)');
  line(xa, ba, xb, bb, 7, '#3c4350');
}
function b3_bay(t, o = {}) {
  plBg('u7_bay_wide');
  X.save(); poly(B3_OPEN); X.clip(); if (o.outside) o.outside(); rain(t, 170, 0.35); glow(1185, 245, 120, 'rgba(255,170,80,A)', 0.3 * b3_buzz(t, 1)); X.restore();
  const fl = Math.sin(t * 41) > 0.9 ? 0.4 : 1;
  for (const [x, w, k] of [[55, 110, 1], [305, 170, 1], [708, 160, fl], [960, 100, 1]]) glow(x, 40, w, 'rgba(220,235,255,A)', 0.14 * k);
  if (fl < 1) shade(0.06);
  b3_dust(t, 680, 280, 220, 180, 14);
  if (o.door) b3_shutter(o.door);
}
function b3_chain(c) {   // five masks passing boxes left to right from the vault side to the van's open back
  const xs = [150, 300, 450, 600, 750], y = 602, s = 0.8;
  for (let i = 0; i < 5; i++) { shadowAt(xs[i], y + 2, 90); robber({ x: xs[i], y, s, face: Math.sin(c.t * 4 + i) > -0.4 ? 1 : -1, arms: 'carry', col: u7_COLS[i], look: 1, t: c.t + i }); }
  for (let k = 0; k < 7; k++) { const x = ((c.t * 160 + k * 130) % 820) + 70; if (x > 860) continue; u7_box(x, y - 116 * s + 30 - Math.abs(Math.sin((x - 150) / 150 * Math.PI)) * 16, 0.62, 1); }
}
function b3_vanOpen(x, y, s, sag) {   // the van with its back doors swung open toward the chain (the rear is its left end)
  van(x, y, s, 1, { col: '#b9b4a6', sag, tail: 1 }); const rx = x - 150 * s, top = y - 150 * s + sag * 18 * s, bot = y - 40 * s + sag * 18 * s;
  rr(rx + 4, top + 8, 34 * s, bot - top - 16, 3); fs('#14161c', 2);
  poly([[rx, top + 4], [rx - 46 * s, top + 16], [rx - 46 * s, bot + 8], [rx, bot - 2]]); fs('#a9a497', 3);
  X.save(); poly([[rx, top + 4], [rx - 46 * s, top + 16], [rx - 46 * s, bot + 8], [rx, bot - 2]]); X.clip(); X.fillStyle = SHADOW; X.fillRect(rx - 60 * s, top, 24 * s, bot - top + 20); X.restore();
}
def('loading:bay_wide', c => {
  const gone = c.start >= c.w('then') - 0.3;
  if (!gone) { b3_bay(c.t); shadowAt(1110, 614, 520); b3_vanOpen(1110, 612, 1.65, u7_vanSag(c.t) * 1.6); b3_chain(c); tag(560, 90, '3 TONS IS A LOT OF GOLD', c.since('three') / 0.35, 30); return; }
  const d = ease(c.tc / 1.1); u7_shake(c, c.start + 1.1, 6, 0.3);
  b3_bay(c.t, { door: d, outside: () => { const u = c.tc / 1.4, x = 1150 + u * 120, r = 50 * (1 - u * 0.5); glow(x, 430 - u * 20, r, 'rgba(255,40,40,A)', 0.85); glow(x + 40 * (1 - u * 0.5), 430 - u * 20, r, 'rgba(255,40,40,A)', 0.85); } });
  for (let i = 0; i < 2; i++) { const u = (c.t * 3 + i) % 1, x = 1100 + i * 140; line(x, lerp(b3_opTop(x), b3_opBot(x), d) - u * 24, x + 18, lerp(b3_opTop(x + 18), b3_opBot(x + 18), d) - u * 24, 3, '#f1e6c8'); }   // rattle marks
  tag(560, 90, "AND THEN THEY'RE GONE", c.since('gone') / 0.35, 30);
}, { push: c => c.start >= c.w('then') - 0.3 ? [1.08, 1.02] : [1.0, 1.06], focus: [820, 420], hand: 1.6 }, -1.7, B3_STRIP);
plPatch('loading:van_wheel', "plBg('u7_bay_wide', 2.6, 1000, 428, 6, 0.3)");
b3_src('loading:bay_scale', "room(500, '#2e3644', '#22262e'); stripLight(640, 30, 300, c.t, 0);", "plBg('u7_bay_wide', 1.5, 640, 400, 5, 0.3);");
def('xmas:bay_wide', c => {   // the van rolls out of the bay to the right; a gloved hand waves from the cab window
  const close = u7_after(c, 'called');
  if (!close) {
    b3_bay(c.t); const vx = 880 + ease(c.tc / 2.95) * 300, s = 1.65;
    for (let i = 0; i < 3; i++) { const u = (c.t * 0.8 + i / 3) % 1; circ(vx - 260 - u * 120, 590 - u * 30, 10 + u * 20); fs(`rgba(220,225,235,${0.18 * (1 - u)})`, 0); }   // exhaust
    shadowAt(vx, 614, 520); van(vx, 612, s, 1, { col: '#b9b4a6', sag: 1.6, tail: 1 }); vanWave(vx, 612, s, 1, c.t, 1.6);
    tag(420, 90, 'ACCORDING TO SEVERAL ACCOUNTS', c.since('according') / 0.35, 26); return;
  }
  plBg('u7_bay_wide', 2.4, 1080, 330, 6, 0.25); rain(c.t, 140, 0.3);
  van(700, 720, 3.2, 1, { col: '#b9b4a6', sag: 1, tail: 1 }); vanWave(700, 720, 3.2, 1, c.t, 1);
  for (let i = 0; i < 5; i++) { const u = (c.t * 0.5 + i / 5) % 1; circ(300 + i * 180, 120 + u * 40, 6); fs(['#e84a3a', '#3ac06a', '#f2c14e', '#4a9ae8', '#e84a3a'][i], 0); glow(300 + i * 180, 120 + u * 40, 30, 'rgba(255,220,150,A)', 0.4); }
  tag(500, 180, 'MERRY CHRISTMAS', c.since('merry') / 0.35, 40);
}, { push: c => u7_after(c, 'called') ? [1.0, 1.08] : [1.04, 1.04], focus: [900, 380], cam: c => u7_after(c, 'called') ? {} : ({ x: -lerp(0, 40, ease(c.tc / 2.95)) }), hand: 0.8 }, -1.7, B3_STRIP);
// the tied guards in the guard room, from the angled high plate (same frame as burst_in:guard_high)
def('xmas:guard_high', c => {
  plBg('gr_high34'); b2_dust(c.t, 18); const lift = ease(c.since('christmas') / 0.4 + 1);
  const lay = [[640, 560, 0], [930, 600, 1], [620, 680, 0], [1110, 665, 0]];
  lay.forEach(([x, y, b], i) => u7_lying(x, y, b2_sc(y) * 0.85, Object.assign({ face: 1, eyes: 'wide', mouth: 'o', t: c.t + x }, b ? Object.assign({}, u7_BLACK, { eyes: 'wide' }) : {}), lift * (0.6 + 0.3 * Math.sin(c.t * 3 + i))));
  lay.forEach(([x, y], i) => { const s = b2_sc(y) * 0.85; if (c.tc > 0.3 + i * 0.1) bigText(x - 190 * s, y - 150 * s - lift * 16 + Math.sin(c.t * 5 + i) * 4, '?', 46, '#f1e6c8', 'center', 'Anton'); });
}, { push: [1.0, 1.05], focus: [800, 560], cam: c => ({ rot: lerp(-0.03, 0.01, ease(c.u)) }), hand: 0.8 });
plPatch('xmas:unit7_cal', "plBg('gr_wide_flat', 3.2, 709, 262, 7, 0.35)");
def('xmas:estate_wide', c => {   // dawn over the empty yard, tyre tracks in the wet from the right-hand shutter
  b3_ext(c.t, { dawn: true, lit: false });
  for (const k of [-34, 34]) { X.beginPath(); X.moveTo(1062 + k, 466); X.quadraticCurveTo(1000 + k, 620, 600 + k * 2, 740); X.lineWidth = 9; X.strokeStyle = 'rgba(20,16,24,.45)'; X.stroke(); }
  gull(lerp(200, 1100, c.u), 150, 0.6, c.t);
  tag(640, 60, '6:30 – 8:15 AM', c.since('quarter') / 0.35, 32); tag(640, 118, 'POLICE LATER SAID', c.since('police') / 0.35 - 0.3, 22);
}, { push: [1.0, 1.05], focus: [900, 420] });

// =========================================================== later: security, dawn
def('security:estate_wide', c => {   // the same frame, later: a double fence, cameras, a guard checking a driver's ID at the gate
  b3_ext(c.t, { later: true });
  rr(466, 470, 9, 84, 2); fs('#ddd', 2); X.save(); X.translate(470, 482); X.rotate(-0.04); rr(-220, -5, 222, 10, 4); fs('#d0392b', 2); X.restore();   // the barrier across the gate
  shadowAt(130, 662, 330); van(130, 660, 1.05, 1, { col: '#3b4a5e', lights: 1 });
  shadowAt(338, 642, 70); u7_guard({ x: 338, y: 640, s: 0.58, face: -1, pose: 'write', t: c.t, hold: (x, y) => { rr(x - 14, y - 22, 28, 36, 3); fs('#f4efe2', 2); } });
  tag(640, 70, "BRINK'S-MAT CHANGED A FEW THINGS", c.since('changed') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [460, 420] }, -2.5, B3_SODIUM);
b3_src('security:estate_fence', "nightSky('#0d1424', '#1f2a3d', 20); X.fillStyle = '#151b27'; X.fillRect(-200, 600, W + 400, 300); setUnit7Ext; rr(250, 330, 780, 270, 4); fs('#3a4252');",
  "plBg('u7_ext_wide', 1.8, 900, 330, 5, 0.25); rain(c.t, 120, 0.25);");
def('security:heathrow_high', c => {   // an armoured van with an escort car along the service road
  b3_hh(c.t); const x = lerp(90, 640, ease(c.u)); b3_carHigh(x - 150, b3_hsc(x - 150) * 0.95, c.t); b3_vanHigh(x, b3_hsc(x), '#3b4a5e', c.t); b3_hhPoles();
  tag(640, 110, 'ESCORTED', c.tc / 0.35 - 0.3, 30);
}, { push: [1.04, 1.1], focus: [520, 480], cam: c => ({ y: lerp(12, -12, ease(c.u)) }) });
def('dawn:estate_wide', c => {   // the opening frame at dawn; the fox trots the other way (right to left)
  b3_ext(c.t, { dawn: true, lit: false }); const fx = lerp(1340, -60, clamp((c.t - c.start) / 3.6)); shadowAt(fx, 612, 60); fox(fx, 610, 0.55, -1, c.t * 9);
  gull(lerp(1100, 200, c.u), 140, 0.6, c.t);
  if (c.start < c.w('more') - 0.3) { tag(330, 70, 'CAME FOR CASH', c.since('cash') / 0.35, 28); tag(900, 50, 'FOUND 3 TONS OF GOLD', c.since('found') / 0.35, 28); }
  else tag(640, 60, 'MORE THAN 40 YEARS ON', c.since('forty') / 0.35, 32);
}, { push: [1.07, 1.0], focus: [640, 380] });
def('dawn:estate_low', c => {   // from the puddle at dawn: a plane crosses the sky and its reflection
  b3_low(c.t, { dawn: true, lit: false }); const u = clamp((c.tc + 0.2) / 3.0); b3_sky(() => plane(lerp(160, 1500, u), lerp(100, 160, u), 0.75, 1, c.t), 0.4);
  tag(640, 640, 'STILL OUT THERE', c.since('still') / 0.35, 32); tag(1040, 60, 'SOMEWHERE.', c.since('somewhere') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 420], cam: c => ({ y: lerp(-8, 6, ease(c.u)) }) });

// =========================================================== light per angle (outside at night: the sodium lamp at the left; vault: the caged lamp; bay: strip lights)
for (const k of ['estate:estate_wide', 'dawn:estate_wide']) b3_light(k, -2.5, B3_SODIUM);
b3_light('heathrow:heathrow_low', -1.6, B3_COLD);
b3_light('heathrow:van_cu', -1.9, B3_COLD);
for (const k of ['vault_door:vault_shelves', 'vault_open:vault_shelves', 'lid_lift:box_top', 'vault_open:box_top', 'the_gold:box_top', 'the_gold:mask_cu']) b3_light(k, -1.55, B3_CAGE);
b3_light('forgot:vault_low', -0.6, B3_WARM); b3_light('forgot:guard_face', -0.6, B3_WARM);
for (const k of ['loading:van_wheel', 'loading:bay_scale']) b3_light(k, -1.7, B3_STRIP);
b3_light('xmas:guard_high', -2.1, RIM);

// =========================================================== camera moves on the patched cuts (camera sheet: slow push on close-ups, handheld only in the action)
Object.assign(A['heathrow:van_cu'], { hand: 0.8 });
Object.assign(A['vault_door:vault_shelves'], { cam: c => ({ x: lerp(-12, 12, ease(c.u)) }), hand: 1.0 });
Object.assign(A['vault_open:vault_shelves'], { hand: 0.6 });
Object.assign(A['forgot:guard_face'], { hand: 1.6 });
Object.assign(A['loading:van_wheel'], { hand: 2.4 });
Object.assign(A['security:estate_fence'], { cam: c => ({ x: lerp(20, -20, ease(c.u)) }) });
for (const k of ['lid_lift:box_top', 'vault_open:box_top']) Object.assign(A[k], { hand: 0.6 });
Object.assign(A['the_gold:box_top'], { hand: 1.0 });
