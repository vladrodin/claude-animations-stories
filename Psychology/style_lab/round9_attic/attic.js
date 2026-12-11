// ================= ROUND 9: the head room as "the attic of his mind" (owner, 11 Dec 2026: "Attic of his mind") =================
// Voice 53.95-58.42: "...ran a calculation, and the answer came back: anything but this."  Plan, camera roles and life cues: NOTES.md.
// Three drawn set-ups (camera-dynamics 7.1), each split into parallax layers (7.2):
//   A 53.95-55.32 wide attic: match cut from his round head to the round window, then a reveal pull back (settles 55.15)
//   C 55.32-56.16 insert: the adding machine answers (crank, tape, last line red)
//   B 56.16-58.42 low close on the cost side + his face: the slam (56.56), ANYTHING / BUT THIS on the slate, then still (creeping dread)
const AW = { wall: '#ecd8b4', plank: '#e2c9a0', roof: '#d0a676', rafter: '#ad7a4d', floor: '#cfae84', dark: '#5b4a3a', brass: '#dcae4e', brassD: '#a97b2e', brassL: '#f2d58a', slate: '#3a3f3d', slateF: '#9a6b43' };
let LAY = { cx: 960, cy: 540, z: 1, sx: 0, sy: 0 };
function lay(f) { const c = LAY, zl = 1 + (c.z - 1) * f, lx = 960 + (c.cx - 960) * f, ly = 540 + (c.cy - 540) * f; X.setTransform(zl, 0, 0, zl, 960 - lx * zl + c.sx * f, 540 - ly * zl + c.sy * f); }
function poly(pts, fill, o = {}) { ink(pts, { closed: true, sharp: true, fill, bg: true, w: o.w ?? 6, jit: o.jit ?? 0.6, col: o.col }); }
function sword(t, x, y, size, fill, o = {}) {   // bold caps lettering in the world: Poppins Black, dark stroke, never closes up
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.font = `${size}px PopB`; X.textAlign = 'center'; X.textBaseline = 'middle';
  X.lineJoin = 'round'; X.lineWidth = size * (o.sw ?? 0.2); X.strokeStyle = o.stroke || '#1a1512'; X.strokeText(t, 0, 0); X.fillStyle = fill; X.fillText(t, 0, 0); X.restore();
}
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function dust(cx, cy, rx, ry, T, n, k = 1, seed = 1) {   // motes drifting in a light beam; k = how lively (settles on a landing)
  for (let i = 0; i < n; i++) { const a = hash(i + seed), b = hash(i * 3.7 + seed), c = hash(i * 9.1 + seed);
    const x = cx + (a * 2 - 1) * rx + Math.sin(T * (0.3 + 0.5 * c) * k + i) * 18, y = cy + (b * 2 - 1) * ry + ((T * (6 + 10 * c) * k + i * 40) % 60) - 30;
    const al = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(T * 1.3 + i * 2.1)); X.fillStyle = `rgba(255,246,214,${al})`; X.beginPath(); X.arc(x, y, 2.2 + 2.5 * c, 0, 7); X.fill(); }
}
function bulb(x, y0, len, T, o = {}) {   // a bare bulb on a cord; sways; swings hard on the slam; flickers once on "calculation"
  const sw = Math.sin(T * 0.9) * 0.03 + (o.hit ? Math.sin((T - o.hit) * 7) * 0.16 * Math.exp(-(T - o.hit) * 1.6) * (T > o.hit ? 1 : 0) : 0);
  const fl = (T > 54.28 && T < 54.36) || (T > 54.42 && T < 54.47) ? 0.35 : 1, k = fl * (o.dim ?? 1);
  const bx = x + Math.sin(sw) * len, by = y0 + Math.cos(sw) * len;
  lampPool(bx, by + 20, o.pool || 380, 0.42 * k); S(3001); ink([[x, y0], [bx, by - 18]], { bg: true, w: 4, jit: 0.2 });
  rect(bx - 9, by - 26, 18, 16, { fill: '#6d6a63', bg: true, w: 5 }); oval(bx, by, 16, 19, { fill: hexMix('#e8d6a8', '#fff6d2', k), bg: true, w: 5 });
  return [bx, by];
}
function oculus(x, y, r, T) {   // the round window of the attic: night sky, a moon, stars that twinkle
  X.save(); X.beginPath(); X.arc(x, y, r, 0, 7); X.clip(); X.fillStyle = '#2d3f5e'; X.fillRect(x - r, y - r, 2 * r, 2 * r);
  X.fillStyle = '#f6e7b0'; X.beginPath(); X.arc(x + r * 0.35, y - r * 0.3, r * 0.22, 0, 7); X.fill(); X.fillStyle = '#2d3f5e'; X.beginPath(); X.arc(x + r * 0.43, y - r * 0.36, r * 0.19, 0, 7); X.fill();
  [[-0.5, -0.2, 0], [-0.2, 0.45, 1.7], [0.5, 0.35, 3.1], [-0.6, 0.4, 4.2]].forEach(([dx, dy, ph]) => { const k = 0.5 + 0.5 * Math.sin(T * 2.3 + ph); sparkle(x + dx * r, y + dy * r, r * (0.05 + 0.04 * k), '#f6e7b0'); });
  X.restore(); S(3010); oval(x, y, r + 7, r + 7, { bg: true, w: 14, col: AW.rafter }); oval(x, y, r + 14, r + 14, { bg: true, w: 7 });
  ink([[x - r, y], [x + r, y]], { bg: true, w: 9, col: AW.rafter }); ink([[x, y - r], [x, y + r]], { bg: true, w: 9, col: AW.rafter });
}
function corridor(ax, ay, hw, ph, T, dim) {   // a long low corridor through an arch; the far-off rewards wait on a shelf at its end
  const vx = ax, vy = ay - ph * 0.82, sh = (p, k) => [vx + (p[0] - vx) * k, vy + (p[1] - vy) * k];
  const archPts = k => { const pts = [sh([ax - hw, ay], k)]; for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; pts.push(sh([ax + Math.cos(a) * hw, ay - ph + Math.sin(a) * hw], k)); } pts.push(sh([ax + hw, ay], k)); return pts; };
  X.save(); X.beginPath(); archPts(1).forEach((q, i) => i ? X.lineTo(...q) : X.moveTo(...q)); X.closePath(); X.clip();
  X.fillStyle = '#9a7650'; X.fillRect(ax - hw - 20, ay - ph - hw - 20, 2 * hw + 40, ph + hw + 40);
  poly([[ax - hw, ay], [ax + hw, ay], sh([ax + hw, ay], 0.16), sh([ax - hw, ay], 0.16)], '#b48e62', { w: 3 });   // floor
  for (const d of [0.62, 0.42, 0.29, 0.21]) { S(3020 + d * 100); ink(archPts(d), { bg: true, w: 5 * d + 2, col: '#6e5238', closed: false }); }   // posts, closer together far away
  for (let i = 1; i < 5; i++) { const x = ax - hw + i * hw * 0.4; S(3030 + i); ink([[x, ay], sh([x, ay], 0.16)], { bg: true, w: 2, jit: 0.3, col: '#8a6a48' }); }
  const g = X.createRadialGradient(vx, vy - 4, 2, vx, vy - 4, hw * 0.55); g.addColorStop(0, `rgba(255,222,150,${0.85 * (1 - 0.6 * dim)})`); g.addColorStop(1, 'rgba(255,222,150,0)'); X.fillStyle = g; X.fillRect(vx - hw, vy - hw, 2 * hw, 2 * hw);
  const s = hw / 90; S(3040); ink([[vx - 15 * s, vy + 4 * s], [vx + 15 * s, vy + 4 * s]], { bg: true, w: 3 * s });
  [-9, 0, 9].forEach((dx, i) => { X.globalAlpha = 1 - 0.45 * dim; rect(vx + dx * s - 3.5 * s, vy - 3 * s, 7 * s, 7 * s, { fill: GREEN, w: 1.6 * s, jit: 0.1 }); X.globalAlpha = 1; });
  X.fillStyle = `rgba(40,28,18,${0.18 + 0.2 * dim})`; X.fillRect(ax - hw - 20, ay - ph - hw - 20, 2 * hw + 40, ph + hw + 40);
  X.restore(); S(3050); ink(archPts(1), { bg: true, w: 12, col: AW.rafter, closed: false }); ink(archPts(1), { bg: true, w: 5, closed: false });
  return [vx, vy];
}
function brassScale(px, py, L, a, o = {}) {   // the big antique scale: plinth, column with a dial, beam with knobs, pans on chains
  const Lx = px - L * Math.cos(a), Ly = py + L * Math.sin(a), Rx = px + L * Math.cos(a), Ry = py - L * Math.sin(a), ch = o.chain || 190, pw = o.pan || 130, by = o.base || 905;
  S(3100); rect(px - 150, by - 34, 300, 34, { fill: AW.rafter, w: 8 }); rect(px - 110, by - 62, 220, 30, { fill: AW.brassD, w: 8 }); X.fillStyle = 'rgba(74,59,46,0.18)'; X.beginPath(); X.ellipse(px, by + 4, 190, 12, 0, 0, 7); X.fill();
  tube([[px, by - 60], [px, py + 10]], 26, AW.brass); for (const yy of [by - 120, py + 140]) { S(3101 + yy); oval(px, yy, 24, 9, { fill: AW.brassL, w: 6 }); }
  S(3102); ink(arc(px, py + 70, 58, 58, Math.PI * 1.15, Math.PI * 1.85, 12), { w: 7, col: AW.brassD }); ink([[px, py + 70], [px + Math.sin(-a * 2.2) * 56, py + 70 - Math.cos(a * 2.2) * 56]], { w: 6, col: RED, jit: 0 });   // the dial and its needle
  const pan = (x, y) => { S(3110 + x); for (const dx of [-pw * 0.85, 0, pw * 0.85]) ink([[x, y], [x + dx, y + ch]], { w: 4, jit: 0.3, col: '#6d5a3a' });
    ink([[x - pw, y + ch], [x + pw, y + ch], [x + pw * 0.72, y + ch + pw * 0.3], [x - pw * 0.72, y + ch + pw * 0.3]], { closed: true, fill: AW.brass, w: 9 }); ink([[x - pw * 0.8, y + ch + 8], [x + pw * 0.8, y + ch + 8]], { w: 4, col: AW.brassL, jit: 0.2 }); };
  pan(Lx, Ly); pan(Rx, Ry);
  S(3120); ink([[Lx, Ly], [Rx, Ry]], { w: 26, jit: 0.3 }); ink([[Lx, Ly], [Rx, Ry]], { w: 14, col: AW.brass, jit: 0 }); oval(Lx, Ly, 13, 13, { fill: AW.brassL, w: 7 }); oval(Rx, Ry, 13, 13, { fill: AW.brassL, w: 7 });
  oval(px, py, 24, 24, { fill: AW.brassL, w: 9 }); ink([[px - 16, py - 22], [px, py - 58], [px + 16, py - 22]], { closed: true, fill: AW.brass, w: 7 });
  return { Lx, Ly: Ly + ch, Rx, Ry: Ry + ch };
}
function costBlocks(x, y, s, T) {   // the cost on the pan: three small blocks and the big one, everything else
  const sm = [['strain', -78], ['boring', 0], ['fail?', 78]]; S(3130);
  sm.forEach(([w, dx], i) => { S(3131 + i); rect(x + (dx - 37) * s, y - 56 * s, 74 * s, 56 * s, { fill: ['#8a8077', '#7b7f87', '#8b7d86'][i], w: 7 }); });
  S(3135); rect(x - 120 * s, y - 132 * s, 240 * s, 76 * s, { fill: '#5c6068', w: 8 });
  sm.forEach(([w, dx]) => sword(w, x + dx * s, y - 28 * s, 17 * s, '#fff', { sw: 0.24 })); sword('everything else', x, y - 94 * s, 26 * s, '#fff', { sw: 0.22 });
}
function trunkAt(x, y, w, h) {   // an old travel trunk with a blanket over one corner
  S(3200); rect(x, y, w, h, { fill: '#8f5f3c', w: 10 }); rect(x - 6, y - 26, w + 12, 30, { fill: '#a46d45', w: 9 });
  for (const f of [0.12, 0.88]) { S(3201 + f * 10); rect(x + w * f - 14, y - 26, 28, h + 26, { fill: AW.brassD, w: 6 }); }
  for (let i = 1; i < 4; i++) { S(3210 + i); ink([[x + 30, y + h * i / 4], [x + w - 30, y + h * i / 4 + 4]], { bg: true, w: 3, col: '#6e4529', jit: 0.5 }); }
  S(3220); ink([[x + w * 0.62, y - 30], [x + w + 10, y - 26], [x + w + 18, y + h * 0.7], [x + w * 0.9, y + h * 0.55], [x + w * 0.7, y + 10]], { closed: true, fill: '#c46a55', w: 7 });
  for (let i = 0; i < 4; i++) { S(3221 + i); ink([[x + w * 0.66 + i * 18, y - 22], [x + w * 0.74 + i * 20, y + h * 0.4]], { w: 3, col: '#f3ead9', jit: 0.4 }); }
}
function adder(x, y, s, T, o = {}) {   // the antique adding machine (bottom centre x, y; 240 x 130 at s = 1): keys, crank, paper tape
  const k = (T - 55.32) / 0.28, crank = T < 55.32 ? 0 : T < 55.6 ? ease(k) : 1 - ease((T - 55.6) / 0.35);
  const roll = clamp((T - 55.4) / 0.5), tl = (30 + 210 * ease(roll)) * s;
  X.save(); X.translate(x, y); X.scale(s, s);
  // tape out of the roll at the back, curling over
  const tx = -40, ty = -146, lines = Math.floor(tl / s / 22);
  S(3300); ink([[tx - 22, ty], [tx + 22, ty], [tx + 24 - (tl / s > 150 ? 0 : 0), ty - tl / s], [tx - 20, ty - tl / s]], { closed: true, sharp: true, fill: '#fbf7ee', w: 4, jit: 0.2 });
  for (let i = 0; i < lines; i++) { const ly = ty - 14 - i * 22, last = roll >= 1 && i === 0; S(3301 + i);
    if (last) { ink([[tx - 12, ly - 7], [tx + 2, ly + 7]], { w: 4, col: RED, jit: 0.1 }); ink([[tx + 2, ly - 7], [tx - 12, ly + 7]], { w: 4, col: RED, jit: 0.1 }); ink([[tx + 7, ly], [tx + 16, ly]], { w: 4, col: RED, jit: 0.1 }); }
    else ink([[tx - 14, ly], [tx - 4 + hash(i) * 8, ly], [tx + 2 + hash(i) * 8, ly], [tx + 14, ly]], { w: 2.4, col: '#8a8f96', jit: 0.4 }); }
  S(3310); oval(tx, ty + 4, 30, 14, { fill: '#fbf7ee', w: 5 });
  // body: dark green with brass trim, sloped keyboard
  S(3320); ink([[-120, 0], [120, 0], [102, -132], [-102, -132]], { closed: true, sharp: true, fill: '#3f6a5a', w: 7 });
  ink([[-120, 0], [120, 0], [120, -14], [-120, -14]], { closed: true, sharp: true, fill: AW.brass, w: 5 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const kx = -82 + c * 30 + r * 4, ky = -28 - r * 24, press = (T > 53.95 && T < 55.0 && Math.floor((T - 53.95) * 9) % 18 === r * 6 + c) ? 3 : 0;
    S(3330 + r * 10 + c); oval(kx, ky + press + 3, 10, 6, { fill: '#2b2622', w: 0, jit: 0, wob: 0 }); oval(kx, ky + press, 10, 8, { fill: c === 5 && r === 0 ? '#e8b0a4' : '#f3ead9', w: 3, jit: 0.1, wob: 0 });
    if (s > 2) { X.fillStyle = '#5b4a3a'; X.font = '9px PopB'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String((r * 6 + c) % 10), kx, ky + press); } }
  // number window: the wheels spin while it calculates
  S(3345); rect(-70, -124, 140, 20, { fill: '#f3ead9', w: 3.5, jit: 0.1 }); X.save(); X.beginPath(); X.rect(-68, -122, 136, 16); X.clip(); X.font = '13px PopB'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#2b2622';
  for (let d = 0; d < 7; d++) { const spin = T < 55.75 ? (T * (6 + d * 2.3)) % 10 : (d * 3 + 7) % 10, f = spin % 1; for (const k of T < 55.75 ? [0, 1] : [0]) X.fillText(String((Math.floor(spin) + k) % 10), -54 + d * 18, -114 - (f - k) * 16 * (T < 55.75 ? 1 : 0)); } X.restore();
  S(3346); rect(-36, -10, 72, 8, { fill: AW.brassL, w: 2.5, jit: 0.1 }); for (const sx of [-60, 40, 88]) { S(3347 + sx); ink([[sx, -50], [sx + 9, -46]], { w: 1.6, col: '#2c4a3f', jit: 0.2 }); }
  // the crank on the right side
  const ca = -1.1 + crank * 1.5; S(3340); oval(118, -62, 10, 10, { fill: AW.brassD, w: 4 }); ink([[118, -62], [118 + Math.cos(ca) * 70, -62 + Math.sin(ca) * 70]], { w: 7, col: AW.brassD, jit: 0 });
  oval(118 + Math.cos(ca) * 70, -62 + Math.sin(ca) * 70, 11, 11, { fill: '#2b2622', w: 4 });
  X.restore();
}
function bookcase(x, y, w, h, T, hit) {   // his memories on shelves: kid drawing, rocket, exam books, his mug, photo, trophy, jars, a gym shoe
  const j = (i) => hit ? -9 * Math.sin(Math.PI * clamp((T - hit - i * 0.04) / 0.22)) : 0;
  S(3400); rect(x, y, w, h, { fill: '#a46d45', w: 9 }); rect(x + 14, y + 14, w - 28, h - 28, { fill: '#7a4d31', w: 5 });
  const sy = [y + h * 0.27, y + h * 0.5, y + h * 0.73, y + h - 16];
  sy.forEach((yy, i) => { S(3401 + i); rect(x + 10, yy, w - 20, 14, { fill: '#b98552', w: 5 }); });
  // shelf 1: kid drawing leaning, toy rocket
  X.save(); X.translate(x + w * 0.32, sy[0] - 64); X.rotate(-0.08); X.scale(0.72, 0.72); kidDrawing(0, 0); X.restore();
  S(3410); ink([[x + w * 0.74, sy[0] - 96], [x + w * 0.8, sy[0] - 50], [x + w * 0.8, sy[0]], [x + w * 0.68, sy[0]], [x + w * 0.68, sy[0] - 50]], { closed: true, fill: '#f3ead9', w: 5 }); oval(x + w * 0.74, sy[0] - 46, 8, 8, { fill: DUSTY, w: 3 });
  ink([[x + w * 0.66, sy[0]], [x + w * 0.62, sy[0] - 22], [x + w * 0.68, sy[0] - 30]], { closed: true, fill: RED, w: 4 }); ink([[x + w * 0.82, sy[0]], [x + w * 0.86, sy[0] - 22], [x + w * 0.8, sy[0] - 30]], { closed: true, fill: RED, w: 4 });
  // shelf 2: the exam books (kitchen colours) and his mug
  S(3420); rect(x + 26, sy[1] - 34, 120, 34, { fill: '#7d9cc0', w: 6 }); rect(x + 32, sy[1] - 64, 110, 30, { fill: '#e6b655', w: 6 }); rect(x + 24, sy[1] - 96, 126, 32, { fill: '#f7f2e6', w: 6 });
  S(3421); ink(arc(x + w * 0.78 + 24, sy[1] - 28, 12, 11, -1.5, 1.5, 8), { w: 6 }); rect(x + w * 0.78 - 20, sy[1] - 52, 44, 52, { fill: MUST, w: 6 });
  // shelf 3: photo frame, trophy, jars (they jump on the slam)
  S(3430); rect(x + 30, sy[2] - 92, 74, 92, { fill: '#c9a27a', w: 6 }); rect(x + 42, sy[2] - 80, 50, 62, { fill: '#9db4c8', w: 4 }); X.fillStyle = '#f6c445'; X.beginPath(); X.arc(x + 78, sy[2] - 66, 7, 0, 7); X.fill(); X.fillStyle = '#7db37e'; X.fillRect(x + 43, sy[2] - 32, 48, 13);
  S(3431); ink([[x + 128, sy[2] - 70], [x + 168, sy[2] - 70], [x + 160, sy[2] - 40], [x + 136, sy[2] - 40]], { closed: true, fill: AW.brass, w: 5 }); rect(x + 142, sy[2] - 40, 12, 22, { fill: AW.brass, w: 4 }); rect(x + 130, sy[2] - 18, 36, 18, { fill: AW.dark, w: 4 });
  [[x + w - 92, '#dfe8e4', MUST], [x + w - 50, '#e9d9b8', DSAGE]].forEach(([jx, c, lid], i) => { const dy = j(i); S(3440 + i); rect(jx - 18, sy[2] - 58 + dy, 36, 58, { fill: c, w: 5 }); rect(jx - 21, sy[2] - 70 + dy, 42, 13, { fill: lid, w: 5 }); });
  // shelf 4: a gym shoe and a tin box
  S(3450); ink([[x + 30, sy[3]], [x + 30, sy[3] - 36], [x + 70, sy[3] - 44], [x + 92, sy[3] - 22], [x + 132, sy[3] - 16], [x + 136, sy[3]]], { closed: true, fill: '#4a6a8f', w: 6 }); ink([[x + 52, sy[3] - 34], [x + 78, sy[3] - 30]], { w: 3, col: '#fff', jit: 0.2 });
  S(3451); rect(x + w - 118, sy[3] - 48, 88, 48, { fill: TERRA, w: 6 }); ink([[x + w - 110, sy[3] - 36], [x + w - 38, sy[3] - 36]], { w: 3, col: '#f3ead9', jit: 0.3 });
}
function slate(x, y, w, h, T, words) {   // a chalk slate in a wood frame; ANYTHING / BUT THIS appear on it on their words
  S(3500); rect(x - 14, y - 14, w + 28, h + 28, { fill: AW.slateF, w: 8 }); X.fillStyle = AW.slate; X.fillRect(x, y, w, h);
  if (!words) { X.globalAlpha = 0.18; S(3501); ink([[x + w * 0.1, y + h * 0.75], [x + w * 0.3, y + h * 0.7], [x + w * 0.22, y + h * 0.86]], { w: 4, col: '#f3ead9', closed: false }); ink([[x + w * 0.7, y + h * 0.2], [x + w * 0.9, y + h * 0.24]], { w: 4, col: '#f3ead9' }); X.globalAlpha = 1; }
  S(3502); rect(x - 4, y + h + 10, w + 8, 12, { fill: '#b98552', w: 5 }); rect(x + w * 0.2, y + h + 2, 26, 9, { fill: '#f3ead9', w: 3 });
  if (!words) return;
  const k1 = pop(T, 56.56), k2 = pop(T, 56.95), ul = ease((T - 57.15) / 0.4), fs = h * 0.29;
  if (k1 > 0.01) { X.save(); X.translate(x + w / 2, y + h * 0.3); X.scale(k1, k1); sword('ANYTHING', 0, 0, fs, '#F3E9D8', { sw: 0.12, stroke: '#1f2321' }); X.restore(); }
  if (k2 > 0.01) { X.save(); X.translate(x + w / 2, y + h * 0.64); X.scale(k2, k2); sword('BUT THIS', 0, 0, fs, '#F3E9D8', { sw: 0.12, stroke: '#1f2321' }); X.restore(); }
  if (ul > 0.01) { S(3510); ink([[x + w * 0.2, y + h * 0.86], [lerp(x + w * 0.2, x + w * 0.8, ul), y + h * 0.87]], { w: h * 0.045, col: RED, jit: 0.6 }); }
}
// ONE hero model for every shot, in the kitchen's proportions (lab.html kitchen: head r 114, neck 128 below the head centre, shoulders 88, hips 74,
// arms 32, hands 22, collar curve 32 wide); everything scales with the head radius k = r / 114, line widths stay the marker's own (never scaled).
// pose: scratch = 0..1 (his right hand up scratching his head), collar = 0..1 (his left hand to his collar on the gulp); legs only when feet given.
function hero(cx, cy, r, e, T, o = {}) {
  const k = r / 114, br = Math.sin(T * 2.1) * 3 * k, ny = cy + 128 * k + br, hipY = ny + 230 * k, sc = o.scratch ?? 0, co = o.collar ?? 0;
  if (o.feet) { const fy = o.feet; S(3600); tube([[cx - 4 * k, hipY - 10 * k], [cx - 40 * k, fy]], 40 * k, PANTS); tube([[cx + 6 * k, hipY - 10 * k], [cx + 44 * k, fy]], 40 * k, PANTS);
    ink([[cx - 76 * k, fy + 2], [cx - 22 * k, fy + 2]], { w: 16 }); ink([[cx + 26 * k, fy + 2], [cx + 82 * k, fy + 2]], { w: 16 });
    X.fillStyle = 'rgba(74,59,46,0.2)'; X.beginPath(); X.ellipse(cx + 3 * k, fy + 10, 120 * k, 12, 0, 0, 7); X.fill(); }
  S(3601); torso([cx, ny], [cx + 6 * k, o.feet ? hipY : ny + 600 * k], 88 * k, 74 * k, SWEATER);
  ink([[cx - 32 * k, ny + 12 * k], [cx, ny + 26 * k], [cx + 32 * k, ny + 12 * k]], { w: 7 });
  // his left arm (screen left): hangs down, or comes up to the collar
  const lh = [lerp(cx - 56 * k, cx - 22 * k, co), lerp(ny + 220 * k, ny + 44 * k, co)];
  S(3602); tube([[cx - 70 * k, ny + 30 * k], [lerp(cx - 104 * k, cx - 120 * k, co), lerp(ny + 130 * k, ny + 150 * k, co)], lh], 32 * k, SWEATER);
  // his right arm: hangs down, or up scratching the side of his head
  const rh = [lerp(cx + 62 * k, cx + 92 * k, sc) + Math.sin(Math.PI * sc) * 70 * k, lerp(ny + 220 * k, cy - 66 * k + br, sc)];
  S(3603); tube([[cx + 70 * k, ny + 30 * k], [lerp(cx + 104 * k, cx + 130 * k, sc), lerp(ny + 130 * k, ny + 10 * k, sc)], rh], 32 * k, SWEATER);
  head(cx + (e.turn || 0) * 10 * k, cy + br * 0.6, r, e, { s: o.s || 3610 });
  hand(rh[0], rh[1], 22 * k); hand(lh[0], lh[1], 22 * k);   // hands last: the scratching hand sits on top of the head's edge
}
function blinkE(e, T, times) { for (const b0 of times) { const v = (T - b0) / 0.16; if (v > 0 && v < 1) e.open *= Math.max(0.08, Math.abs(1 - 2 * v)); } if (e.open < 0.15 && !e.closed) e.lid = 0.96; return e; }

