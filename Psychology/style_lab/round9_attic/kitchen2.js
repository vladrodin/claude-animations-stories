// kitchen2.js: round 9b, the kitchen moment (voice 17.92-53.95) redone as a STORY scene (owner, 11 Dec 2026: "Yes, redo kitchen").
// camera-dynamics §0 + §7: 17 shots cut every ~2-3 s from 8 drawn set-ups (top, front, over the shoulder, laptop insert, reverse, low, side table, calendar, close),
// each with parallax layers (lay(f) from attic.js); scene-life: the named thing acts on its word, the room reacts, quiet life underneath; mood light (cool on dread, warm on relief).
// Plan, shot strip and life cues: NOTES.md "## Kitchen 9b".
const KW = { wall2: '#ead6b6', floor: '#cfae84', board: '#b98552', door: '#c9a27a', top: '#f3ead9', tile: '#e4d3b4', front: '#8fae9b', table: '#c79763', sink: '#cfd5dc' };
let KCAM = [960, 540, 1];
camAt = () => KCAM;   // the old kitchen() asks the camera; each front shot sets KCAM

// ---------------- the shot list (start time, set-up) ----------------
const KS = [[17.92, 'top1'], [20.25, 'front'], [21.7, 'ots'], [23.3, 'lap'], [24.85, 'rev'], [26.55, 'low'], [28.3, 'side'], [32.3, 'room'], [35.1, 'ots'],
  [36.75, 'front'], [38.9, 'close'], [41.45, 'front'], [43.3, 'ots'], [46.0, 'cal'], [48.3, 'close'], [50.2, 'top2'], [52.9, 'close']];
const wsum = (T, times, d = 0.3) => times.reduce((a, w) => a + ease((T - w) / d), 0);
const settle = (u, amt = 0.03) => ease(u) + Math.sin(Math.PI * clamp((u - 0.7) / 0.3)) * amt * (u > 0.7 ? 1 : 0);   // arrive, overshoot a little, settle
function soft(px, fn) { X.filter = `blur(${px}px)`; fn(); X.filter = 'none'; }

// ---------------- shared pieces ----------------
function calendar(x, y, s, T, o = {}) {   // wall calendar, top-left (x, y), 180 x 200 at s = 1; pages flip on "days or months away"
  X.save(); X.translate(x, y); X.scale(s, s);
  const fl = o.flips || 0, pg = Math.min(4, Math.floor(fl)), heads = [DSAGE, DUSTY, TERRA, MUST, DSAGE];
  S(5100); ink([[90, -26], [40, 2], [140, 2]], { closed: true, sharp: true, bg: true, w: 4 }); oval(90, -26, 6, 6, { fill: '#8a7a6a', bg: true, w: 3 });   // nail + string
  rect(0, 0, 180, 200, { fill: '#fbf7ee', bg: true, w: 7 }); X.fillStyle = heads[pg]; X.fillRect(4, 4, 172, 40);
  for (const rx of [40, 140]) { S(5101 + rx); oval(rx, 2, 7, 9, { bg: true, w: 4 }); }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { X.fillStyle = 'rgba(91,74,58,0.35)'; X.fillRect(17 + c * 32, 61 + r * 32, 18, 16); }
  if (pg < 1) { X.fillStyle = 'rgba(232,57,47,0.55)'; X.fillRect(17 + 4 * 32, 61 + 32, 18, 16); }   // Friday, the report's day, marked
  if (o.circle > 0.01) { S(5103); ink(arc(17 + 2 * 32 + 9, 61 + 3 * 32 + 8, 24, 19, -1.2, -1.2 + 6.4 * o.circle, 20), { w: 6, col: AMBER, jit: 0.4 }); }
  const u = fl % 1; if (fl > 0 && fl < 4 && u > 0.02) { S(5104 + pg); ink([[4, 44], [176, 44], [176, 44 + 152 * (1 - u)], [4, 44 + 152 * (1 - u) + 24 * u]], { closed: true, sharp: true, fill: '#fbf7ee', bg: true, w: 5 }); }
  X.restore();
}
function heroBack(cx, cy, r, T, o = {}) {   // the hero from behind: back of the head, the curl, sweater back with its rib collar
  const k = r / 114, up = (o.stress || 0) * 16 * k, br = Math.sin(T * 2.1) * 3 * k, ny = cy + 120 * k + br - up;
  S(5200); torso([cx, ny], [cx - 4 * k, ny + 640 * k], 96 * k, 80 * k, SWEATER);
  for (const sd of [-1, 1]) { S(5201 + sd); tube([[cx + sd * 78 * k, ny + 34 * k - up * 0.3], [cx + sd * 112 * k, ny + 200 * k], [cx + sd * 100 * k, ny + 380 * k]], 34 * k, SWEATER); }
  S(5203); ink(arc(cx, ny - 6 * k, 40 * k, 16 * k, 0.15, Math.PI - 0.15, 10), { w: 7 }); ink(arc(cx, ny + 10 * k, 46 * k, 18 * k, 0.2, Math.PI - 0.2, 10), { w: 5 });
  const bx = cx - r * 0.08, by = cy - r * 0.97 + br * 0.6; S(5204);   // the curl, seen from behind (mirrored)
  ink([[bx, by + 6], [bx - r * 0.02, by - r * 0.16], [bx - r * 0.12, by - r * 0.3], [bx - r * 0.26, by - r * 0.27], [bx - r * 0.27, by - r * 0.15], [bx - r * 0.16, by - r * 0.12], [bx - r * 0.14, by - r * 0.2]], { w: Math.max(5, r * 0.07), jit: 0.6 });
  oval(cx, cy + br * 0.6, r, r * 1.02, { fill: SKIN, w: Math.max(6, r * 0.095), wob: 0.008 });
  X.save(); X.beginPath(); X.ellipse(cx, cy + br * 0.6, r * 0.95, r * 0.97, 0, 0, 7); X.clip(); X.globalAlpha = 0.07; X.fillStyle = '#5b4a3a';   // a thin shade crescent at the nape
  X.beginPath(); X.ellipse(cx + r * 0.12, cy + r * 1.05, r * 0.95, r * 0.32, 0.1, 0, 7); X.fill(); X.restore();
  S(5205); X.fillStyle = SWEATER; X.beginPath(); X.ellipse(cx, ny + 8 * k, 50 * k, 20 * k, 0, 0, 7); X.fill(); ink(arc(cx, ny + 8 * k, 50 * k, 20 * k, Math.PI + 0.25, 2 * Math.PI - 0.25, 10), { w: 7 }); ink(arc(cx, ny + 14 * k, 42 * k, 12 * k, Math.PI + 0.35, 2 * Math.PI - 0.35, 8), { w: 4 });   // the rib collar wraps the nape
}
function chairBack(x, y, s, col = '#7a5638') {   // foreground edge: a dining chair back (soft, dark)
  S(5300); for (const dx of [0, 260]) rect(x + dx * s, y, 34 * s, 520 * s, { fill: col, w: 8 });
  ink([[x - 14 * s, y + 10 * s], [x + 310 * s, y + 10 * s], [x + 300 * s, y - 60 * s], [x - 4 * s, y - 60 * s]], { closed: true, fill: col, w: 8 });
  rect(x + 20 * s, y + 90 * s, 250 * s, 30 * s, { fill: col, w: 6 });
}
function hardGlow(T) { return ease((T - 35.5) / 0.5) * (1 - ease((T - 36.9) / 0.6)); }   // "the moment it gets close": every hard thing glows red
function mood(T) {   // + = cooler and dimmer (dread), - = warmer (relief); never more than ~10%
  const K = [[17.9, 0], [22.2, 0], [23.4, 0.08], [25.0, 0.05], [32.3, 0.05], [35.3, 0.05], [36.1, 0.1], [36.8, 0.1], [37.5, -0.06], [38.8, -0.06], [39.8, 0], [43.4, 0], [44.6, 0.07], [47.8, 0.07], [48.8, -0.04], [52.5, -0.06], [53.6, 0]];
  let i = 0; while (i < K.length - 2 && T > K[i + 1][0]) i++;
  const v = lerp(K[i][1], K[i + 1][1], ease((T - K[i][0]) / (K[i + 1][0] - K[i][0])));
  X.setTransform(1, 0, 0, 1, 0, 0); if (Math.abs(v) < 0.003) return;
  X.fillStyle = v > 0 ? `rgba(38,52,82,${v})` : `rgba(255,186,105,${-v})`; X.fillRect(0, 0, 1920, 1080);
}

