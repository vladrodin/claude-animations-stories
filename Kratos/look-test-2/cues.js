// SIX STYLES OF ON-SCREEN CUES for the Kratos channel (owner, 24 Nov: "give me styles of the annotations / visual cues;
// make sure they are ergonomic and read well"). Each style draws the same seven cues: place card, name tag, speech bubble,
// callout arrow, counter, chapter banner, emphasis word. All sizes are in 1080p pixels.
// Ergonomic rules every style follows (and the sheet measures): opaque boxes (the scene never shows through text),
// text on its box >= 7:1 contrast, every box visible on dark AND light scenes (>= 3:1 from its fill, edge or rule),
// main text >= 52 px, small labels >= 30 px (so a phone held upright still reads the main words), everything inside the 5% safe margin, nothing over a face.
// Needs kr.js (X, rr, circ, ell, P, lerp, rnd) loaded first.

const SAFE_X = 96, SAFE_Y = 54;
const FAM = [
  { id: 'leather', name: 'LEATHER & GOLD', sub: 'what the v2 test used: dark leather plates, a gold rule, cream text',
    box: '#2e1c14', ink: '#f6ead2', edge: '#120a06', rule: '#d49c42', acc: '#d49c42', line: '#2a1a14', font: 'Anton', bfont: 'Anton', bupper: true, r: 12, lw: 5,
    bubbleBox: '#fbf3e4', bubbleInk: '#2a1a14', bubbleEdge: '#3a2418' },
  { id: 'clean', name: 'CLEAN LABEL', sub: 'white cards, a dark outline and one red accent tab: the plainest and easiest to read',
    box: '#fbf8f2', ink: '#1e1a18', edge: '#1e1a18', acc: '#c8372b', accText: '#9a1f16', line: '#1e1a18', tab: true, font: 'Anton', bfont: 'Hand', bupper: false, r: 14, lw: 5,
    bubbleBox: '#ffffff', bubbleInk: '#1e1a18', bubbleEdge: '#1e1a18' },
  { id: 'stone', name: 'CARVED STONE', sub: 'labels are stone tablets with carved letters and a red underline: they live in the world',
    box: '#d4cdc0', ink: '#2c2622', edge: '#3b3530', acc: '#a8281f', accText: '#6a120c', line: '#3b3530', carved: true, font: 'Anton', bfont: 'Anton', bupper: true, r: 6, lw: 5,
    bubbleBox: '#ece6da', bubbleInk: '#2c2622', bubbleEdge: '#3b3530' },
  { id: 'comic', name: 'COMIC PUNCH', sub: 'yellow boxes, thick black outlines, a hard block shadow and a small tilt: loud, for the gags',
    box: '#ffd84a', ink: '#141010', edge: '#141010', acc: '#e0392b', line: '#141010', hard: true, tilt: -0.025, font: 'Anton', bfont: 'Hand', bupper: true, r: 4, lw: 6,
    bubbleBox: '#ffffff', bubbleInk: '#141010', bubbleEdge: '#141010' },
  { id: 'scroll', name: 'SCROLL & SEAL', sub: 'parchment strips with rolled ends, serif ink and a red wax seal: the most Greek',
    box: '#efe2c4', ink: '#2a1c12', edge: '#5a4128', acc: '#9e2a1e', accText: '#7a1c12', line: '#5a4128', rolled: true, seal: true, font: '800 Garamond', bfont: '800 Garamond', bupper: false, r: 4, lw: 4,
    bubbleBox: '#f6ecd6', bubbleInk: '#2a1c12', bubbleEdge: '#5a4128' },
  { id: 'hud', name: 'GAME HUD', sub: 'dark panels, white text, teal corner brackets and bars: reads like a game menu',
    box: '#121820', ink: '#ffffff', edge: '#3fd0c9', rule: '#3fd0c9', acc: '#3fd0c9', line: '#3fd0c9', brackets: true, font: 'Anton', bfont: 'Anton', bupper: true, r: 4, lw: 3,
    bubbleBox: '#121820', bubbleInk: '#ffffff', bubbleEdge: '#3fd0c9' },
];

