// a2_law: the investigation and the courts. Sets (reused across shots, one look per place):
//   law_squad (Flying Squad office), law_board (board close-up), law_int (interview room), law_bailey (Old Bailey wide),
//   law_dock (dock close-up), law_judge (low angle judge), law_boe / law_boeRoom (Bank of England), law_commons, law_fix (gold fixing room)
// Named people always carry their outcome (law_name). No speech bubbles for real people.
// ---------- helpers ----------
function law_n(c) { return CUTS.cuts.filter(x => x.shot === c.shot && x.angle === c.angle && x.t < c.start - 0.01).length; }
function law_p(c, w, d = 0.35, from) { return c.since(w, from) / d; }
function law_name(x, y, name, outcome, u, size = 24) {   // name tag + its outcome right under it
  tag(x, y, name, u, size); if (outcome) tag(x, y + size * 2.15, outcome, u === 1 ? 1 : u - 0.5, Math.round(size * 0.8), '#7a1f1f');
}
function law_det(o) { person(Object.assign({ col: '#a88f62', col2: '#e8e2d3', tie: '#7a2a2a', hair: 'short' }, o)); }
function law_suit(o) { person(Object.assign({ col: '#4a4f5a', col2: '#e8e2d3', tie: '#2b3a5a', hair: 'short' }, o)); }
function law_brow(x, y, s, f, up, side = 1) {   // one eyebrow over a person drawn at (x,y,s,face f); up 0..1 raises it
  const ex = x + (14 * f + side * 18) * s, ey = y - 214 * s - up * 10 * s; line(ex - 9 * s, ey + 2 * s, ex + 9 * s, ey - 2 * s, 3.5 * s);
}
function law_back(x, y, s = 1, hairCol = '#3b2a20', col = '#a88f62') {   // back of a head + shoulders (over-the-shoulder foreground)
  X.save(); X.translate(x, y); X.scale(s, s); rr(-150, 40, 300, 400, 90); fs(col, 4); circ(0, -40, 120); fs(SKIN, 4);
  X.beginPath(); X.arc(0, -40, 120, Math.PI * 0.85, Math.PI * 2.15); X.quadraticCurveTo(0, 30, -112, 0); fs(hairCol, 4); ell(-118, -30, 14, 24); fs(SKIN, 3); X.restore();
}
function law_sil(x, y, s = 1, walk = 0, col = '#15181f') {   // a faceless silhouette walking
  X.save(); X.translate(x, y); X.scale(s, s); const sw = Math.sin(walk) * 0.45, hip = -70 - Math.abs(Math.sin(walk)) * 4;
  for (const k of [1, -1]) { const a = sw * k; line(k * 9, hip, k * 9 + Math.sin(a) * 70, hip + Math.cos(a) * 70, 7, col); }
  rr(-30, hip - 80, 60, 86, 22); fs(col, 0); for (const k of [1, -1]) line(k * 26, hip - 66, k * 34 + Math.sin(walk) * 14 * k, hip - 8, 7, col); circ(0, hip - 140, 58); fs(col, 0); X.restore();
}
function law_flipCal(x, y, s, top, a, b, u) {   // wall calendar: shows a, page flips over to b while u goes 0..1
  const k = ease(u); calendar(x, y, s, top, k < 0.5 ? a : b);
  if (u > 0 && u < 1) { X.save(); X.translate(x, y - 28 * s); X.scale(1, Math.abs(Math.cos(k * Math.PI))); rr(-50 * s, 0, 100 * s, 88 * s * (k < 0.5 ? 1 : -1), 4); fs('#e8e0cc', 2); X.restore(); }
}
function law_cyc(c, a, b, from, to) { return clamp((c.t - from) / (to - from)); }
function law_wood(x, y, w, h, col = '#6a4a30') { rr(x, y, w, h, 4); fs(col); for (let i = 1; i < w / 60; i++) { rr(x + i * 60 - 50, y + 12, 40, h - 24, 3); fs(null, 2); } }
function law_motes(t, n = 24) { for (let i = 0; i < n; i++) { const u = (t * 0.04 + rnd(i)) % 1; circ(200 + rnd(i + 4) * 880 + Math.sin(t * 0.7 + i) * 30, 650 - u * 600, 1.8); fs(`rgba(255,230,180,${0.5 * Math.sin(u * Math.PI)})`, 0); } }
// ---------- Flying Squad office ----------
function law_board(o = {}) {   // the photo board on the back wall (small)
  rr(430, 110, 420, 270, 6); fs(o.faded ? '#6f6050' : '#8a6a44', 5);
  const ph = [[490, 170], [560, 175], [630, 168], [700, 176], [780, 170], [520, 300], [640, 300], [760, 305]];
  ph.forEach(([x, y], i) => { photo(x, y, 52, 64, (cx, cy) => { circ(0, cy - 12, 14); fs(i === 3 ? '#e8b98f' : SKIN, 1.5); }, (rnd(i) - 0.5) * 0.2); pin(x, y - 22); });
  stringLine([[700, 176], [640, 300], [760, 305]], o.faded ? '#8a5a5a' : '#c0392b');
  if (o.faded) { X.strokeStyle = 'rgba(230,230,230,.55)'; X.lineWidth = 1.2; for (let i = 0; i < 5; i++) { X.beginPath(); X.moveTo(430, 110); X.quadraticCurveTo(430 + i * 22, 110 + (5 - i) * 18 + Math.sin(o.t * 1.5) * 2, 430 + i * 28 + 10, 110); X.stroke(); } X.fillStyle = 'rgba(40,40,40,.25)'; X.fillRect(430, 110, 420, 270); }
}
function law_keys(x, y, t) {   // car-keys board on the left wall
  rr(x, y, 220, 170, 4); fs('#3a3a30', 4); bigText(x + 110, y + 20, 'KEYS', 18, CREAM);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const kx = x + 30 + i * 40, ky = y + 52 + r * 40; circ(kx, ky, 3); fs('#bbb', 1); if ((r * 5 + i) % 4 !== 1) { const sw = Math.sin(t * 2 + i + r) * 0.15; X.save(); X.translate(kx, ky); X.rotate(sw); circ(0, 10, 6); fs('#c9a24a', 2); line(0, 16, 0, 28, 3, '#c9a24a'); X.restore(); } }
}
function law_worldMap(x, y, w, h) {
  rr(x, y, w, h, 4); fs('#9fc2d2', 4); const P = ([u, v]) => [x + u * w, y + v * h];
  for (const sh of [[[0.08, 0.2], [0.3, 0.15], [0.32, 0.45], [0.22, 0.55], [0.26, 0.85], [0.18, 0.9], [0.12, 0.5]], [[0.45, 0.15], [0.62, 0.12], [0.9, 0.18], [0.92, 0.5], [0.7, 0.55], [0.6, 0.9], [0.5, 0.88], [0.46, 0.5]], [[0.8, 0.7], [0.92, 0.68], [0.93, 0.85], [0.82, 0.86]]]) { poly(sh.map(P)); fs('#eadfbf', 2); }
  for (const [u, v] of [[0.47, 0.25], [0.5, 0.33], [0.46, 0.42], [0.2, 0.4]]) pin(...P([u, v]));
  stringLine([P([0.47, 0.25]), P([0.5, 0.33]), P([0.46, 0.42]), P([0.2, 0.4])]);
}
function law_officeDesk(x, y, t, f, o = {}) {
  rr(x - 170, y, 340, 20, 3); fs('#5a4030'); rr(x - 160, y + 20, 320, 120, 3); fs('#3e2c20'); for (const k of [-1, 1]) { rr(x + k * 80 - 50, y + 36, 100, 40, 3); fs(null, 2); circ(x + k * 80, y + 56, 4); fs('#c9a24a', 1.5); }
  paper(x - 40 * f, y - 4, 120, 18, 0.03, 0); phone(x + 110 * f, y - 10, 0.7); ashtray(x - 110 * f, y - 4, 0.8, t + x);
  deskLamp(x + 40 * f, y, 0.7, 1, -f); if (o.mug) mug(x - 10 * f, y, 0.6, '');
}
function law_squad(c, o = {}) {
  const t = c.t; room(470, '#213247', '#171d28'); X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(-200, 380, W + 400, 90);
  windowFrame(900, 120, 150, 170, '#0e1830', t); rain(t, 0); for (let i = 0; i < 12; i++) { const yy = 120 + ((t * 300 + i * 37) % 170); line(905 + (i * 31) % 140, yy, 901 + (i * 31) % 140, yy + 12, 1.5, 'rgba(190,205,230,.5)'); }
  law_board({ faded: o.faded, t });
  if (o.map) { law_worldMap(60, 120, 320, 200); ['LONDON', 'ZÜRICH', 'MÁLAGA'].forEach((n, i) => { const x = 960 + i * 115; clock(x, 345, 30, 10 + i, (t * 40 + i * 13) % 60); tag(x, 400, n, 1, 13); }); }
  else law_keys(110, 130, t);
  if (o.cal) calendar(1180, 200, 0.75, o.cal[0], o.cal[1]); else clock(1180, 200, 36, 10, (t * 20) % 60);
  stripLight(640, 26, 460, t, 1);
  if (o.behind) o.behind();
  law_officeDesk(240, 520, t, 1, { mug: 1 }); law_officeDesk(1040, 520, t, -1);
  if (o.front) o.front();
}
function law_boardCU(c, o = {}) {   // board close-up: cork fills the frame
  X.fillStyle = o.faded ? '#6c5c4c' : '#8a6a44'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 260; i++) { circ(rnd(i) * W, rnd(i + 7) * H, 2); fs('rgba(0,0,0,.12)', 0); }
  glow(640, 200, 700, 'rgba(255,214,140,A)', 0.11 + 0.03 * Math.sin(c.t * 2.3));
  X.strokeStyle = 'rgba(220,220,230,.18)'; X.lineWidth = 8; X.beginPath(); for (let i = 0; i < 40; i++) { const yy = 760 - i * 18, xx = 60 + Math.sin(c.t * 1.5 + i * 0.25) * (8 + i * 1.2) + i * 3; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); law_motes(c.t);
}
function law_cobweb(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = 'rgba(235,235,235,.6)'; X.lineWidth = 1.5;
  for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 12; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(a) * 180, Math.sin(a) * 180); X.stroke(); }
  for (let r = 30; r < 180; r += 30) { X.beginPath(); for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 12, rr2 = r + Math.sin(t * 1.4 + r) * 3; i ? X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : X.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } X.stroke(); } X.restore(); }
const LAW_FACES = { black: { hair: 'side', hairCol: '#5a3a22' }, robinson: { hair: 'short', hairCol: '#2a2018', tache: 1 }, mcavoy: { hair: 'curly', hairCol: '#2a2018' },
  sister: { hair: 'bob', hairCol: '#20242f' } };