// ---------------- FRONT: the counter wall (round 7's painting, now with the right end dressed; the table moved to the far wall) ----------------
window.KHOOK = (t, T) => {
  S(5000); X.fillStyle = '#d8c3a0'; X.fillRect(1260, 900, 1700, 30); ink([[1260, 900], [2960, 900]], { bg: true, w: 5 });   // skirting
  X.fillStyle = 'rgba(74,59,46,0.16)'; X.beginPath(); X.ellipse(1525, 932, 150, 12, 0, 0, 7); X.fill();
  rect(1400, 330, 250, 600, { fill: '#e9eef0', bg: true, w: 9 }); ink([[1400, 520], [1650, 520]], { bg: true, w: 7 });   // fridge
  for (const [y0, y1] of [[400, 485], [560, 700]]) { S(5001 + y0); ink([[1622, y0], [1622, y1]], { bg: true, w: 11 }); }
  [[1440, 372, TERRA], [1500, 360, MUST], [1560, 384, DUSTY], [1470, 450, DSAGE]].forEach(([x, y, c], i) => { S(5010 + i); oval(x, y, 12, 12, { fill: c, bg: true, w: 4 }); });
  S(5020); X.save(); X.translate(1470, 620); X.rotate(-0.05); rect(-45, -60, 90, 130, { fill: '#fbf7ee', bg: true, w: 5 }); for (let i = 0; i < 5; i++) ink([[-30, -36 + i * 22], [20 - (i % 2) * 18, -36 + i * 22]], { bg: true, w: 3, jit: 0.5 }); X.restore();   // shopping list
  S(5021); X.save(); X.translate(1570, 600); X.rotate(0.06); rect(-40, -32, 80, 64, { fill: DUSTY, bg: true, w: 5 }); X.fillStyle = '#7db37e'; X.fillRect(-36, 10, 72, 18); X.fillStyle = '#f6c445'; X.beginPath(); X.arc(18, -12, 9, 0, 7); X.fill(); X.restore();   // a photo
  S(5030); rect(1312, 560, 32, 48, { fill: '#f7efe0', bg: true, w: 5 }); ink([[1328, 574], [1328, 594]], { bg: true, w: 4 });   // light switch
  S(5031); rect(1700, 820, 70, 100, { fill: '#a8b2ad', bg: true, w: 7 }); ink([[1694, 820], [1776, 820]], { bg: true, w: 8 }); plant(1850, 930, T);   // bin + floor plant
};
function frontShot(t, T, sh) {
  const u = (T - sh.t0) / (sh.t1 - sh.t0);
  if (sh.i === 4) KCAM = [lerp(880, 860, u), 470, 1.2 * (1 + 0.02 * u)];   // reverse: from behind the laptop, a creep
  else if (sh.i === 9) KCAM = [960, 540, 1.0 + 0.02 * u];   // the kitchen warms; still
  else if (sh.i === 11) KCAM = [960, 540, 1.03];   // the counters gleam one after another (held frame, list)
  else KCAM = [960, 540, 1.0 + 0.025 * u];
  const r = kitchen(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (sh.i === 4) {   // foreground: the back of the laptop lid, soft and dark; its screen light rims the top edge
    soft(5, () => { X.save(); X.translate(1560 - u * 14, 930); X.rotate(-0.06); S(5400);
      ink([[-420, -230], [420, -230], [440, 320], [-440, 320]], { closed: true, sharp: true, fill: '#2e333b', w: 10 });
      X.fillStyle = 'rgba(255,240,230,0.35)'; X.fillRect(-410, -238, 820, 10); S(5401); oval(-200, -60, 46, 46, { fill: '#7db37e', w: 6 }); oval(140, 40, 60, 30, { fill: MUST, w: 6 }); X.restore(); });
  }
  if (sh.i === 1 || sh.i === 9) soft(4, () => { X.save(); X.translate(-u * 14, 0); chairBack(1520, 760, 1.7, '#5e4330'); X.restore(); });   // the dining chair in the foreground
  return r;
}

// ---------------- the FAR WALL (room side): table + laptop, side table (exam, phone), calendar, door, gym bag ----------------
function roomPlate(T, o) {
  const glow = hardGlow(T), pulse = (t0) => (T > t0 && T < t0 + 0.6) ? Math.sin(Math.PI * (T - t0) / 0.6) : 0;
  lay(0.85);   // wall layer
  X.fillStyle = KW.wall2; X.fillRect(-500, -400, 3600, 1300);
  lampPool(1150, 200, 900, 0.18 * (1 - 0.6 * glow));
  S(5500); ink([[-500, 40], [3100, 40]], { bg: true, w: 6 });   // picture rail
  windowView(560, 170, 300, 320, T); S(5501); rect(550, 160, 320, 340, { bg: true, w: 11 }); ink([[710, 162], [710, 498]], { bg: true, w: 7 }); rect(530, 498, 360, 20, { fill: '#f7efe0', bg: true, w: 8 });
  curtain(480, 130, 70, 400, T, 3); S(5502); ink([[460, 128], [900, 128]], { bg: true, w: 8 });
  calendar(210, 230, 1.0, T, { flips: 0 });
  S(5503); rect(1720, 170, 300, 730, { fill: KW.door, bg: true, w: 10 }); rect(1755, 210, 230, 260, { bg: true, w: 6 }); rect(1755, 510, 230, 340, { bg: true, w: 6 }); oval(1985, 540, 13, 13, { fill: MUST, bg: true, w: 5 });
  X.fillStyle = 'rgba(255,214,140,0.5)'; X.fillRect(1726, 893, 288, 6);   // light under the door
  S(5504); ink([[2080, 280], [2260, 280]], { bg: true, w: 9 });
  const sw = Math.sin(T * 0.8) * 8 + Math.sin(T * 0.31) * 5;   // coat + scarf sway in the draft from the door
  S(5505); ink([[2110, 280], [2096, 320], [2090 + sw * 0.4, 560], [2150 + sw * 0.6, 600], [2170, 320]], { closed: true, fill: TERRA, bg: true, w: 7 });
  S(5506); ink([[2215, 280], [2228, 360], [2220 + sw, 470], [2250 + sw, 470], [2244, 350]], { closed: true, fill: MUST, bg: true, w: 6 });
  S(5507); X.fillStyle = '#d8c3a0'; X.fillRect(-500, 870, 3600, 30); ink([[-500, 870], [3100, 870]], { bg: true, w: 5 });
  rect(2380, 520, 32, 48, { fill: '#f7efe0', bg: true, w: 5 }); rect(1300, 820, 44, 30, { fill: '#f7efe0', bg: true, w: 4 });   // switch, socket
  lay(1.0);   // floor + furniture
  X.fillStyle = KW.floor; X.fillRect(-500, 900, 3600, 600); S(5510); ink([[-500, 900], [3100, 900]], { bg: true, w: 7 });
  for (const [y, off] of [[950, 0], [1020, 160], [1110, 60], [1230, 220]]) { S(5511 + y); ink([[-500, y], [3100, y]], { bg: true, w: 3, jit: 0.4 }); for (let x = -400 + off; x < 3100; x += 520) ink([[x, y], [x, y + 50 + (y - 900) * 0.2]], { bg: true, w: 3, jit: 0.4 }); }
  S(5512); oval(1870, 925, 170, 22, { fill: '#a8b8a0', bg: true, w: 6 });   // door mat
  X.save(); X.translate(0, -120); pendant(1150, 420, T); X.restore();
  dust(1150, 520, 260, 200, T, 14, 1 - glow, 41);
  // side table: exam books + phone on its stand
  S(5520); rect(130, 720, 360, 22, { fill: KW.table, bg: true, w: 9 }); ink([[155, 742], [155, 900]], { bg: true, w: 9 }); ink([[465, 742], [465, 900]], { bg: true, w: 9 });
  redGlow(260, 650, 170, glow); redGlow(420, 640, 140, glow);
  const eb = 8 * pulse(32.5); S(5521); rect(180, 680 - eb, 160, 40, { fill: '#7d9cc0', w: 8 }); rect(188, 642 - eb, 148, 38, { fill: '#e6b655', w: 8 }); rect(176, 602 - eb, 168, 40, { fill: '#f7f2e6', w: 8 });
  const pb = 8 * pulse(32.68); S(5522); ink([[385, 720], [455, 720], [440, 700], [400, 700]], { closed: true, sharp: true, fill: '#5b4a3a', w: 6 }); rect(375, 560 - pb, 90, 150, { fill: '#2b2f38', w: 8 });
  X.fillStyle = hexMix('#3b4048', '#f4f6f9', Math.max(pulse(32.68), glow, o.phoneOn || 0)); X.fillRect(384, 570 - pb, 72, 128);
  // the table with the laptop (the report)
  S(5530); rect(840, 740, 620, 26, { fill: KW.table, bg: true, w: 10 }); ink([[875, 766], [875, 900]], { bg: true, w: 10 }); ink([[1425, 766], [1425, 900]], { bg: true, w: 10 });
  X.fillStyle = 'rgba(74,59,46,0.14)'; X.beginPath(); X.ellipse(1150, 905, 330, 12, 0, 0, 7); X.fill();
  const lb = 8 * pulse(32.44), dread = o.dread ?? 0.5;
  laptop(1150, 740 - lb, 300, T, { glow: Math.max(0.3 + 0.5 * dread, 0.9 * glow), cursorK: 1 });
  S(5531); rect(1360, 690, 44, 50, { fill: MUST, bg: true, w: 6 }); ink(arc(1408, 715, 12, 11, -1.5, 1.5, 8), { bg: true, w: 6 }); steam(1382, 684, T);   // his mug
  S(5532); X.save(); X.translate(930, 730); X.rotate(-0.08); rect(-50, -8, 100, 12, { fill: '#fbf7ee', bg: true, w: 5 }); X.restore();   // notebook
  // gym bag by the door
  const gb = 10 * pulse(32.88), bx = 2150; redGlow(bx, 840, 180, glow);
  S(5540); ink(arc(bx, 830 - gb, 66, 54, Math.PI * 1.05, Math.PI * 1.95, 10), { w: 16 }); ink(arc(bx, 830 - gb, 66, 54, Math.PI * 1.05, Math.PI * 1.95, 10), { w: 7, col: '#3d4f6e', jit: 0 });
  ink([[bx - 88, 835 - gb], [bx + 88, 835 - gb], [bx + 98, 920], [bx - 98, 920]], { closed: true, fill: '#4a6a8f', w: 9 }); ink([[bx - 76, 865 - gb * 0.5], [bx + 76, 865 - gb * 0.5]], { w: 5, jit: 0.4 });
  S(5541); for (const dx of [-170, -120]) ink([[bx + dx - 26, 918], [bx + dx + 24, 918], [bx + dx + 22, 900], [bx + dx - 18, 896]], { closed: true, fill: '#e9eef0', bg: true, w: 5 });   // trainers
  plant(1620, 900, T);
  if (o.hero) { lay(1.3); heroBack(650, 600, 220, T, { stress: o.stress || 0 }); }
  if (o.chair) { lay(1.45); soft(5, () => chairBack(560, 820, 1.4, '#5e4330')); }
}
function otsShot(t, T, sh) {   // over his shoulder toward the laptop
  const u = (T - sh.t0) / (sh.t1 - sh.t0);
  if (sh.i === 2) LAY = { cx: 1150, cy: 560, z: lerp(1.0, 1.06, ease(u)), sx: 0, sy: 0 };   // creeping dread toward the blank page
  else if (sh.i === 8) LAY = { cx: lerp(1150, 1120, ease(u)), cy: 560, z: lerp(1.02, 1.1, ease(u)), sx: 0, sy: 0 };   // it gets close: the push continues, his shoulders rise
  else LAY = { cx: 1150, cy: 560, z: 1.03 + 0.02 * u, sx: 0, sy: 0 };   // callback: the same home angle
  roomPlate(T, { hero: 1, dread: sh.i === 2 ? ease((T - 22.3) / 0.4) : 0.6, stress: sh.i === 8 ? ease((T - 35.5) / 0.5) : 0 });
}
function roomShot(t, T, sh) {   // the far wall, wide: all four hard things; "but the pattern doesn't" = one decisive pull back
  const u = ease((T - 33.75) / 1.1);
  LAY = { cx: 1200, cy: lerp(580, 560, u), z: lerp(0.92, 0.8, settle(clamp((T - 33.75) / 1.1), 0.02)), sx: 0, sy: 0 };
  roomPlate(T, { chair: 1, dread: 0.6 });
}

// ---------------- LAPTOP insert: the blank page and the cursor ----------------
function lapShot(t, T, sh) {
  const u = (T - sh.t0) / (sh.t1 - sh.t0);
  LAY = { cx: lerp(960, 900, ease(u)), cy: lerp(540, 520, ease(u)), z: 1 + 0.05 * ease(u), sx: 0, sy: 0 };
  lay(0.6); X.fillStyle = KW.wall2; X.fillRect(-300, -300, 2600, 1700);
  soft(6, () => { windowView(1500, 60, 300, 300, T); S(5600); rect(1490, 50, 320, 320, { bg: true, w: 11 }); lampPool(300, 150, 500, 0.3); calendar(150, 160, 1.3, T, {}); });
  lay(1.0); X.fillStyle = KW.table; X.fillRect(-300, 1000, 2600, 400); S(5601); ink([[-300, 1000], [2300, 1000]], { bg: true, w: 7 });
  for (const [x, y] of [[1430, 1030], [1460, 1046], [1520, 1028], [600, 1052]]) { X.fillStyle = '#9b7046'; X.fillRect(x, y, 6, 4); }   // crumbs
  const k = 1 + 0.7 * ease((T - 23.45) / 0.2) * (1 - ease((T - 24.4) / 0.3));
  laptop(960, 1040, 1140, T, { glow: 0.55 + 0.25 * ease((T - 23.5) / 0.4), cursorK: k });
  lay(1.35); soft(5, () => { S(5602); rect(1640, 820, 210, 260, { fill: MUST, w: 9 }); ink(arc(1860, 930, 50, 52, -1.5, 1.5, 10), { w: 9 }); steam(1745, 800, T); });   // his mug, foreground
}

// ---------------- LOW: from the floor by the front door, the gym bag towering ----------------
function lowShot(t, T, sh) {
  const u = (T - sh.t0) / (sh.t1 - sh.t0), slump = ease((T - 26.94) / 0.2) * (1 - 0.6 * ease((T - 27.2) / 0.4));
  LAY = { cx: 960, cy: lerp(540, 556, ease(u)), z: 1 + 0.03 * ease(u), sx: 0, sy: 0 };
  lay(0.8); X.fillStyle = KW.wall2; X.fillRect(-300, -400, 2600, 1220);
  S(5700); rect(380, -300, 500, 1090, { fill: KW.door, bg: true, w: 12 }); rect(430, -240, 400, 420, { bg: true, w: 7 }); rect(430, 240, 400, 500, { bg: true, w: 7 }); oval(815, 420, 20, 20, { fill: MUST, bg: true, w: 6 });
  X.fillStyle = 'rgba(255,214,140,0.7)'; X.fillRect(390, 784, 480, 8);   // light under the door
  S(5701); X.fillStyle = '#d8c3a0'; X.fillRect(-300, 750, 2600, 44); ink([[-300, 750], [2300, 750]], { bg: true, w: 6 });
  rect(1500, 600, 48, 34, { fill: '#f7efe0', bg: true, w: 4 });   // socket
  plant(1800, 790, T);
  lay(1.0); X.fillStyle = KW.floor; X.fillRect(-300, 790, 2600, 600); S(5702); ink([[-300, 792], [2300, 792]], { bg: true, w: 7 });
  for (let i = -8; i <= 8; i++) { S(5703 + i); ink([[960 + i * 70, 792], [960 + i * 420, 1400]], { bg: true, w: 3, jit: 0.4 }); }   // boards run toward us
  S(5710); ink([[330, 800], [930, 800], [1010, 890], [250, 890]], { closed: true, sharp: true, fill: '#a8b8a0', bg: true, w: 6 });   // mat
  const dbx = 120 + ((T * 18) % 60); S(5711); oval(dbx, 800, 16, 9, { fill: '#cbbfae', bg: true, w: 3 });   // a dust bunny drifts in the draft
  for (const [x, f] of [[150, 1], [290, -1]]) { S(5712 + x); ink([[x - 60, 860], [x + 60, 860], [x + 56 * f > 0 ? x + 56 : x + 56, 822], [x - 30, 814]], { closed: true, fill: '#e9eef0', w: 7 }); ink([[x - 60, 860], [x + 60, 860]], { w: 9 }); }   // his trainers
  lay(1.25);   // the gym bag, big in front
  const bx = 1220, by = 1130, sq = 1 - 0.06 * slump, h = 470 * sq, w = 860 * (1 + 0.03 * slump);
  X.fillStyle = 'rgba(74,59,46,0.18)'; X.beginPath(); X.ellipse(bx, by - 8, w * 0.58, 28, 0, 0, 7); X.fill();
  S(5720); ink(arc(bx, by - h + 10, 230, 200, Math.PI * 1.08, Math.PI * 1.92, 14), { w: 30 }); ink(arc(bx, by - h + 10, 230, 200, Math.PI * 1.08, Math.PI * 1.92, 14), { w: 15, col: '#3d4f6e', jit: 0 });
  ink([[bx - w / 2 + 30, by - h], [bx + w / 2 - 30, by - h], [bx + w / 2, by], [bx - w / 2, by]], { closed: true, fill: '#4a6a8f', w: 12 });
  ink([[bx - w / 2 + 50, by - h + 70], [bx + w / 2 - 50, by - h + 70]], { w: 7, jit: 0.4 }); oval(bx + w / 2 - 90, by - h + 70, 16, 22, { fill: '#c9ced5', w: 6 });   // zip + pull
  rect(bx - 260, by - h + 150, 220, 160, { fill: '#3d5a7c', w: 8 });   // side pocket
  S(5721); ink([[bx + 120, by - h + 4], [bx + 160, by - h - 50], [bx + 260, by - h - 40], [bx + 250, by - h + 6]], { closed: true, fill: '#e9eef0', w: 8 });   // a towel pokes out
  tag(bx + 140, by - h + 230, 220, 92, '#ffffff', ['GYM'], 64, pop(T, 26.94), { s: 5722, rot: 0.05 });
  lay(1.5); const sw = Math.sin(T * 0.8) * 10 + Math.sin(T * 0.31) * 6;   // the scarf on the hook above, swaying into frame
  soft(3, () => { S(5730); ink([[1690, -60], [1760, -60], [1772 + sw, 260], [1704 + sw, 280]], { closed: true, fill: TERRA, w: 9 }); for (const fx of [1712, 1736, 1758]) ink([[fx + sw, 276], [fx + sw * 1.1, 310]], { w: 5 }); });
}

// ---------------- SIDE TABLE close: the exam books, then the phone buzzes (we pan to it) ----------------
function sideShot(t, T, sh) {
  const pu = clamp((T - 30.05) / 0.85);
  LAY = { cx: lerp(720, 1460, settle(pu, 0.03)), cy: 540, z: 1.0 + 0.02 * (T - sh.t0) / 4, sx: 0, sy: 0 };
  lay(0.7); X.fillStyle = KW.wall2; X.fillRect(-500, -300, 3400, 1300);
  soft(2, () => { S(5800); rect(200, 90, 420, 300, { fill: '#c9a27a', bg: true, w: 9 });   // cork board: the exam timetable, notes
    [[260, 130, '#fbf7ee', 140, 110], [430, 150, '#ffe066', 100, 90], [300, 270, '#dfe8e4', 160, 90], [500, 260, '#fbf7ee', 90, 100]].forEach(([x, y, c, w, h], i) => { S(5801 + i); rect(x, y, w, h, { fill: c, bg: true, w: 4 }); oval(x + w / 2, y + 6, 6, 6, { fill: RED, bg: true, w: 2 }); for (let l = 0; l < 3; l++) ink([[x + 14, y + 30 + l * 20], [x + w - 20, y + 30 + l * 20]], { bg: true, w: 2, jit: 0.4 }); });
    calendar(1700, 80, 1.6, T, {}); lampPool(1200, 200, 700, 0.2); });
  lay(1.0); X.fillStyle = KW.table; X.fillRect(-500, 640, 3400, 330); X.fillStyle = '#a97e52'; X.fillRect(-500, 970, 3400, 200);
  S(5810); ink([[-500, 640], [2900, 640]], { bg: true, w: 7 }); ink([[-500, 970], [2900, 970]], { bg: true, w: 9 }); for (const y of [700, 780, 880]) ink([[-500, y], [2900, y + 6]], { bg: true, w: 2, jit: 0.6 });
  // the exam books: hop on "exam"; the loose page lifts in the draft on "you need to study"
  const ey = -18 * Math.sin(Math.PI * clamp((T - 28.46) / 0.35)), lift = Math.sin(Math.PI * clamp((T - 28.85) / 0.9)) * 0.22;
  X.fillStyle = 'rgba(74,59,46,0.18)'; X.beginPath(); X.ellipse(640, 790, 300, 20, 0, 0, 7); X.fill();
  S(5820); rect(380, 690 + ey, 520, 100, { fill: '#7d9cc0', w: 10 }); rect(410, 600 + ey, 470, 92, { fill: '#e6b655', w: 10 }); rect(360, 500 + ey, 540, 102, { fill: '#f7f2e6', w: 10 });
  for (const [y, c] of [[740, '#5f80a6'], [646, '#c99a3a'], [552, '#d9d2c2']]) { X.fillStyle = c; X.fillRect(400, y + ey, 460, 8); }
  S(5821); X.save(); X.translate(960, 770); X.rotate(-0.1 - lift); rect(0, -150, 230, 150, { fill: '#fbf7ee', bg: true, w: 6 }); for (let l = 0; l < 4; l++) ink([[20, -120 + l * 30], [190 - (l % 2) * 40, -120 + l * 30]], { bg: true, w: 3, jit: 0.4 }); X.restore();
  S(5822); X.save(); X.translate(1060, 880); X.rotate(0.3); rect(-90, -14, 180, 28, { fill: '#f6e04a', w: 7 }); rect(80, -12, 30, 24, { fill: '#3a3f3d', w: 5 }); X.restore();   // highlighter
  tag(630, 551 + ey, 300, 90, '#ffffff', ['EXAM'], 64, pop(T, 28.46), { s: 5823 });
  // the phone on its stand: buzzes on "email", lights, the badge counts the week
  const on = ease((T - 30.1) / 0.25), buzz = ((T > 30.1 && T < 30.8) || (T > 31.05 && T < 31.5)) ? Math.sin(T * 95) * 7 : 0, px = 1520 + buzz;
  X.fillStyle = 'rgba(74,59,46,0.18)'; X.beginPath(); X.ellipse(1520, 800, 160, 16, 0, 0, 7); X.fill();
  S(5830); ink([[1420, 800], [1620, 800], [1580, 750], [1460, 750]], { closed: true, sharp: true, fill: '#5b4a3a', w: 8 });
  rect(px - 130, 330, 260, 440, { fill: '#2b2f38', w: 11 }); X.fillStyle = hexMix('#3b4048', '#f4f6f9', on); X.fillRect(px - 112, 352, 224, 396);
  if (on > 0.05) { X.globalAlpha = on; S(5831); ink([[px - 70, 480], [px + 70, 480], [px + 70, 580], [px - 70, 580]], { closed: true, sharp: true, w: 9, jit: 0.3 }); ink([[px - 70, 480], [px, 535], [px + 70, 480]], { w: 9, jit: 0.3, closed: false });
    oval(px + 70, 476, 26, 26, { fill: RED, w: 6 }); word('3', px + 70, 478, 30, '#fff', { pop: true }); X.globalAlpha = 1; }
  if (buzz) { X.globalAlpha = 0.8; for (const sd of [-1, 1]) for (const q of [0, 1]) { S(5832 + q); ink(arc(px + sd * (165 + q * 26), 550, 20, 60 + q * 20, sd > 0 ? -0.9 : Math.PI - 0.9, sd > 0 ? 0.9 : Math.PI + 0.9, 8), { w: 7 }); } X.globalAlpha = 1; }
  tag(1520, 1010, 250, 84, '#ffffff', ['EMAIL'], 56, pop(T, 30.28), { s: 5833, rot: -0.03 });
  lay(1.4); soft(5, () => { S(5840); rect(-40, 760, 200, 320, { fill: DUSTY, w: 9 }); for (const [dx, c] of [[10, RED], [60, '#1fa463'], [110, '#2b2f38']]) { ink([[dx - 10 + 30, 760], [dx + 30, 600]], { w: 14, col: c }); } });   // pencil cup, foreground
}

// ---------------- CALENDAR insert: "a payoff days or months away" ----------------
function calShot(t, T, sh) {
  const u = (T - sh.t0) / (sh.t1 - sh.t0), fl = wsum(T, [46.6, 46.98, 47.26, 47.52], 0.28);
  LAY = { cx: 960, cy: 540, z: 1 + 0.04 * ease(u), sx: 0, sy: 0 };
  lay(0.85); X.fillStyle = KW.wall2; X.fillRect(-300, -300, 2600, 1700); lampPool(700, 300, 900, 0.18);
  S(5900); ink([[-300, 70], [2300, 70]], { bg: true, w: 6 });
  X.globalAlpha = 0.05; X.fillStyle = '#8a6a4a'; for (let x = -300; x < 2300; x += 64) X.fillRect(x, 70, 22, 1400); X.globalAlpha = 1;   // faint wallpaper stripe
  S(5903); rect(1440, 760, 48, 72, { fill: '#f7efe0', bg: true, w: 5 }); ink([[1464, 780], [1464, 812]], { bg: true, w: 4 });   // light switch
  S(5904); X.save(); X.translate(330, 520); X.rotate(-0.08); rect(-80, -70, 160, 140, { fill: '#ffe066', bg: true, w: 5 }); ink([[-50, -30], [50, -30]], { bg: true, w: 3, jit: 0.5 }); ink([[-50, 0], [30, 0]], { bg: true, w: 3, jit: 0.5 }); ink([[-50, 30], [44, 30]], { bg: true, w: 3, jit: 0.5 }); X.restore();   // a sticky note: his list
  S(5905); ink([[540, 200], [470, 420], [460, 600]], { bg: true, w: 3 }); X.save(); X.translate(460, 640); X.rotate(0.15); rect(-10, -40, 20, 90, { fill: TERRA, bg: true, w: 4 }); X.restore();   // the pen on its string
  lay(1.0); calendar(560, 190, 3.3, T, { flips: fl, circle: ease((T - 47.75) / 0.45) });
  { const pg = Math.min(4, Math.floor(fl)); word(['NOVEMBER', 'DECEMBER', 'JANUARY', 'FEBRUARY', 'MARCH'][pg], 560 + 297, 190 + 24 * 3.3 + 4, 64, '#ffffff', { pop: true }); }
  const jump = 900 * ease((T - 47.3) / 0.25) + 60 * ease((T - 46.62) / 0.2);   // the clock's hands jerk forward on "months away"
  clock(1520, 380, 170, T + jump);
  X.save(); X.globalAlpha = 1 - 0.3 * ease((T - 47.3) / 0.3); S(5901); X.restore();
  tag(1190, 840, 380, 170, AMBER, ['MONTHS', 'AWAY'], 62, pop(T, 47.26), { s: 5902, rot: -0.04 });
}

// ---------------- CLOSE: him behind the counter, the window soft behind ----------------
function closeShot(t, T, sh) {
  const u = (T - sh.t0) / (sh.t1 - sh.t0);
  if (sh.i === 16) { const p = ease(u), z = lerp(1.0, 152 / 128, p); LAY = { cx: 960, cy: lerp(540, 478 + 24 / z, p), z, sx: 0, sy: 0 }; }   // into the head: his head becomes the attic's round window
  else LAY = { cx: 960, cy: 540, z: 1 + 0.025 * u, sx: 0, sy: 0 };
  lay(0.6); X.fillStyle = P.wall; X.fillRect(-400, -300, 2700, 1700);
  soft(2.5, () => { lampPool(420, 260, 700, 0.25); X.fillStyle = P.splash; X.fillRect(-400, 640, 2700, 300); S(5950); for (let x = -380; x < 2300; x += 90) ink([[x, 642], [x, 900]], { bg: true, w: 3, jit: 0.4 }); ink([[-400, 760], [2300, 760]], { bg: true, w: 3, jit: 0.4 });
    windowView(140, 120, 520, 400, T); S(5951); rect(130, 110, 540, 420, { bg: true, w: 13 }); ink([[400, 112], [400, 528]], { bg: true, w: 8 }); ink([[132, 320], [668, 320]], { bg: true, w: 8 });
    S(5952); rect(100, 528, 600, 24, { fill: P.fillLight, bg: true, w: 9 }); fairyLights(140, 660, 132, 34, T); S(5953); ink([[40, 92], [760, 92]], { bg: true, w: 9 }); curtain(60, 92, 90, 470, T, -1); curtain(650, 92, 80, 470, T, 1);
    cat(380, 512, T); shelf(1330, 470, T); clock(1700, 230, 66, T); kidDrawing(1250, 300); });
  lay(1.0); hero(960, 478, 128, faceSeq(t), T, {});
  lay(1.15);   // the counter edge in front of him: the dish rack corner, the cloth
  X.fillStyle = P.counterTop; X.fillRect(-400, 905, 2700, 40); X.fillStyle = P.counterFront; X.fillRect(-400, 945, 2700, 400);
  S(5960); ink([[-400, 905], [2300, 905]], { w: 10 }); ink([[-400, 945], [2300, 945]], { w: 9 });
  S(5961); rect(1300, 880, 420, 30, { fill: P.fillLight, bg: true, w: 8 }); for (let i = 0; i < 4; i++) { S(5962 + i); oval(1350 + i * 60, 820, 20, 70, { fill: '#ffffff', bg: true, w: 7, wob: 0.02 }); }
  S(5970); ink([[300, 900], [480, 896], [490, 920], [296, 924]], { closed: true, sharp: true, fill: '#6fa8dc', w: 8 });
  if (T > 48.6 && T < 50.2) { const k = back((T - 48.7) / 0.3) * (1 - ease((T - 49.8) / 0.4)); if (k > 0.02) { sparkle(1420, 790, 26 * k); sparkle(1560, 800, 18 * k); } }   // he looks at the clean dishes
}

// ---------------- TOP: the counter from above (high angle): the last wipe, "spotless"; later one wipe, one clean plate, done ----------------
function topShot(t, T, sh) {
  const second = sh.i === 15, u = (T - sh.t0) / (sh.t1 - sh.t0);
  if (!second) { const p = settle(clamp((T - 17.92) / 1.45), 0.025); LAY = { cx: lerp(900, 960, p), cy: lerp(680, 540, p), z: lerp(1.3, 1.0, p), sx: 0, sy: 0 }; }   // reveal: from the cloth back to the whole counter
  else LAY = { cx: lerp(960, 1080, ease(u)), cy: 540, z: 1.0 + 0.05 * ease(u), sx: 0, sy: 0 };
  lay(0.9); X.fillStyle = KW.tile; X.fillRect(-300, -300, 2600, 470); S(6000); for (let x = -280; x < 2300; x += 110) ink([[x, -300], [x, 170]], { bg: true, w: 3, jit: 0.4 }); for (const y of [-60, 60]) ink([[-300, y], [2300, y]], { bg: true, w: 3, jit: 0.4 });
  lay(1.0); X.fillStyle = KW.top; X.fillRect(-300, 170, 2600, 1300); S(6001); ink([[-300, 170], [2300, 170]], { bg: true, w: 8 });
  for (const [x, y] of [[640, 860], [1500, 900], [300, 1000], [1900, 820]]) { X.fillStyle = 'rgba(160,140,110,0.18)'; X.fillRect(x, y, 90, 3); }   // worktop grain
  S(6002); ink([[140, 230], [800, 230], [800, 760], [140, 760]], { closed: true, fill: KW.sink, bg: true, w: 9 }); ink([[180, 270], [760, 270], [760, 720], [180, 720]], { closed: true, fill: '#b9c1ca', bg: true, w: 6 }); oval(470, 540, 34, 24, { fill: '#8d96a1', bg: true, w: 5 });
  const dripOn = !second || T < 52.34; S(6003); tube([[470, 150], [470, 230], [470, 300]], 34, '#c9ced5'); if (dripOn) drip(470, 316, 520, T, 1.4);
  for (const [x, y] of [[300, 400], [620, 630], [560, 360]]) { X.fillStyle = 'rgba(143,208,245,0.6)'; X.beginPath(); X.ellipse(x, y, 10, 7, 0, 0, 7); X.fill(); }   // drops in the basin
  S(6004); rect(860, 210, 70, 130, { fill: '#7db37e', bg: true, w: 6 }); rect(880, 180, 30, 32, { fill: '#e9eef0', bg: true, w: 5 }); rect(950, 300, 110, 60, { fill: '#f6e04a', bg: true, w: 5 }); X.fillStyle = '#5fa067'; X.fillRect(950, 300, 110, 20);   // soap, sponge
  S(6005); rect(1150, 230, 680, 420, { fill: '#e9eef0', bg: true, w: 8 }); for (let i = 0; i < 9; i++) ink([[1190 + i * 75, 250], [1190 + i * 75, 630]], { bg: true, w: 3, jit: 0.3 });   // dish rack
  const placed = second ? ease((T - 51.1) / 0.48) : 0, nPl = 6;
  for (let i = 0; i < nPl; i++) { S(6006 + i); oval(1230 + i * 80, 440, 28, 170, { fill: '#ffffff', bg: true, w: 7, wob: 0.02 }); }
  if (second) {   // one clean plate goes into the last slot
    const px = lerp(1350, 1710, placed), py = lerp(980, 440, placed) - Math.sin(Math.PI * placed) * 60;
    const prx = lerp(170, 28, placed), pry = lerp(150, 170, placed);
    if (placed < 1) { S(6020); tube([[px + 300, 1250], [px + 200, py + 190], [px + prx * 0.72 + 10, py + pry * 0.66 + 14]], 76, SWEATER); }
    S(6021); oval(px, py, prx, pry, { fill: '#ffffff', w: 9, wob: 0.02 }); if (placed < 0.8) { X.globalAlpha = 1 - placed / 0.8; ink(arc(px, py, prx * 0.62, pry * 0.62, 0, 6.4, 24), { w: 4, col: '#c9ced5', jit: 0 }); X.globalAlpha = 1; }   // the plate, its well
    if (placed < 1) hand(px + prx * 0.72, py + pry * 0.66, 40);   // his fingers on the rim
    const pk = (T > 51.58 && T < 52.6) ? back((T - 51.58) / 0.25) * (1 - ease((T - 52.2) / 0.4)) : 0; if (pk > 0.02) { sparkle(1710, 330, 40 * pk); sparkle(1760, 520, 26 * pk); }
    tag(1490, 190, 250, 88, GREEN, ['NOW'], 60, pop(T, 50.28), { s: 6022, col: '#ffffff', dx: -36 }); if (pop(T, 50.28) > 0.5) tick(1580, 190, 50, 1, '#ffffff', 9);
    const dn = ease((T - 52.34) / 0.35); if (dn > 0.01) tick(960, 600, 230, dn, GREEN, 22);
  }
  // the cloth + his hand + sleeve (from the bottom of the frame)
  let wx, wy, ang;
  if (!second) { const ph = T < 19.3 ? (T - 17.92) * 5.2 : (19.3 - 17.92) * 5.2 + (1 - Math.exp(-(T - 19.3) * 3)) * 1.7; wx = 960 + Math.cos(ph) * 150; wy = 760 + Math.sin(ph) * 50; ang = Math.sin(ph) * 0.15; }
  else { const w1 = ease((T - 50.28) / 0.6); wx = lerp(560, 1000, w1) - (placed > 0 ? 0 : 0); wy = 850 - Math.sin(Math.PI * w1) * 40; ang = 0.1 - w1 * 0.2; }
  const gl = second ? ease((T - 50.4) / 0.4) : ease((T - 19.25) / 0.3);   // the wiped streak gleams
  X.fillStyle = `rgba(255,255,255,${0.55 * gl})`; X.beginPath(); X.ellipse(second ? 780 : 960, second ? 840 : 760, second ? 260 : 190, 40, 0, 0, 7); X.fill();
  if (!second) { const cr = 1 - ease((T - 18.4) / 0.9); for (let i = 0; i < 12; i++) { if (hash(i + 3) > cr) continue; X.fillStyle = '#9b7046'; X.fillRect(860 + hash(i) * 260, 700 + hash(i + 9) * 140, 7, 5); } }   // crumbs swept away
  S(6030); X.save(); X.translate(wx, wy); X.rotate(ang); ink([[-110, -40], [100, -50], [116, 40], [-96, 50]], { closed: true, sharp: true, fill: '#6fa8dc', w: 10 }); for (const dx of [-60, 0, 60]) ink([[dx, -40], [dx + 4, 40]], { w: 3, col: '#4f86b8', jit: 0.4 }); X.restore();
  S(6031); tube([[wx + 330, 1300], [wx + 170, wy + 170], [wx + 30, wy + 10]], 80, SWEATER); hand(wx + 10, wy - 4, 42);
  const sp = second ? 0 : (T > 19.42 && T < 20.3) ? back((T - 19.42) / 0.3) * (1 - ease((T - 19.9) / 0.35)) : 0;
  if (sp > 0.02) [[960, 720, 46], [620, 900, 30], [1300, 860, 34], [1500, 420, 28], [700, 280, 24]].forEach(([x, y, s]) => sparkle(x, y, s * sp));
  lay(1.3); soft(4, () => { X.fillStyle = P.counterFront; X.fillRect(-400, 1040, 2800, 300); S(6040); ink([[-400, 1040], [2400, 1040]], { w: 9 });
    S(6041); X.save(); X.translate(150, 1000); X.rotate(0.04); rect(0, 0, 230, 260, { fill: '#f7efe0', w: 8 }); X.fillStyle = TERRA; X.fillRect(8, 60, 214, 22); X.fillRect(8, 120, 214, 22); X.restore(); });   // tea towel over the edge
}

// ---------------- the director ----------------
const KFN = { top1: topShot, top2: topShot, front: frontShot, ots: otsShot, lap: lapShot, rev: frontShot, low: lowShot, side: sideShot, room: roomShot, cal: calShot, close: closeShot };
window.kshots = (t, T) => {
  let i = 0; while (i < KS.length - 1 && T >= KS[i + 1][0]) i++;
  const sh = { i, name: KS[i][1], t0: KS[i][0], t1: i < KS.length - 1 ? KS[i + 1][0] : 53.95 };
  const isFront = sh.name === 'front' || sh.name === 'rev';
  if (!isFront) { paper(); X.setTransform(1, 0, 0, 1, 0, 0); }
  KFN[sh.name](t, T, sh);
  mood(T); if (!isFront) vignette();
  return { shot: `${i + 1}:${sh.name}` };
};
