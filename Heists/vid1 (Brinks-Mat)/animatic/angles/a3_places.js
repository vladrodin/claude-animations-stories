// a3_places: the places the gold went. Shots melt, scadlynn, scadlynn_people, platinum, bank, cafe, noye_house, garden_night,
// bars_found, wharf, docklands, jewellery. One look per place (pl_*Set), reused by every cut of that place. Prefix pl_ on every name.

// ---------- shared helpers ----------
function pl_bricks(top = 0, bot = 470, col = 'rgba(120,60,40,.35)') { for (let r = 0; r * 40 + top < bot; r++) for (let i = 0; i < 14; i++) { rr(i * 100 - (r % 2) * 50, top + r * 40, 96, 36, 2); fs(col, 1); } }
function pl_lump(x, y, s, col, seed = 1, rot = 0) {   // a rough melted lump, bottom-centre at x,y
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); const pts = [];
  for (let i = 0; i < 16; i++) { const a = Math.PI + i * Math.PI / 15, r = 1 + (rnd(seed * 31 + i) - 0.5) * 0.28; pts.push([Math.cos(a) * 90 * r, Math.sin(a) * 52 * r]); }
  poly(pts); fs(col); ell(-24, -30, 26, 9, -0.2); X.fillStyle = 'rgba(255,255,255,.35)'; X.fill(); X.restore();
}
function pl_bar(x, y, s, body = '#c9ced6', top = '#eef1f5', stamp = '') {   // a fat flat bar (platinum), like goldBar
  X.save(); X.translate(x, y); X.scale(s, s); poly([[-60, 18], [60, 18], [46, -14], [-46, -14]]); fs(body); poly([[-46, -14], [46, -14], [38, -24], [-38, -24]]); fs(top, 2.5);
  if (stamp) { rr(-26, -8, 52, 20, 3); fs(null, 2); bigText(0, 2, stamp, 11, '#555'); } X.restore();
}
function pl_cat(x, y, s, t, face = 1, mode = '') {   // the furnace cat; mode 'squint' | 'yawn'
  X.save(); X.translate(x, y); X.scale(face, 1); cat(0, 0, s, t);
  if (mode) { X.scale(s, s); for (const k of [0, 1]) { circ(26 + k * 9, -36, 3.6); fs('#555', 0); line(22 + k * 9, -36, 31 + k * 9, -35, 2.4); }
    if (mode === 'yawn') { const o = 0.5 + 0.5 * Math.sin(t * 2.2); ell(31, -27, 5, 2 + 6 * o); fs('#5a2a2a', 2); } }
  X.restore();
}
function pl_smelterMan(x, y, s, f, t, pose = 'carry', hold) {   // anonymous: goggles + scarf, leather apron
  person({ x, y, s, face: f, pose, hair: 'short', hairCol: '#2a2a2a', col: '#7a5233', col2: '#c9b79a', t, hold });
  const hy = pose === 'sit' ? -136 : -200 + Math.sin(t * 1.7 + x) * 1.2;
  X.save(); X.translate(x, y); X.scale(s, s);
  X.save(); circ(0, hy, 58); X.clip(); X.beginPath(); X.arc(0, hy, 60, 0.12 * Math.PI, 0.88 * Math.PI); X.closePath(); fs('#8a3b2e', 0); X.restore();
  circ(0, hy, 58); fs(null, 3);
  rr(-60, hy - 16, 120, 16, 6); fs('#2b2b2b', 2);
  for (const k of [-1, 1]) { circ(14 * f + k * 19, hy - 8, 15); fs('#3a3a3a', 3); circ(14 * f + k * 19, hy - 8, 10); fs('#1a1a1a', 0); circ(14 * f + k * 19 + 4, hy - 12, 3.5); fs(`rgba(255,170,60,${0.6 + 0.3 * Math.sin(t * 13)})`, 0); }
  X.restore();
}
function pl_tongs(f, len = 240) { return (hx, hy) => { line(hx, hy, hx + len * f, hy - 14, 5, '#333'); line(hx, hy + 6, hx + len * f, hy - 4, 5, '#333'); }; }
function pl_sparks(x, y, t, n = 12, spread = 160, h = 260, seed = 3) {
  for (let i = 0; i < n; i++) { const u = (t * 0.9 + rnd(i + seed)) % 1; circ(x + (rnd(i * 7 + seed) - 0.5) * spread + Math.sin(t * 3 + i) * 12 * u, y - u * h, 3 * (1 - u) + 1); fs(`rgba(255,${180 + 50 * rnd(i)},80,${1 - u})`, 0); } }
function pl_burst(x, y, k, n = 18, r = 220, seed = 1) {   // a one-shot splash of sparks, k = 0..1
  if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = rnd(i + seed) * Math.PI * 2, d = r * (0.4 + 0.6 * rnd(i * 3 + seed)) * ease(k);
    circ(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8 - 40 * k, 5 * (1 - k) + 1.5); fs(`rgba(255,${190 + 50 * rnd(i)},90,${1 - k})`, 0); }
  glow(x, y, r, 'rgba(255,200,90,A)', 0.6 * (1 - k)); }