// ---------- the three set-ups ----------
function atticWide(T) {   // A: the whole attic, one-point perspective onto the gable wall; vanishing point (960, 600)
  const zc = 2.38, u = ease((T - 53.95) / 1.15), over = Math.sin(Math.PI * clamp((T - 54.85) / 0.45)) * 0.03 * (T > 54.85 ? 1 : 0);
  LAY = { cx: 960, cy: lerp(188, 540, u), z: Math.exp(lerp(Math.log(zc), 0, u)) * (1 - over), sx: 0, sy: 0 };
  const a = T < 55.1 ? 0.05 + 0.11 * Math.sin((T - 53.95) * 7.5) * Math.exp(-(T - 53.95) * 1.6) : 0.05 + 0.02 * ease((T - 55.1) / 0.3);   // the scale weighs it up
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = AW.roof; X.fillRect(0, 0, 1920, 1080);
  lay(0.85);   // ---- room shell
  poly([[380, 860], [1540, 860], [2526, 1302], [-606, 1302]], AW.floor, { w: 0 });
  for (let i = 0; i <= 16; i++) { const x = lerp(380, 1540, i / 16); S(3800 + i); ink([[x, 860], [960 + (x - 960) * 2.7, 1302]], { bg: true, w: 3, jit: 0.4 }); }
  for (const [yy, f] of [[905, 0.2], [990, 0.5], [1110, 0.75]]) { S(3820 + yy); const xl = lerp(380, -606, (yy - 860) / 442), xr = lerp(1540, 2526, (yy - 860) / 442); ink([[xl + (xr - xl) * f, yy], [xl + (xr - xl) * (f + 0.12), yy]], { bg: true, w: 3, jit: 0.4 }); }
  for (const sd of [-1, 1]) { const m = x => 960 + sd * (x - 960) * -1 * -1 * (sd < 0 ? 1 : -1) * -1;   // mirror helper: left side as drawn, right side mirrored
    const mx = x => sd < 0 ? x : 1920 - x;
    poly([[mx(380), 640], [mx(380), 860], [mx(-606), 1302], [mx(-606), 708]], AW.plank, { w: 5 });
    for (let i = 1; i < 6; i++) { const yy = lerp(640, 860, i / 6); S(3840 + i + sd); ink([[mx(380), yy], [mx(-606), lerp(708, 1302, i / 6)]], { bg: true, w: 3, jit: 0.4 }); }
    poly([[mx(380), 640], [960, 60], [960, -858], [mx(-606), 708]], AW.roof, { w: 5 });
    for (const k of [0.08, 0.3, 0.55, 0.85]) { const p1 = [lerp(mx(380), mx(-606), k), lerp(640, 708, k)], p2 = [960, lerp(60, -858, k)]; S(3850 + k * 100 + sd);
      ink([p1, p2], { bg: true, w: 30 + 40 * k, jit: 0.3 }); ink([p1, p2], { w: 20 + 34 * k, col: AW.rafter, jit: 0 }); } }
  poly([[380, 860], [1540, 860], [1540, 640], [960, 60], [380, 640]], AW.wall, { w: 7 });
  X.save(); X.beginPath(); [[380, 860], [1540, 860], [1540, 640], [960, 60], [380, 640]].forEach((q, i) => i ? X.lineTo(...q) : X.moveTo(...q)); X.closePath(); X.clip();
  for (let x = 410; x < 1540; x += 58) { S(3870 + x); ink([[x, 40], [x, 860]], { bg: true, w: 3, jit: 0.3 }); }
  for (const [kx, ky] of [[540, 700], [1100, 520], [1460, 780], [700, 460], [1250, 700]]) { S(3880 + kx); oval(kx, ky, 9, 5, { bg: true, w: 3 }); }
  X.restore();
  S(3890); rect(380, 836, 1160, 24, { fill: '#c49a6c', bg: true, w: 5 });   // skirting
  S(3891); ink([[380, 410], [1540, 410]], { w: 0 });
  oculus(960, 230, 70, T);
  // cobweb in the gable's top-left corner, trembling
  S(3892); X.globalAlpha = 0.5; const cw = Math.sin(T * 1.7) * 3; for (let i = 0; i < 4; i++) ink([[600, 420], [lerp(600, 720, i / 3) + cw, lerp(280, 420, i / 3) + (i === 3 ? 0 : 0)]], { bg: true, w: 2, jit: 0.2 }); X.globalAlpha = 1;
  // the corridor to the far-off rewards (its inside moves slower: layer 0.55)
  const dimR = ease((T - 56.6) / 0.6);
  X.save(); lay(0.85); X.beginPath(); { const ax = 1390, ay = 860, hw = 90, ph = 160; X.moveTo(ax - hw, ay); for (let i = 0; i <= 12; i++) { const an = Math.PI + i / 12 * Math.PI; X.lineTo(ax + Math.cos(an) * hw, ay - ph + Math.sin(an) * hw); } X.lineTo(ax + hw, ay); X.closePath(); } X.clip();
  lay(0.55); const far = corridor(1390, 860, 90, 160, T, dimR); X.restore(); lay(0.85); corridor_frame(1390, 860, 90, 160);
  sword('far off, later...', 1390, 572, 26, '#f3ead9', { rot: -0.04, sw: 0.22, stroke: AW.dark });
  // ---- middle: boxes, the scale, the slate, the hero
  lay(1.0);
    const [bx, by] = bulb(700, 112, 128, T, { hit: 56.56, pool: 420 });
  X.save(); const cone = X.createLinearGradient(bx, by, bx, 900); cone.addColorStop(0, 'rgba(255,236,190,0.28)'); cone.addColorStop(1, 'rgba(255,236,190,0)'); X.fillStyle = cone; X.beginPath(); X.moveTo(bx - 14, by + 10); X.lineTo(bx + 14, by + 10); X.lineTo(bx + 230, 900); X.lineTo(bx - 230, 900); X.closePath(); X.fill(); X.restore();
  const sc = brassScale(860, 390, 300, a, { chain: 190, pan: 130, base: 905 });
  costBlocks(sc.Lx, sc.Ly, 1.0, T);
  S(3910); ink([[sc.Rx + 110, sc.Ry + 6], [sc.Rx + 200, sc.Ry + 60], [1330, 760], far], { w: 4, jit: 0.4, col: '#6d5a3a' });   // the string from the reward pan to the far rewards
  sword('COST', sc.Lx, sc.Ly + 90, 60, RED, { sw: 0.14 }); sword('REWARD', sc.Rx, sc.Ry + 90, 56, GREEN, { sw: 0.14 });
  dust(bx, 560, 150, 260, T, 26, T < 55.32 ? 1 : 0.45, 1);
  moth(bx, by - 30, T);
  slate(1712, 735, 170, 200, T, false); S(3920); ink([[1700, 960], [1730, 945]], { w: 6 });
  const e = blinkE(E('uneasy', { look: [-0.9, -0.8], curve: 0.05, brow: 0.55, sweat: 0.3 }), T, [54.6]);
  hero(1590, 990 - 508 * 74 / 114, 74, e, T, { feet: 990, scratch: 1 });
  // ---- foreground: the trunk with the adding machine, the bookcase, the big rafter
  lay(1.15); bookcase(18, 330, 300, 680, T, 0);
  lay(1.35); trunkAt(250, 985, 420, 200); adder(420, 960, 0.85, T);
  lay(1.5); S(3950); ink([[900, -260], [2500, 360]], { w: 120, jit: 0.3, sharp: true, closed: false }); ink([[900, -260], [2500, 360]], { w: 104, col: AW.rafter, jit: 0 }); ink([[900, -236], [2500, 336]], { w: 4, col: '#8a5a36', jit: 0.4 });
  return { shot: 'A', cam: LAY, a: +a.toFixed(3) };
}
function corridor_frame(ax, ay, hw, ph) { S(3060); const pts = [[ax - hw, ay]]; for (let i = 0; i <= 12; i++) { const an = Math.PI + i / 12 * Math.PI; pts.push([ax + Math.cos(an) * hw, ay - ph + Math.sin(an) * hw]); } pts.push([ax + hw, ay]); ink(pts, { bg: true, w: 16, col: AW.rafter, closed: false }); ink(pts, { bg: true, w: 6, closed: false }); }

