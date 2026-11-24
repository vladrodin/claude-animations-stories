// LOOK TEST v2 (owner picked "2 Hero Chibi · No Edge", 24 Nov 2026): one plate, one rigged character, a 10 s shot with
// typing, a tag and a character who talks and points. The look: Kino-like 3-head hero build in our own drawing, no sticker
// edge, every line a dark shade of its own colour, one cel-shade tone, moody firelit world. Flat shapes only (no blur,
// no shadow filters). Lore: before the curse Kratos is TAN with the red tattoo (ash-white only after the Ghost of Sparta).
const END = 10.6;

// ---------- palettes (owner, 24 Nov: "too much of the same colour palette"): the world's colours in one place ----------
const PALS = {
  ember:  { id: 'ember', name: 'EMBER DUSK (v2 as rendered)', sky: ['#2b1d36', '#6e3340', '#c4653c', '#eaa45a'], sun: '#f6d48a', glow: 'rgba(255,214,140,.25)', cloud: ['#4e2a3e', '#8a4438'], ridge: ['#4a2a3a', '#5e3236'],
            barbHill: '#3a2228', hill: '#55352f', marble: '#c9b291', marble2: '#dcc9a8', house: '#a9876a', roof: '#8e4a30', bank: '#6e5038', ground: '#7d5a3e', pebble: '#8e6a4a', fg: '#3d2a21', vig: 'rgba(20,8,4,.5)' },
  aegean: { id: 'aegean', name: 'AEGEAN DUSK', sky: ['#1f2c52', '#35617f', '#d9896a', '#f4c08a'], sun: '#ffe2a8', glow: 'rgba(255,220,170,.25)', cloud: ['#2c3a5e', '#7a6a86'], ridge: ['#2f3a5c', '#45557a'],
            barbHill: '#2b3348', hill: '#4f6150', marble: '#e9e3d6', marble2: '#f6f1e6', house: '#e0d3b8', roof: '#b8573a', bank: '#8a7356', ground: '#b08d62', pebble: '#c4a27a', fg: '#22313a', vig: 'rgba(8,14,28,.45)' },
  olive:  { id: 'olive', name: 'OLIVE NOON', fire: 0.3, embers: 0.35, sky: ['#5f9fcc', '#8cc0dd', '#c7e2ec', '#eaf3ee'], sun: '#fff6d8', glow: 'rgba(255,250,220,.35)', cloud: ['#f4f8fa', '#ffffff'], ridge: ['#7d9a8a', '#5f7f69'],
            barbHill: '#56705a', hill: '#7a8f5c', marble: '#f2eee4', marble2: '#fbf8f0', house: '#e8dcc2', roof: '#c0603e', bank: '#a28a5e', ground: '#cfa76a', pebble: '#e0bf86', fg: '#4a5a3a', vig: 'rgba(30,30,10,.25)' },
  night:  { id: 'night', name: 'NIGHT FIRE', stars: true, sky: ['#0b1024', '#17224a', '#2a3a6a', '#3c4c7a'], sun: '#e9ecf5', glow: 'rgba(200,210,255,.18)', cloud: ['#141c3a', '#24305a'], ridge: ['#151c38', '#1e2848'],
            barbHill: '#121730', hill: '#232a40', marble: '#aab0c4', marble2: '#c3c8d8', house: '#5a5f78', roof: '#6a3a3a', bank: '#3a3448', ground: '#4a3e3a', pebble: '#5a4c46', fg: '#0e1220', vig: 'rgba(4,6,16,.55)' },
};
let PAL = PALS[new URLSearchParams(location.search).get('pal') || 'olive'];   // owner picked Olive Noon (24 Nov)
const CUE_STYLE = 'stone';                                                       // owner picked Carved Stone cues (24 Nov)

// ---------- the look's helpers for the world (same rules as the character) ----------
function fl(fill, lw = 4, k = 0.45) { X.fillStyle = fill; X.fill(); if (lw) { X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = lw; X.strokeStyle = shade(fill, k); X.stroke(); } }
function cel(path, fill, d = 10, k = 0.78, lw = 4) {     // one cel tone: the shape minus itself moved toward the light (top-left)
  X.save(); path(); X.clip(); X.fillStyle = shade(fill, k); X.fillRect(-4000, -4000, 8000, 8000); X.translate(-d, -d * 0.8); path(); X.fillStyle = fill; X.fill(); X.restore();
  if (lw) { path(); X.lineJoin = 'round'; X.lineWidth = lw; X.strokeStyle = shade(fill, 0.45); X.stroke(); } }