function law_ph(x, y, kind, label, rot = 0, s = 1, o = {}) {   // a photo pinned to the board
  X.save(); X.translate(x, y); X.scale(s, s);
  photo(0, 0, 170, 210, (cx, cy) => {
    if (kind === 'key') { X.fillStyle = '#8f9aa6'; X.fillRect(-90, -120, 180, 240); X.save(); X.rotate(-0.5); circ(-30, 0, 30); fs('#c9a24a', 4); circ(-30, 0, 11); fs('#8f9aa6', 3); rr(-2, -8, 80, 16, 3); fs('#c9a24a', 3); rr(50, 8, 10, 18, 2); fs('#c9a24a', 3); rr(66, 8, 10, 14, 2); fs('#c9a24a', 3); X.restore(); return; }
    if (kind === 'sil') { X.fillStyle = '#9aa4ae'; X.fillRect(-90, -120, 180, 240); rr(-50, 20, 100, 120, 30); fs('#1e2230', 0); X.beginPath(); X.arc(0, -20, 48, Math.PI, Math.PI * 2); X.lineTo(52, 30); X.lineTo(-52, 30); X.closePath(); fs('#1e2230', 0); circ(0, -16, 40); fs('#1e2230', 0); return; }
    if (kind === 'q') { X.fillStyle = '#d8d0bc'; X.fillRect(-90, -120, 180, 240); bigText(0, -5, '?', 120, '#7a1f1f', 'center', 'Anton'); return; }
    const f = LAW_FACES[kind] || { hair: ['short', 'side', 'bald', 'curly', 'grey'][o.seed % 5 || 0], hairCol: ['#3b2a20', '#5a3a22', '#222', '#6a4a2a'][o.seed % 4 || 0] };
    person(Object.assign({ x: 0, y: 150, s: 0.7, mouth: '', col: o.col || '#4a4f5a' }, f, o.p || {}));
  }, rot, label);
  pin(0, -86);
  if (o.border) { X.save(); X.rotate(rot); rr(-85, -105, 170, 210, 3); X.lineWidth = 8 * o.border; X.strokeStyle = '#0a0a0a'; X.stroke(); X.restore(); }
  X.restore();
  if (o.out) tag(x, y + 128 * s, o.out, o.outU === undefined ? 1 : o.outU, 17, '#7a1f1f');
}
// ---------- interview room ----------
function law_int(c, o = {}) {
  room(450, '#33463f', '#20262a'); X.fillStyle = 'rgba(0,0,0,.15)'; X.fillRect(-200, 330, W + 400, 120);
  door(70, 170, 130, 280, '#4a5a52'); rr(960, 140, 240, 150, 4); fs('#1a2228', 5); X.fillStyle = 'rgba(255,255,255,.06)'; X.fillRect(970, 150, 100, 130);
  clock(640, 120, 40, o.h || 3, o.m !== undefined ? o.m : (c.t * 6) % 60); stripLight(640, 20, 360, c.t, 1);
}
function law_intTable(y = 560, x = 250, w = 780) { rr(x, y, w, 22, 4); fs('#7a7466'); rr(x + 20, y + 22, w - 40, 300, 2); fs('#4a463e'); }
function law_recorder(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-120, -70, 240, 70, 8); fs('#2a2a2e'); rr(-90, -62, 180, 40, 4); fs('#c9c2ae', 2);
  for (const k of [-1, 1]) { X.save(); X.translate(k * 45, -42); X.rotate(t * 3 * k); circ(0, 0, 15); fs('#fff', 2); for (let i = 0; i < 3; i++) { const a = i * 2.09; line(0, 0, Math.cos(a) * 11, Math.sin(a) * 11, 3); } X.restore(); }
  for (let i = 0; i < 5; i++) { rr(-90 + i * 38, -16, 30, 12, 3); fs(i === 0 ? '#c0392b' : '#555', 1.5); } circ(100, -50, 5); fs(Math.sin(t * 6) > 0 ? '#ff4a3a' : '#5a1a1a', 1.5); X.restore(); }
// ---------- Old Bailey ----------
const LAW_DEF = { black: { hair: 'side', hairCol: '#5a3a22', col: '#5a5a62' }, robinson: { hair: 'short', hairCol: '#2a2018', tache: 1, col: '#3a4252' },
  mcavoy: { hair: 'curly', hairCol: '#2a2018', col: '#4a4038' }, noye: { hair: 'side', hairCol: '#4a3a2a', col: '#2f3a4a', wide: 1 }, noyeOld: { hair: 'grey', col: '#2f3a4a', wide: 1 },
  reader: { hair: 'grey', col: '#5a5246', glasses: 1 }, readerOld: { hair: 'bald', col: '#5a5246', glasses: 1 }, chappell: { hair: 'bald', col: '#3d4450', tache: 1 },
  constantino: { hair: 'curly', hairCol: '#1a1a1a', col: '#4a3a3a' }, relton: { hair: 'side', hairCol: '#6a5a40', col: '#2a2e3a', glasses: 1, tie: '#7a2a2a' },
  parry: { hair: 'short', hairCol: '#3a3028', col: '#4a4a40' }, kath: { hair: 'long', hairCol: '#6a3a1a', col: '#6a4a6a', col2: null }, x1: { hair: 'short', col: '#454a52' }, x2: { hair: 'bald', col: '#55504a' }, x3: { hair: 'side', hairCol: '#222', col: '#3d3d48' } };