// ---------- measuring ----------
function lum(hex) { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
function contrast(a, b) { const A = lum(a), B = lum(b); return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05); }
const DARK_BG = '#1c1a2a', LIGHT_BG = '#e6dcc6';   // a night sky and a sunny wall: the worst cases on each side
function standsOut(F, bg) { return Math.max(...[F.box, F.edge, F.rule, F.acc].filter(Boolean).map(c => contrast(c, bg))); }
let SIZES = { main: 999, small: 999 }, PAIRS = [], CURBOX = '#000000';   // reset per style; every text drawn is measured against the box under it
function noteSize(px, small) { if (small) SIZES.small = Math.min(SIZES.small, px); else SIZES.main = Math.min(SIZES.main, px); }

// ---------- shared drawing ----------
function setFont(font, size) { const fm = /^(\d+)\s+(.*)$/.exec(font); X.font = fm ? `${fm[1]} ${size}px ${fm[2]}` : `${size}px ${font}`; }
function txtW(s, font, size) { setFont(font, size); return X.measureText(s).width; }
let TYPE = null;   // when set {t, t0, cps}, main text types in letter by letter (labels just appear)
function txt(s, x, y, font, size, col, align = 'left', small = false) { setFont(font, size); X.fillStyle = col; X.textAlign = align; X.textBaseline = 'alphabetic';
  if (TYPE && !small) { X.textAlign = 'left'; typeText(s, x, y, size, font, col, TYPE.t, TYPE.t0, TYPE.cps, align); } else X.fillText(s, x, y); X.textAlign = 'left'; noteSize(size, small); PAIRS.push({ s, col, box: CURBOX, c: contrast(col, CURBOX), small }); }
let RECTS = [];
function plate(F, x, y, w, h, opt = {}) {          // the style's box
  RECTS.push([x - 12, y - 10, x + w + 22, y + h + 22]);   // with rolled ends, seal and block shadow
  const r = opt.r ?? F.r, path = () => rr(x, y, w, h, r);
  if (F.hard) { rr(x + 9, y + 9, w, h, r); X.fillStyle = '#141010'; X.fill(); }
  if (F.rolled) for (const ex of [x - 10, x + w - 8]) { rr(ex, y - 8, 18, h + 16, 9); X.fillStyle = shade(F.box, 0.82); X.fill(); X.lineWidth = F.lw; X.strokeStyle = F.edge; X.stroke(); }
  CURBOX = opt.fill || F.box; path(); X.fillStyle = CURBOX; X.fill();
  if (F.carved) { X.save(); path(); X.clip(); X.fillStyle = shade(F.box, 0.82); X.fillRect(x, y, w, h); rr(x - 8, y - 6, w, h, r); X.fillStyle = F.box; X.fill();
    for (let i = 0; i < 40; i++) { X.fillStyle = `rgba(60,50,40,${0.06 + rnd(i) * 0.08})`; X.fillRect(x + rnd(i * 3) * w, y + rnd(i * 7) * h, 3, 3); } X.restore(); }
  if (F.tab && !opt.noTab) { X.save(); path(); X.clip(); X.fillStyle = F.acc; X.fillRect(x, y, 16, h); X.restore(); }
  path(); X.lineJoin = 'round'; X.lineWidth = F.lw; X.strokeStyle = F.edge; X.stroke();
  if (F.rule && !F.brackets) { rr(x + 9, y + 9, w - 18, h - 18, Math.max(2, r - 6)); X.lineWidth = 2.5; X.strokeStyle = F.rule; X.stroke(); }
  if (F.brackets) { const L = Math.min(26, h * 0.4); X.lineWidth = 5; X.strokeStyle = F.acc; X.lineCap = 'square';
    for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { X.beginPath(); X.moveTo(cx + sx * L, cy); X.lineTo(cx, cy); X.lineTo(cx, cy + sy * L); X.stroke(); } }
  if (F.seal && opt.seal !== false) { const sx = x + w - 4, sy = y + h - 2; circ(sx, sy, 20); X.fillStyle = F.acc; X.fill(); X.lineWidth = 3; X.strokeStyle = shade(F.acc, 0.6); X.stroke(); circ(sx, sy, 11); X.lineWidth = 2; X.stroke(); }
}
const padL = F => F.tab ? 34 : F.rolled ? 30 : 26;