function pl_shrugger(o) {   // person() with a 'shrug' u (0..1): elbows out, palms up
  const s = o.s || 1, f = o.face || 1, u = o.shrug || 0;
  X.save(); X.translate(o.x, o.y); X.scale(s, s);
  const hip = -70, legCol = INK; for (const k of [1, -1]) { line(k * 9, hip, k * 9, 0, 5, legCol); ell(k * 9 + 6 * f, -3, 11, 6); fs('#2a2a2a', 2.5); }
  const by = hip - 84 + 6 - u * 6; rr(-30, by, 60, 84, 22); fs(o.col || '#3d5a80'); if (o.col2) { X.beginPath(); X.moveTo(-12, by + 2); X.lineTo(0, by + 30); X.lineTo(12, by + 2); X.closePath(); fs(o.col2, 2); }
  const sh = by + 12; for (const k of [-1, 1]) { const ex = k * lerp(32, 52, u), ey = sh + lerp(58, 34, u), hx = k * lerp(34, 74, u), hy2 = sh + lerp(60, 8, u);
    line(k * 24, sh + 4, ex, ey, 5); line(ex, ey, hx, hy2, 5); mitten(hx, hy2, SKIN); }
  head(o, by - 52 + u * 4, f); X.restore();
}
function pl_streetBase(t, o = {}) {   // Bristol high street: one look for Scadlynn and the bank
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3550'); g.addColorStop(1, '#55607a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  X.fillStyle = '#3d3a44'; X.fillRect(-200, 70, W + 400, 500); pl_bricks(70, 560, 'rgba(0,0,0,.12)');
  for (const x of [80, 1080]) { rr(x, 140, 120, 150, 3); fs('#e2b866'); glow(x + 60, 215, 140, 'rgba(255,200,110,A)', 0.25); line(x + 60, 140, x + 60, 290, 4); }
  X.fillStyle = '#5f6470'; X.fillRect(-200, 560, W + 400, 40); X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(-200, 596, W + 400, 6);
  X.fillStyle = '#2b2f37'; X.fillRect(-200, 600, W + 400, 300); for (let i = -1; i < 12; i++) { X.fillStyle = 'rgba(240,230,200,.35)'; X.fillRect(i * 140 + 20, 668, 70, 6); }
  streetLamp(1220, 590, t, 'rgba(255,190,90,A)', 360);
}
// ---------- MELT + PLATINUM: the smelter ----------
function pl_smelterSet(t) {
  room(470, '#3a2a24', '#22180f', false); pl_bricks(0, 470);
  rr(80, 250, 320, 10, 2); fs('#4a3226', 2); for (let i = 0; i < 4; i++) { rr(100 + i * 74, 222, 56, 28, 3); fs('#5a5048', 2); }
  for (let i = 0; i < 3; i++) { line(140 + i * 60, 300, 140 + i * 60, 320, 3); line(132 + i * 60, 320, 128 + i * 60, 420, 4, '#444'); line(148 + i * 60, 320, 152 + i * 60, 420, 4, '#444'); }
  rr(150, 560, 90, 70, 6); fs('#5d646e'); ell(195, 560, 45, 10); fs('#2a2e35', 2);   // bucket
  furnace(880, 600, 1.25, t); pl_sparks(880, 430, t, 10, 140, 240, 5);
  const sh = 0.05 * Math.sin(t * 7); X.fillStyle = `rgba(255,150,60,${0.06 + sh})`; X.fillRect(600, 0, 600, 600);
}
def('melt:smelter_wide', c => {
  pl_smelterSet(c.t);
  if (c.start < c.w('so')) {   // first: the figure feeds the furnace with tongs
    shadowAt(560, 612, 130); pl_smelterMan(560, 610, 0.95, 1, c.t, 'carry', pl_tongs(1, 250 + 20 * Math.sin(c.t * 3)));
    pl_cat(1150, 620, 1.5, c.t, -1);
    tag(250, 80, 'STEP 1: MELT IT', c.since('step') / 0.35, 32);
  } else {                      // the cat squints at the glow
    shadowAt(520, 612, 130); pl_smelterMan(520, 610, 0.95, 1, c.t, 'carry', pl_tongs(1, 270 + 30 * Math.sin(c.t * 2)));
    pl_cat(1150, 620, 1.5, c.t, -1, 'squint'); glow(1110, 560, 120, 'rgba(255,170,60,A)', 0.3);
    tag(300, 80, 'ANY OLD SCRAP GOLD', c.since('scrap') / 0.35, 30);
  }
}, { push: c => c.start < c.w('so') ? [1.0, 1.06] : [1.04, 1.12], focus: [880, 460] });
def('platinum:smelter_wide', c => {   // the figure slumped on a stool, the cat yawning
  pl_smelterSet(c.t);
  rr(470, 540, 90, 12, 4); fs('#5a3d2a', 2); line(480, 552, 470, 620, 5); line(550, 552, 560, 620, 5); shadowAt(515, 622, 130);
  X.save(); X.translate(515, 546); X.rotate(0.05 * Math.sin(c.t * 0.8)); X.translate(-515, -546); pl_smelterMan(515, 546, 0.95, 1, c.t, 'sit'); X.restore();
  X.save(); X.translate(515 + 60, 546 - 190); bigText(0, 0, 'phew', 22, 'rgba(241,230,200,.6)'); X.restore();
  pl_cat(1150, 620, 1.5, c.t, -1, 'yawn');
  tag(640, 80, 'HIDING 3 TONS', c.since('hiding') / 0.35, 30); tag(640, 140, '= A LOT OF WORK', c.since('lot') / 0.35, 26);
}, { push: [1.0, 1.06], focus: [700, 450] });
function pl_crucibleTop(t) {   // looking straight down into the molten pot
  X.fillStyle = '#1a0f0a'; X.fillRect(-200, -200, W + 400, H + 400); glow(640, 380, 620, 'rgba(255,110,30,A)', 0.35);
  circ(640, 380, 300); fs('#5a4a3e', 4); circ(640, 380, 252); fs('#3a2e26', 3);
  const g = X.createRadialGradient(620, 360, 10, 640, 380, 240); g.addColorStop(0, '#fff2a8'); g.addColorStop(0.5, '#ffb030'); g.addColorStop(1, '#d9501a');
  circ(640, 380, 240); X.fillStyle = g; X.fill();
  for (let i = 0; i < 14; i++) { const u = (t * 0.7 + rnd(i)) % 1, a = rnd(i + 4) * Math.PI * 2, d = rnd(i + 8) * 190; circ(640 + Math.cos(a) * d, 380 + Math.sin(a) * d, 4 + u * 16); X.lineWidth = 3; X.strokeStyle = `rgba(255,240,170,${0.8 * (1 - u)})`; X.stroke(); }
  for (let i = 0; i < 5; i++) { const y = 380 - ((t * 60 + i * 140) % 700) + 300; X.strokeStyle = 'rgba(255,230,180,.08)'; X.lineWidth = 6; X.beginPath(); for (let x = 300; x < 980; x += 20) X.lineTo(x, y + Math.sin(x * 0.03 + t * 4 + i) * 8); X.stroke(); }
}
function pl_poolClip() { circ(640, 380, 240); X.clip(); }
def('melt:crucible_top', c => {
  pl_crucibleTop(c.t);
  if (c.start < c.w('and') - 0.05) {    // the stamped bar sinks, its number softening
    const k = ease(c.tc / (c.dur + 0.3)); X.save(); pl_poolClip(); X.translate(640 + 10 * Math.sin(c.t * 2), 390); X.rotate(0.15 + 0.1 * k); X.scale(lerp(3.0, 2.3, k), lerp(3.0, 2.3, k));
    X.filter = `blur(${(k * 2.2).toFixed(2)}px)`; goldBar(0, 0, 1, 'Nº 4917'); X.filter = 'none';
    poly([[-60, 18], [60, 18], [46, -14], [-46, -14]]); X.fillStyle = `rgba(255,170,50,${0.15 + 0.6 * k})`; X.fill(); X.restore();
    tag(640, 70, 'THE NUMBER GOES SOFT', c.since('bar') / 0.35, 28);
  } else {                        // a lump of copper drops in
    X.save(); pl_poolClip(); X.globalAlpha = 0.35; X.translate(640, 390); X.scale(2.2, 2.2); poly([[-60, 18], [60, 18], [46, -14], [-46, -14]]); X.fillStyle = '#ffcf60'; X.fill(); X.restore();
    const d = clamp(c.tc / 0.5); if (d < 1) pl_lump(560, lerp(380, 400, d), lerp(3.2, 1.1, ease(d)), '#c66a3a', 7, 0.3);
    else { X.save(); pl_poolClip(); X.globalAlpha = 1 - clamp((c.tc - 0.5) / 0.8); pl_lump(560, 400, 1.1, '#e07a3a', 7, 0.3); X.restore(); }
    pl_burst(560, 380, (c.tc - 0.5) / 0.7, 22, 240, 2);
    tag(640, 70, '+ SOME COPPER', c.since('copper') / 0.35, 30);
  }
}, { push: [1.0, 1.05] });
def('platinum:crucible_top', c => {   // a sawn chunk drops in
  pl_crucibleTop(c.t); const d = clamp(c.tc / 0.55);
  if (d < 1) { X.save(); X.translate(700, lerp(330, 380, d)); X.rotate(0.4 - d * 0.6); X.scale(lerp(3.4, 1.2, ease(d)), lerp(3.4, 1.2, ease(d))); rr(-40, -26, 80, 52, 4); fs('#d6dbe2'); rr(-40, -26, 80, 12, 4); fs('#f1f3f6', 2); X.restore(); }
  else { X.save(); pl_poolClip(); X.globalAlpha = 1 - clamp((c.tc - 0.55) / 1.6); X.translate(700, 380); X.scale(1.2, 1.2); rr(-40, -26, 80, 52, 4); fs('#e6c9a8'); X.restore(); }
  pl_burst(700, 370, (c.tc - 0.55) / 0.8, 24, 260, 9);
  tag(640, 70, 'THEN MELTED', c.since('melted') / 0.35, 30);
}, { push: [1.0, 1.05] });
function pl_benchSet(t) {   // the smelter's bench, close: brick wall up top, a scarred plank top, furnace glow from the left
  room(300, '#3a2a24', '#5c3f2a', false); pl_bricks(0, 300);
  for (let i = 0; i < 9; i++) line(-50, 330 + i * 46, 1330, 334 + i * 46 + Math.sin(i * 2) * 4, 2, 'rgba(0,0,0,.18)');
  for (let i = 0; i < 6; i++) { circ(140 + rnd(i) * 1000, 360 + rnd(i + 5) * 320, 6 + rnd(i + 9) * 8); fs('rgba(20,10,5,.35)', 0); }
  X.fillStyle = 'rgba(0,0,0,.4)'; X.fillRect(-200, 300, W + 400, 8);
  glow(-80, 320, 760, 'rgba(255,120,30,A)', 0.32 + 0.05 * Math.sin(t * 13) * Math.sin(t * 7));
  for (let i = 0; i < 4; i++) { const y = 300 - ((t * 80 + i * 90) % 300); X.strokeStyle = 'rgba(255,220,170,.06)'; X.lineWidth = 5; X.beginPath(); for (let x = 0; x < W; x += 30) X.lineTo(x, y + Math.sin(x * 0.02 + t * 5 + i) * 6); X.stroke(); }
}
def('melt:smelter_bench', c => {
  pl_benchSet(c.t);
  if (c.start < c.w('no') - 0.05) {   // CU: a rough lump cooling from orange to yellow
    const k = clamp((c.t - c.w('out')) / 1.6), col = k < 0.5 ? '#ff7a1e' : '#f3a83a';
    glow(640, 470, 320, 'rgba(255,130,30,A)', 0.55 * (1 - k)); pl_lump(640, 520, 2.4, col, 3); X.save(); X.globalAlpha = k; pl_lump(640, 520, 2.4, '#f2b632', 3); X.restore();
    for (let i = 0; i < 4; i++) { const u = (c.t * 0.8 + i * 0.25) % 1; X.strokeStyle = `rgba(255,235,200,${0.4 * (1 - u)})`; X.lineWidth = 4; X.beginPath(); for (let j = 0; j < 8; j++) X.lineTo(560 + i * 50 + Math.sin(j + c.t * 5) * 8, 380 - u * 120 - j * 14); X.stroke(); }
    tag(640, 120, 'OUT COMES A LUMP', c.since('lump') / 0.35, 30);
  } else {                      // ECU: smooth, no stamp at all
    pl_lump(640, 600, 4.4, '#f2b632', 3); glow(560, 420, 300, 'rgba(255,230,150,A)', 0.2 + 0.1 * Math.sin(c.t * 3));
    X.save(); X.setLineDash([12, 10]); X.lineDashOffset = -c.t * 30; rr(540, 450, 200, 70, 6); X.lineWidth = 4; X.strokeStyle = 'rgba(120,80,10,.7)'; X.stroke(); X.restore(); bigText(640, 486, '?', 44, 'rgba(120,80,10,.8)');
    tag(380, 120, 'NO NUMBERS', c.since('numbers') / 0.35, 34); tag(900, 120, 'NO HISTORY', c.since('history') / 0.35, 34);
  }
}, { push: c => c.start < c.w('no') - 0.05 ? [1.0, 1.06] : [1.0, 1.04], focus: [640, 480] });
def('platinum:smelter_bench', c => {
  pl_benchSet(c.t); const ecu = c.start >= c.w('included') - 0.05 && c.start < c.w('dealer'), saw = c.start >= c.w('cut') - 0.05;
  X.save(); if (ecu) { X.translate(640, 500); X.scale(1.45, 1.45); X.translate(-640, -500); }
  shadowAt(560, 560, 440, 0.3); pl_bar(560, 520, 3.6, '#c9ced6', '#eef1f5', 'Pt  999.5');
  shadowAt(960, 545, 90, 0.3); crucible(960, 545, 0.42, 0.6 + 0.1 * Math.sin(c.t * 9));
  if (saw) {   // the hacksaw going back and forth, sparks
    const sx = Math.sin(c.t * 14) * 70, cut = clamp(c.tc / c.dur) * 60; X.fillStyle = '#2a2a30'; X.fillRect(596, 434 - 2, 10, 20 + cut);
    X.save(); X.translate(600 + sx, 430); line(-200, 0, 200, 0, 4, '#ddd'); X.beginPath(); X.moveTo(-200, 0); X.lineTo(-200, -110); X.lineTo(180, -110); X.lineTo(180, 0); X.lineWidth = 9; X.strokeStyle = '#8b2f2a'; X.stroke(); rr(170, -20, 70, 34, 10); fs('#2a2a2a'); X.restore();
    glovedHand(600 + sx + 210, 405, 0.7, -0.7, '#6b4a32', '#7a5233'); pl_burst(600, 430, (c.t * 3) % 1, 10, 120, Math.floor(c.t * 3));
    tag(640, 100, 'CUT UP FIRST', c.since('cut') / 0.35, 32);
  } else if (c.start >= c.w('bars') - 0.05) tag(640, 100, 'TOO BIG FOR THE POT', c.since('big') / 0.35, 30);
  X.restore();
  if (!saw && c.start < c.w('dealer')) tag(640, 100, 'PLATINUM', c.since('platinum') / 0.35, 36);
  if (!ecu && !saw) { const a = Math.sin(c.t * 2) * 0.1; X.save(); X.translate(1000, 300); X.rotate(a); bigText(0, 0, '?', 60, 'rgba(241,230,200,.7)'); X.restore(); }
}, { push: [1.0, 1.06], focus: [700, 500] });
def('platinum:interview_92', c => {   // a cassette recorder on a table, a dealer's mitten hands (no face)
  room(330, '#2c3b4a', '#5a4030', false); for (let i = 0; i < 8; i++) line(-50, 360 + i * 48, 1330, 360 + i * 48, 2, 'rgba(0,0,0,.18)');
  deskLamp(1080, 330, 1.1, 1, -1); mug(240, 470, 1.3, '');
  X.strokeStyle = 'rgba(220,220,230,.3)'; X.lineWidth = 4; X.beginPath(); for (let i = 0; i < 18; i++) X.lineTo(240 + Math.sin(c.t * 2 + i * 0.4) * 6, 380 - i * 6); X.stroke();
  X.save(); X.translate(640, 470); rr(-230, -150, 460, 170, 14); fs('#2e2f36'); rr(-190, -120, 380, 100, 8); fs('#5d6470', 2.5);
  for (const k of [-1, 1]) { circ(k * 95, -70, 38); fs('#ddd', 2.5); X.save(); X.translate(k * 95, -70); X.rotate(c.t * 3); for (let i = 0; i < 3; i++) { X.rotate(Math.PI * 2 / 3); rr(-5, -26, 10, 18, 3); fs('#888', 1.5); } X.restore(); circ(k * 95, -70, 9); fs('#333', 2); }
  for (let i = 0; i < 5; i++) { rr(-190 + i * 80, -2, 60, 18, 4); fs(i === 0 ? '#c0392b' : '#8a8f97', 2); }
  circ(190, -136, 7); fs(Math.sin(c.t * 5) > 0 ? '#ff3b30' : '#5a1a18', 2); X.restore(); bigText(830, 334, 'REC', 16, '#f1e6c8');
  for (const k of [-1, 1]) { const gx = 640 + k * 330 + Math.sin(c.t * 2 + k) * 10, gy = 600 + Math.sin(c.t * 3 + k) * 6; line(gx + k * 40, 740, gx, gy, 9, '#4a4f5a'); circ(gx, gy, 24); fs(SKIN, 3); }
  tag(640, 90, 'ONE DEALER, YEARS LATER', c.since('dealer') / 0.35, 28); tag(640, 150, 'TOLD RESEARCHERS', c.since('researchers') / 0.35, 24);
}, { push: [1.0, 1.06], focus: [640, 420] });
// ---------- SCADLYNN: a small Bristol bullion shop ----------
function pl_shopFront(t, o = {}) {
  pl_streetBase(t);
  rr(360, 120, 560, 450, 4); fs('#2b3b38'); rr(380, 190, 520, 70, 6); fs('#1d2b29'); bigText(640, 226, 'SCADLYNN', 48, '#e8c15a', 'center', 'Anton');
  bigText(640, 282, 'BULLION  ·  BRISTOL', 18, '#c9b98e');
  rr(400, 300, 240, 220, 4); fs('#141c22'); glow(520, 420, 160, 'rgba(255,200,100,A)', 0.25); rr(420, 470, 200, 14, 3); fs('#5a3d2a', 2);
  for (let i = 0; i < 4; i++) goldBar(450 + i * 46, 462, 0.32); for (let i = 0; i < 3; i++) { circ(460 + i * 60, 400, 12); fs(null, 3); X.strokeStyle = '#e8c15a'; X.lineWidth = 3; X.stroke(); }
  line(520, 300, 520, 520, 4); rr(400, 300, 240, 220, 4); fs(null, 5);
  const op = o.open || 0; rr(690, 300, 110, 262, 3); fs('#0e1418'); glow(745, 430, 110, 'rgba(255,210,140,A)', 0.4 * op);
  X.save(); X.translate(690, 300); X.scale(1 - 0.75 * op, 1); rr(0, 0, 110, 262, 3); fs('#4a3a2c'); rr(16, 20, 78, 90, 3); fs('#9fb6c9', 2); circ(92, 140, 6); fs('#c9a24a', 2); X.restore();
  const sw = (o.ring || 0) * Math.sin(t * 22) * 0.5; X.save(); X.translate(745, 300); line(0, -6, 0, 6, 3); X.rotate(sw); X.beginPath(); X.moveTo(-12, 26); X.quadraticCurveTo(0, 2, 12, 26); X.closePath(); fs('#e0b84a', 2.5); circ(0, 28, 4); fs(INK, 0); X.restore();
  if (o.ring) for (const k of [-1, 1]) { X.lineWidth = 3; X.strokeStyle = `rgba(241,230,200,${0.8 * o.ring})`; X.beginPath(); X.arc(745, 320, 30 + 8 * Math.sin(t * 20), k > 0 ? -0.6 : Math.PI - 0.4, k > 0 ? 0.4 : Math.PI + 0.6); X.stroke(); }
}
def('scadlynn:shop_ext', c => {
  const second = c.start >= c.w('to') - 0.05, op = second ? ease((c.tc - 0.8) / 0.9) : 0;
  pl_shopFront(c.t, { open: op, ring: second ? clamp((c.tc - 0.8) / 0.3) * (1 - clamp((c.tc - 2.6) / 0.6)) : 0 });
  if (second && op > 0.3) { const k = clamp((op - 0.3) / 0.7), px = lerp(620, 745, k);   // 16 Nov: a courier walks in carrying the case (it used to float in the doorway with no body)
    shadowAt(px, 562, 70); person({ x: px, y: 562, s: 0.88, face: 1, hair: 'hat', hatCol: '#2e2e34', col: '#4a4f5a', col2: '#c9c2ae', t: c.t, walk: k < 1 ? c.t * 8 : 0 });
    X.save(); X.translate(px + 26, 552); suitcase(0, 0, 0.4, '#3b2a20'); X.restore(); }
  if (!second) { const bx = lerp(1700, -500, (c.t - c.start + 0.2) / 3.2); bus(bx, 720, 0.85, -1, '#2f6f8f'); tag(1060, 80, 'BRISTOL', c.since('bristol') / 0.35, 28); tag(240, 80, 'STEP 2: SELL IT', c.since('step') / 0.35, 32); }
  else tag(560, 150, 'A SMALL BULLION FIRM', c.since('small') / 0.35, 24);
}, { push: c => c.start >= c.w('to') - 0.05 ? [1.25, 1.55] : [1.0, 1.04], focus: [700, 280] });
function pl_shopInside(t) {   // inside Scadlynn: teal wall, safe left, window right with the street, counter across the front
  room(470, '#23353a', '#18211f');
  rr(80, 210, 240, 260, 8); fs('#3c4450'); rr(96, 226, 208, 228, 6); fs(null, 2); circ(200, 330, 44); fs('#8d949e', 3); X.save(); X.translate(200, 330); X.rotate(Math.sin(t * 0.7) * 0.3); for (let i = 0; i < 8; i++) { X.rotate(Math.PI / 4); line(0, -32, 0, -40, 3); } X.restore(); rr(260, 300, 26, 60, 6); fs('#c9a24a', 2);
  bigText(200, 250, 'SAFE', 16, '#aab1bc');
  rr(860, 120, 340, 230, 4); fs('#55607a'); X.save(); rr(860, 120, 340, 230, 4); X.clip(); X.fillStyle = '#3d3a44'; X.fillRect(860, 120, 340, 170);
  const bx = 860 + ((t * 260) % 1600) - 500; bus(bx, 330, 0.45, 1, '#2f6f8f'); X.restore(); line(1030, 120, 1030, 350, 4); rr(860, 120, 340, 230, 4); fs(null, 5);
  clock(560, 150, 36, 3, (t * 20) % 60); rr(420, 230, 300, 10, 2); fs('#4a3a2c', 2); for (let i = 0; i < 4; i++) { rr(436 + i * 70, 196, 50, 34, 3); fs('#7d848f', 2); }
}
function pl_counterFront() { rr(-40, 500, 1360, 260, 0); fs('#5a3d2a'); rr(-40, 486, 1360, 24, 4); fs('#7a5638'); for (let i = 0; i < 6; i++) { rr(40 + i * 220, 540, 180, 140, 6); fs(null, 2); } }
def('scadlynn:shop_counter', c => {
  pl_shopInside(c.t);
  if (c.start < c.w('ordinary') - 0.05) {   // Medium across the counter: a briefcase opens on rough lumps
    pl_counterFront(); const lid = ease((c.tc - 0.3) / 0.7);
    X.save(); X.translate(640, 490); rr(-200, -110, 400, 110, 10); fs('#3b2a20'); rr(-190, -100, 380, 90, 6); fs('#5a1e22', 2);
    if (lid > 0.2) for (let i = 0; i < 5; i++) pl_lump(-140 + i * 70, -30 - (i % 2) * 14, 0.55, '#f2b632', i + 2, (i - 2) * 0.2);
    X.save(); X.translate(0, -110); X.scale(1, 1 - 1.9 * lid); rr(-200, -10, 400, 110, 10); fs('#4a3426'); X.restore(); X.restore();
    if (lid > 0.4) glow(640, 430, 260, 'rgba(255,190,70,A)', 0.35 * lid);
    for (const k of [-1, 1]) { const hx = 640 + k * 240 + Math.sin(c.t * 2 + k) * 4; glovedHand(hx, 470, 0.5, k * 0.5, '#5b4636', '#3d3d4a'); }
    tag(640, 80, 'INTO THE GOLD MARKET', c.since('market') / 0.35, 28);
  } else {                                     // CloseUp on a scale: a lump on the pan, the needle swinging
    X.save(); X.translate(640, 360); X.scale(1.5, 1.5); X.translate(-640, -360); pl_counterFront(); X.restore();
    X.save(); X.translate(640, 520); rr(-220, -40, 440, 60, 10); fs('#c9ced6'); rr(-170, -300, 340, 260, 16); fs('#e9edf2'); circ(0, -180, 100); fs('#f7f4ea', 3);
    for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * 0.25; line(Math.cos(a) * 80, -180 + Math.sin(a) * 80, Math.cos(a) * 92, -180 + Math.sin(a) * 92, 3); }
    const ang = Math.sin(c.tc * 9) * 0.6 * Math.exp(-c.tc * 1.4) + 0.35; line(0, -180, Math.sin(ang) * 85, -180 - Math.cos(ang) * 85, 4, '#c0392b'); circ(0, -180, 8); fs(INK, 0);
    ell(0, -40, 200, 26); fs('#aab1bc', 3); pl_lump(0, -52 + Math.sin(c.tc * 9) * 3 * Math.exp(-c.tc * 1.4), 0.9, '#f2b632', 5); X.restore();
    tag(640, 70, 'ORDINARY SCRAP', c.since('ordinary') / 0.35, 30);
  }
}, { push: [1.0, 1.05], focus: [640, 440] });
// ---------- SCADLYNN_PEOPLE: two portrait cards, always with their outcomes ----------
const pl_WHO = {
  chappell: { name: 'GARTH CHAPPELL', role: 'DIRECTOR, SCADLYNN', out: 'LATER CONVICTED', p: { hair: 'side', hairCol: '#4a3526', col: '#3d4a6b', tie: '#8b2f2a', col2: '#efeadb' } },
  palmer: { name: 'JOHN PALMER', role: 'CO-OWNER, SCADLYNN', out: 'CLEARED BY A JURY', p: { hair: 'curly', hairCol: '#2a2420', col: '#5a4a3a', col2: '#efeadb', tache: true } } };