function atticInsert(T) {   // C: the adding machine close, the room soft behind it; slow push
  const u = clamp((T - 55.32) / 0.84); LAY = { cx: 960, cy: 560, z: 1 + 0.03 * u, sx: 0, sy: 0 };
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = AW.wall; X.fillRect(0, 0, 1920, 1080);
  lay(0.6); X.filter = 'blur(7px)';
  for (let x = -40; x < 2000; x += 120) { S(4000 + x); ink([[x, -40], [x, 1100]], { bg: true, w: 5, jit: 0.3 }); }
  X.fillStyle = AW.roof; X.beginPath(); X.moveTo(-60, -60); X.lineTo(900, -60); X.lineTo(-60, 520); X.closePath(); X.fill(); S(4010); ink([[-60, 420], [760, -60]], { w: 60, col: AW.rafter, jit: 0 });
  lampPool(420, 120, 520, 0.5); dust(420, 420, 260, 300, T, 22, 0.5, 7);
  brassScale(1460, 230, 520, 0.06, { chain: 330, pan: 230, base: 1300 });
  X.filter = 'none';
  lay(1.0);   // the trunk lid as the table, wood grain
  S(4020); rect(-40, 860, 2000, 260, { fill: '#a46d45', w: 10 }); for (let i = 0; i < 6; i++) { S(4021 + i); ink([[-40, 900 + i * 32], [700 + i * 90, 905 + i * 32], [1960, 896 + i * 33]], { bg: true, w: 3, col: '#7a4d31', jit: 0.6 }); }
  X.fillStyle = 'rgba(60,40,25,0.25)'; X.beginPath(); X.ellipse(980, 868, 470, 26, 0, 0, 7); X.fill();
  adder(980, 870, 3.4, T);
  lay(1.4); X.filter = 'blur(3px)';   // his mug in the foreground
  S(4030); ink(arc(250, 840, 46, 50, -1.5, 1.5, 8), { w: 16 }); rect(90, 680, 170, 220, { fill: MUST, w: 12 }); X.fillStyle = '#5b4a3a'; X.fillRect(100, 690, 150, 12);
  X.filter = 'none';
  return { shot: 'C', cam: LAY };
}
function atticClose(T) {   // B: low close from the cost side; the slam, the words, then still
  const u = clamp((T - 56.16) / 2.26), hit = T > 56.56 && T < 56.92 ? Math.sin(T * 63) * 9 * (1 - (T - 56.56) / 0.36) : 0;
  LAY = { cx: lerp(960, 1010, ease(u)), cy: lerp(540, 520, ease(u)), z: 1 + 0.035 * ease(u), sx: hit, sy: hit * 0.4 };
  const slamK = T < 56.5 ? 0 : back((T - 56.5) / 0.3), a = lerp(0.07, 0.3, slamK);
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = AW.wall; X.fillRect(0, 0, 1920, 1080);
  lay(0.85);   // back wall planks, the roof slope top left with a rafter, a small shelf of jars
  for (let x = 30; x < 2000; x += 92) { S(4100 + x); ink([[x, -60], [x, 1140]], { bg: true, w: 4, jit: 0.3 }); }
  for (const [kx, ky] of [[400, 520], [1580, 300], [860, 780]]) { S(4110 + kx); oval(kx, ky, 12, 7, { bg: true, w: 3 }); }
  poly([[-80, -80], [880, -80], [-80, 470]], AW.roof, { w: 6 }); S(4120); ink([[-80, 360], [700, -80]], { w: 70, jit: 0.3 }); ink([[-80, 360], [700, -80]], { w: 56, col: AW.rafter, jit: 0 });
  const jj = i => -12 * Math.sin(Math.PI * clamp((T - 56.58 - i * 0.05) / 0.24));
  S(4130); rect(820, 430, 180, 14, { fill: '#b98552', bg: true, w: 5 }); for (const bx2 of [840, 975]) ink([[bx2, 444], [bx2, 470], [bx2 + 12, 444]], { closed: true, sharp: true, fill: '#b98552', bg: true, w: 4 });
  [[860, '#dfe8e4', MUST], [912, '#e9d9b8', DSAGE], [962, '#f3ead9', TERRA]].forEach(([jx, c, lid], i) => { S(4131 + i); rect(jx - 18, 376 + jj(i), 36, 54, { fill: c, w: 5 }); rect(jx - 21, 366 + jj(i), 42, 12, { fill: lid, w: 5 }); });
  slate(1040, 70, 600, 300, T, true);
  // the corridor at the right edge, deep and dim
  const dimR = ease((T - 56.6) / 0.6);
  X.save(); X.beginPath(); { const ax = 1790, ay = 1000, hw = 120, ph = 300; X.moveTo(ax - hw, ay); for (let i = 0; i <= 12; i++) { const an = Math.PI + i / 12 * Math.PI; X.lineTo(ax + Math.cos(an) * hw, ay - ph + Math.sin(an) * hw); } X.lineTo(ax + hw, ay); X.closePath(); } X.clip();
  lay(0.55); corridor(1790, 1000, 120, 300, T, dimR); X.restore(); lay(0.85); corridor_frame(1790, 1000, 120, 300);
  // ---- middle: the bulb, the cost pan on its chains, the hero
  lay(1.0);
  const [bx, by] = bulb(260, -20, 170, T, { hit: 56.56, pool: 460, dim: 1 - 0.15 * ease((T - 56.7) / 0.8) });
  dust(bx + 40, 520, 230, 300, T, 30, T < 56.56 ? 0.6 : 0.25, 3);
  const th = 0.3 + a, Lb = 702, ex = 1180 - Lb * Math.cos(th), ey = -120 + Lb * Math.sin(th), ch = 560, pw = 270, py = ey + ch;
  S(4200); for (const dx of [-pw * 0.85, 0, pw * 0.85]) ink([[ex, ey], [ex + dx, py]], { w: 6, jit: 0.3, col: '#6d5a3a' });
  ink([[ex, ey], [1180, -120]], { w: 40, jit: 0.3 }); ink([[ex, ey], [1180, -120]], { w: 24, col: AW.brass, jit: 0 }); oval(ex, ey, 22, 22, { fill: AW.brassL, w: 8 });
  costBlocks(ex, py, 1.9, T);
  S(4210); ink([[ex - pw, py], [ex + pw, py], [ex + pw * 0.72, py + 118], [ex - pw * 0.72, py + 118]], { closed: true, fill: AW.brass, w: 11 }); ink([[ex - pw * 0.8, py + 12], [ex + pw * 0.8, py + 12]], { w: 6, col: AW.brassL, jit: 0.2 });
  sword('COST', ex, py + 64, 76, RED, { sw: 0.14 });
  if (T > 56.56 && T < 57.3) { const k = (T - 56.56) / 0.74; X.globalAlpha = 0.6 * (1 - k); for (let i = 0; i < 9; i++) { const dx = (hash(i + 40) * 2 - 1) * pw, r = 10 + 30 * k * hash(i + 41); X.fillStyle = '#efe2cc'; X.beginPath(); X.arc(ex + dx * (1 + k * 0.4), py + 120 - 40 * k * hash(i + 42), r, 0, 7); X.fill(); } X.globalAlpha = 1; }   // dust puffs off the pan
  const slamF = ease((T - 56.56) / 0.25), e = blinkE(mix(E('uneasy', { look: [-0.92, -0.62], curve: 0.05, brow: 0.6, sweat: 0.3 }), E('gulp', { look: [-0.92, -0.5], sweat: 1 }), slamF), T, [57.95]);
  hero(1330, 560, 114, e, T, { scratch: 1 - ease((T - 56.56) / 0.3), collar: ease((T - 56.75) / 0.35) });
  // ---- foreground: a roof post at the left edge
  lay(1.4); S(4300); rect(-60, -60, 120, 1220, { fill: '#8f5f3c', w: 10 }); ink([[20, -60], [26, 1140]], { w: 4, col: '#6e4529', jit: 0.5 });
  // the room's light dims on "but this"
  X.setTransform(1, 0, 0, 1, 0, 0); const dk = ease((T - 56.8) / 0.8); if (dk > 0.01) { X.fillStyle = `rgba(60,40,25,${0.1 * dk})`; X.fillRect(0, 0, 1920, 1080); }
  return { shot: 'B', cam: LAY, a: +a.toFixed(3) };
}
function attic(t, o) {
  const T = o.T; paper();
  const r = T < 55.32 ? atticWide(T) : T < 56.16 ? atticInsert(T) : atticClose(T);
  vignette(); return r;
}