function law_def(id, o) { person(Object.assign({ col2: '#e8e2d3', tie: '#333' }, LAW_DEF[id] || LAW_DEF.x1, o)); }
function law_judgeP(x, y, s, t, o = {}) { person(Object.assign({ x, y, s, hair: 'wig', robe: '#8a2020', col: '#8a2020', mouth: o.talk ? 'talk' : '', t, eyes: o.eyes || 'dot', face: 1 }, o)); }
function law_bailey(c, o = {}) {
  const t = c.t; room(470, '#4a3424', '#2a1e16'); X.fillStyle = '#3a281c'; X.fillRect(-200, -200, W + 400, 300);
  // gallery high left: rail, heads, the sketch artist
  X.fillStyle = '#2a1c14'; X.fillRect(-200, 60, 560, 140);
  for (let i = 0; i < 5; i++) { if (i === 2) continue; circ(30 + i * 70, 150 + Math.sin(t * 1.3 + i) * 1.5, 22); fs([SKIN, '#e0b088', '#f3cfa8', '#d8a880', SKIN][i], 2); }
  circ(170, 148, 22); fs(SKIN, 2); X.save(); X.translate(205, 160); X.rotate(-0.2); rr(-22, -26, 44, 34, 2); fs('#f4efe2', 2); line(-10, -10 + Math.sin(t * 9) * 4, 8, -6, 2, '#555'); X.restore(); mitten(195 + Math.sin(t * 9) * 4, 162, SKIN);
  rr(-200, 175, 560, 22, 3); fs('#6a4a30'); bigText(30, 222, '', 10);
  // crest, clock, calendar
  circ(640, 110, 54); fs('#c9a24a', 4); rr(612, 82, 56, 60, 12); fs('#8a2020', 3); circ(640, 108, 10); fs('#f2c14e', 2);
  clock(880, 110, 34, 11, (t * 10) % 60);
  if (o.flip) law_flipCal(1150, 130, 0.9, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else calendar(1150, 130, 0.9, (o.cal || ['', ''])[0], (o.cal || ['', ''])[1]);
  // judge's bench, high and centre
  law_judgeP(640, 385, 0.8, t, o.judge || {}); law_wood(430, 300, 420, 110, '#6a4a30'); rr(420, 292, 440, 14, 3); fs('#7a5a3a');
  // jury box, screen left
  for (let i = 0; i < 5; i++) person({ x: 80 + i * 62, y: 535, s: 0.55, col: ['#6a5a4a', '#4a5a6a', '#7a4a4a', '#5a6a4a', '#4a4a5a'][i], hair: ['bob', 'short', 'grey', 'side', 'long'][i], hairCol: ['#4a2a1a', '#222', '#999', '#6a4a2a', '#2a1a10'][i], face: 1, t: t + i, eyes: o.juryEyes || 'dot' });
  law_wood(40, 470, 340, 120, '#5a3e28');
  // witness box (left of the bench)
  if (o.witness) o.witness(); law_wood(430, 470, 140, 100, '#5a3e28');
  // dock, screen right: glass screen + defendants
  (o.dock || []).forEach((id, i, a) => law_def(id, { x: 1060 + (i - (a.length - 1) / 2) * 72, y: 505, s: 0.55, face: -1, t: t + i, eyes: 'dot' }));
  rr(900, 300, 320, 150, 3); X.fillStyle = 'rgba(180,210,230,.10)'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#2a1c14'; X.stroke(); for (let i = 1; i < 4; i++) line(900 + i * 80, 300, 900 + i * 80, 450, 3, '#2a1c14');
  if (o.door !== undefined) { rr(1200, 300, 40, 150, 2); fs('#1a120c', 2); rr(1200, 300, 40 * (1 - o.door), 150, 2); fs('#5a3e28', 2); }
  law_wood(890, 440, 340, 140, '#5a3e28');
  // counsel's table at the front
  rr(470, 590, 360, 20, 3); fs('#7a5a3a'); for (let i = 0; i < 4; i++) { rr(500 + i * 85, 560 - (i % 2) * 18, 50, 30 + (i % 2) * 18, 2); fs('#f4efe2', 2); }
  for (let i = 0; i < 2; i++) { X.save(); X.translate(560 + i * 180, 700); rr(-50, -60, 100, 120, 30); fs('#111'); circ(0, -80, 40); fs('#eeeae0', 3); X.restore(); }
}
function law_dock(c, ids, o = {}) {   // dock close-up: panelled wall, glass screen, defendants, rail
  const t = c.t; room(560, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 300, 6); fs(null, 3); }
  if (o.flip) law_flipCal(1140, 130, 0.9, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else if (o.cal) calendar(1140, 130, 0.9, o.cal[0], o.cal[1]);
  const gx = o.glide || 0; X.save(); X.translate(-gx, 0);
  ids.forEach((id, i) => { const x = (o.xs ? o.xs[i] : 640 + (i - (ids.length - 1) / 2) * 300); law_def(id, Object.assign({ x, y: 600, s: 1.35, face: o.face || 1, t: t + i, eyes: 'dot' }, (o.p && o.p[i]) || {})); if (o.after) o.after(i, x); });
  X.restore();
  X.fillStyle = 'rgba(180,210,230,.08)'; X.fillRect(-200, 0, W + 400, 520); for (let i = 0; i < 4; i++) line(i * 380 + 60 - (gx % 380), 0, i * 380 + 60 - (gx % 380), 520, 6, '#2a1c14');
  law_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');
}
function law_judge(c, o = {}) {   // low angle on the judge
  const t = c.t; room(700, '#4a3424', '#2a1e16'); X.fillStyle = '#3a281c'; X.fillRect(-200, -200, W + 400, 320);
  circ(640, 100, 90); fs('#c9a24a', 5); rr(594, 54, 92, 100, 18); fs('#8a2020', 4); circ(640, 100, 16); fs('#f2c14e', 2);
  law_judgeP(640, 800, 2.4, t, o); X.save(); X.translate(640, 560); poly([[-560, 200], [560, 200], [460, -20], [-460, -20]]); fs('#6a4a30', 5); rr(-480, -40, 960, 30, 6); fs('#7a5a3a', 4); X.restore();
  glow(640, 300, 500, 'rgba(255,214,140,A)', 0.15);
}
function law_wit(c, x, y, s, o = {}) { law_def('black', Object.assign({ x, y, s, face: 1, t: c.t, eyes: o.eyes || 'down', sweat: 1 }, o)); }
// ---------- Bank of England ----------
function law_boe(c, o = {}) {
  nightSky('#0b1120', '#1c2638', 30); const t = c.t;
  X.fillStyle = '#5a5e6a'; X.fillRect(0, 140, W, 400); poly([[100, 150], [640, 40], [1180, 150]]); fs('#4c505c', 4); rr(80, 140, 1120, 30, 2); fs('#6a6e7a', 3);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) { const k = r * 8 + i, on = (c.t - c.start) * 3 > ((k * 7) % 16) * 0.35 + (o.allOn ? -99 : 0); rr(140 + i * 132, 200 + r * 120, 50, 80, 2); fs(on ? '#f2d080' : '#1c2230', 2); if (on) glow(165 + i * 132, 240 + r * 120, 70, 'rgba(255,200,110,A)', 0.25); }
  for (let i = 0; i < 6; i++) { const x = 300 + i * 136; rr(x - 22, 170, 44, 370, 4); fs('#9a9ea8', 3); rr(x - 30, 160, 60, 16, 2); fs('#aab0ba', 2); }
  bigText(640, 105, 'BANK OF ENGLAND', 26, '#2a2e38', 'center', 'Anton');
  for (let i = 0; i < 4; i++) { rr(220 - i * 20, 540 + i * 22, 840 + i * 40, 22, 2); fs('#6a6e7a', 2); }
  X.fillStyle = '#12161f'; X.fillRect(-200, 628, W + 400, 200); streetLamp(120, 640, t); streetLamp(1220, 640, t);
}
function law_boeRoom(c) {
  room(430, '#3a3328', '#211c16'); for (let i = 0; i < 6; i++) { rr(60 + i * 200, 80, 140, 260, 4); fs('#43392c', 3); }
  windowFrame(560, 90, 160, 200, '#0e1830', c.t); clock(1150, 90, 34, 2, (c.t * 15) % 60); ceilingLamp(320, c.t, 0); ceilingLamp(960, c.t, 0);
}
function law_boeTable(c, people) {
  people.forEach((p, i) => { rr(p.x - 50, 380, 100, 120, 12); fs('#2a2018', 3); person(Object.assign({ y: 560, s: 0.85, pose: 'sit', col: '#e8e2d3', tie: ['#7a2a2a', '#2b3a5a', '#3a5a3a', '#5a2a5a'][i % 4], t: c.t + i }, p)); });
  rr(80, 520, 1120, 26, 4); fs('#5a3a22'); rr(100, 546, 1080, 200, 2); fs('#3a2616');
  for (let i = 0; i < 7; i++) { mug(160 + i * 160 + (i % 2) * 30, 524, 0.55); paper(220 + i * 150, 516, 90, 14, 0.05 * (i % 3 - 1), 0); }
  ashtray(640, 518, 1, c.t);
}
// ---------- Commons ----------
function law_commons(c, o = {}) {
  room(260, '#4a3a28', '#1f3a2a'); for (let i = 0; i < 12; i++) { rr(i * 110, 40, 80, 180, 30); fs('#3a2c1e', 3); }
  for (let r = 0; r < 4; r++) { const y = 340 + r * 100; for (let i = 0; i < 9; i++) { const x = 70 + i * 140 + (r % 2) * 50; const k = r * 9 + i, wave = Math.sin(c.t * 5 + k) > 0.3;
      person({ x, y: y + 20, s: 0.42, pose: 'sit', col: ['#2a2e3a', '#3a3a44', '#4a3a3a', '#2a3a4a'][k % 4], hair: ['short', 'grey', 'bald', 'side', 'bob'][k % 5], hairCol: '#3a2a1a', face: r % 2 ? -1 : 1, t: c.t + k, mouth: o.murmur && k % 3 === 0 ? 'talk' : '', eyes: o.laugh === k ? 'shut' : 'dot' });
      if (o.wave && wave && k % 3 === 1) paper(x + 26, y - 60 - Math.abs(Math.sin(c.t * 8 + k)) * 14, 26, 34, Math.sin(c.t * 8 + k) * 0.3, 2);
      if (o.laugh === k) { mitten(x + 6, y - 66, SKIN); mitten(x + 16, y - 70, SKIN); } }
    rr(-200, y + 4, W + 400, 34, 6); fs('#2f6a4a', 3); }
}
// ---------- gold fixing room ----------
function law_fix(c, o = {}) {
  room(330, '#3a2a28', '#2a1c16'); for (let i = 0; i < 7; i++) { rr(i * 190 - 30, 60, 150, 230, 6); fs('#45322c', 3); }
  rr(470, 50, 340, 130, 6); fs('#111', 4); bigText(640, 80, 'GOLD  $ / OZ', 20, '#f2c14e');
  const tick = Math.floor((c.t - (o.t0 || c.start)) * 2.2); bigText(640, 135, '$' + (380 + ((tick * 37) % 9) * 0.25 + (o.ticks ? tick * 0.25 : 0)).toFixed(2), 44, '#7fdc6a', 'center', 'Anton');
}
function law_flag(x, y, s, col, dip) { X.save(); X.translate(x, y); X.scale(s, s); line(0, 0, 0, -70, 3, '#c9a24a'); ell(0, 0, 14, 5); fs('#c9a24a', 2); X.save(); X.translate(0, -70); X.rotate(dip * 1.4); rr(0, 0, 40, 26, 2); fs(col, 2); line(0, 13, 40, 13, 3, '#fff'); X.restore(); X.restore(); }
// ============ fixing ============
const LAW_FIXCOL = ['#c0392b', '#2b5aa0', '#2f8a4a', '#d8a020', '#7a3a8a'];
function law_fixWide(c, dipT) {
  law_fix(c, { ticks: dipT !== undefined }); ell(640, 520, 560, 150); fs('#5a2e1e', 5); ell(640, 510, 520, 120); fs('rgba(255,220,160,.10)', 0);
  for (let i = 0; i < 5; i++) { const x = 240 + i * 200; law_suit({ x, y: 470, s: 0.75, pose: i === 2 ? 'phone' : 'sit', t: c.t + i, glasses: i === 1, hair: ['grey', 'side', 'bald', 'short', 'grey'][i], hairCol: '#4a3a2a', tie: LAW_FIXCOL[i] });
    phone(x + 50, 500, 0.6); law_flag(x - 50, 520, 0.9, LAW_FIXCOL[i], dipT === undefined ? 0 : ease((c.t - dipT - i * 0.5) / 0.3)); }
  glow(640, 420, 600, 'rgba(255,214,140,A)', 0.15);
}
def('fixing:fix_wide', c => {
  if (law_n(c) === 0) { law_fixWide(c); tag(640, 250, 'JOHNSON MATTHEY BANKERS', law_p(c, 'johnson'), 28); return; }
  law_fixWide(c, c.start + 0.4); tag(640, 250, 'THE WORLD PRICE OF GOLD', law_p(c, 'world'), 28); tag(1050, 120, 'TWICE A DAY', law_p(c, 'twice'), 26);
}, { push: [1.0, 1.05], focus: [640, 450] });
def('fixing:fix_banker', c => {
  law_fix(c); law_suit({ x: 640, y: 760, s: 2.1, hair: 'grey', tie: '#c0392b', t: c.t, eyes: 'dot', mouth: 'smile' });
  rr(-200, 600, W + 400, 200, 4); fs('#5a2e1e', 5);
  const a = Math.sin(c.t * 7) * 18; X.save(); X.translate(660, 530); for (const k of [-1, 1]) { circ(k * 26, 0, 22); fs('rgba(220,240,255,.4)', 4); } line(-4, 0, 4, 0, 4); X.restore();
  rr(560 + a, 520, 70, 40, 8); fs('#f4efe2', 2); circ(600 + a, 540, 20); fs(SKIN, 3); circ(730 - a, 540, 20); fs(SKIN, 3);
  tag(640, 650, 'VERY RESPECTABLE GOLD', law_p(c, 'respectable'), 30);
}, { push: [1.02, 1.08], focus: [640, 380] });
def('fixing:fix_flags', c => {
  law_fix(c); X.fillStyle = '#5a2e1e'; X.fillRect(-200, 460, W + 400, 400); line(-200, 460, W + 200, 460, 4);
  for (let i = 0; i < 5; i++) law_flag(240 + i * 200, 500, 2.4, LAW_FIXCOL[i], Math.sin(c.t * 2 + i) * 0.05);
  glow(640, 380, 600, 'rgba(255,214,140,A)', 0.15);
  tag(640, 600, 'ONLY FIVE BANKS', law_p(c, 'five'), 32); tag(640, 660, 'THE LONDON GOLD FIXING', law_p(c, 'fixing'), 24);
}, { push: [1.0, 1.06], focus: [640, 400] });
function law_street(c) { daySky('#7f97b0', '#d8cfb8'); X.fillStyle = '#b8ad96'; X.fillRect(-200, 60, W + 400, 520); for (let r = 0; r < 12; r++) line(-200, 60 + r * 44, W + 200, 60 + r * 44, 2, 'rgba(0,0,0,.12)');
  X.fillStyle = '#6a6a6a'; X.fillRect(-200, 580, W + 400, 300); line(-200, 580, W + 200, 580, 4); }