function pl_portrait(x, y, s, who, rot = 0, t = 0) {
  const d = pl_WHO[who]; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-142, -192, 300, 400, 10); X.fill();
  rr(-150, -200, 300, 400, 10); fs('#f4efe2'); rr(-130, -180, 260, 220, 6); fs('#b9c3cc', 2.5);
  X.save(); rr(-130, -180, 260, 220, 6); X.clip(); glow(0, -80, 200, 'rgba(255,255,255,A)', 0.4); person(Object.assign({ x: 0, y: 190, s: 0.95, t, face: 1, eyes: 'dot' }, d.p)); X.restore();
  bigText(0, 74, d.name, 26, '#222', 'center', 'Anton'); bigText(0, 108, d.role, 16, '#555'); line(-110, 130, 110, 130, 2, 'rgba(0,0,0,.25)');
  bigText(0, 162, d.out, 20, who === 'chappell' ? '#a8322a' : '#2f7a4c'); X.restore();
}
function pl_counterTop(t) { X.fillStyle = '#5a3d2a'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 26; i++) line(-200, i * 30 - 40, W + 200, i * 30 - 36 + Math.sin(i * 1.7) * 5, 2, 'rgba(0,0,0,.16)'); glow(640, 330, 640, 'rgba(255,214,140,A)', 0.25); }
def('scadlynn_people:shop_counter', c => {   // TopDown on the counter: two portrait cards slide in
  pl_counterTop(c.t); const a = ease(c.tc / 0.6), b = ease((c.tc - 0.25) / 0.6);
  pl_portrait(lerp(-300, 400, a), 370, 0.95, 'chappell', -0.06, c.t); pl_portrait(lerp(1600, 880, b), 370, 0.95, 'palmer', 0.05, c.t);
  pl_lump(640, 690, 0.7, '#f2b632', 4);
}, { push: [1.0, 1.04] });
def('scadlynn_people:card_cu', c => {
  pl_counterTop(c.t); const pal = c.start >= c.w('john') - 0.05, who = pal ? 'palmer' : 'chappell';
  pl_portrait(640, 380 + Math.sin(c.t * 1.2) * 4, 1.55, who, (pal ? 0.03 : -0.03) + Math.sin(c.t * 0.9) * 0.01, c.t);
  if (!pal) stamp(820, 200, 'CONVICTED', c.since('convicted') / 0.4, '#c0392b', -0.18, 60);
  else stamp(820, 200, 'CLEARED', c.since('cleared') / 0.4, 'rgba(70,160,105,.85)', -0.14, 52);
  if (pal) tag(250, 600, 'CHARGED TOO', c.since('charged') / 0.35, 24);
}, { push: [1.0, 1.05], focus: [640, 360] });
// ---------- BANK ----------
function pl_bankInside(t, o = {}) {
  room(430, '#2c3b4c', '#1c232e'); clock(640, 100, 42, 10, (t * 6) % 60);
  rr(-40, 330, 1360, 100, 0); fs('#4a3a2c');
  for (let i = 0; i < 3; i++) { const cx = 320 + i * 320; if (i !== 1 || !o.noClerk) person({ x: cx, y: 430, s: 0.78, face: 1, hair: ['bob', 'side', 'short'][i], hairCol: ['#6b3b20', '#3b2a20', '#2a2a2a'][i], col: ['#7a4a6a', '#3d5a80', '#4a6a5a'][i], col2: '#efeadb', t: t + i, eyes: i === 1 ? 'down' : 'dot' }); }
  rr(-40, 318, 1360, 22, 3); fs('#6b5440');
  for (let i = 0; i < 4; i++) { rr(150 + i * 320 - 160, 170, 14, 150, 2); fs('#55607a', 2); } X.fillStyle = 'rgba(180,210,230,.08)'; X.fillRect(0, 170, W, 150); line(-40, 170, 1320, 170, 5, '#55607a');
  const fl = Math.floor(t * 6) % 2; for (let i = 0; i < 3; i++) { rr(600 + i * 6 + (fl && i === 2 ? 20 : 0), 300 - i * 2, 60, 20, 2); fs('#7fae6e', 2); }   // the cashier counting notes
  const th = Math.abs(Math.sin(t * 3.4)); X.save(); X.translate(980, 300); rr(-50, 6, 100, 10, 2); fs('#f4efe2', 2); rr(-14, -20 - th * 30, 28, 22, 4); fs('#333', 2); line(0, -20 - th * 30, 0, -50 - th * 30, 6); circ(0, -56 - th * 30, 10); fs('#8b2f2a', 2); X.restore();
  bigText(640, 200, 'CASHIER', 18, 'rgba(241,230,200,.5)');
  for (let i = 0; i < 4; i++) { const x = 160 + i * 150 + 10 * Math.sin(t * 0.9 + i * 1.3); line(130 + i * 150, 640, 130 + i * 150, 560, 4, '#c9a24a'); circ(130 + i * 150, 558, 7); fs('#c9a24a', 2);
    shadowAt(x, 662, 90); person({ x, y: 660, s: 0.72, face: 1, walk: Math.sin(t * 0.9 + i * 1.3) > 0.95 ? t * 9 : 0, hair: ['hat', 'long', 'grey', 'curly'][i], hairCol: ['#3b2a20', '#8a5a2a', '#ccc', '#2a2a2a'][i], col: ['#6b5a3a', '#8b3a3a', '#4a5a6a', '#3a5a4a'][i], eyes: o.bored ? 'shut' : ['dot', 'down', 'dot', 'sly'][i], mouth: o.bored && i === 2 ? 'o' : '', t: t + i, hold: i === 0 ? (hx, hy) => { rr(hx - 6, hy - 10, 30, 22, 3); fs('#3b2a20', 2); } : null }); }
  line(130, 600, 580, 600, 3, '#8b2f2a');
}
def('bank:bank_wide', c => {
  const last = c.start >= c.w('and', 442.7) - 0.05; pl_bankInside(c.t, { bored: last });
  if (!last) tag(640, 460, 'STEP 3: TURN IT INTO CASH', c.since('step') / 0.35, 30);
  else { tag(900, 500, 'NOBODY SUSPECTED', c.since('nobody') / 0.35, 30); tag(900, 560, 'A THING', c.since('thing') / 0.35, 26); }
}, { push: [1.0, 1.05], focus: [640, 420] });
def('bank:bank_counter', c => {   // OTS of the cashier: banknote bundles; the customer's face hidden behind cash
  room(380, '#2c3b4c', '#1c232e'); clock(1120, 90, 34, 10, (c.t * 6) % 60);
  const grow = c.start >= c.w('gold', 438.74) - 0.05; person({ x: 820, y: 560, s: 0.9, face: -1, pose: 'handsUp', hair: 'short', col: '#3d3d4a', col2: '#efeadb', tie: '#5a4a2a', t: 0 });
  X.save(); X.translate(820, 560 - 0.9 * 210); X.rotate(Math.sin(c.t * 2) * 0.04); for (let i = 0; i < 5; i++) { X.save(); X.rotate((i - 2) * 0.16); rr(-40, -120, 80, 150, 4); fs('#7fae6e', 2); bigText(0, -80, '£', 26, '#2d5a27'); X.restore(); } X.restore();
  rr(-40, 470, 1360, 300, 0); fs('#6b5440'); rr(-40, 456, 1360, 20, 3); fs('#7a6248'); X.fillStyle = 'rgba(180,210,230,.07)'; X.fillRect(380, 0, 900, 456); line(380, 0, 380, 456, 8, '#55607a');
  const n = grow ? 4 + Math.floor(clamp(c.tc / c.dur) * 9) : 4; for (let i = 0; i < n; i++) cash(560 + (i % 3) * 140, 540 - Math.floor(i / 3) * 22, 0.9);
  const hx = 520 + Math.sin(c.t * 7) * 30; circ(hx, 520, 22); fs(SKIN, 3);
  ell(220, 760, 230, 200); fs('#3d5a80'); circ(240, 470, 150); fs('#3b2a20'); ell(105, 480, 18, 28); fs(SKIN, 3);
  if (!grow) tag(900, 100, 'MONEY FROM THE GOLD', c.since('money') / 0.35, 28);
  else { tag(840, 90, 'HUNDREDS OF THOUSANDS', c.since('hundreds') / 0.35, 28); tag(840, 150, 'OF POUNDS A DAY', c.since('pounds', 472) / 0.35, 24); }
}, { push: [1.0, 1.05], focus: [700, 450] });
def('bank:bank_ext', c => {   // Bristol high street, a bus passing the bank
  pl_streetBase(c.t);
  rr(330, 110, 620, 460, 4); fs('#8a857a'); poly([[310, 120], [640, 50], [970, 120]]); fs('#9a9588'); rr(310, 110, 660, 22, 3); fs('#7a756a');
  for (let i = 0; i < 5; i++) { rr(370 + i * 120, 170, 34, 380, 4); fs('#b3ad9f', 2.5); }
  rr(400, 200, 70, 120, 4); fs('#e2b866'); rr(770, 200, 70, 120, 4); fs('#e2b866'); rr(580, 330, 120, 230, 4); fs('#3a2c22'); glow(640, 440, 160, 'rgba(255,210,140,A)', 0.25);
  bigText(640, 86, 'BANK', 34, '#3a3530', 'center', 'Anton');
  person({ x: lerp(180, 300, c.u), y: 590, s: 0.6, face: 1, walk: c.t * 8, hair: 'hat', col: '#6b5a3a', t: c.t }); shadowAt(lerp(180, 300, c.u), 592, 70);
  const bx = lerp(1700, -500, (c.t - c.start + 0.1) / 2.6); bus(bx, 720, 0.85, -1, '#2f6f8f');
  tag(640, 640, 'AN ORDINARY HIGH STREET BANK', c.since('ordinary') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 330] });