// ---------- the seven cues ----------
function cuePlace(F, label, main) {
  const x = SAFE_X + 14, y = SAFE_Y + 12, w = Math.max(txtW(main, F.font, 64), txtW(label, F.font, 30)) + padL(F) + 30, h = 138;
  X.save(); if (F.tilt) { X.translate(x, y); X.rotate(F.tilt); X.translate(-x, -y); }
  plate(F, x, y, w, h); txt(label, x + padL(F), y + 46, F.font, 30, F.id === 'clean' || F.id === 'stone' ? (F.accText || F.acc) : (F.accText || F.acc) && F.id !== 'comic' ? (F.accText || F.acc) : F.ink, 'left', true);
  txt(main, x + padL(F), y + 114, F.font, 64, F.ink); X.restore();
}
function cueCounter(F, label, value) {
  const w = Math.max(txtW(label, F.font, 30) + 60, 280), h = 160, x = 1920 - SAFE_X - w - 24, y = SAFE_Y + 12;
  X.save(); if (F.tilt) { X.translate(x + w, y); X.rotate(-F.tilt); X.translate(-x - w, -y); }
  plate(F, x, y, w, h, { seal: false }); txt(label, x + w / 2, y + 48, F.font, 30, F.id === 'comic' ? F.ink : (F.accText || F.acc) && F.id !== 'leather' ? (F.id === 'hud' ? (F.accText || F.acc) : (F.accText || F.acc)) : F.rule, 'center', true);
  txt(value, x + w / 2, y + 136, F.font, 80, F.id === 'hud' || F.id === 'leather' ? F.ink : (F.accText || F.acc) === '#9e2a1e' || F.id === 'stone' || F.id === 'clean' ? (F.accText || F.acc) : F.ink, 'center');
  if (F.id === 'hud') { rr(x + 24, y + 134, w - 48, 6, 3); X.fillStyle = '#2a3440'; X.fill(); } X.restore();
}
function cueTag(F, hx, hy, R, s) {
  const ax = hx - R * 0.74, ay = hy - R * 0.72, w = txtW(s, F.font, 54) + padL(F) + 28, h = 84, x = Math.max(SAFE_X + 12, ax - w + 40), y = ay - 160;
  X.beginPath(); X.moveTo(ax, ay); X.lineTo(x + w - 46, y + h); X.lineWidth = F.id === 'hud' ? 3 : 5; X.lineCap = 'round'; X.strokeStyle = F.line; X.stroke();
  if (F.id === 'hud') { circ(ax, ay, 7); X.fillStyle = F.acc; X.fill(); }
  X.save(); if (F.tilt) { X.translate(x, y); X.rotate(F.tilt); X.translate(-x, -y); } plate(F, x, y, w, h, { seal: false }); txt(s, x + padL(F) - 4, y + 64, F.font, 54, F.ink); X.restore();
}
function cueBubble(F, mx, my, s) {
  const str = F.bupper ? s.toUpperCase() : s, size = 64, w = txtW(str, F.bfont, size) + 84, h = 124, x = mx + 110, y = my - 260;
  const body = () => F.id === 'comic' ? (X.beginPath(), X.ellipse(x + w / 2, y + h / 2, w * 0.58, h * 0.66, 0, 0, 7)) : rr(x, y, w, h, F.id === 'hud' || F.id === 'stone' ? 8 : 50);
  const tail = () => P([[x + w * 0.16, y + h - 6], [mx, my], [x + w * 0.34, y + h - 6]]);
  if (F.hard) { X.save(); X.translate(9, 9); body(); X.fillStyle = '#141010'; X.fill(); tail(); X.fill(); X.restore(); }
  tail(); X.fillStyle = F.bubbleBox; X.fill(); X.lineWidth = F.lw + 1; X.lineJoin = 'round'; X.strokeStyle = F.bubbleEdge; X.stroke();
  body(); X.fillStyle = F.bubbleBox; X.fill(); X.stroke(); tail(); X.fillStyle = F.bubbleBox; X.fill();
  if (F.brackets) { X.save(); X.translate(0, 0); const B = { ...F, box: F.bubbleBox }; X.restore(); X.lineWidth = 5; X.strokeStyle = F.acc; for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x + w, y + h, -1, -1]]) { X.beginPath(); X.moveTo(cx + sx * 26, cy); X.lineTo(cx, cy); X.lineTo(cx, cy + sy * 26); X.stroke(); } }
  CURBOX = F.bubbleBox; txt(str, x + w / 2, y + h / 2 + size * 0.36, F.bfont, size, F.bubbleInk, 'center');
}
function cueCallout(F, tx, ty, s) {
  const w = txtW(s, F.font, 54) + padL(F) + 28, h = 84, x = Math.min(1920 - SAFE_X - w - 12, tx - w - 10), y = ty + 170;
  // arrow from the label to the target, head at the target
  const sx = x + w * 0.7, sy = y, ang = Math.atan2(ty - sy, tx - sx), L = Math.hypot(tx - sx, ty - sy) - 16, ex = sx + Math.cos(ang) * L, ey = sy + Math.sin(ang) * L;
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  const shaft = () => { X.beginPath(); X.moveTo(sx, sy); X.quadraticCurveTo((sx + ex) / 2 + 40, (sy + ey) / 2, ex, ey); };
  const head = () => P([[ex + Math.cos(ang) * 22, ey + Math.sin(ang) * 22], [ex + Math.cos(ang + 2.4) * 26, ey + Math.sin(ang + 2.4) * 26], [ex + Math.cos(ang - 2.4) * 26, ey + Math.sin(ang - 2.4) * 26]]);
  const outer = F.id === 'hud' ? '#121820' : F.edge, inner = F.id === 'clean' ? F.acc : F.id === 'leather' ? F.rule : F.id === 'hud' ? F.acc : F.id === 'comic' ? F.box : F.id === 'scroll' ? F.acc : F.acc;
  shaft(); X.lineWidth = 15; X.strokeStyle = outer; X.stroke(); head(); X.fillStyle = outer; X.fill(); X.lineWidth = 8; X.strokeStyle = outer; X.stroke();
  shaft(); X.lineWidth = 7; X.strokeStyle = inner; X.stroke(); head(); X.fillStyle = inner; X.fill();
  X.restore();
  X.save(); if (F.tilt) { X.translate(x, y); X.rotate(F.tilt); X.translate(-x, -y); } plate(F, x, y, w, h, { seal: false }); txt(s, x + padL(F) - 4, y + 64, F.font, 54, F.ink); X.restore();
}
function cueChapter(F, num, title) {        // a banner over the dimmed scene (CHANNEL: never a black title card)
  X.fillStyle = 'rgba(10,8,12,.55)'; X.fillRect(0, 0, 1920, 1080);
  const tw = Math.max(txtW(title, F.font, 110), txtW(num, F.font, 40)) + 160, th = 250, x = 960 - tw / 2, y = 540 - th / 2;
  X.save(); if (F.tilt) { X.translate(960, 540); X.rotate(F.tilt); X.translate(-960, -540); }
  plate(F, x, y, tw, th, { noTab: true }); if (F.tab) { rr(x + tw / 2 - 60, y + 92, 120, 8, 4); X.fillStyle = F.acc; X.fill(); }
  if (!F.tab) { rr(x + tw / 2 - 60, y + 92, 120, 6, 3); X.fillStyle = F.acc || F.rule; X.fill(); }
  txt(num, 960, y + 72, F.font, 40, F.id === 'comic' ? F.ink : (F.accText || F.acc) && F.id !== 'leather' ? (F.accText || F.acc) : F.rule, 'center', true); txt(title, 960, y + 212, F.font, 110, F.ink, 'center'); X.restore();
}
function cueEmph(F, word) {                  // one big word for a punchline, lower third, never over the face
  const size = 150, w = txtW(word, F.font, size) + 90, h = 190, x = 960 - w / 2 + 300, y = 1080 - SAFE_Y - h - 20;
  X.save(); X.translate(x + w / 2, y + h / 2); X.rotate(F.tilt ? F.tilt * 2 : -0.03); X.translate(-x - w / 2, -y - h / 2);
  plate(F, x, y, w, h, { seal: false }); txt(word, x + w / 2 + (F.tab ? 8 : 0), y + h / 2 + size * 0.36, F.font, size, F.id === 'clean' || F.id === 'stone' || F.id === 'scroll' ? (F.accText || F.acc) : F.ink, 'center'); X.restore();
}