function flatShadow(x, y, w, a = 0.3) { X.save(); X.fillStyle = `rgba(30,12,6,${a})`; ell(x, y, w / 2, w / 11); X.fill(); X.restore(); }
const GR = () => X.createPattern(cachedC('lt2grain', 256, 256, (x, w, h) => grainOn(x, w, h, 5000, 0.07)), 'repeat');

// ---------- the plate: Sparta, the training ground at dusk ----------
function sky(t) {
  layer(0.12, () => {
    X.drawImage(cachedC('lt2sky' + PAL.id, 2400, 1100, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, PAL.sky[0]); g.addColorStop(0.42, PAL.sky[1]); g.addColorStop(0.72, PAL.sky[2]); g.addColorStop(1, PAL.sky[3]); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = PAL.glow; x.beginPath(); x.arc(1460, 720, 230, 0, 7); x.fill(); x.fillStyle = PAL.sun; x.beginPath(); x.arc(1460, 720, 92, 0, 7); x.fill(); if (PAL.stars) for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(235,240,255,${0.3 + rnd(i * 5) * 0.6})`; x.beginPath(); x.arc(rnd(i * 3.1) * w, rnd(i * 7.7) * h * 0.6, 0.8 + rnd(i) * 1.6, 0, 7); x.fill(); }
      grainOn(x, w, h, 9000, 0.05); }), -240, -160);
    for (let i = 0; i < 6; i++) { const y = 110 + i * 64 + (i % 2) * 18, w = 380 + rnd(i) * 340, x = ((rnd(i * 3) * 2600 + t * (5 + i * 2)) % 2900) - 500;
      X.beginPath(); X.moveTo(x, y); X.bezierCurveTo(x + w * 0.2, y - 30, x + w * 0.5, y - 36, x + w * 0.62, y - 14); X.bezierCurveTo(x + w * 0.8, y - 26, x + w, y - 8, x + w, y + 8); X.lineTo(x, y + 8); X.closePath(); fl(i < 3 ? PAL.cloud[0] : PAL.cloud[1], 3); }
  });
}
function mountains() {
  layer(0.28, () => { const ridge = (y0, amp, seed, col) => { const pts = [[-700, 900]]; for (let x = -700; x <= 2700; x += 90) pts.push([x, y0 - amp * (0.4 + 0.6 * Math.abs(Math.sin(x * 0.0021 + seed))) - rnd(x + seed) * 30]); pts.push([2700, 900]); P(pts); fl(col, 4); };
    ridge(560, 170, 1.3, PAL.ridge[0]); ridge(640, 110, 4.1, PAL.ridge[1]); });
}
const BARB_X = [1480, 1560, 1640, 1715, 1790, 1860, 1935];
function barbarianHill(t, tRise) {
  layer(0.42, () => {
    BARB_X.forEach((x, i) => { const d = t - tRise - i * 0.07; if (d <= 0) return; const r = spring(d), y = 640 - 70 * r + Math.sin(t * 3 + i) * 2;
      X.save(); X.translate(x, y);
      if (i % 3 === 1) { line(0, -80, 0, 70, 5, '#1d1210'); P([[0, -80], [56, -66], [40, -52], [58, -38], [0, -30]]); fl('#3a1a16', 3); }
      X.beginPath(); X.arc(0, 0, 26, Math.PI, 0); X.lineTo(26, 40); X.lineTo(-26, 40); X.closePath(); fl('#2a1614', 3, 0.6);
      for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * 22, -10); X.quadraticCurveTo(k * 48, -14, k * 44, -44); X.quadraticCurveTo(k * 36, -24, k * 18, -22); X.closePath(); fl('#d9cbb0', 3); }
      circ(-8, 2, 3.5); X.fillStyle = '#ffb347'; X.fill(); circ(8, 2, 3.5); X.fill(); X.restore(); });
    P([[1320, 900], [1360, 660], [1500, 628], [1700, 622], [1900, 636], [2150, 652], [2300, 700], [2300, 900]]); fl(PAL.barbHill, 4.5);
  });
}
function soldier(t, i) {          // a small Spartan in the same look: they march in on "soldiers", lock shields on "walls"
  const xf = 560 + i * 78, d = t - TM.soldiers - i * 0.06, walkT = 1.3, x0 = xf - 360; if (d <= 0) return;
  const tq = twos(t), u = clamp(d / walkT), x = lerp(x0, xf, easeOut(u) * 0.35 + u * 0.65), walking = u < 1, ph = (x / 52) * Math.PI, bob = walking ? -Math.abs(Math.sin(ph)) * 4 : 0;
  const lock = clamp((t - TM.walls - i * 0.035) / 0.18), kk = kick(t - TM.walls - i * 0.035 - 0.18);
  X.save(); X.translate(x, 764 + bob); X.scale(0.7, 0.7);
  for (const k of [-1, 1]) { const a = walking ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * 14 : k * 6; X.beginPath(); X.moveTo(k * 8, -46); X.lineTo(a, 0); X.lineWidth = 11; X.lineCap = 'round'; X.strokeStyle = '#4a2c1c'; X.stroke(); }
  rr(-24, -104, 48, 62, 14); fl('#8c2a22', 3.5); rr(-26, -52, 52, 14, 4); fl('#6b2a20', 3);
  line(20, -140, 24, 40, 5, '#4a2c1c'); P([[16, -136], [24, -174], [32, -136]]); fl('#d9c79c', 2.5);
  circ(0, -128, 26); fl('#c58d5c', 3.5); X.beginPath(); X.arc(0, -132, 27, Math.PI, 0); X.lineTo(27, -118); X.lineTo(-27, -118); X.closePath(); fl('#b98a3a', 3.5);
  P([[-24, -150], [-6, -176], [16, -174], [30, -150]], false); ink(11, 1, '#9c2420'); rr(-18, -128, 36, 6, 2); fl('#2a1a14', 0);
  const sx = lerp(-26, 6, lock), sy = lerp(-76, -82, lock), r = 38 * (lock ? kk : 1);
  circ(sx, sy, r); cel(() => circ(sx, sy, r), '#c08a3a', 7, 0.78, 3.5); circ(sx, sy, r * 0.68); ink(2.5, 0.45, '#5a3a14'); P([[sx - 14, sy + 16], [sx, sy - 18], [sx + 14, sy + 16]], false); ink(5, 0.9, '#7a2a14');
  X.restore();
}
function city(t) {
  layer(0.55, () => {
    P([[-300, 760], [-200, 600], [80, 560], [460, 570], [700, 640], [760, 760]]); fl(PAL.hill, 4);
    X.save(); X.translate(250, 560);
    rr(-190, -16, 380, 22, 3); fl(PAL.marble, 3.5); rr(-170, -150, 340, 18, 3); fl(PAL.marble, 3.5);
    for (let i = 0; i < 6; i++) { rr(-150 + i * 58, -132, 26, 118, 2); fl(PAL.marble2, 3); rr(-138 + i * 58, -132, 14, 118, 0); X.fillStyle = 'rgba(80,40,30,.22)'; X.fill(); }
    P([[-186, -150], [0, -222], [186, -150]]); fl(PAL.marble, 3.5); X.restore();
    for (let i = 0; i < 8; i++) { const x = 560 + i * 118 + (i % 2) * 20, h = 56 + (i % 3) * 18; rr(x, 700 - h, 102, h + 10, 2); fl(PAL.house, 3.5); P([[x - 8, 700 - h], [x + 51, 700 - h - 28], [x + 110, 700 - h]]); fl(PAL.roof, 3.5); rr(x + 40, 700 - h + 20, 20, 26, 2); fl('#3b2a24', 0); }
    P([[400, 712], [1500, 700], [1560, 800], [380, 800]]); fl(PAL.bank, 4);
    for (let i = 0; i < 11; i++) soldier(t, i);
    for (const [x, ph] of [[430, 0], [1470, 1.7]]) { line(x, 712, x, 470, 6, '#3a2418'); const pts = []; for (let k = 0; k <= 8; k++) pts.push([x + k * 14, 480 + Math.sin(t * 4 + ph + k * 0.6) * (k * 1.6)]);
      for (let k = 8; k >= 0; k--) pts.push([x + k * 14, 560 + Math.sin(t * 4 + ph + k * 0.6 + 0.4) * (k * 1.6) - (k === 8 ? 16 : 0)]); P(pts); fl('#9c2420', 3.5); }
  });
}
function brazierW(x, y, t, seed) {
  const f = 1 + 0.12 * Math.sin(t * 17 + seed) + 0.08 * Math.sin(t * 29 + seed * 2);
  X.save(); X.globalAlpha = (PAL.fire ?? 1) * (0.5 + 0.08 * Math.sin(t * 13 + seed)); X.drawImage(cachedC('glow', 360, 360, (x2) => { const g = x2.createRadialGradient(180, 180, 6, 180, 180, 180); g.addColorStop(0, 'rgba(255,190,90,.8)'); g.addColorStop(1, 'rgba(255,140,50,0)'); x2.fillStyle = g; x2.fillRect(0, 0, 360, 360); }), x - 180 * f, y - 200 - 180 * f, 360 * f, 360 * f); X.restore();
  rr(x - 6, y - 150, 12, 150, 3); fl('#3a2418', 3); P([[x - 34, y - 160], [x + 34, y - 160], [x + 20, y - 140], [x - 20, y - 140]]); cel(() => P([[x - 34, y - 160], [x + 34, y - 160], [x + 20, y - 140], [x - 20, y - 140]]), '#5a3a26', 6);
  X.save(); X.translate(x, y - 160); X.scale(1, f);
  X.beginPath(); X.moveTo(-26, 0); X.quadraticCurveTo(-30, -40, -6 + Math.sin(t * 11 + seed) * 5, -74); X.quadraticCurveTo(2, -44, 10, -54); X.quadraticCurveTo(30, -28, 26, 0); X.closePath(); fl('#e8632a', 0);
  X.beginPath(); X.moveTo(-12, 0); X.quadraticCurveTo(-14, -26, 0 + Math.sin(t * 13 + seed) * 3, -44); X.quadraticCurveTo(14, -24, 12, 0); X.closePath(); fl('#ffd45c', 0); X.restore();
}
function ground(t) {
  layer(1, () => {
    X.beginPath(); X.moveTo(-400, 800); for (let x = -400; x <= 2400; x += 80) X.lineTo(x, 790 + Math.sin(x * 0.01) * 8 + rnd(x) * 6); X.lineTo(2400, 1400); X.lineTo(-400, 1400); X.closePath(); fl(PAL.ground, 5);
    X.save(); X.fillStyle = GR(); X.fill(); X.restore();
    for (let i = 0; i < 9; i++) { const y = 830 + i * 34; X.beginPath(); X.moveTo(-400, y); X.quadraticCurveTo(900, y + (i % 2 ? 14 : -10), 2400, y + 4); ink(2, 0.14, '#3a2418'); }
    for (let i = 0; i < 40; i++) { const x = rnd(i * 1.7) * 2300 - 200, y = 820 + rnd(i * 2.3) * 300, a = 5 + rnd(i) * 8, b = 3 + rnd(i) * 4; cel(() => ell(x, y, a, b), PAL.pebble, 2.5, 0.75, 2); }
    brazierW(470, 812, t, 1); brazierW(1580, 812, t, 4);
    X.save(); X.translate(170, 870); flatShadow(0, 2, 200, 0.28);
    for (const k of [-1, 1]) { rr(k * 70 - 5, -150, 10, 150, 3); fl('#5a3a26', 3); } rr(-82, -124, 164, 9, 3); fl('#5a3a26', 3);
    for (let i = 0; i < 3; i++) { const x = -40 + i * 40; line(x, 6, x + 6, -230, 6, '#6b4a2e'); P([[x - 2, -226], [x + 6, -264], [x + 14, -226]]); cel(() => P([[x - 2, -226], [x + 6, -264], [x + 14, -226]]), '#cdbb8e', 3, 0.75, 2.5); }
    rr(-90, -18, 180, 20, 4); cel(() => rr(-90, -18, 180, 20, 4), '#6b4a2e', 5); X.restore();
  });
}
function stele(t, tCarve) {       // the stone that keeps his record: "DEFEATS" is carved; the 0 slams in on "never"
  layer(1, () => {
    flatShadow(1210, 870, 220, 0.32); const d = t - tCarve, [sx, sy] = shake(d, 3);
    X.save(); X.translate(1210 + sx, 868 + sy);
    const sp = () => { X.beginPath(); X.moveTo(-82, 0); X.lineTo(-74, -236); X.quadraticCurveTo(0, -270, 74, -236); X.lineTo(82, 0); X.closePath(); };
    cel(sp, '#9a9288', 14, 0.74, 5); X.save(); sp(); X.fillStyle = GR(); X.fill(); X.restore();
    X.font = '34px Anton'; X.fillStyle = '#4a433c'; X.textAlign = 'center'; X.fillText('DEFEATS', 0, -186); line(-50, -172, 50, -172, 3, '#4a433c', 0.6);
    if (d > 0) { const s = d < 0.14 ? lerp(2.1, 1, easeOut(d / 0.14)) : kick(d - 0.14); X.save(); X.translate(0, -88); X.scale(s, s);
      X.font = '130px Anton'; X.lineJoin = 'round'; X.lineWidth = 8; X.strokeStyle = '#3a0e0c'; X.strokeText('0', 0, 46); X.fillStyle = '#9c2420'; X.fillText('0', 0, 46); X.restore();
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (rnd(i * 4.4) - 0.5) * 2.6, v = 120 + rnd(i) * 160, dd = Math.min(d, 0.7);
        if (d < 0.7) { circ(Math.cos(a) * v * dd, -88 + Math.sin(a) * v * dd + 300 * dd * dd, 4 + rnd(i) * 3); fl('#cfc8bc', 2); } }
      if (d < 0.45) { X.save(); X.globalAlpha = 1 - d / 0.45; circ(0, -88, 40 + d * 160); X.lineWidth = 6; X.strokeStyle = '#f3e3c4'; X.stroke(); X.restore(); } }
    X.textAlign = 'left'; X.restore();
  });
}
function dummy(t) {
  layer(1, () => { flatShadow(1520, 868, 150, 0.3); X.save(); X.translate(1520, 866);
    rr(-6, -230, 12, 230, 3); fl('#5a3a26', 3); rr(-80, -175, 160, 10, 3); fl('#5a3a26', 3);
    cel(() => ell(0, -128, 46, 62), '#c9a35c', 9, 0.78, 4); line(-40, -112, 40, -112, 3, '#6b4a2e', 0.8); line(-36, -150, 36, -150, 3, '#6b4a2e', 0.8);
    cel(() => circ(0, -232, 34), '#c9a35c', 7, 0.78, 4);
    for (const k of [-1, 1]) { line(k * 12, -240, k * 4, -232, 4, '#3a2418'); line(k * 12, -232, k * 4, -240, 4, '#3a2418'); }
    X.restore(); });
}
function crow(t, tIn, tOut) {
  const land = [1580, 700], from = [2150, 360], to = [2250, 250]; let x, y, flap = 0;
  if (t < tIn) return;
  if (t < tIn + 0.7) { const u = ease((t - tIn) / 0.7); x = lerp(from[0], land[0], u); y = lerp(from[1], land[1], u) - Math.sin(u * Math.PI) * 60; flap = Math.sin(t * 28); }
  else if (t < tOut) { x = land[0]; y = land[1]; flap = t < tIn + 0.85 ? Math.sin(t * 28) * (1 - (t - tIn - 0.7) / 0.15) : 0; }
  else { const u = easeIn((t - tOut) / 0.9); x = lerp(land[0], to[0], u); y = lerp(land[1], to[1], u); flap = Math.sin(t * 30); }
  layer(1, () => { X.save(); X.translate(x, y); X.scale(-1, 1); const peck = t > tIn + 1.1 && t < tOut ? Math.max(0, Math.sin((t - tIn) * 5)) ** 8 : 0;
    ell(0, -16, 24, 14, -0.2); fl('#2a2226', 3, 0.5); P([[-20, -12], [-46, -2], [-40, -16]]); fl('#2a2226', 3, 0.5);
    X.save(); X.translate(16, -30 + peck * 10); circ(0, 0, 11); fl('#2a2226', 3, 0.5); P([[8, -2], [24, 2 + peck * 4], [8, 4]]); fl('#d49c42', 2.5); circ(3, -3, 2.5); X.fillStyle = '#f3d27a'; X.fill(); X.restore();
    X.save(); X.translate(-2, -22); X.rotate(-0.4 + flap * 0.9); P([[0, 0], [-34, -30], [-6, -6]]); fl('#352c30', 3, 0.5); X.restore();
    if (t >= tIn + 0.7 && t < tOut) { line(-2, -4, -4, 8, 2.5, '#2a2226'); line(6, -4, 6, 8, 2.5, '#2a2226'); }
    X.restore(); });
}
function foreground(t) {
  layer(1.22, () => {
    const r1 = () => P([[-300, 1100], [-260, 960], [-120, 930], [40, 980], [120, 1100]]); cel(r1, PAL.fg, 18, 0.7, 5);
    for (let i = 0; i < 6; i++) { const x = 1880 + i * 26, sw = Math.sin(t * 2 + i) * 6; X.beginPath(); X.moveTo(x, 1100); X.quadraticCurveTo(x + sw, 1010, x + 14 + sw * 2, 960 - (i % 2) * 30); ink(6, 1, PAL.fg); }
    const r2 = () => P([[1820, 1100], [1860, 1000], [2000, 985], [2150, 1100]]); cel(r2, PAL.fg, 18, 0.7, 5);
  });
  for (let i = 0; i < 26; i++) { const ph = (t * (0.12 + rnd(i) * 0.1) + rnd(i * 9)) % 1, x = (rnd(i * 3.3) * 2200 - 140) + Math.sin(t * 1.3 + i) * 30, y = 1100 - ph * 1100;
    X.save(); X.globalAlpha = Math.sin(ph * Math.PI) * 0.8 * (PAL.embers ?? 1); circ(x, y, 2 + rnd(i) * 2.5); X.fillStyle = '#ffb35c'; X.fill(); X.restore(); }
}

// ---------- Kratos: the chosen style (Hero Chibi · No Edge), tan before the curse ----------
const SKINS = { tan: '#c58d5c', fair: '#ecc7a2', ash: '#e9e3d9' };   // owner, 24 Nov: "Kratos is too dark" -> compare
const KR2 = { ...V2[1], c: { ...V2[1].c, skin: SKINS[new URLSearchParams(location.search).get('skin') || 'ash'] }, p: { ...BUILD.hero } };
const KX = 760, KY = 905, KS = 1.62;
POSES.far = [0.86, -0.46, 'point'];   // points up at the barbarians on the far hill
function kratosAct(t) {
  const tq = twos(t), m = mouthOf('KRATOS', tq), bl = blinking(t, 11), smug = t > TM.smirk && t < TM.point - 0.12;
  const look = t < TM.tag ? 0.3 : t < TM.point - 0.1 ? lerp(0.3, -0.1, ease((t - TM.tag) / 0.3)) : lerp(-0.1, 0.55, ease((t - TM.point + 0.1) / 0.3));
  const S = { L: poseAt(tq, -1, [[0, 'down'], [TM.hips, 'hips']]), R: poseAt(tq, 1, [[0, 'down'], [TM.hips + 0.08, 'hips'], [TM.point, 'far']], 0.3),
    eyes: smug ? 'half' : 'open', blink: bl, brow: smug ? 'flat' : 'angry', look, mouth: m > 0.06 ? 'talk' : smug ? 'smirk' : 'flat', open: m * 1.1,
    headTilt: 0.03 * Math.sin(2.1 * tq) + (m > 0.06 ? 0.03 * Math.sin(7 * tq) : 0) + (smug ? -0.08 * ease((t - TM.smirk) / 0.25) : 0), acc: [] };
  // anticipation dip before the point, a little stretch on it, breathing the rest of the time
  const a1 = t > TM.point - 0.16 && t < TM.point ? Math.sin(Math.PI * (t - TM.point + 0.16) / 0.16) : 0, a2 = t >= TM.point && t < TM.point + 0.26 ? Math.sin(Math.PI * (t - TM.point) / 0.26) : 0;
  S.sq = 1 + 0.008 * Math.sin(2.3 * tq) - 0.035 * a1 + 0.03 * a2; S.tilt = t > TM.point ? 0.035 * ease((t - TM.point) / 0.35) : -0.02 * a1;
  if (t > TM.point - 0.02 && t < TM.point + 0.22) { S.acc.push('smear'); S.smearA = 1 - clamp((t - TM.point) / 0.22); }
  if (t > TM.point + 0.12) { S.acc.push('vein'); S.veinS = Math.min(pop(t - TM.point - 0.12), 1.15); }
  return S;
}
function kratosDraw(t) {
  const S = kratosAct(t); ST = KR2; DRAWING = 0;
  layer(1, () => { X.save(); X.translate(KX, KY); flatShadow(0, 2, 170, 0.34); X.rotate(S.tilt); X.scale(KS / S.sq, KS * S.sq); figure(S); X.restore();
    // the smug "ting": a small sparkle by his head on "battle"
    const d = t - TM.smirk; if (d > 0 && d < 0.7) { const s = pop(d) * (1 - easeIn((d - 0.45) / 0.25)); const hx = KX + 95, hy = KY + (KR2.p.headY - 60) * KS;
      X.save(); X.translate(hx, hy); X.rotate(d * 2); X.scale(s, s); P(ptsStar(0, 0, 22, 0)); fl('#ffd36b', 3, 0.5); P(ptsStar(30, 24, 10, 0.4)); fl('#ffd36b', 2.5, 0.5); X.restore(); } });
}
function headAt(t) {             // where the head really is: follows his lean (rotation about the feet) and squash
  if (t == null) return [KX, KY + KR2.p.headY * KS];
  const S = kratosAct(t), y = KR2.p.headY * KS * S.sq; return [KX - y * Math.sin(S.tilt), KY + y * Math.cos(S.tilt)]; }

// ---------- text in the same look: place card (typed), name tag, speech bubble ----------
function placeCard2(t, t0, label, txt, tEnd) {
  const d = t - t0; if (d <= 0) return; const s = Math.min(pop(d), 1.2) * (t > tEnd ? 1 - easeIn((t - tEnd) / 0.25) : 1); if (s <= 0) return;
  X.save(); X.translate(110, 92); X.scale(s, s); X.font = '50px Anton'; const w = Math.max(X.measureText(txt).width + 60, 300);
  rr(0, 0, w, 112, 10); cel(() => rr(0, 0, w, 112, 10), '#3a2418', 8, 0.7, 5); rr(10, 10, w - 20, 92, 6); X.lineWidth = 3; X.strokeStyle = '#d49c42'; X.stroke();
  X.font = '22px Anton'; X.fillStyle = '#d49c42'; X.fillText(label, 30, 40); typeText(txt, 30, 92, 50, 'Anton', '#f6ead2', t, t0 + 0.32, 28);
  X.restore();
}
function tag2(t, t0, txt, tEnd) {
  const d = t - t0; if (d <= 0) return; const out = t > tEnd ? 1 - easeIn((t - tEnd) / 0.25) : 1; if (out <= 0) return;
  const [hx, hy] = headAt(), R = KR2.p.hr * KS, ax = hx - R * 0.74, ay = hy - R * 0.7, bx = ax - 230, by = ay - 110, u = easeOut(d / 0.2);
  X.save(); X.globalAlpha = out; X.beginPath(); X.moveTo(ax, ay); X.lineTo(lerp(ax, bx + 150, u), lerp(ay, by + 30, u)); X.lineWidth = 4; X.lineCap = 'round'; X.strokeStyle = '#2a1a14'; X.stroke();
  if (d > 0.18) { const s = Math.min(pop(d - 0.18), 1.2) * out; X.translate(bx + 150, by); X.scale(s, s); X.font = '38px Anton'; const w = X.measureText(txt).width + 48;
    rr(-w / 2, -32, w, 64, 32); cel(() => rr(-w / 2, -32, w, 64, 32), '#3a2418', 6, 0.7, 4.5); rr(-w / 2 + 7, -25, w - 14, 50, 25); X.lineWidth = 2.5; X.strokeStyle = '#d49c42'; X.stroke();
    typeText(txt, 0, 14, 38, 'Anton', '#f6ead2', t, t0 + 0.2, 34, 'center'); }
  X.restore();
}
function bubble2(t, t0, txt, tEnd) {
  const d = t - t0; if (d <= 0) return; const out = t > tEnd ? 1 - easeIn((t - tEnd) / 0.25) : 1; if (out <= 0) return;
  const [hx, hy] = headAt(), bx = hx + 360, by = hy - 150, s = Math.min(pop(d), 1.2) * out;
  X.save(); X.translate(bx, by); X.scale(s, s); X.font = '52px Anton'; const w = X.measureText(txt).width + 70, h = 100;
  const body = () => { rr(-w / 2, -h / 2, w, h, 40); }, tail = () => P([[-w * 0.3, h * 0.3], [-w * 0.48, h * 1.05], [-w * 0.1, h * 0.36]]);
  tail(); fl('#fbf3e4', 9, 0.3); body(); fl('#fbf3e4', 9, 0.3); tail(); X.fillStyle = '#fbf3e4'; X.fill();
  X.save(); body(); X.clip(); X.fillStyle = '#e8dbc4'; X.fillRect(-w, h * 0.22, w * 2, h); X.restore();
  typeText(txt, 0, 19, 52, 'Anton', '#2a1a14', t, t0 + 0.12, 28, 'center'); X.restore();
}

// ---------- the cues: the picked style from cues.js, animated (pop in from their anchor, text typed in) ----------
function w2s(x, y, p = 1) { const lx = x + (CAM.cx - 960) * (1 - p), ly = y + (CAM.cy - 540) * (1 - p) * 0.6; return [960 + (lx - CAM.cx) * CAM.z, 540 + (ly - CAM.cy) * CAM.z]; }
function cueAnim(t, d, tEnd, ax, ay, fn) { if (d <= 0) return; const s = Math.min(pop(d), 1.2) * (t > tEnd ? 1 - easeIn((t - tEnd) / 0.25) : 1); if (s <= 0) return;
  X.save(); X.translate(ax, ay); X.scale(s, s); X.translate(-ax, -ay); fn(); X.restore(); }
function drawCues(t) {
  const F = FAM.find(f => f.id === CUE_STYLE), [hx, hy] = w2s(...headAt(t)), R = KR2.p.hr * KS * CAM.z;
  X.setTransform(1, 0, 0, 1, 0, 0);
  TYPE = { t, t0: TM.card + 0.32, cps: 28 }; cueAnim(t, t - TM.card, TM.point - 0.5, SAFE_X + 14, SAFE_Y + 12, () => cuePlace(F, 'PLACE', 'SPARTA, GREECE'));
  TYPE = { t, t0: TM.tag + 0.2, cps: 34 }; cueAnim(t, t - TM.tag, TM.point - 0.3, hx - R * 0.74, hy - R * 0.72, () => cueTag(F, hx, hy, R, 'CAPTAIN KRATOS'));
  TYPE = { t, t0: TM.point + 0.17, cps: 28 }; cueAnim(t, t - TM.point - 0.05, END + 1, hx + R * 1.06, hy - R * 0.16, () => cueBubble(F, hx + R * 1.06, hy - R * 0.16, 'Who is next?'));
  TYPE = null;
}

// ---------- the shot ----------
let TM = {};
function plan() {
  TM = { card: 0.2, soldiers: at('soldiers'), walls: at('walls'), hips: at('captain'), tag: at('Kratos'), carve: at('never'), smirk: at('battle') + 0.1, point: at('who'), barb: at('next'), crowIn: 1.7 };
  TM.crowOut = TM.barb + 0.15; EV.length = 0;
  sfx(TM.card, 'pop-explainer', 0.7); typeTicks('SPARTA, GREECE', TM.card + 0.32, 28, 0.35);
  sfx(TM.crowIn, 'short-wind-swoosh', 0.35); sfx(TM.crowIn + 0.62, 'paper-flick', 0.5);
  sfx(TM.soldiers, 'footsteps-tunnel', 0.3); sfx(TM.walls + 0.18, 'gear-metal-lock', 0.55);
  sfx(TM.tag, 'marker-line', 0.5); sfx(TM.tag + 0.18, 'pop-bubble', 0.6); typeTicks('CAPTAIN KRATOS', TM.tag + 0.2, 34, 0.3);
  sfx(TM.carve, 'stamp-thud', 0.9); sfx(TM.carve + 0.02, 'debris-fall', 0.35); sfx(TM.smirk, 'sparkle-arcade', 0.45);
  sfx(TM.point - 0.05, 'quick-swoosh-accent', 0.6); sfx(TM.point + 0.05, 'message-pop', 0.55); typeTicks('WHO IS NEXT?', TM.point + 0.17, 28, 0.3); sfx(TM.point + 0.12, 'pop-hard', 0.35);
  sfx(TM.barb, 'boom-epic-afar', 0.8); sfx(TM.crowOut, 'paper-flick', 0.5);
  window.AMB = [{ name: 'fire-crackle', gain: 0.22 }, { name: 'wind-blowing', gain: 0.18 }];
}
function mouthOf(sp, t) { const m = MOUTH[sp]; if (!m) return 0; const i = Math.floor((t - m.t0) * m.rate); return i >= 0 && i < m.a.length ? m.a[i] : 0; }
function draw(t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#000'; X.fillRect(0, 0, W, H);
  const [z, fx, fy] = camKeys(t, [[0, 1.0, 0.5, 0.53], [TM.hips, 1.04, 0.46, 0.52], [TM.point - 0.05, 1.075, 0.43, 0.5], [TM.point + 0.75, 1.07, 0.56, 0.5], [END, 1.085, 0.575, 0.5]]);
  camera(z, fx, fy, 0.9 * Math.sin(t * 1.7) + 0.6 * Math.sin(t * 2.9), 0.7 * Math.sin(t * 2.3));
  sky(t); mountains(); barbarianHill(t, TM.barb); city(t); ground(t); stele(t, TM.carve); dummy(t); crow(t, TM.crowIn, TM.crowOut);
  kratosDraw(t); foreground(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.drawImage(cachedC('vig' + PAL.id, 1920, 1080, (x, w, h) => { const v = x.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 1.0); v.addColorStop(0, 'rgba(20,8,4,0)'); v.addColorStop(1, PAL.vig); x.fillStyle = v; x.fillRect(0, 0, w, h); }), 0, 0);
  if (!window.NO_CUES) drawCues(t);
}