def('bank:bank_clock', c => {   // the wall calendar flips, day after day
  room(720, '#2c3b4c', '#1c232e'); for (let i = 0; i < 8; i++) line(i * 180, 0, i * 180, 720, 2, 'rgba(0,0,0,.12)');
  const rate = 4, f = c.tc * rate, d = 1 + Math.floor(f) % 28, k = f % 1;
  X.save(); X.translate(560, 380); X.scale(2.6, 2.6); calendar(0, 0, 1, 'DAY', String(d + 1));
  if (k < 0.6) { X.save(); X.translate(0, -28); X.scale(1, 1 - k / 0.6); X.rotate(0); rr(-50, 0, 100, 88, 4); fs('#f4efe2', 3); bigText(0, 42, String(d), 52, '#222'); X.restore(); } X.restore();
  clock(980, 300, 110, (c.t * 24) % 12, (c.t * 288) % 60);
  tag(980, 520, 'DAY AFTER DAY', c.since('day', 473) / 0.35, 30); tag(980, 590, '£100,000s A DAY', c.since('day', 473) / 0.35 - 1, 26);
}, { push: [1.0, 1.06], focus: [700, 380] });
function pl_commons(t, z, papers) {   // the green benches from a high angle
  X.fillStyle = '#2e2418'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 20; i++) line(i * 70, -200, i * 70, 900, 3, 'rgba(0,0,0,.2)');
  X.fillStyle = '#3b5a40'; X.fillRect(520, -200, 240, H + 400); rr(570, 260, 140, 200, 6); fs('#5a3d2a'); rr(585, 300, 40, 50, 3); fs('#c9a24a', 2); rr(655, 380, 40, 50, 3); fs('#c9a24a', 2); line(600, 270, 680, 450, 6, '#d4b14a');
  for (const side of [-1, 1]) for (let r = 0; r < 6; r++) {
    const y = 40 + r * 120, x0 = side < 0 ? -60 : 780, w = 560;
    rr(x0, y + 46, w, 40, 6); fs('#2f6a45'); rr(x0, y + 20, w, 30, 6); fs('#3f7f55');
    for (let i = 0; i < 8; i++) { const x = x0 + 40 + i * 68 + (r % 2) * 20, sd = rnd(r * 9 + i + (side > 0 ? 50 : 0));
      person({ x, y: y + 60, s: 0.3, pose: 'sit', face: -side, hair: ['short', 'grey', 'bald', 'side', 'bob'][Math.floor(sd * 5)], col: ['#2a2f3a', '#3d3d4a', '#4a3a2c', '#2c3f63'][Math.floor(sd * 4)], col2: '#efeadb', t: t + i });
      if (papers && sd < 0.45) { const a = Math.sin(t * 9 + i * 2 + r) * 0.4; X.save(); X.translate(x, y - 10); X.rotate(a); rr(-10, -26, 20, 28, 2); fs('#f4efe2', 2); X.restore(); } } }
}
def('bank:commons_wide', c => {
  const papers = c.start >= c.w('debating') - 0.05; pl_commons(c.t, 1, papers);
  if (!papers) { tag(640, 80, 'YEARS LATER', c.since('years') / 0.35, 30); tag(640, 140, 'PARLIAMENT', c.since('parliament') / 0.35, 26); }
  else tag(640, 80, 'NEW MONEY LAUNDERING LAWS', c.since('laundering') / 0.35, 30);
}, { push: [1.0, 1.05] });
def('bank:commons_mp', c => {   // an MP on his feet, pointing
  X.fillStyle = '#2e2418'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 20; i++) line(i * 70, -200, i * 70, 900, 3, 'rgba(0,0,0,.2)');
  for (let r = 0; r < 3; r++) { const y = 260 + r * 150; rr(-60, y + 40, 1400, 60, 6); fs('#2f6a45'); rr(-60, y, 1400, 46, 6); fs('#3f7f55');
    if (r < 2) for (let i = 0; i < 9; i++) { const x = 80 + i * 150 + (r % 2) * 70; if (r === 1 && Math.abs(x - 560) < 120) continue; const sd = rnd(i + r * 20);
      person({ x, y: y + 40, s: 0.5 - r * 0.0, pose: 'sit', face: 1, hair: ['short', 'grey', 'bald', 'side'][Math.floor(sd * 4)], col: ['#2a2f3a', '#3d3d4a', '#4a3a2c'][Math.floor(sd * 3)], col2: '#efeadb', eyes: 'dot', t: c.t + i });
      if (sd < 0.35) { X.save(); X.translate(x + 20, y - 80); X.rotate(Math.sin(c.t * 8 + i) * 0.3); rr(-10, -26, 20, 28, 2); fs('#f4efe2', 2); X.restore(); } } }
  shadowAt(560, 712, 120); person({ x: 560, y: 710, s: 1.05, pose: 'point', face: 1, hair: 'side', hairCol: '#5a4030', col: '#2a2f3a', col2: '#efeadb', tie: '#8b2f2a', mouth: 'talk', t: c.t });
  tag(980, 120, 'ONE MP', c.since('mp') / 0.35, 30); tag(980, 180, 'USED IT AS HIS EXAMPLE', c.since('example') / 0.35, 26);
}, { push: [1.0, 1.06], focus: [560, 400] });
// ---------- CAFE by Farringdon ----------
function pl_stationSign(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); circ(0, 0, 60); X.lineWidth = 22; X.strokeStyle = '#c0392b'; X.stroke(); rr(-110, -18, 220, 36, 3); fs('#1f3a8a', 2.5); bigText(0, 1, 'FARRINGDON', 24, '#fff', 'center', 'Anton'); X.restore(); }
function pl_cafeSet(t, o = {}) {
  room(450, '#4a3a2a', '#2a2018'); for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) { rr(i * 100 + (j % 2) * 50 - 50, 455 + j * 70, 100, 70, 0); fs((i + j) % 2 ? '#3a2e24' : '#2a2018', 0); }
  rr(110, 80, 600, 300, 4); fs('#1a2438'); X.save(); rr(110, 80, 600, 300, 4); X.clip(); X.fillStyle = '#232a3a'; X.fillRect(110, 220, 600, 160); pl_stationSign(560, 190, 0.9); glow(560, 190, 160, 'rgba(255,255,255,A)', 0.12);
  if (o.car) car(lerp(600, 1000, o.car), 380, 0.8, 1, '#5a2a2a'); rain(t, 120, 0.4); const g = X.createLinearGradient(0, 240, 0, 380); g.addColorStop(0, 'rgba(230,230,230,0)'); g.addColorStop(1, 'rgba(230,230,230,.28)'); X.fillStyle = g; X.fillRect(110, 80, 600, 300);
  for (let i = 0; i < 9; i++) { const u = (t * 0.3 + rnd(i)) % 1; line(130 + rnd(i + 3) * 560, 100 + u * 280, 130 + rnd(i + 3) * 560, 112 + u * 280, 3, 'rgba(200,215,235,.6)'); } X.restore();
  line(410, 80, 410, 380, 5); rr(110, 80, 600, 300, 4); fs(null, 6); bigText(260, 110, 'CAFE', 30, 'rgba(241,230,200,.25)', 'center', 'Anton');
  rr(1090, 170, 140, 280, 3); fs(o.doorOpen ? '#1a2438' : '#5a4636'); if (o.doorOpen) { X.save(); rr(1090, 170, 140, 280, 3); X.clip(); rain(t * 1.1, 60, 0.4); X.restore(); rr(1090, 170, 140 * (1 - o.doorOpen * 0.8), 280, 3); fs('#5a4636'); }
  rr(780, 360, 290, 100, 6); fs('#6b4a30'); rr(770, 348, 310, 16, 4); fs('#8a6a48');
  rr(860, 250, 80, 98, 10); fs('#c9ced6'); rr(850, 240, 100, 16, 6); fs('#aab1bc'); rr(936, 300, 22, 10, 3); fs('#555', 2);
  X.strokeStyle = 'rgba(230,230,240,.35)'; X.lineWidth = 7; for (let k = 0; k < 2; k++) { X.beginPath(); for (let i = 0; i < 20; i++) X.lineTo(890 + k * 20 + Math.sin(t * 2.4 + i * 0.5 + k) * (4 + i), 236 - i * 8); X.stroke(); }
  mug(1010, 348, 0.6); mug(1040, 348, 0.6); ceilingLamp(400, t, 0, '#7a4a2a', 20); ceilingLamp(900, t, 0, '#7a4a2a', 20);
  rr(200, 540, 260, 16, 4); fs('#7a5638'); line(330, 556, 330, 650, 6); shadowAt(330, 652, 160);
  person({ x: 230, y: 600, s: 0.85, pose: 'sit', face: 1, hair: 'short', hairCol: '#3b2a20', col: '#4a4f5a', t });
  newspaper(285, 600 - 0.85 * 140, 0.36, Math.sin(t * 1.4) * 0.03, 'RACING');
  rr(700, 540, 240, 16, 4); fs('#7a5638'); line(820, 556, 820, 650, 6); shadowAt(820, 652, 160); mug(760, 540, 0.6);
  person({ x: 920, y: 600, s: 0.85, pose: 'sit', face: -1, hair: 'short', hairCol: '#1e1a18', col: '#3a3a40', t: t + 2 });
  X.save(); X.translate(920, 600 - 0.85 * 136); circ(0, 0, 0.85 * 58); fs('#1e1a18'); X.restore();   // the contact: back to us
  const wx = 560 + Math.sin(t * 0.5) * 300; shadowAt(wx, 492, 70, 0.3); person({ x: wx, y: 490, s: 0.62, face: Math.cos(t * 0.5) > 0 ? 1 : -1, walk: t * 7, hair: 'bob', hairCol: '#8a4a2a', col: '#e6e0d0', col2: '#c0392b', t, hold: (hx, hy) => { rr(hx - 14, hy - 30, 28, 30, 8); fs('#efeadb', 2); } });
  if (!o.noReader) { /* reader seat left empty until he arrives */ }
}
def('cafe:cafe_wide', c => {
  const enter = c.start >= c.w('man') - 0.05; pl_cafeSet(c.t, { doorOpen: enter ? 1 - clamp((c.tc - 0.4) / 0.6) : 0 });
  if (!enter) { tag(640, 60, 'POLICE SURVEILLANCE LOG', c.since('surveillance') / 0.35, 28); tag(1030, 120, '23 JAN 1985', c.since('twenty-three') / 0.35, 26); }
  else {
    const x = lerp(1150, 1080, ease(c.tc / 0.4)), sh = c.tc > 0.4 ? Math.sin(c.tc * 30) * 0.08 : 0; shadowAt(x, 612, 100);
    X.save(); X.translate(x, 610); X.rotate(sh); X.translate(-x, -610); person({ x, y: 610, s: 0.85, face: -1, hair: 'hat', hatCol: '#3a3a40', col: '#5a5f6a', col2: '#c9c2ae', t: c.t, walk: c.tc < 0.4 ? c.t * 9 : 0 }); X.restore();
    for (let i = 0; i < 10; i++) { const u = ((c.tc - 0.4) * 2 + rnd(i)) % 1; if (c.tc > 0.4) circ(x + (rnd(i + 2) - 0.5) * 140 * (0.5 + u), 450 + u * 120, 3); fs('rgba(190,215,240,.8)', 0); }
    tag(1080, 110, 'BRIAN READER', c.since('brian') / 0.35, 28); tag(960, 170, 'LATER CONVICTED OF HANDLING THE GOLD', c.since('brian') / 0.35, 20);
  }
}, { push: [1.0, 1.05], focus: [800, 420] });
function pl_notebook(t, lines, writeU) {
  X.fillStyle = '#5a3d2a'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 26; i++) line(-200, i * 30, W + 200, i * 30 + 4, 2, 'rgba(0,0,0,.15)'); glow(640, 300, 600, 'rgba(255,214,140,A)', 0.2);
  mug(1080, 560, 1.6, ''); X.strokeStyle = 'rgba(230,230,240,.3)'; X.lineWidth = 6; X.beginPath(); for (let i = 0; i < 22; i++) X.lineTo(1080 + Math.sin(t * 2 + i * 0.4) * (4 + i * 0.6), 460 - i * 9); X.stroke();
  X.save(); X.translate(560, 380); X.rotate(-0.04); rr(-300, -320, 600, 640, 6); fs('#f4efe2'); for (let i = 0; i < 12; i++) line(-280, -230 + i * 48, 280, -230 + i * 48, 2, 'rgba(70,110,170,.35)'); line(-220, -310, -220, 310, 2, 'rgba(192,57,43,.4)');
  for (let i = 0; i < 9; i++) { circ(-300, -280 + i * 70, 10); fs('#5a3d2a', 2); }
  bigText(-200, -244, 'SURVEILLANCE LOG', 26, '#1f3a8a', 'left');   // 16 Nov: sits on the first ruling
  let pen = [0, 0]; lines.forEach((l, i) => { const n = Math.floor(l.length * clamp(writeU[i] || 0)); if (n > 0) { bigText(-200, -196 + i * 48, l.slice(0, n), 30, '#1f3a8a', 'left', 'Hand'); X.font = 'bold 30px Hand'; pen = [-200 + X.measureText(l.slice(0, n)).width, -196 + i * 48]; } });
  X.restore(); return pen;
}
def('cafe:watcher_cu', c => {
  if (c.start < c.w('receives')) {   // the date written in biro
    const p = pl_notebook(c.t, ['23 JAN 1985', 'SUBJECT LEAVES KENT'], [clamp(c.tc / 1.2), clamp((c.tc - 1.4) / 1.2)]);
    const px = 560 + p[0] + 6 + Math.sin(c.t * 30) * 3, py = 380 + p[1] - 10; X.save(); X.translate(px, py); X.rotate(0.6); rr(-6, -150, 12, 150, 4); fs('#2b4a9a', 2); X.restore();
  } else {                            // a blank line next to TEA?
    pl_notebook(c.t, ['23 JAN 1985', 'SUBJECT LEAVES KENT', 'CAFE, FARRINGDON', 'HANDS OVER A BAG', 'RECEIVES AN ENVELOPE', 'TEA?  ____________'], [1, 1, 1, 1, 1, clamp(c.tc / 0.5)]);
    const tap = Math.abs(Math.sin(c.t * 6)) * 14; X.save(); X.translate(900, 300 - tap); X.rotate(0.6); rr(-6, -150, 12, 150, 4); fs('#2b4a9a', 2); X.restore();
    tag(900, 640, 'NOT RECORDED', c.since('record') / 0.35, 28);
  }
}, { push: [1.0, 1.05], focus: [560, 380] });
def('cafe:cafe_ext', c => {   // the station sign in the rain, the cafe's steamed window
  nightSky('#121a2c', '#26304a'); X.fillStyle = '#2a2f3c'; X.fillRect(-200, 120, 640, 460); for (let i = 0; i < 6; i++) { rr(-80 + i * 90, 300, 50, 80, 25); fs('#1a1f2a'); }
  pl_stationSign(260, 220, 1.1); glow(260, 220, 200, 'rgba(255,255,255,A)', 0.12);
  X.fillStyle = '#3a3226'; X.fillRect(560, 160, 640, 420); rr(600, 180, 560, 50, 4); fs('#1d2b29'); bigText(880, 206, 'CAFE', 32, '#e8c15a', 'center', 'Anton');
  rr(620, 260, 360, 240, 4); fs('#e2b866'); glow(800, 380, 260, 'rgba(255,200,110,A)', 0.35); const g = X.createLinearGradient(0, 260, 0, 500); g.addColorStop(0, 'rgba(240,240,240,.15)'); g.addColorStop(1, 'rgba(240,240,240,.55)'); X.fillStyle = g; X.fillRect(620, 260, 360, 240); line(800, 260, 800, 500, 4); rr(620, 260, 360, 240, 4); fs(null, 5);
  const late = c.start >= c.w('then') - 0.05;
  if (late) { X.save(); rr(620, 260, 360, 240, 4); X.clip(); X.fillStyle = 'rgba(30,25,20,.6)'; circ(700, 360, 30); X.fill(); rr(670, 390, 60, 110, 18); X.fill(); rr(720, 340, 60, 70, 3); X.fillStyle = 'rgba(30,25,20,.45)'; X.fill(); X.restore(); }
  rr(1010, 270, 110, 230, 3); fs('#5a4636'); X.fillStyle = '#5f6470'; X.fillRect(-200, 580, W + 400, 30); X.fillStyle = '#20242c'; X.fillRect(-200, 610, W + 400, 300);
  for (let i = 0; i < 6; i++) { ell(150 + i * 220, 660, 60, 6); X.fillStyle = 'rgba(255,200,110,.12)'; X.fill(); }
  streetLamp(560, 590, c.t, 'rgba(255,190,90,A)', 360);
  if (late) { const k = clamp((c.tc - 0.3) / 2.0), x = lerp(780, 1600, k * k); car(x, 700, 1.0, 1, '#4a4f5a'); glow(x - 90, 660, 50, 'rgba(255,40,40,A)', 0.6); for (let i = 0; i < 6; i++) { const u = (c.t * 2 + i / 6) % 1; circ(x - 110 - u * 120, 690 - u * 10, 10 * u); fs(`rgba(200,200,210,${0.3 * (1 - u)})`, 0); } tag(320, 470, 'BACK TO KENT', c.since('kent') / 0.35, 28); }
  else { car(lerp(-200, 1500, (c.t - c.start) / 3.0), 700, 0.9, 1, '#2f5545'); tag(260, 470, 'NEAR FARRINGDON STATION', c.since('cafe', 541) / 0.35, 26); }
  rain(c.t, 200, 0.4);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('cafe:cafe_table', c => {   // under the table: a bag slides one way, an envelope the other
  X.fillStyle = '#1e1712'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 14; i++) for (let j = 0; j < 5; j++) { rr(i * 100 + (j % 2) * 50 - 50, 430 + j * 70, 100, 70, 0); fs((i + j) % 2 ? '#3a2e24' : '#2a2018', 0); }
  rr(-40, -40, 1360, 140, 0); fs('#6b4a30'); rr(-40, 96, 1360, 16, 0); fs('#4a3220'); rr(610, 112, 60, 420, 4); fs('#3a2a1e'); ell(640, 540, 160, 24); fs('#2a1e16', 3);
  for (const [x, f, col] of [[250, 1, '#3a3a40'], [1030, -1, '#5a5f6a']]) for (const k of [-1, 1]) { line(x + k * 30, 100, x + k * 34 + 20 * f, 610, 14, col); ell(x + k * 34 + 34 * f, 616, 34, 14); fs('#1a1a1a', 2.5); }
  const env = c.start >= c.w('receives') - 0.05;
  if (!env) { const k = ease((c.tc - 0.2) / 1.0), x = lerp(920, 420, k); shadowAt(x, 612, 200); X.save(); X.translate(x, 610); rr(-90, -90, 180, 90, 18); fs('#3b2a20'); line(-50, -90, -40, -120, 5, '#2a1e16'); line(50, -90, 40, -120, 5, '#2a1e16'); line(-40, -120, 40, -120, 5, '#2a1e16'); X.restore(); tag(640, 330, 'A BAG', c.since('bag') / 0.35, 30); }
  else { const k = ease((c.tc - 0.2) / 1.0), x = lerp(360, 900, k); shadowAt(420, 612, 200); X.save(); X.translate(420, 610); rr(-90, -90, 180, 90, 18); fs('#3b2a20'); X.restore();
    X.save(); X.translate(x, 300 + Math.sin(c.t * 4) * 4); X.rotate(-0.08); rr(-70, -40, 140, 80, 4); fs('#e6d8b0'); poly([[-70, -40], [0, 6], [70, -40]]); fs(null, 2.5); X.restore(); circ(x - 74, 300, 20); fs(SKIN, 3); line(x - 90, 300, 200, 160, 9, '#3a3a40');
    tag(640, 470, 'AN ENVELOPE', c.since('envelope') / 0.35, 30); }
}, { push: [1.0, 1.06], focus: [640, 420] });
// ---------- NOYE HOUSE (Kent): gates, the drive, bare trees, the security light, dogs only as a shadow ----------
function pl_noyeHouse(t, o = {}) {
  nightSky('#0a1020', '#1c2638', 40); for (let i = 0; i < 6; i++) bareTree(60 + i * 240 + (i % 2) * 40, 420, 1.3 + rnd(i) * 0.4, t);
  rr(330, 160, 620, 270, 4); fs('#5a4a40'); poly([[300, 170], [640, 70], [980, 170]]); fs('#3a2e2a'); rr(860, 60, 40, 80, 2); fs('#4a3a32');
  for (const [x, y] of [[380, 210], [520, 210], [700, 210], [840, 210], [380, 320], [840, 320]]) { rr(x, y, 70, 70, 3); fs(o.dark ? '#1c2230' : '#e8c770'); if (!o.dark) glow(x + 35, y + 35, 90, 'rgba(255,200,110,A)', 0.2); line(x + 35, y, x + 35, y + 70, 3); }
  rr(600, 300, 80, 130, 4); fs('#3a2a20'); rr(590, 290, 100, 14, 3); fs('#4a3a32'); glow(640, 296, 50, 'rgba(255,220,150,A)', 0.5);
  rr(930, 190, 26, 16, 3); fs('#ddd', 2); glow(943, 200, 240, 'rgba(240,245,255,A)', o.lightOn || 0);
  X.fillStyle = '#4a4540'; X.fillRect(-200, 430, W + 400, 300); poly([[520, 430], [760, 430], [980, 720], [300, 720]]); fs('#8a8478', 0); for (let i = 0; i < 80; i++) { circ(320 + rnd(i) * 640, 440 + rnd(i + 3) * 280, 2); fs('rgba(0,0,0,.25)', 0); }
  X.fillStyle = '#1f2a22'; X.fillRect(-200, 430, 520, 300); X.fillRect(960, 430, 520, 300);
  rr(1080, 380, 110, 120, 3); fs('#2a2a30'); for (let i = 0; i < 6; i++) line(1090 + i * 18, 384, 1090 + i * 18, 496, 3, '#555');
  X.save(); rr(1080, 380, 110, 120, 3); X.clip(); dogShadow(1135 + Math.sin(t * 0.8) * 30, 500, 0.6, t); X.restore();
  if (o.bark && Math.sin(t * 5) > 0.3) bigText(1135, 350, 'WOOF', 22, 'rgba(241,230,200,.6)');
}
function pl_gate(close, t) {   // iron gates in the foreground; close 0 = open (leaves at the sides), 1 = shut
  rr(140, 220, 70, 500, 4); fs('#5a554e'); rr(1070, 220, 70, 500, 4); fs('#5a554e'); for (const x of [175, 1105]) { circ(x, 205, 26); fs('#e8c770', 2.5); glow(x, 205, 120, 'rgba(255,210,130,A)', 0.4); }
  const w = 430 * clamp(close); for (const side of [-1, 1]) { X.save(); const x0 = side < 0 ? 210 : 1070 - w; rr(x0, 280, w, 440, 2); X.clip();
    for (let i = 0; i < 16; i++) { const x = side < 0 ? 210 + w - 430 + i * 27 + 10 : 1070 - w + i * 27 + 10; line(x, 290, x, 720, 6, '#1a1a20'); circ(x, 284, 6); fs('#c9a24a', 2); } line(x0, 330, x0 + w, 330, 6, '#1a1a20'); line(x0, 620, x0 + w, 620, 6, '#1a1a20'); X.restore(); }
}
def('noye_house:noye_gate', c => {
  const closing = c.start >= c.w('gold') - 0.05; pl_noyeHouse(c.t, { bark: true, lightOn: 0.35 });
  if (!closing) { car(680, 520, 0.9, 1, '#2a2f3a'); X.save(); X.translate(640, 360); X.scale(1.35 - 0.1 * c.u, 1.35 - 0.1 * c.u); X.translate(-640, -360); for (let i = 0; i < 9; i++) { const x = 40 + i * 150 + c.u * 60; line(x, -100, x, 900, 14, '#14141a'); } line(-100, 120, 1400, 120, 12, '#14141a'); X.restore();
    tag(1000, 80, 'KENT', c.since('house') / 0.35, 28); tag(1000, 140, 'A BUSINESSMAN', c.since('businessman') / 0.35, 24); }
  else { car(680, 520, 0.9, 1, '#2a2f3a'); pl_gate(ease(c.tc / 1.2) * 0.98 + 0.02, c.t); tag(640, 80, 'TURNING GOLD INTO MONEY', c.since('gold') / 0.35, 28); }
}, { push: c => c.start >= c.w('gold') - 0.05 ? [1.0, 1.03] : [1.0, 1.12], focus: [640, 360] });
function pl_driveMid(t, o = {}) {   // medium on the drive by the front door
  nightSky('#0a1020', '#1c2638', 30); bareTree(1180, 330, 1.4, t); bareTree(80, 330, 1.2, t);
  rr(120, 40, 1040, 440, 4); fs('#5a4a40'); for (const x of [200, 900]) { rr(x, 120, 150, 150, 3); fs(o.dark ? '#1c2230' : '#e8c770'); glow(x + 75, 195, 160, 'rgba(255,200,110,A)', o.dark ? 0 : 0.25); line(x + 75, 120, x + 75, 270, 4); }
  rr(540, 160, 200, 320, 4); fs(o.doorOpen ? '#e8c770' : '#3a2a20'); if (o.doorOpen) glow(640, 320, 260, 'rgba(255,210,140,A)', 0.3); rr(520, 140, 240, 22, 3); fs('#4a3a32');
  X.fillStyle = '#8a8478'; X.fillRect(-200, 480, W + 400, 300); for (let i = 0; i < 120; i++) { circ(rnd(i) * 1280, 490 + rnd(i + 3) * 230, 2.5); fs('rgba(0,0,0,.22)', 0); }
  X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-200, 480, W + 400, 6);
}
def('noye_house:noye_mid', c => {   // a man in a sheepskin coat gets out of a car, keys in hand
  pl_driveMid(c.t); car(360, 660, 2.0, 1, '#2a2f3a');
  const door = ease(c.tc / 0.6); X.save(); X.translate(470, 540); X.scale(1 - door * 0.6, 1); rr(0, -60, 90, 76, 6); fs('#2a2f3a'); rr(10, -54, 70, 28, 3); fs('#9fb6c9', 2); X.restore();
  const x = lerp(500, 640, ease((c.tc - 0.4) / 1.6)); shadowAt(x, 662, 120);
  person({ x, y: 660, s: 0.95, face: 1, walk: c.tc > 0.4 && c.tc < 2.0 ? c.t * 9 : 0, hair: 'short', hairCol: '#5a4030', col: '#a07a52', col2: '#f1e6c8', wide: true, t: c.t,
    hold: (hx, hy) => { const a = Math.sin(c.t * 10) * 0.4; X.save(); X.translate(hx, hy + 6); X.rotate(a); circ(0, 8, 9); fs(null, 3); rr(-3, 14, 6, 26, 2); fs('#c9c9c9', 2); rr(6, 14, 6, 20, 2); fs('#c9a24a', 2); X.restore(); } });
  X.save(); X.translate(x, 660); X.scale(0.95, 0.95); rr(-30, -148, 60, 16, 8); fs('#f1e6c8', 2.5); X.restore();
  tag(960, 330, 'KENNETH NOYE', clamp(c.tc / 0.35), 34); tag(960, 394, 'LATER CONVICTED OF HANDLING THE GOLD', clamp((c.tc - 0.2) / 0.35), 21);
  tag(960, 454, 'POLICE: THE MAN IN THE MIDDLE', c.since('middle') / 0.35, 21);
}, { push: [1.0, 1.05], focus: [640, 420] });
def('bars_found:noye_mid', c => {   // officers coming out of the house with boxes
  pl_driveMid(c.t, { doorOpen: true }); glow(1180, 300, 400, 'rgba(60,110,255,A)', 0.3 * (Math.sin(c.t * 9) > 0 ? 1 : 0.2));
  for (let i = 0; i < 3; i++) { const u = clamp((c.tc + i * 0.5) / 2.2), x = lerp(640, 300 + i * 360, u), y = lerp(480, 650, u), s = lerp(0.6, 0.85, u);
    shadowAt(x, y + 2, 100 * s); person({ x, y, s, face: i === 2 ? 1 : -1, pose: 'carry', walk: c.t * 8 + i, hair: 'cap', col: '#1c2540', badge: '#d8c070', t: c.t, hold: (hx, hy) => { rr(hx - 50, hy - 60, 100, 70, 4); fs('#b08a5a'); line(hx - 50, hy - 42, hx + 50, hy - 42, 2); } }); }
  if (Math.sin(c.t * 2.3) > 0.97) glow(1000, 400, 600, 'rgba(255,255,255,A)', 0.5);
  tag(640, 80, 'THE SEARCH', c.since('search') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 450] });