def('fixing:fix_door', c => {
  law_street(c); const shut = law_n(c) === 1 ? ease(c.tc / 0.5) : 0;
  rr(470, 140, 300, 440, 8); fs('#2a1c14', 4); rr(470, 140, 300, 440, 8); X.fillStyle = 'rgba(0,0,0,.6)'; X.fill(); glow(620, 400, 200, 'rgba(255,214,140,A)', 0.25 * (1 - shut));
  if (shut > 0) { rr(470, 140, 300 * shut, 440, 6); fs('#5a2e1e', 4); circ(470 + 300 * shut - 24, 360, 9); fs('#c9a24a', 2); }
  rr(800, 260, 120, 70, 4); fs('#c9a24a', 3); bigText(860, 285, 'MEMBERS', 16, '#5a3a10'); bigText(860, 308, 'ONLY', 16, '#5a3a10');
  if (shut < 0.6) person({ x: 620, y: 580, s: 0.95, hair: 'hat', hatCol: '#111', col: '#1a1a24', col2: '#e8e2d3', face: Math.sin(c.t * 12) > 0 ? 1 : -1, t: c.t, mouth: 'frown' });
  const sad = law_n(c) === 1; shadowAt(330, 580, 80); person({ x: 330, y: 580, s: 0.7, hair: 'side', col: '#7a6a4a', face: 1, t: c.t, eyes: sad ? 'down' : 'wide', mouth: sad ? 'frown' : 'smile', hold: (x, y) => { suitcase(x, y + 70, 0.4, '#5a3a22'); } });
  tag(640, 80, 'A VERY EXCLUSIVE CLUB', law_p(c, 'exclusive'), 28); tag(640, 660, 'BY INVITATION ONLY', law_p(c, 'invitation'), 30);
}, { push: [1.0, 1.04], focus: [620, 400] });
// ============ squad ============
const LAW_GUARDS = [0, 1, 2, 4, 5];
def('squad:squad_wide', c => {
  if (law_n(c) === 0) {
    law_squad(c, { behind: () => { law_det({ x: 240, y: 600, s: 0.9, pose: 'phone', t: c.t }); law_det({ x: 1040, y: 600, s: 0.9, pose: 'write', t: c.t, face: -1, hair: 'grey' }); } ,
      front: () => { shadowAt(640, 700, 100); law_det({ x: 640, y: 700, s: 1.0, face: -1, walk: c.t * 7, t: c.t, hair: 'side' }); } });
    tag(640, 430, 'SCOTLAND YARD · THE FLYING SQUAD', law_p(c, 'flying'), 28); return;
  }
  X.save(); X.translate(-120, -60); X.scale(1.5, 1.5); law_squad(c, {}); X.restore();
  law_det({ x: 300, y: 690, s: 0.95, face: -1, t: c.t, pose: Math.sin(c.t * 1.5) > 0 ? 'point' : 'stand' }); law_det({ x: 470, y: 700, s: 0.95, face: -1, t: c.t + 1, hair: 'grey', col: '#8f7a5a' });
  tag(820, 640, 'ARMED ROBBERY DETECTIVES', law_p(c, 'armed'), 28);
}, { push: [1.0, 1.04] });
def('squad:squad_mug', c => {
  deskTop('#3e2c20', c.t, true); X.save(); X.translate(640, 520); X.scale(4, 4); mug(0, 0, 1, ''); X.restore();
  poly([[560, 280], [580, 270], [590, 290]]); fs('#3e2c20', 3); bigText(640, 400, 'THE', 30, '#333', 'center', 'Anton'); bigText(640, 450, 'SWEENEY', 46, '#333', 'center', 'Anton');
  X.strokeStyle = 'rgba(230,230,240,.35)'; X.lineWidth = 6; X.beginPath(); for (let i = 0; i < 30; i++) { const yy = 270 - i * 8, xx = 640 + Math.sin(c.t * 2 + i * 0.3) * (6 + i); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke();
  ashtray(1000, 560, 1.4, c.t); tag(640, 640, 'LONDON SLANG: THE SWEENEY', law_p(c, 'slang'), 26);
}, { push: [1.0, 1.06], focus: [640, 420] });
def('squad:board_cu', c => {
  law_boardCU(c); const n = law_n(c);
  if (n === 0) { law_ph(640, 330, 'key', 'THE KEY', -0.04, 1.4); tag(640, 620, 'THEY HAD A KEY', law_p(c, 'key'), 30); tag(640, 80, 'AND KNEW THE ROUTINE', law_p(c, 'routine'), 26); return; }
  LAW_GUARDS.forEach((s, i) => law_ph(180 + i * 230, 330, i === 2 ? 'black' : 'guard', i === 2 ? 'A. BLACK' : 'GUARD', (rnd(i) - 0.5) * 0.12, 0.95, { seed: s, p: { hair: 'cap', col: '#1c2540' }, out: i === 2 ? 'CONVICTED · 6 YRS' : '' }));
  if (n === 1) { const tap = Math.abs(Math.sin(c.tc * 9)) * 14; glovedHand(640, 260 - tap, 0.7, 0.4, SKIN, '#a88f62'); tag(640, 640, 'SOMEONE LET THEM IN', law_p(c, 'someone'), 30); }
  else tag(640, 640, 'START WITH THE GUARDS', law_p(c, 'guards'), 30);
}, { push: [1.0, 1.06] });
// ============ family_tree ============
def('family_tree:board_cu', c => {
  law_boardCU(c); const n = law_n(c);
  const B = [220, 330], S = [640, 300], R = [1060, 340];
  law_ph(...B, 'black', 'A. BLACK', -0.05, 1, { out: 'CONVICTED · 6 YRS' }); law_ph(...S, 'sil', 'HIS SISTER', 0.03, 1);
  const u1 = n === 0 ? clamp(c.since('sister') / 0.8) : 1; stringLine([[B[0], B[1] - 86], [S[0], S[1] - 86]], '#c0392b', u1);
  if (n >= 1) { law_ph(...R, 'robinson', 'B. ROBINSON', 0.04, 1, { out: 'CONVICTED · 25 YRS', outU: law_p(c, 'robinson') }); stringLine([[S[0], S[1] - 86], [R[0], R[1] - 86]], '#c0392b', n === 1 ? clamp(c.since('lived') / 1.4) : 1); }
  if (n === 0) tag(640, 640, 'A SISTER', law_p(c, 'sister'), 30);
  if (n === 1) tag(640, 640, 'LIVED WITH BRIAN ROBINSON', law_p(c, 'brian'), 28);
  if (n === 2) { const tw = Math.sin(c.tc * 40) * 12 * Math.max(0, 1 - c.tc * 1.5); X.save(); X.translate(0, 0); stringLine([[S[0], S[1] - 86], [850, 254 + tw], [R[0], R[1] - 86]], '#e04a3a'); X.restore(); tag(640, 590, 'A CLUE', law_p(c, 'clue', 0.25), 40); }
}, { push: c => law_n(c) === 2 ? [1.06, 1.12] : [1.0, 1.08], focus: [660, 330] });   // 16 Nov: gentler push so the three photos and their labels stay in frame
def('family_tree:squad_wide', c => {
  X.save(); X.translate(-500, -180); X.scale(1.8, 1.8); law_squad(c, {}); X.restore();
  const x = 1000, y = 900, s = 1.7; law_det({ x, y, s, face: -1, t: c.t, hair: 'side' }); law_brow(x, y, s, -1, ease((c.t - c.start - 0.8) / 0.4), -1);
  tag(300, 640, 'IN A ROBBERY INVESTIGATION...', law_p(c, 'investigation'), 26);
}, { push: [1.0, 1.05], focus: [900, 300] });
// ============ interview ============
def('interview:int_ots', c => {
  law_int(c); law_wit(c, 720, 600, 1.3, { pose: 'sit', eyes: 'worry', face: -1 }); law_intTable(560);
  paper(720, 568, 140, 20, 0, 0); law_back(250, 620, 1.0);
  law_name(880, 230, 'ANTHONY BLACK, GUARD', 'LATER CONVICTED · 6 YEARS', law_p(c, 'black'), 24);
}, { push: [1.0, 1.06], focus: [700, 360] });
def('interview:int_profile', c => {
  const n = law_n(c); law_int(c, { h: n ? 9 : 3, m: n ? 10 : (c.t * 120) % 60 });
  law_det({ x: 340, y: 620, s: 1.2, pose: n ? 'write' : 'sit', face: 1, t: c.t, hold: n ? (x, y) => paper(x, y + 6, 70, 50, 0.1, 2) : null });
  law_wit(c, 940, 620, 1.2, { pose: 'sit', face: -1, eyes: n ? 'down' : 'worry' }); law_intTable(570, 420, 440);
  if (n === 0) tag(640, 640, 'WITHIN DAYS, HE TALKED', law_p(c, 'within'), 30);
  else { X.save(); X.translate(560, 540); rr(-70, -40, 140, 60, 3); fs('#f4efe2', 2); line(-50, -20, -50 + 90 * clamp(c.tc / 0.7), -20, 3, '#333'); line(-50, 0, -50 + 90 * clamp((c.tc - 0.7) / 0.7), 0, 3, '#333'); X.restore(); tag(640, 640, 'TWO NAMES', law_p(c, 'two'), 32); }
}, { push: [1.0, 1.04] });
def('interview:black_cu', c => {
  law_int(c); const drop = ease((c.t - c.start - 0.3) / 0.6);
  law_wit(c, 640, 740 + drop * 70, 1.9, { eyes: drop > 0.5 ? 'shut' : 'worry', mouth: 'frown' });
  for (const k of [-1, 1]) { line(640 + k * 150, 600, 640 + k * 118, lerp(560, 420, drop), 10); circ(640 + k * 112, lerp(560, 410, drop), 24); fs(SKIN, 3); }
  law_intTable(600, 200, 880);
  tag(640, 650, 'HE ADMITTED HELPING THE GANG', law_p(c, 'admitted'), 30);
}, { push: [1.0, 1.06], focus: [640, 400] });
// ============ arrests ============
def('arrests:board_cu', c => {
  law_boardCU(c); const n = law_n(c);
  law_ph(400, 320, 'robinson', 'B. ROBINSON', -0.04, 1.2, { out: 'CONVICTED · 25 YRS' }); law_ph(880, 320, 'mcavoy', 'M. McAVOY', 0.04, 1.2, { out: 'CONVICTED · 25 YRS' });
  if (n === 1) { stamp(880, 300, 'ARRESTED', (c.t - c.start - 0.1) / 0.4, '#c0392b', -0.2, 46); stamp(400, 300, 'ARRESTED', (c.t - c.start - 0.7) / 0.4, '#c0392b', -0.15, 46); }
}, { push: [1.0, 1.05] });
def('arrests:squad_wide', c => {
  law_squad(c, { cal: ['DEC', '1983'], behind: () => { law_det({ x: 240, y: 600, s: 0.9, pose: 'phone', t: c.t }); },
    front: () => { [460, 640, 820].forEach((x, i) => { const clap = Math.abs(Math.sin(c.t * 10 + i)); law_det({ x, y: 660, s: 0.75, face: i === 2 ? -1 : 1, t: c.t + i, hair: ['side', 'grey', 'short'][i], mouth: 'smile' }); mitten(x - 14 + clap * 10, 470, SKIN); mitten(x + 14 - clap * 10, 470, SKIN); }); } });
  tag(640, 430, 'BY EARLY DECEMBER: UNDER ARREST', law_p(c, 'early'), 28);
}, { push: [1.0, 1.04] });
// ============ black_court ============
def('black_court:bailey_wide', c => {
  law_bailey(c, { cal: ['', '1984'], dock: ['black'] });
  stamp(1060, 280, 'CONVICTED', law_p(c, 'convicted', 0.4), '#c0392b', -0.12, 40); tag(640, 660, 'THE OLD BAILEY', 1, 24);
}, { push: [1.0, 1.04] });
def('black_court:judge_low', c => { law_judge(c, { talk: 1 }); tag(1000, 620, '6 YEARS', law_p(c, 'six'), 40); }, { push: [1.0, 1.05], focus: [640, 300] });
def('black_court:dock_cu', c => {
  law_dock(c, ['black'], { cal: ['', '1984'], p: [{ eyes: 'down' }] }); law_name(640, 70, 'ANTHONY BLACK', 'CONVICTED · 6 YEARS', 1, 26);
  tag(640, 640, 'HE AGREED TO DO SOMETHING DANGEROUS', law_p(c, 'agreed'), 26);
}, { push: [1.0, 1.06], focus: [640, 300] });
def('black_court:witness_box', c => {
  room(470, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 260, 6); fs(null, 3); }
  for (let i = 0; i < 6; i++) person({ x: 860 + i * 80, y: 560, s: 0.55, face: -1, col: ['#4a4a5a', '#6a5a4a', '#5a4a6a'][i % 3], hair: ['bob', 'short', 'grey'][i % 3], t: c.t + i });
  rr(800, 470, 600, 100, 3); fs('#5a3e28'); const x = lerp(160, 520, ease(c.tc / 2.8)), walking = c.tc < 2.8;
  shadowAt(x, 660, 90); law_wit(c, x, 660, 0.9, { walk: walking ? c.tc * 8 : 0, eyes: 'worry' });
  law_wood(560, 480, 220, 180, '#5a3e28'); rr(550, 470, 240, 16, 3); fs('#7a5a3a'); tag(670, 520, 'WITNESS', 1, 18);
  tag(640, 80, 'HE WOULD GIVE EVIDENCE AGAINST THE OTHERS', law_p(c, 'evidence'), 26);
}, { push: [1.0, 1.04] });
// ============ trial_84 ============
def('trial_84:bailey_wide', c => {
  const n = law_n(c);
  law_bailey(c, { cal: ['DEC', '1984'], dock: ['robinson', 'mcavoy'], door: n ? ease((c.t - c.start - 0.5) / 1.2) : undefined, witness: n ? null : () => law_wit(c, 500, 540, 0.55, { eyes: 'worry' }) });
  if (n === 0) { tag(640, 660, 'DECEMBER 1984 · THE OLD BAILEY', law_p(c, 'december'), 28); }
  else { tag(640, 660, 'A THIRD MAN: ACQUITTED', law_p(c, 'acquitted'), 28); }
}, { push: [1.0, 1.04] });
function law_witBox(c, grip) {
  room(470, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 260, 6); fs(null, 3); }
  law_wit(c, 640, 640, 1.4, { eyes: 'worry' }); law_wood(380, 500, 520, 260, '#5a3e28'); rr(370, 490, 540, 22, 4); fs('#7a5a3a');
  if (grip) for (const k of [-1, 1]) { const sq = Math.sin(c.t * 14) * 1.5; mitten(640 + k * 90 + sq, 498, SKIN); circ(640 + k * 90 + sq, 498, 11); fs(SKIN, 3); }
}
def('trial_84:witness_box', c => { law_witBox(c, true); law_name(640, 70, 'ANTHONY BLACK', 'CONVICTED · 6 YEARS', 1, 24); tag(640, 660, 'EVIDENCE AGAINST THE MEN HE LET IN', law_p(c, 'evidence'), 26); }, { push: [1.0, 1.06], focus: [640, 360] });
def('trial_84:witness_ots', c => {
  room(470, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 260, 6); fs(null, 3); }
  ['robinson', 'mcavoy'].forEach((id, i) => law_def(id, { x: 900 + i * 110, y: 520, s: 0.75, face: -1, t: c.t + i }));
  rr(800, 260, 380, 180, 3); X.fillStyle = 'rgba(180,210,230,.10)'; X.fill(); law_wood(780, 430, 420, 160, '#5a3e28');
  law_back(260, 600, 1.1, '#5a3a22', '#5a5a62'); tag(1000, 120, 'TWO MEN WATCHING', 1, 22);
}, { push: [1.0, 1.06], focus: [960, 380] });
def('trial_84:dock_cu', c => {
  const n = law_n(c);
  if (n === 0) { law_dock(c, ['robinson'], { cal: ['DEC', '1984'], p: [{ eyes: 'dot', mouth: '' }] }); law_name(640, 70, 'BRIAN ROBINSON', 'CONVICTED · 25 YEARS', 1, 26); return; }
  law_dock(c, ['robinson', 'mcavoy'], { cal: ['DEC', '1984'], xs: [430, 850] });
  law_name(430, 70, 'BRIAN ROBINSON', '25 YEARS', 1, 22); law_name(850, 70, 'MICKY McAVOY', '25 YEARS', 1, 22);
  stamp(430, 470, 'CONVICTED', law_p(c, 'convicted', 0.4), '#c0392b', -0.12, 40); stamp(850, 470, 'CONVICTED', law_p(c, 'convicted', 0.4) - 0.4, '#c0392b', 0.1, 40);
  tag(640, 660, '25 YEARS EACH', law_p(c, 'twenty'), 34);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('trial_84:judge_low', c => law_judge(c, { eyes: 'down' }), { push: [1.0, 1.08], focus: [640, 300] });
// ============ jmb_crash ============
def('jmb_crash:boe_low', c => { law_boe(c); tag(640, 625, 'MEANWHILE...', law_p(c, 'meanwhile'), 30); }, { push: [1.0, 1.06], focus: [640, 300] });
def('jmb_crash:boe_car', c => {
  law_boe(c, { allOn: 1 }); const cx = lerp(-200, 360, ease(c.tc / 1.2)); car(cx, 700, 1.1, 1, '#1a1a22'); if (c.tc < 1.2) glow(cx + 100, 670, 80, 'rgba(255,240,200,A)', 0.6);
  const u = clamp((c.tc - 1.2) / 2.2), x = lerp(450, 640, u), y = lerp(690, 540, u); if (c.tc > 1.2) { shadowAt(x, y, 60); law_suit({ x, y, s: 0.5, walk: c.t * 12, face: 1, t: c.t, hold: (hx, hy) => paper(hx, hy - 10, 40, 50, 0.2, 3) }); }
  tag(1000, 670, 'SUN 30 SEPT 1984', law_p(c, 'sunday'), 28);
}, { push: [1.0, 1.04] });
def('jmb_crash:boe_room', c => {
  const n = law_n(c); law_boeRoom(c);
  if (n === 0) { law_boeTable(c, [{ x: 200 }, { x: 420, face: 1 }, { x: 640, glasses: 1, hair: 'grey' }, { x: 860, face: -1, hair: 'bald' }, { x: 1080, face: -1 }]); tag(640, 660, 'A CRISIS MEETING', law_p(c, 'crisis'), 30); return; }
  if (n === 1) { X.fillStyle = '#5a3a22'; X.fillRect(-200, 420, W + 400, 400); ashtray(480, 560, 4, c.t); for (let i = 0; i < 6; i++) line(430 + i * 12, 545, 520 + i * 14, 520 - i * 4, 8, '#eee'); X.save(); X.translate(900, 600); X.scale(2.6, 2.6); mug(0, 0, 1, 'COLD'); X.restore(); ell(900, 450, 60, 10); fs('#3a2414', 2); return; }
  if (n === 2) { law_suit({ x: 640, y: 820, s: 2.0, hair: 'grey', col: '#e8e2d3', tie: '#2b3a5a', t: c.t, eyes: 'worry', mouth: 'frown' });
    X.save(); X.translate(668, 330); for (const k of [-1, 1]) { circ(k * 24, 0, 20); fs('rgba(220,240,255,.3)', 4); } line(-4, 0, 4, 0, 4); X.restore();
    rr(-200, 640, W + 400, 200, 3); fs('#5a3a22'); law_name(640, 70, 'THE GOVERNOR, BANK OF ENGLAND', '', 1, 24); tag(640, 638, 'ABOUT JOHNSON MATTHEY BANKERS', law_p(c, 'johnson'), 26); return; }
  law_suit({ x: 640, y: 820, s: 2.0, hair: 'side', col: '#e8e2d3', tie: '#7a2a2a', t: c.t, eyes: 'shut', mouth: 'frown' }); const r = Math.sin(c.t * 8) * 6;
  mitten(600 + r, 400, SKIN); mitten(700 - r, 400, SKIN); for (const k of [-1, 1]) { circ(650 + k * 50 + r * k, 402, 18); fs(SKIN, 3); }
  rr(-200, 640, W + 400, 200, 3); fs('#5a3a22'); tag(640, 638, 'NOT BECAUSE OF A ROBBERY', law_p(c, 'not'), 30);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('jmb_crash:boe_papers', c => {
  deskTop('#5a3a22', c.t, true); law_motes(c.t); for (let i = 0; i < 3; i++) { const u = ease((c.t - c.start + 0.3 - i * 0.15) / 0.5); X.save(); X.translate(lerp(-300, 380 + i * 260, u), 360 + (i - 1) * 30); paper(0, 0, 240, 320, (i - 1) * 0.1, 7); stamp(0, -40, 'CONFIDENTIAL', clamp((u - 0.7) / 0.3), '#c0392b', -0.2, 30); X.restore(); }
  tag(640, 640, 'VERY SERIOUS PROBLEMS', law_p(c, 'serious'), 32);
}, { push: [1.0, 1.04] });
// ============ parliament ============
function law_hansard(x, y, rot, hi) {
  X.save(); X.translate(x, y); X.rotate(rot); rr(-300, -230, 600, 460, 4); fs('#f4efe2'); line(0, -230, 0, 230, 2, 'rgba(0,0,0,.2)');
  bigText(-150, -200, 'COMMONS DEBATES', 18, '#333'); bigText(150, -200, '1988', 18, '#333');
  for (let i = 0; i < 12; i++) { line(-280, -160 + i * 30, -30 - (i % 3) * 20, -160 + i * 30, 3, 'rgba(0,0,0,.25)'); if (i !== 6) line(20, -160 + i * 30, 280 - (i % 4) * 16, -160 + i * 30, 3, 'rgba(0,0,0,.25)'); }
  if (hi !== undefined) { X.fillStyle = 'rgba(255,240,60,.55)'; X.fillRect(20, -160 + 6 * 30 - 12, 260 * clamp(hi), 24); }
  bigText(150, -160 + 6 * 30, '"... knocked off ..."', 18, '#333'); X.restore();
}
def('parliament:desk_top', c => {
  deskTop('#2f5a45', c.t); law_motes(c.t); deskLamp(1120, 640, 1.2, 1, -1);
  if (law_n(c) === 0) { law_hansard(640, 360, -0.03); tag(640, 640, 'THE EXAMPLE EVERYBODY REACHED FOR', law_p(c, 'example'), 28); return; }
  for (let i = 0; i < 9; i++) { rr(200 + (i % 2) * 6, 560 - i * 50, 260, 44, 3); fs(['#c9b27a', '#a9b8c8', '#c8a8a8'][i % 3], 2.5); }
  const u = ease((c.tc - 0.4) / 1.4), fx = lerp(330, 760, u), fy = lerp(340, 360, u);
  rr(fx - 140, fy - 24, 280, 48, 3); fs('#e8d08a', 3); bigText(fx, fy, "BRINK'S-MAT", 26, '#5a1a1a', 'center', 'Anton'); glovedHand(fx + 150, fy, 0.6, -Math.PI / 2, SKIN, '#2f3a4a');
  tag(900, 120, 'IN 1988', law_p(c, '1988'), 30);
}, { push: [1.0, 1.04] });
def('parliament:commons_wide', c => {
  const n = law_n(c); law_commons(c, { wave: n === 0, murmur: n === 1, laugh: n === 1 ? 13 : -1 });
  if (n === 0) tag(640, 100, 'THE HOUSE OF COMMONS', 1, 28); else tag(640, 100, 'ONE WAY OF PUTTING IT', law_p(c, 'one', 0.35, 380), 28);
}, { push: [1.0, 1.04], focus: [640, 420] });
def('parliament:commons_mp', c => {
  const n = law_n(c); room(380, '#4a3a28', '#1f3a2a'); for (let i = 0; i < 12; i++) { rr(i * 110, 40, 80, 180, 30); fs('#3a2c1e', 3); }
  for (let i = 0; i < 8; i++) person({ x: 80 + i * 160, y: 560, s: 0.6, pose: 'sit', col: '#2a2e3a', hair: ['grey', 'short', 'bald', 'side'][i % 4], t: c.t + i });
  rr(-200, 500, W + 400, 60, 6); fs('#2f6a4a', 3);
  if (n === 0) { shadowAt(640, 720, 120); person({ x: 640, y: 720, s: 1.5, pose: 'write', col: '#2a2e3a', col2: '#e8e2d3', tie: '#5a2a5a', hair: 'grey', t: c.t, mouth: 'talk', hold: (x, y) => paper(x, y, 70, 90, 0.2, 4) }); tag(640, 80, 'REGULATE PRIVATE SECURITY FIRMS?', law_p(c, 'regulate'), 28); return; }
  person({ x: 640, y: 830, s: 2.2, pose: 'point', col: '#2a2e3a', col2: '#e8e2d3', tie: '#5a2a5a', hair: 'grey', t: c.t, mouth: 'talk', face: -1 });
  tag(640, 80, "AT BRINK'S-MAT...", law_p(c, 'brinks'), 28); tag(1000, 620, '£26 MILLION OF BULLION', law_p(c, 'million'), 30);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('parliament:desk_page', c => {
  deskTop('#2f5a45', c.t); law_motes(c.t);
  if (law_n(c) === 0) { const hi = clamp(c.tc / 2.4); X.save(); X.translate(640, 360); X.scale(2, 2); X.translate(-150, -20); law_hansard(0, 0, 0, hi); X.restore();
    const hx = 640 + (20 + 260 * hi - 150) * 2; X.save(); X.translate(hx, 350); X.rotate(0.5); rr(-16, -150, 32, 130, 8); fs('#f2e040', 3); rr(-12, -24, 24, 26, 3); fs('#c8b020', 2); X.restore();
    tag(640, 620, "IN ONE MP'S WORDS", law_p(c, 'words'), 28); return; }
  X.fillStyle = '#f4efe2'; X.fillRect(-200, -200, W + 400, H + 400); X.fillStyle = 'rgba(255,240,60,.55)'; X.fillRect(80, 290, 1120, 140);
  bigText(640, 360, '"KNOCKED OFF"', 130, '#222', 'center', 'Anton');
}, { push: [1.0, 1.06] });
// ============ noye_trial ============
def('noye_trial:bailey_wide', c => {
  const n = law_n(c); law_bailey(c, { cal: ['DEC', '1985'], dock: ['noye'], juryEyes: n ? 'wide' : 'dot' });
  law_name(1060, 230, 'KENNETH NOYE', 'NOT GUILTY OF MURDER', 1, 20);
  if (n === 0) tag(640, 660, 'CHARGED WITH MURDER', law_p(c, 'charged'), 28);
  else stamp(1060, 380, 'NOT GUILTY', (c.t - c.start) / 0.35, '#2f8a4a', -0.1, 40);
}, { push: [1.0, 1.04] });
def('noye_trial:dock_cu', c => {
  law_dock(c, ['noye'], { cal: ['DEC', '1985'] }); law_name(640, 70, 'KENNETH NOYE', 'NOT GUILTY OF MURDER · 1985', 1, 26);
  tag(640, 660, 'HE SAID: SELF-DEFENCE', law_p(c, 'self'), 28);
}, { push: [1.0, 1.06], focus: [640, 300] });
def('noye_trial:jury_cu', c => {
  room(470, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 260, 6); fs(null, 3); }
  for (let i = 0; i < 6; i++) if (i !== 2) person({ x: 180 + i * 190, y: 640, s: 0.8, pose: 'sit', face: 1, col: ['#6a5a4a', '#4a5a6a', '', '#5a6a4a', '#4a4a5a', '#7a4a4a'][i], hair: ['bob', 'short', '', 'side', 'long', 'grey'][i], hairCol: '#4a2a1a', t: c.t + i });
  const up = ease((c.tc) / 0.6); person({ x: 560, y: lerp(640, 680, 1 - up), s: 0.9, pose: 'carry', col: '#5a4a6a', hair: 'grey', t: c.t, hold: (x, y) => { rr(x - 50, y - 10, 100, 70, 4); fs('#f4efe2', 2); if (c.since('not') > 0) bigText(x, y + 25, 'NOT GUILTY', 14, '#222'); } });
  law_wood(40, 560, 1200, 200, '#5a3e28'); tag(640, 660, 'THE JURY FOREMAN', 1, 22); tag(640, 80, 'DECEMBER 1985', law_p(c, 'december'), 28);
}, { push: [1.0, 1.05], focus: [560, 360] });
// ============ noye_86 ============
const LAW_86 = ['noye', 'reader', 'chappell', 'constantino'];
def('noye_86:bailey_wide', c => {
  law_bailey(c, { cal: ['', '1986'], dock: LAW_86 }); tag(640, 660, 'IN 1986, A JURY CONVICTED...', law_p(c, '1986'), 28);
  stamp(1060, 380, 'CONVICTED', law_p(c, 'convicted', 0.4), '#c0392b', -0.12, 36);
}, { push: [1.0, 1.04] });
def('noye_86:dock_cu', c => {
  const n = law_n(c), cal = ['', '1986'];
  if (n === 0) { law_dock(c, ['noye'], { cal }); law_name(640, 70, 'KENNETH NOYE', 'CONVICTED · 14 YEARS', 1, 26); tag(640, 660, 'HANDLING THE GOLD · TAX FRAUD', 1, 26); return; }
  if (n === 1) { const g = lerp(0, 470, ease(c.u)); law_dock(c, LAW_86, { cal, xs: [300, 650, 1000, 1350], glide: g });
    law_name(650 - g, 70, 'BRIAN READER', 'CONVICTED', law_p(c, 'brian'), 22); if (g < 230) tag(300 - g, 70, 'NOYE · 14 YEARS', 1 - clamp((g - 120) / 110), 20); /* 16 Nov: shrinks away before the pan pushes it off frame */ return; }
  const id = n === 2 ? 'chappell' : 'constantino'; law_dock(c, [id], { cal });
  law_name(640, 70, n === 2 ? 'GARTH CHAPPELL' : 'MATTEO CONSTANTINO', 'CONVICTED', 1, 26);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('noye_86:desk_top', c => {
  deskTop('#2f5a45', c.t); law_motes(c.t); idCard(640, 330, 520, 280, 'VAT FRAUD', ['TAX ON THE GOLD SALES', 'KENNETH NOYE'], '#f4efe2', -0.04);
  stamp(640, 380, 'CONVICTED', (c.t - c.start - 0.2) / 0.4, '#c0392b', -0.15, 54); tag(640, 620, '14 YEARS', law_p(c, 'fourteen'), 40);
}, { push: [1.0, 1.05] });
// ============ relton ============
def('relton:int_ots', c => {
  law_int(c); law_def('relton', { x: 720, y: 600, s: 1.0, pose: 'sit', face: -1, t: c.t }); law_intTable(520);
  X.save(); X.translate(700, 548); X.scale(0.3, 0.3); rr(-300, -180, 600, 360, 18); fs('#e9edf2', 6); rr(-300, -180, 600, 70, 18); fs('#c0392b', 6); bigText(0, 20, 'BURTON', 90, '#222', 'center', 'Anton'); X.restore();
  law_back(260, 560, 1.0, '#2a2018'); tag(860, 250, 'THE MAN RUNNING THE MONEY', law_p(c, 'man'), 26);
}, { push: [1.0, 1.06], focus: [700, 360] });
def('relton:relton_ext', c => {
  law_street(c); X.fillStyle = '#d8d0bc'; X.fillRect(-200, 60, W + 400, 520); for (let r = 0; r < 12; r++) line(-200, 60 + r * 44, W + 200, 60 + r * 44, 2, 'rgba(0,0,0,.08)');
  rr(480, 120, 320, 460, 8); fs('#1c2a40', 5); for (const y of [150, 370]) { rr(510, y, 260, 190, 4); fs(null, 3); } circ(760, 360, 10); fs('#c9a24a', 2);
  rr(840, 280, 150, 90, 4); fs('#d8b050', 4); glow(915, 300, 60, 'rgba(255,255,220,A)', 0.4 + 0.3 * Math.sin(c.t * 3)); line(860, 296, 900, 296, 2, 'rgba(255,255,255,.7)');
  rr(-200, 560, W + 400, 30, 2); fs('#8a8a8a', 3);
  tag(640, 70, 'A LONDON SOLICITOR', law_p(c, 'solicitor'), 28); law_name(640, 596, 'MICHAEL RELTON', 'LATER CONVICTED · 12 YEARS', law_p(c, 'michael'), 26);
}, { push: [1.0, 1.05], focus: [640, 340] });
def('relton:relton_cu', c => {
  const n = law_n(c); law_int(c);
  const nod = n === 2 ? Math.max(0, Math.sin(clamp((c.tc - 0.3) / 0.6) * Math.PI)) * 30 : 0;
  law_def('relton', { x: 640, y: 830 + nod, s: 1.9, t: c.t, eyes: n === 2 ? 'down' : 'dot', mouth: n === 0 ? 'smile' : '' });
  if (n === 0) { const a = Math.sin(c.t * 5) * 6; mitten(626 + a, 470, SKIN); mitten(660 - a, 474, SKIN); tag(640, 250, 'MICHAEL RELTON · LATER 12 YEARS', 1, 22); tag(640, 660, 'WHOSE WHOLE JOB...', law_p(c, 'whose'), 28); }
  if (n === 1) { rr(470, 560, 340, 70, 6); fs('#5a1a1a', 4); bigText(640, 595, 'LAW', 30, '#e9d9a0', 'center', 'Anton'); mitten(480, 590, SKIN); mitten(800, 590, SKIN); tag(640, 250, 'KNOWING EXACTLY WHAT THE LAW ALLOWED', law_p(c, 'knowing'), 26); }
  if (n === 2) { tag(640, 250, 'HE LATER ADMITTED IT', law_p(c, 'admitted'), 28); stamp(980, 520, 'ADMITTED', law_p(c, 'admitted', 0.4), '#c0392b', -0.12, 40); }
}, { push: [1.0, 1.05], focus: [640, 330] });
def('relton:desk_card', c => {
  deskTop('#2f5a45', c.t); law_motes(c.t); X.save(); X.translate(640, 360); X.rotate(-0.05); rr(-300, -180, 600, 360, 18); fs('#e9edf2'); rr(-300, -180, 600, 70, 18); fs('#c0392b');
  bigText(0, -145, 'SWISS BANK  ·  ZÜRICH', 26, '#fff'); bigText(0, 20, 'BURTON', 90, '#222', 'center', 'Anton'); bigText(0, 120, 'ACCOUNT CODE NAME', 22, '#666'); X.restore();
  stamp(640, 420, 'PROCEEDS OF THE STOLEN GOLD', law_p(c, 'proceeds', 0.4), '#c0392b', -0.1, 34);
}, { push: [1.0, 1.04] });
// ============ taskforce ============
def('taskforce:squad_wide', c => {
  law_squad(c, { map: 1, behind: () => { law_det({ x: 240, y: 600, s: 0.9, pose: 'phone', t: c.t }); law_det({ x: 1040, y: 600, s: 0.9, pose: 'write', t: c.t, face: -1, hair: 'grey' }); },
    front: () => { shadowAt(560, 680, 80); law_det({ x: 560, y: 680, s: 0.8, face: -1, pose: 'point', t: c.t, hair: 'side' }); } });
  tag(640, 430, 'A SPECIAL TEAM TO FOLLOW THE MONEY', law_p(c, 'special'), 28);
}, { push: [1.0, 1.04] });
function law_lloyds(c) {
  room(470, '#5a4630', '#2e2418'); for (let i = 0; i < 6; i++) { rr(60 + i * 200, 60, 140, 300, 60); fs('#4a3a26', 3); }
  rr(560, 60, 160, 20, 4); fs('#3a2a18'); for (const k of [-1, 1]) line(640 + k * 70, 80, 640 + k * 70, 260, 8, '#3a2a18');
  X.save(); X.translate(640, 100); X.rotate(Math.sin(c.t * 1.2) * 0.05); line(0, 0, 0, 30, 3); X.beginPath(); X.moveTo(-26, 30); X.quadraticCurveTo(-30, 100, -50, 110); X.lineTo(50, 110); X.quadraticCurveTo(30, 100, 26, 30); X.closePath(); fs('#c9a24a', 4); circ(0, 118, 9); fs('#8a6a20', 2); X.restore();
}
def('taskforce:lloyds', c => {
  const n = law_n(c);
  if (n === 0) { law_lloyds(c); for (let i = 0; i < 4; i++) { const x = 160 + i * 320; rr(x - 110, 380, 220, 100, 4); fs('#6a4a30', 3); law_suit({ x: x - 40, y: 560, s: 0.6, pose: i % 2 ? 'write' : 'sit', t: c.t + i, hair: ['grey', 'side', 'bald', 'short'][i], hold: i % 2 ? (hx, hy) => paper(hx, hy, 40, 30, 0.1, 2) : null }); law_suit({ x: x + 50, y: 560, s: 0.6, pose: 'sit', face: -1, t: c.t + i + 3, hair: 'grey' }); rr(x - 120, 480, 240, 120, 4); fs('#5a3e28', 3); }
    tag(640, 660, "INSURED AT LLOYD'S", law_p(c, 'insured'), 30); return; }
  if (n === 1) { deskTop('#5a3e28', c.t); X.save(); X.translate(640, 360); X.rotate(-0.03); rr(-400, -150, 800, 300, 6); fs('#e8f0e0'); bigText(-360, -110, 'PAY', 22, '#333', 'left'); line(-300, -100, 360, -100, 2, '#999');
      bigText(-360, 0, '£', 50, '#333', 'left'); bigText(-320, 0, '00,000,000'.slice(0, Math.ceil(10 * clamp(c.tc / 1.4))), 50, '#333', 'left', 'Anton'); line(80, 100, 360, 100, 2, '#999'); X.restore();
    const sx = lerp(740, 1000, clamp((c.tc - 1.4) / 1)); X.strokeStyle = '#1a2a6a'; X.lineWidth = 4; X.beginPath(); for (let x = 720; x < sx; x += 6) { const y = 440 + Math.sin(x * 0.12) * 14; x === 720 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke(); glovedHand(sx + 10, 440, 0.6, -0.8, SKIN, '#2a2e3a');
    tag(640, 620, 'THE INSURERS PAID OUT', law_p(c, 'paid'), 30); return; }
  law_lloyds(c); law_suit({ x: 640, y: 830, s: 1.9, hair: 'grey', t: c.t, eyes: c.tc > 0.6 ? 'sly' : 'down', mouth: 'frown', tie: '#2b3a5a' }); rr(-200, 600, W + 400, 200, 3); fs('#5a3e28');
  tag(640, 660, '...AND WANTED IT BACK', law_p(c, 'wanted'), 30);
}, { push: [1.0, 1.05], focus: [640, 340] });
def('taskforce:desk_top', c => {
  const n = law_n(c); deskTop('#2f5a45', c.t); law_motes(c.t);
  if (n === 0) { const u = ease(c.tc / 0.3); X.save(); X.translate(640, lerp(-300, 360, u)); X.rotate(-0.05); paper(0, 0, 420, 540, 0, 9); bigText(0, -220, 'WRIT', 40, '#222', 'center', 'Anton'); line(-210, 120, 210, 160, 14, '#c0392b'); circ(0, 140, 26); fs('#a02020', 3); X.restore(); tag(640, 60, 'THEY WENT TO COURT', 1, 26); return; }
  const fan = n === 1 ? ease(c.tc / 0.9) : 1;
  for (let i = 0; i < 11; i++) { const a = lerp(0, (i - 5) * 0.14, fan); X.save(); X.translate(640, 760); X.rotate(a); X.translate(0, -420); rr(-55, -40, 110, 80, 6); fs('#f4efe2'); bigText(0, -18, 'NAME', 14, '#888'); line(-35, 8, 35, 8, 3, 'rgba(0,0,0,.4)'); X.restore(); }
  if (n === 1) { counter(640, 560, 11, c.tc / 0.6, 80, '#f2c14e', '', ' PEOPLE SUED'); return; }
  idCard(380, 560, 300, 160, 'BURTON', ['CODE NAME'], '#e9edf2', -0.08); idCard(900, 560, 300, 160, 'PROPERTY', ['HOUSES · LAND'], '#f4efe2', 0.06);
  const fr = ease((c.tc - 0.3) / 1.2); X.fillStyle = `rgba(200,230,255,${0.55 * fr})`; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 40; i++) { const a = rnd(i) * 6.28, r = 40 + rnd(i + 3) * 200 * fr; line(640, 400, 640 + Math.cos(a) * r * 2.4, 400 + Math.sin(a) * r, 2, `rgba(255,255,255,${0.6 * fr})`); }
  tag(640, 120, 'ASSETS FROZEN', law_p(c, 'frozen'), 44);
}, { push: [1.0, 1.04] });
def('taskforce:court_steps', c => {
  daySky('#8fa8c0', '#d8cfb8'); X.fillStyle = '#c8bca4'; X.fillRect(140, 60, 1000, 380); for (let i = 0; i < 7; i++) { rr(200 + i * 140, 120, 50, 320, 4); fs('#ddd2bc', 3); } poly([[120, 70], [640, -20], [1160, 70]]); fs('#bfb39a', 4);
  for (let i = 0; i < 8; i++) { rr(80 - i * 20, 440 + i * 30, 1120 + i * 40, 30, 2); fs('#b8ac94', 2); }
  for (let i = 0; i < 4; i++) { const u = ((c.t * 0.18 + i * 0.27) % 1), x = 300 + i * 200 + u * 60, y = lerp(700, 450, u); shadowAt(x, y, 50); law_suit({ x, y, s: 0.5, walk: c.t * 12 + i, face: 1, hair: i % 2 ? 'grey' : 'side', t: c.t, hold: (hx, hy) => suitcase(hx, hy + 40, 0.35, '#3a2a1a') }); }
  tag(640, 660, 'DECEMBER 1986', law_p(c, 'december'), 30);
}, { push: [1.0, 1.04] });
// ============ launder_trials ============
def('launder_trials:bailey_wide', c => {
  const yrs = ['1988', '1989', '1990', '1991', '1992'], k = clamp((c.t - c.start - 0.3) / 2.6) * 4, i = Math.floor(k);
  law_bailey(c, { dock: ['relton', 'parry', 'x1'], flip: ['', yrs[Math.min(i, 4)], yrs[Math.min(i + 1, 4)], i >= 4 ? 0 : k - i] });
  tag(640, 660, 'THE LAUNDERING TRIALS WENT ON FOR YEARS', law_p(c, 'laundering'), 26);
}, { push: [1.0, 1.04] });
def('launder_trials:bailey_desk', c => {
  room(470, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 260, 6); fs(null, 3); }
  for (let t = 0; t < 4; t++) for (let i = 0; i < 14 - (t % 2) * 3; i++) { rr(300 + t * 180 + Math.sin(i * 1.7 + t) * 4, 470 - i * 18, 130, 16, 2); fs(i % 2 ? '#f4efe2' : '#e8e0cc', 1.5); }
  rr(240, 480, 800, 26, 4); fs('#7a5a3a'); rr(260, 506, 760, 220, 2); fs('#5a3e28');
  const wob = Math.sin(c.t * 4) * 0.12; X.save(); X.translate(1060, 680); X.rotate(wob * 0.3); person({ x: 0, y: 0, s: 0.8, pose: 'carry', hair: 'side', col: '#3a3a44', eyes: 'worry', sweat: 1, t: c.t, hold: (x, y) => { X.save(); X.translate(x, y); X.rotate(wob); greyBox(-60, -100, 120, 90); bigText(0, -50, 'EXHIBITS', 14, '#222'); X.restore(); } }); X.restore();
  tag(640, 80, 'SLOW · EXPENSIVE · FULL OF PAPERWORK', law_p(c, 'slow'), 28);
}, { push: [1.0, 1.04] });
def('launder_trials:dock_cu', c => {
  const n = law_n(c);
  if (n === 0) { law_dock(c, ['relton'], { cal: ['', '1988'] }); law_name(640, 70, 'MICHAEL RELTON', 'CONVICTED · 12 YEARS · 1988', 1, 26); stamp(1000, 440, '12 YEARS', law_p(c, 'twelve', 0.4), '#c0392b', -0.12, 44); return; }
  if (n === 1) { law_dock(c, ['parry'], { cal: ['', '1992'] }); law_name(640, 70, 'GORDON PARRY', 'CONVICTED · 10 YEARS · 1992', 1, 26); stamp(1000, 440, '10 YEARS', law_p(c, 'ten', 0.4), '#c0392b', -0.12, 44); return; }
  if (n === 2) { const g = lerp(0, 700, ease(c.u)); law_dock(c, ['x1', 'x2', 'x3', 'kath', 'x1', 'x2'], { cal: ['', '1990'], xs: [200, 480, 760, 1040, 1320, 1600], glide: g }); tag(640, 660, 'SEVERAL OTHERS CONVICTED', law_p(c, 'several'), 30); return; }
  law_dock(c, ['kath'], { cal: ['', '1990'] }); law_name(640, 70, 'KATHLEEN McAVOY', 'CONVICTED', 1, 26); tag(640, 660, "MICKY McAVOY'S WIFE", law_p(c, 'wife'), 28);
}, { push: [1.0, 1.05], focus: [640, 300] });
// ============ robbers_out ============
def('robbers_out:board_cu', c => {
  const n = law_n(c); law_boardCU(c, { faded: 1 });
  law_ph(420, 320, 'robinson', 'B. ROBINSON', -0.04, 1.2, { out: '25 YRS · RELEASED' }); law_ph(860, 320, 'mcavoy', 'M. McAVOY', 0.05, 1.2, { out: n >= 1 ? '25 YRS · DIED 2023' : '25 YRS · RELEASED', border: n === 1 ? ease((c.tc - 0.2) / 0.8) : n > 1 ? 1 : 0 });
  stringLine([[420, 216], [640, 150], [860, 216]], '#8a5a5a'); law_cobweb(-10, -10, 1.6, c.t); X.save(); X.scale(-1, 1); law_cobweb(-1290, -10, 1.1, c.t + 2); X.restore();
  X.fillStyle = 'rgba(40,40,40,.2)'; X.fillRect(-200, -200, W + 400, H + 400);
  if (n === 0) tag(640, 640, 'THEY SERVED THEIR SENTENCES', law_p(c, 'served'), 28);
  if (n === 1) tag(640, 640, 'McAVOY DIED IN 2023', law_p(c, 'died'), 28);
  if (n === 2) tag(640, 640, 'AS FAR AS THE PUBLIC RECORD GOES...', law_p(c, 'public'), 26);
  if (n === 3) { const u = ease(c.tc / 0.8); law_ph(640, lerp(820, 470, u), 'q', '', 0.02, 1.0); if (u < 1) glovedHand(640, lerp(820, 470, u) + 130, 0.6, 0, SKIN, '#a88f62'); tag(640, 70, 'NEITHER EVER SAID WHERE THE GOLD WENT', law_p(c, 'neither'), 26); }
}, { push: [1.0, 1.05] });
function law_prison(c, sil) {
  daySky('#8a9098', '#b8bcc0'); X.fillStyle = '#7a7670'; X.fillRect(-200, 120, W + 400, 480); for (let r = 0; r < 12; r++) for (let i = 0; i < 16; i++) { rr(i * 90 - (r % 2) * 45, 120 + r * 40, 86, 36, 2); fs(null, 1); }
  for (let i = 0; i < 30; i++) line(i * 45, 110, i * 45 + 20, 120, 3, '#444'); rr(-200, 104, W + 400, 16, 2); fs('#5a5a5a', 2);
  const op = ease((c.t - c.start - 0.2) / 1.4); X.fillStyle = '#d8dce0'; X.fillRect(440, 230, 400, 370); X.fillStyle = 'rgba(220,225,230,.6)'; X.fillRect(440, 230, 400, 370);
  if (sil) { const u = clamp((c.t - c.start - 0.8) / 1.5); law_sil(640, lerp(560, 640, u), lerp(0.55, 0.85, u), c.t * 7); }
  rr(440 - op * 190, 230, 200, 370, 3); fs('#3a3a3a', 4); rr(640 + op * 190, 230, 200, 370, 3); fs('#3a3a3a', 4);
  X.fillStyle = '#5a5a5a'; X.fillRect(-200, 600, W + 400, 300); for (let i = 0; i < 60; i++) { const u = ((c.t * 0.05 + rnd(i)) % 1); circ(rnd(i + 3) * W, u * H, 1.5); fs('rgba(255,255,255,.3)', 0); }
}
def('robbers_out:prison_gate', c => { law_prison(c, true); tag(640, 60, 'RELEASED', law_p(c, 'released'), 34); }, { push: [1.0, 1.06], focus: [640, 420] });
// ============ noye_later ============
def('noye_later:bailey_wide', c => {
  const k = clamp((c.t - c.start - 0.2) / 1.0);
  law_bailey(c, { flip: ['', '1994', '2000', k], dock: [] }); tag(640, 660, 'AS FOR KENNETH NOYE...', law_p(c, 'kenneth'), 28);
}, { push: [1.0, 1.04] });
def('noye_later:prison_gate', c => { law_prison(c, false); law_name(640, 60, 'KENNETH NOYE', 'RELEASED 1994', law_p(c, 'released'), 28); }, { push: [1.0, 1.06], focus: [640, 420] });
def('noye_later:m25', c => {
  const n = law_n(c);
  if (n === 0) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2a4a'); g.addColorStop(0.55, '#c07a5a'); g.addColorStop(1, '#3a3040'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
    skyline(380, '#1f2030', 3, 0.1); X.fillStyle = '#2a2a30'; X.fillRect(-200, 380, W + 400, 340); for (let l = 0; l < 3; l++) for (let i = 0; i < 12; i++) rr(((i * 140 + c.t * 200 * (l % 2 ? -1 : 1)) % 1500 + 1500) % 1500 - 120, 450 + l * 80, 60, 6, 2), fs('#e8e0c0', 0);
    for (let i = 0; i < 6; i++) { const l = i % 3, dir = l === 1 ? -1 : 1, x = (((i * 260 + c.t * 300 * dir) % 1600) + 1600) % 1600 - 160; car(x, 470 + l * 80, 0.6, dir, ['#5a6a8a', '#8a3a2a', '#3a5a4a'][l]); glow(x + dir * 54, 450 + l * 80, 50, dir > 0 ? 'rgba(255,240,200,A)' : 'rgba(255,60,40,A)', 0.6); }
    line(-200, 400, W + 200, 400, 6, '#9a9a9a'); tag(640, 80, 'TWO YEARS LATER · THE M25', law_p(c, 'two'), 28); return; }
  if (n === 1) { X.fillStyle = '#3a3a48'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 8; i++) { rr(i * 180, 200, 20, 520, 3); fs('#9aa0a8', 3); } rr(-200, 280, W + 400, 40, 6); fs('#b0b6be', 3); rr(-200, 440, W + 400, 30, 6); fs('#b0b6be', 3);
    X.save(); X.translate(640, 340); X.rotate(Math.sin(c.t * 1.4) * 0.03); poly([[-110, -120], [110, -120], [20, 160], [-20, 160]]); fs('rgba(230,240,255,.5)', 3);
    for (let i = 0; i < 9; i++) { circ(-70 + (i % 5) * 36, -90 + Math.floor(i / 5) * 40 + (i % 2) * 8, 22); fs(['#e8e0f0', '#f2c14e', '#d8d8f0', '#ffffff', '#e8c0d0'][i % 5], 2.5); }
    line(-30, 0, 30, -10, 8, '#e8e0c0'); X.restore(); return; }
  X.fillStyle = '#1a1c26'; X.fillRect(-200, -200, W + 400, H + 400); rain(c.t, 140, 0.35);
  rr(-200, 300, W + 400, 140, 8); fs('#8a909a', 4); line(-200, 370, W + 200, 370, 4, '#5a606a'); const b = 0.5 + 0.5 * Math.sin(c.t * 9);
  for (let i = 0; i < 5; i++) { glow(150 + i * 260 + Math.sin(c.t + i) * 20, 360, 160, 'rgba(60,120,255,A)', 0.45 * (i % 2 ? b : 1 - b)); }
  X.fillStyle = 'rgba(0,0,0,.4)'; X.fillRect(-200, 440, W + 400, 400); for (let i = 0; i < 6; i++) glow(150 + i * 230, 560, 120, 'rgba(60,120,255,A)', 0.2 * (i % 2 ? b : 1 - b));
}, { push: [1.0, 1.05] });
def('noye_later:dock_cu', c => {
  law_dock(c, ['noyeOld'], { cal: ['', '2000'] }); law_name(640, 70, 'KENNETH NOYE', 'CONVICTED OF MURDER · 2000', 1, 26);
  stamp(1000, 440, 'CONVICTED', law_p(c, 'convicted', 0.4), '#c0392b', -0.12, 44);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('noye_later:judge_low', c => { law_judge(c, { talk: 1 }); tag(640, 650, 'A LIFE SENTENCE', law_p(c, 'life'), 40); }, { push: [1.0, 1.06], focus: [640, 300] });
// ============ reader_later ============
def('reader_later:bailey_wide', c => {
  const n = law_n(c), k = n === 0 ? clamp((c.t - c.start - 0.5) / 1.2) : clamp((c.t - c.start - 0.3) / 1.0);
  law_bailey(c, { flip: ['', n === 0 ? '1986' : '2015', '2016', k], dock: ['readerOld'] });
  if (n === 0) law_name(1060, 230, 'BRIAN READER', 'JAILED · 2016', law_p(c, 'brian'), 20);
  else { tag(640, 640, 'THIRTY YEARS LATER', law_p(c, 'thirty'), 30); tag(1060, 230, 'AGE 77', law_p(c, 'seventy'), 26); }
}, { push: [1.0, 1.04] });
function law_frame(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); for (const k of [-1, 1]) { line(k * 60, 0, k * 50, -160, 7, '#9aa0aa'); ell(k * 60, 0, 14, 6); fs('#333', 2); } line(-52, -150, 52, -150, 7, '#9aa0aa'); line(-56, -60, 56, -60, 5, '#9aa0aa'); X.restore(); }
def('reader_later:dock_cu', c => {
  const n = law_n(c), yawn = n === 1 ? clamp((c.tc - 0.4) / 0.4) * (1 - clamp((c.tc - 2) / 0.4)) : 0;
  law_dock(c, ['readerOld'], { cal: ['', '2016'], p: [{ eyes: yawn > 0.3 ? 'shut' : 'dot', mouth: yawn > 0.3 ? 'o' : '' }] });
  if (yawn > 0.3) { mitten(660, 360, SKIN); circ(660, 360, 16); fs(SKIN, 3); }
  law_frame(900, 500, 1.2); law_name(640, 70, 'BRIAN READER, 77', 'JAILED · HATTON GARDEN 2015', 1, 26);
  if (n === 0) stamp(1000, 420, 'JAILED', law_p(c, 'jailed', 0.4), '#c0392b', -0.12, 44);
  else tag(640, 660, 'SOME PEOPLE NEVER REALLY RETIRE', law_p(c, 'some'), 28);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('reader_later:hatton_vault', c => {
  X.fillStyle = '#6a6a6e'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 300; i++) { circ(rnd(i) * W, rnd(i + 11) * H, 2 + rnd(i + 5) * 2); fs('rgba(0,0,0,.12)', 0); }
  for (let k = 0; k < 3; k++) { circ(500 + k * 140, 340, 60); fs('#0a0a0e', 4); circ(500 + k * 140, 340, 68); fs(null, 2); }
  for (let i = 0; i < 80; i++) { const u = ((c.t - c.start) * 0.25 + rnd(i)) % 1; circ(400 + rnd(i + 2) * 480 + Math.sin(c.t + i) * 10, 360 + u * 340, 2.5); fs(`rgba(220,215,200,${0.7 * (1 - u)})`, 0); }
  X.fillStyle = 'rgba(220,215,200,.6)'; for (let i = 0; i < 20; i++) { ell(420 + i * 22, 700, 30, 8); X.fill(); }
  tag(640, 90, 'HATTON GARDEN · 2015', 1, 30); tag(640, 620, 'SAFE DEPOSIT BURGLARY', law_p(c, 'safe'), 28);
}, { push: [1.0, 1.06], focus: [640, 340] });
def('reader_later:map_top', c => {
  X.fillStyle = '#e9dcb8'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 14; i++) { line(-200, i * 70 + Math.sin(i) * 20, W + 200, i * 60 + 40, 14, '#fff'); line(i * 110, -200, i * 100 + 60, H + 200, 12, '#fff'); }
  line(-200, 200, W + 200, 520, 26, '#f2d080'); X.fillStyle = '#b8d0a8'; X.fillRect(900, 80, 220, 160);
  pin(640, 380); glow(640, 350, 120, 'rgba(255,240,180,A)', 0.4 + 0.4 * Math.abs(Math.sin(c.t * 5))); tag(640, 290, 'HATTON GARDEN', 1, 30);
  tag(640, 620, "WHERE THE DEALERS SAID THE GOLD HAD GONE", law_p(c, 'dealers'), 24);
}, { push: [1.0, 1.08], focus: [640, 380] });
def('reader_later:interview_92', c => {
  law_int(c); X.fillStyle = '#7a7466'; X.fillRect(-200, 400, W + 400, 400); line(-200, 400, W + 200, 400, 4);
  law_recorder(640, 560, 2.2, c.t); for (const k of [-1, 1]) { const tp = k > 0 ? Math.abs(Math.sin(c.t * 3)) * 6 : 0; line(640 + k * 420, 760, 640 + k * 330, 600 - tp, 12); circ(640 + k * 320, 596 - tp, 30); fs(SKIN, 3); } law_motes(c.t); tag(640, 120, 'WHERE THOSE DEALERS SAID IT WENT', law_p(c, 'those'), 26);
}, { push: [1.0, 1.06], focus: [640, 480] });