def('bars_found:bars_top', c => {   // TopDown on a sheet: 11 gold bars in a row, an officer's hand counting
  X.fillStyle = '#6a655a'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 200; i++) { circ(rnd(i) * 1300, rnd(i + 7) * 740, 3); fs('rgba(0,0,0,.2)', 0); }
  X.save(); X.translate(640, 380); X.rotate(-0.02); rr(-560, -240, 1120, 470, 6); fs('#ece8de'); for (let i = 0; i < 6; i++) line(-560, -240 + i * 90, 560, -230 + i * 90, 2, 'rgba(0,0,0,.06)'); X.restore();
  const pos = i => [i < 6 ? 230 + i * 165 : 310 + (i - 6) * 165, i < 6 ? 330 : 480], n = Math.min(11, Math.floor(clamp((c.t - c.w('eleven')) / 1.1) * 11) + (c.t >= c.w('eleven') ? 1 : 0));
  for (let i = 0; i < 11; i++) { const [x, y] = pos(i); goldBar(x, y, 1.15, 'Nº ?'); }
  const k = Math.max(0, n - 1), [hx, hy] = pos(k); glovedHand(hx + 10 + Math.sin(c.t * 9) * 4, hy - 30, 0.6, 0, SKIN, '#1c2540');
  for (let i = 0; i < n; i++) { const [x, y] = pos(i); bigText(x, y - 58, String(i + 1), 30, '#1f3a8a'); }
  tag(640, 70, '11 GOLD BARS', c.since('eleven') / 0.35, 36);
}, { push: [1.0, 1.05] });
// ---------- GARDEN at night: no figures at all ----------
function pl_garden(t, light = 0) {
  nightSky('#070b16', '#162030', 60);
  rr(820, 230, 420, 200, 3); fs('#2a2622'); poly([[800, 236], [1030, 160], [1260, 236]]); fs('#1e1a18'); for (const x of [860, 980, 1100]) { rr(x, 280, 60, 60, 3); fs('#d9b25e'); glow(x + 30, 310, 90, 'rgba(255,200,110,A)', 0.18); }
  rr(820, 260, 22, 14, 3); fs('#ccc', 2);
  X.fillStyle = '#121a1c'; X.fillRect(-200, 420, W + 400, 300);
  for (const [x, s] of [[120, 1.6], [330, 1.3], [560, 1.8], [700, 1.2]]) bareTree(x, 450, s, t * 1.6);
  X.fillStyle = '#16211f'; X.fillRect(-200, 430, W + 400, 400); for (let i = 0; i < 90; i++) { const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)); circ(rnd(i) * 1300, 450 + rnd(i + 11) * 270, 1.6); fs(`rgba(220,235,255,${0.5 * tw})`, 0); }
  if (light > 0) { X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.moveTo(820, 268); X.lineTo(80, 720); X.lineTo(900, 720); X.closePath(); const g = X.createLinearGradient(820, 268, 500, 720); g.addColorStop(0, `rgba(235,240,255,${0.35 * light})`); g.addColorStop(1, 'rgba(235,240,255,0)'); X.fillStyle = g; X.fill(); X.restore(); glow(831, 267, 120, 'rgba(240,245,255,A)', 0.9 * light); }
}
def('garden_night:garden_wide', c => {
  const lit = c.start >= c.w('was', 532.96) - 0.05; pl_garden(c.t, lit ? 0.95 + 0.05 * Math.sin(c.t * 40) : 0);
  if (lit) for (let i = 0; i < 3; i++) { const u = (c.t * 0.25 + i / 3) % 1; X.save(); X.translate(lerp(900, 100, u), 470 + Math.sin(c.t * 3 + i) * 30 + u * 120); X.rotate(c.t * 3 + i); ell(0, 0, 8, 4); fs('#3a3020', 1.5); X.restore(); }
  else tag(640, 80, '26 JAN 1985', c.since('twenty-six') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 420] });
def('garden_night:garden_low', c => {   // LowAngle across the frosty grass toward the bare trees
  nightSky('#0a1020', '#2e3a54', 80); for (const [x, s] of [[200, 2.0], [520, 2.4], [860, 1.8], [1120, 2.2]]) bareTree(x, 560, s, c.t * 1.6);
  rr(-40, 520, 520, 40, 0); fs('#1a1614'); rr(900, 500, 300, 60, 3); fs('#2a2622'); rr(950, 515, 50, 30, 3); fs('#d9b25e'); glow(975, 530, 80, 'rgba(255,200,110,A)', 0.2);
  X.fillStyle = '#121c1c'; X.fillRect(-200, 560, W + 400, 300);
  for (let i = 0; i < 70; i++) { const x = i * 20 - 20 + rnd(i) * 10, h = 60 + rnd(i + 4) * 110, sw = Math.sin(c.t * 1.8 + i * 0.4) * 12; X.beginPath(); X.moveTo(x - 8, 730); X.quadraticCurveTo(x + sw * 0.5, 730 - h * 0.6, x + sw, 730 - h); X.quadraticCurveTo(x + sw * 0.5 + 4, 730 - h * 0.5, x + 8, 730); X.fillStyle = '#0b1214'; X.fill(); circ(x + sw, 730 - h, 2.2); fs(`rgba(220,235,255,${0.4 + 0.4 * Math.abs(Math.sin(c.t + i))})`, 0); }
  tag(640, 80, 'TWO UNDERCOVER OFFICERS', c.since('two') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 500] });
def('garden_night:garden_light', c => {   // the security light clicks on
  X.fillStyle = '#2a2622'; X.fillRect(-200, -200, W + 400, H + 400); pl_bricks(-200, 900, 'rgba(0,0,0,.2)');
  const on = c.tc > 0.5 ? 1 : 0; rr(520, 260, 200, 120, 10); fs('#d8d8d8'); rr(540, 280, 160, 80, 6); fs(on ? '#fffbe8' : '#4a4a4a', 2.5); rr(600, 380, 40, 60, 4); fs('#bbb');
  if (on) { glow(620, 320, 700, 'rgba(255,255,240,A)', 0.55); X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.moveTo(540, 360); X.lineTo(200, 900); X.lineTo(1100, 900); X.lineTo(700, 360); X.closePath(); X.fillStyle = 'rgba(255,255,240,.18)'; X.fill(); X.restore(); }
  if (c.tc > 0.5 && c.tc < 0.8) bigText(800, 230, 'click', 28, 'rgba(241,230,200,.8)');
}, { push: [1.0, 1.05], focus: [620, 330] });
// ---------- WHARF / DOCKLANDS ----------
function pl_crane(x, y, s, t, a = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = '#141a26'; X.lineWidth = 6; X.beginPath(); X.moveTo(-20, 0); X.lineTo(-10, -300); X.lineTo(10, -300); X.lineTo(20, 0); X.stroke();
  for (let i = 0; i < 10; i++) line(-18 + i, -i * 30, 18 - i, -i * 30 - 30, 2.5, '#141a26'); X.rotate(a); line(-80, -300, 260, -300, 8, '#141a26'); line(0, -360, 260, -300, 3, '#141a26'); line(0, -360, -80, -300, 3, '#141a26'); line(200, -300, 200, -200 + Math.sin(t) * 10, 2, '#141a26'); X.restore(); }
function pl_wharf(t, today = 0) {
  const g = X.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, '#1d2742'); g.addColorStop(1, '#b8705a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, 700);
  if (today < 1) { X.save(); X.globalAlpha = 1 - today;
    for (const [x, s, a] of [[180, 1.1, 0.1], [520, 1.3, -0.15], [1000, 1.0, 0.3]]) pl_crane(x, 400, s, t, a + Math.sin(t * 0.3 + x) * 0.05);
    for (let i = 0; i < 6; i++) { rr(i * 220 - 40, 300 - (i % 2) * 40, 200, 140 + (i % 2) * 40, 2); fs(['#5a3a2e', '#4a3228'][i % 2]); for (let j = 0; j < 4; j++) { rr(i * 220 - 20 + j * 46, 330 - (i % 2) * 40, 26, 36, 3); fs('#2a1e1a', 2); } }
    X.restore(); }
  if (today > 0) { X.save(); X.globalAlpha = today;
    for (let i = 0; i < 9; i++) { const h = 180 + rnd(i + 3) * 260, x = i * 150 - 30, w = 120; const gg = X.createLinearGradient(x, 0, x + w, 0); gg.addColorStop(0, '#2c4a6a'); gg.addColorStop(1, '#6a8aaa'); rr(x, 440 - h, w, h, 2); X.fillStyle = gg; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
      for (let r = 0; r < h / 26 - 1; r++) for (let k = 0; k < 4; k++) if (rnd(i * 50 + r * 4 + k) < 0.5) { X.fillStyle = 'rgba(255,220,150,.6)'; X.fillRect(x + 10 + k * 28, 440 - h + 12 + r * 26, 18, 12); }
      X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); const sx = x + ((t * 40 + i * 30) % 160) - 40; X.moveTo(sx, 440 - h); X.lineTo(sx + 30, 440 - h); X.lineTo(sx - 20, 440); X.lineTo(sx - 50, 440); X.closePath(); X.fill(); X.restore(); }
    X.restore(); }
  rr(-40, 430, 1360, 60, 0); fs(today > 0.5 ? '#6a6e78' : '#4a4038'); for (let i = 0; i < 14; i++) { rr(i * 100, 436, 90, 50, 2); fs(null, 1.5); }
  X.fillStyle = '#16303a'; X.fillRect(-200, 490, W + 400, 400);
  for (let i = 0; i < 18; i++) { const y = 510 + i * 12, o = (t * 30 * (1 + i * 0.1)) % 80; for (let x = -80 + o; x < W; x += 80) line(x, y, x + 30, y, 2, `rgba(255,${200 - i * 4},150,${0.35 - i * 0.015})`); }
  for (let i = 0; i < 3; i++) gull(((t * 50 + i * 420) % 1600) - 150, 120 + i * 50 + Math.sin(t + i) * 10, 0.8, t + i);
}
function pl_wharfSign(x, y, s, t, gullU = -1) {
  X.save(); X.translate(x, y); X.scale(s, s); for (const k of [-1, 1]) { rr(k * 180 - 10, -40, 20, 260, 3); fs('#4a3a2a'); }
  rr(-230, -150, 460, 130, 6); fs('#6b5a48'); for (let i = 0; i < 3; i++) line(-230, -110 + i * 40, 230, -110 + i * 40, 2, 'rgba(0,0,0,.25)');
  bigText(0, -86, 'CYCLOPS WHARF', 52, '#e9e1cf', 'center', 'Anton'); for (let i = 0; i < 7; i++) { rr(-220 + rnd(i) * 420, -150 + rnd(i + 3) * 120, 16 + rnd(i + 5) * 30, 8, 3); fs('#4a3a2a', 0); }
  if (gullU >= 0) { const k = ease(gullU), gx = lerp(320, 120, k), gy = lerp(-420, -162, k);
    if (k < 1) gull(gx, gy, 1.6, t * (1 + 2 * (1 - k))); else { X.save(); X.translate(120, -150); ell(0, -24, 30, 18); fs('#eee'); circ(26, -44, 12); fs('#eee'); poly([[36, -46], [52, -42], [36, -38]]); fs('#e8b030', 2); circ(30, -46, 2); fs(INK, 0); line(-6, -8, -8, 0, 3, '#e8b030'); line(8, -8, 10, 0, 3, '#e8b030'); X.restore(); } }
  X.restore();
}
def('wharf:wharf_wide', c => {
  pl_wharf(c.t); pl_wharfSign(1060, 380, 0.35, c.t);
  tag(640, 80, 'BACK TO LONDON', c.since('london') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('docklands:wharf_wide', c => {
  const t0 = c.w('it', 795.39), dis = clamp((c.t - 848.17) / 2.2), today = c.start >= 798.84 ? ease(dis) : 0, chip = c.start >= 808.34;
  X.save(); if (c.start >= 802.39 && !chip) { X.translate(640, 300); X.scale(1 + 0.12 * ease(c.u), 1 + 0.12 * ease(c.u)); X.translate(-640, -300); }
  pl_wharf(c.t, today); if (today < 1) { X.save(); X.globalAlpha = 1 - today; pl_wharfSign(1060, 380, 0.35, c.t); X.restore(); }
  X.restore();
  if (chip) { const k = clamp(c.tc / 1.2); shadowAt(520, 432, 80); person({ x: 520, y: 430, s: 0.55, face: 1, hair: 'side', col: '#3d4a6b', col2: '#efeadb', tie: '#8b2f2a', badge: '#e8e8e8', mouth: k > 0.5 ? 'o' : '', eyes: k > 0.5 ? 'wide' : 'dot', t: c.t, hold: (hx, hy) => { poly([[hx - 14, hy - 30], [hx + 14, hy - 30], [hx, hy + 4]]); fs('#f4efe2', 2); } });
    const gx = lerp(900, 300, k), gy = 300 - Math.sin(k * Math.PI) * -60 + 40; gull(gx, gy, 1.3, c.t * 2); if (k > 0.45) { rr(gx - 6, gy + 4, 12, 26, 3); fs('#f2c14e', 2); }
    tag(640, 80, 'THE MOST ANNOYING PART', c.since('annoying') / 0.35, 28); return; }
  if (c.start < 798.75) tag(640, 80, 'THE DOCKLANDS', c.since('docklands', 842) / 0.35, 30);
  else if (c.start < 801.63) tag(640, 80, 'ONE OF THE MOST EXPENSIVE PIECES OF LONDON', c.since('expensive') / 0.35, 22);
  else tag(640, 80, 'BOUGHT IN 1986', c.since('1986') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('wharf:wharf_sign', c => {
  pl_wharf(c.t); X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-200, -200, W + 400, H + 400);
  const land = c.start >= c.w('called') - 0.05; pl_wharfSign(640, 500, 1.35, c.t, land ? clamp(c.tc / 1.2) : -1);
  if (!land) tag(640, 80, 'JAN 1986', c.since('january') / 0.35, 32);
}, { push: [1.0, 1.05], focus: [640, 380] });
function pl_aerial(t, yr) {   // the river curving round the Isle of Dogs, seen from above
  X.fillStyle = '#3a4436'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 40; i++) { rr(rnd(i) * 1300 - 20, rnd(i + 9) * 740 - 20, 60 + rnd(i + 2) * 80, 40 + rnd(i + 4) * 60, 2); fs(yr === 'today' ? '#6a7a8a' : '#4a4438', 1.5); }
  X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = '#1f4a5a'; X.lineWidth = 120; X.beginPath(); X.moveTo(-100, 160); X.bezierCurveTo(500, 60, 860, 140, 900, 360); X.bezierCurveTo(940, 600, 500, 680, 300, 560); X.bezierCurveTo(120, 460, 300, 300, 600, 300); X.lineTo(1400, 260); X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = 3; X.setLineDash([20, 30]); X.lineDashOffset = -t * 30; X.stroke(); X.setLineDash([]);
  const u = (t * 0.06) % 1; rr(-100 + u * 900, 140 + Math.sin(u * 3) * 20, 40, 14, 4); fs('#e8e2d3', 2);
  X.save(); X.setLineDash([12, 8]); X.lineDashOffset = -t * 40; rr(560, 380, 180, 110, 4); X.lineWidth = 5; X.strokeStyle = '#f2c14e'; X.stroke(); X.restore(); glow(650, 435, 160, 'rgba(255,200,90,A)', 0.2 + 0.1 * Math.sin(t * 3));
}
def('wharf:wharf_aerial', c => { pl_aerial(c.t, '1986'); tag(650, 330, 'DOCKLANDS', c.since('docklands') / 0.35, 28); for (let i = 0; i < 2; i++) gull(((c.t * 80 + i * 600) % 1500) - 100, 200 + i * 260, 0.7, c.t + i); }, { push: [1.0, 1.08], focus: [650, 435] });
def('docklands:wharf_aerial', c => { pl_aerial(c.t, '1986'); tag(650, 330, '1986', clamp(c.tc / 0.35), 30); tag(640, 640, 'GOLD MONEY → LAND', c.since('land') / 0.35, 26); for (let i = 0; i < 2; i++) gull(((c.t * 80 + i * 600) % 1500) - 100, 200 + i * 260, 0.7, c.t + i); }, { push: [1.0, 1.08], focus: [650, 435] });
function pl_propCard(x, y, s, rot, price) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.35)'; rr(-322, -192, 650, 400, 14); X.fill();
  rr(-330, -200, 660, 400, 14); fs('#f4efe2'); rr(-330, -200, 660, 70, 14); fs('#1f3a6b'); bigText(0, -165, 'PROPERTY', 26, '#fff', 'center', 'Anton');
  bigText(0, -70, 'CYCLOPS WHARF', 64, '#222', 'center', 'Anton'); bigText(0, 0, 'DOCKLANDS, LONDON  ·  JAN 1986', 24, '#555'); line(-280, 40, 280, 40, 2, 'rgba(0,0,0,.2)');
  if (price) price(); X.restore();
}
def('wharf:desk_top', c => {   // a property card slaps down
  deskTop('#2f5a45', c.t); const k = clamp(c.tc / 0.25), s = lerp(1.6, 1, ease(k));
  pl_propCard(640, 380, s, -0.04 * k, () => bigText(0, 110, '£2.7 MILLION', 70, '#1f6a3a', 'center', 'Anton'));
  if (k >= 1 && c.tc < 0.5) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(640 + Math.cos(a) * 380, 380 + Math.sin(a) * 240, 640 + Math.cos(a) * 430, 380 + Math.sin(a) * 270, 5, '#f1e6c8'); }
}, { push: [1.0, 1.04] });
def('docklands:desk_top', c => {   // the property card's price ticks up and up
  deskTop('#2f5a45', c.t);
  pl_propCard(640, 360, 1, -0.04, () => {
    bigText(-150, 110, '£2.7M', 54, '#888', 'center', 'Anton'); line(-240, 110, -60, 110, 6, '#c0392b'); bigText(-150, 160, '1986', 20, '#888');
    X.save(); rr(10, 70, 290, 90, 8); X.clip(); fs('#1b1c26', 0); const sp = 6 + c.tc * 8; for (let d = 0; d < 6; d++) { const v = c.t * sp * (1 + d * 0.7), off = (v % 1) * 70; for (let j = -1; j < 2; j++) bigText(40 + d * 44, 116 - off + j * 70 + 70, String(Math.floor(v + j + d * 3) % 10), 50, '#f2c14e', 'center', 'Anton'); } X.restore();
    X.save(); rr(10, 70, 290, 90, 8); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); X.restore(); bigText(155, 182, 'TODAY: UP AND UP', 20, '#1f6a3a'); });
  const a = (c.t * 2) % 1; for (let i = 0; i < 3; i++) { const y = 620 - ((a + i / 3) % 1) * 140; X.save(); X.globalAlpha = 1 - ((a + i / 3) % 1); poly([[1120, y - 30], [1150, y], [1130, y], [1130, y + 30], [1110, y + 30], [1110, y], [1090, y]]); fs('#4fae6a', 2); X.restore(); }
  tag(640, 650, 'A VERY GOOD INVESTMENT', c.since('investment') / 0.35, 30);
}, { push: [1.0, 1.04] });
// ---------- JEWELLERY: a jeweller's window at night ----------
function pl_jeweller(t, lights = 1) {
  nightSky('#0d1424', '#232c42'); X.fillStyle = '#3a3440'; X.fillRect(-200, 60, W + 400, 520); pl_bricks(60, 580, 'rgba(0,0,0,.12)');
  rr(240, 120, 800, 70, 6); fs('#1a1a24'); bigText(640, 156, 'JEWELLERS', 44, '#e8c15a', 'center', 'Anton');
  rr(260, 220, 560, 300, 6); fs(lights ? '#3a2a3a' : '#0e0e14'); if (lights) glow(540, 370, 320, 'rgba(255,220,160,A)', 0.4);
  for (let i = 0; i < 4; i++) { const x = 330 + i * 140; rr(x - 36, 420, 72, 60, 6); fs(lights ? '#5a1e3a' : '#22121a'); circ(x, 410, 18); X.lineWidth = 6; X.strokeStyle = lights ? '#f2c14e' : '#5a4a2a'; X.stroke(); if (lights && Math.sin(t * 3 + i * 2) > 0.9) glow(x + 10, 396, 40, 'rgba(255,255,230,A)', 0.9); }
  X.lineWidth = 3; X.strokeStyle = lights ? '#f2c14e' : '#5a4a2a'; X.beginPath(); X.arc(400, 250, 70, 0.2, Math.PI - 0.2); X.stroke(); X.beginPath(); X.arc(680, 250, 60, 0.2, Math.PI - 0.2); X.stroke();
  rr(260, 220, 560, 300, 6); fs(null, 6); rr(870, 220, 130, 300, 4); fs('#2a2230');
  X.fillStyle = '#5f6470'; X.fillRect(-200, 580, W + 400, 160); X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(-200, 580, W + 400, 6);
  if (lights) { ell(540, 640, 300, 30); X.fillStyle = 'rgba(255,210,140,.12)'; X.fill(); }
  streetLamp(1180, 620, t, 'rgba(255,190,90,A)', 400);
}
def('jewellery:ring_window', c => {
  const shrug = c.start >= c.w('nobody') - 0.05, off = c.start >= c.w('disprove') - 0.05, lights = off ? (c.tc < 0.55 ? 1 : 0) : 1;
  pl_jeweller(c.t, lights); if (!lights) { X.fillStyle = 'rgba(0,0,10,.25)'; X.fillRect(-200, -200, W + 400, H + 400); }
  shadowAt(860, 662, 100); shadowAt(1010, 662, 100);
  if (!shrug) { person({ x: 860, y: 660, s: 0.8, face: -1, pose: 'point', hair: 'long', hairCol: '#8a4a2a', col: '#7a3a5a', mouth: 'smile', t: c.t }); person({ x: 1010, y: 660, s: 0.82, face: -1, hair: 'short', hairCol: '#3b2a20', col: '#3d5a80', mouth: 'smile', t: c.t + 1 });
    tag(640, 62, 'JEWELLERY?', c.since('jewellery') / 0.35, 30); }
  else { const u = off ? 0.2 : ease(Math.abs(Math.sin(c.tc * 3.2)) * 1.2);
    pl_shrugger({ x: 860, y: 660, s: 0.8, face: 1, shrug: u, hair: 'long', hairCol: '#8a4a2a', col: '#7a3a5a', eyes: 'worry', t: c.t }); pl_shrugger({ x: 1010, y: 660, s: 0.82, face: -1, shrug: u, hair: 'short', hairCol: '#3b2a20', col: '#3d5a80', eyes: 'worry', t: c.t + 1 });
    if (!off) tag(640, 62, 'NOBODY CAN PROVE IT', c.since('nobody') / 0.35, 30);
    else { tag(640, 62, 'NOBODY CAN PROVE IT', 1, 30); tag(1100, 290, 'OR DISPROVE IT', c.since('disprove') / 0.35, 28); }
    if (off && c.tc > 0.55 && c.tc < 0.85) bigText(540, 380, 'click', 28, 'rgba(241,230,200,.7)'); }
}, { push: [1.0, 1.05], focus: [700, 400] });
def('jewellery:ring_cu', c => {
  const ecu = c.start >= c.w('a', 921.34) - 0.05;
  X.fillStyle = '#1a1420'; X.fillRect(-200, -200, W + 400, H + 400); glow(640, 300, 600, 'rgba(255,220,160,A)', 0.25);
  X.save(); X.translate(640, 420); if (ecu) { X.scale(1.9, 1.9); X.translate(0, 38); }
  rr(-260, -40, 520, 220, 16); fs('#1f2a5a'); rr(-240, -30, 480, 120, 10); fs('#2a3a7a', 2);
  X.save(); X.translate(0, -40); X.scale(1, -1 + 0.04 * Math.sin(c.t)); rr(-260, 0, 520, 200, 16); fs('#1f2a5a'); rr(-240, 10, 480, 170, 10); fs('#f4efe2', 2); X.restore();
  ell(0, -10, 90, 20); fs('#14183a', 2);
  ell(0, -70, 70, 64); X.lineWidth = 18; X.strokeStyle = '#f2c14e'; X.stroke(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); ell(0, -70, 52, 48); X.stroke();
  poly([[-20, -140], [20, -140], [12, -122], [-12, -122]]); fs('#d8f0ff', 2.5); X.restore();
  const gx = ((c.t * 0.9) % 1.6) * 900 - 200; X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,230,.12)'; X.beginPath(); X.moveTo(gx, 0); X.lineTo(gx + 60, 0); X.lineTo(gx - 140, 720); X.lineTo(gx - 200, 720); X.closePath(); X.fill(); X.restore();
  for (let i = 0; i < 4; i++) { const tw = Math.max(0, Math.sin(c.t * 4 + i * 1.7)); if (tw > 0.7) { const x = 560 + rnd(i) * 160, y = ecu ? 140 + rnd(i + 3) * 180 : 300 + rnd(i + 3) * 120; line(x - 14 * tw, y, x + 14 * tw, y, 3, '#fff'); line(x, y - 14 * tw, x, y + 14 * tw, 3, '#fff'); } }
  if (ecu) { const f = c.since('heathrow'); if (f > 0 && f < 0.14) { glow(640, 300, 260, 'rgba(255,255,230,A)', 0.8); X.save(); X.translate(560, 330); X.rotate(-0.3); X.scale(0.6, 0.6); goldBar(0, 0, 1, 'Nº 4917'); X.restore(); }
    tag(640, 640, 'FROM HEATHROW?', c.since('heathrow') / 0.35, 30); }
  else tag(640, 90, 'MADE IN BRITAIN AFTER 1983?', c.since('britain') / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 360] });
