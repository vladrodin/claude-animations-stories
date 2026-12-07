// Notebook mode (2D) stills: psychology channel style lab round 3 (7 Dec 2026). Pure 2D canvas, shoot.py contract.
// The page is the tally-tape language grown into a notebook: cream page, plum ink, mustard rules, terracotta numbers.
// 2D depth (ideas from Billion Counter kit_b/depth.js): every element is a sheet on its own layer, stacked back to front,
// lifted sheets drop a warm soft shadow away from a top-left light and show a pale lip on the lit edge; things far from
// the page (under-sheets, the notebook behind) are a little soft, the foreground pencil is very soft (a camera's depth).
// Lettering is always drawn on the unrotated page layer, never blurred.
const W = 1920, H = 1080;
const PAL = { ink: '#22192B', cream: '#F6E9D0', teal: '#4F8188', mustard: '#E9A83A', terra: '#D4633F', num: '#C8402A',
  wood: '#C98B5A', sage: '#86A97A', indigo: '#3E4A8C', tee: '#FFCF3A', pink: '#F2A1AE', accent: '#FF5B2B' };
const LIGHT = [-0.55, -0.83], SHADOW = '74,46,24', LIP = '#FFF7E6';
const F = 'InkHand, "Comic Neue", sans-serif';
const PG = { x: 300, y: 64, w: 1310, h: 960 };   // the page (square to the camera)

function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }
// a hand-drawn line: subdivided, wobbling gently along its length
function hand(q, x0, y0, x1, y1, lw, col = PAL.ink, seed = 1, wob = 2.2) { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 60)), r = rnd(seed), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, e = i === 0 || i === n ? 0.3 : 1; pts.push([x0 + (x1 - x0) * t + (r() - 0.5) * wob * e, y0 + (y1 - y0) * t + (r() - 0.5) * wob * e]); }
  inkLine(q, pts, lw, col, seed + 7, 0); }
// wobbly rectangle path (hand-cut paper)
function wrect(q, x, y, w, h, seed = 1, wob = 3) { const r = rnd(seed), pts = [], side = (ax, ay, bx, by) => { const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 90));
    for (let i = 0; i < n; i++) { const t = i / n; pts.push([ax + (bx - ax) * t + (r() - 0.5) * wob * (i ? 1 : 0.3), ay + (by - ay) * t + (r() - 0.5) * wob * (i ? 1 : 0.3)]); } };
  side(x, y, x + w, y); side(x + w, y, x + w, y + h); side(x + w, y + h, x, y + h); side(x, y + h, x, y);
  q.beginPath(); pts.forEach(([a, b], i) => i ? q.lineTo(a, b) : q.moveTo(a, b)); q.closePath(); }
function paper(q, x, y, w, h, fill, seed, lw = 7) { q.save(); q.lineJoin = 'round'; wrect(q, x, y, w, h, seed); q.fillStyle = fill; q.fill(); q.lineWidth = lw; q.strokeStyle = PAL.ink; q.stroke(); q.restore(); }
function txt(q, s, x, y, size, col = PAL.ink, align = 'left', maxW = 0) { q.save(); let sz = size; q.font = `700 ${sz}px ${F}`;
  if (maxW) while (q.measureText(s).width > maxW && sz > 20) q.font = `700 ${--sz}px ${F}`;
  q.textAlign = align; q.textBaseline = 'alphabetic'; q.fillStyle = col; q.fillText(s, x, y); const w = q.measureText(s).width; q.restore(); return { w, sz }; }
const tw = (q, s, size) => { q.save(); q.font = `700 ${size}px ${F}`; const w = q.measureText(s).width; q.restore(); return w; };

// ---------- depth: one sheet onto the stack (shadow away from the light, blur, pale lip on the lit edge) ----------
function lipBand(M, w) { const E = layer(), e = E.getContext('2d'); e.drawImage(M, 0, 0); e.globalCompositeOperation = 'destination-out';
  e.drawImage(M, -LIGHT[0] * w, -LIGHT[1] * w); e.globalCompositeOperation = 'source-in'; e.fillStyle = LIP; e.fillRect(0, 0, W, H); return E; }
function sheet(a, draw, { lift = 0, blur = 0, alpha = 0.3, lip = 0.45 } = {}) { const L = layer(), q = L.getContext('2d'); draw(q);
  a.save(); if (blur > 0.3) a.filter = `blur(${blur}px)`;
  if (lift > 0.2) { a.shadowColor = `rgba(${SHADOW},${alpha})`; a.shadowBlur = 4 + lift * 0.9; a.shadowOffsetX = -LIGHT[0] * lift; a.shadowOffsetY = -LIGHT[1] * lift; }
  a.drawImage(L, 0, 0); a.restore();
  if (lift > 0.2 && lip > 0 && blur < 1.2) { a.save(); a.globalAlpha = lip; a.drawImage(lipBand(L, Math.min(3, 1.4 + lift * 0.08)), 0, 0); a.restore(); } }

// ---------- the desk ----------
function desk(a, seed) { a.fillStyle = PAL.teal; a.fillRect(0, 0, W, H);
  // a soft pool of the top-left light on the desk (flat tones, very low contrast)
  const g = a.createRadialGradient(560, 260, 80, 760, 420, 1500); g.addColorStop(0, 'rgba(255,240,210,0.16)'); g.addColorStop(0.55, 'rgba(255,240,210,0.0)'); g.addColorStop(1, 'rgba(20,30,40,0.22)');
  a.fillStyle = g; a.fillRect(0, 0, W, H); }
// a closed sage notebook lying far behind the page (soft)
const backBook = (x, y, rot) => q => { q.save(); q.translate(x, y); q.rotate(rot); paper(q, -330, -230, 660, 460, PAL.sage, 41, 8);
  q.fillStyle = PAL.mustard; q.fillRect(-330, 120, 660, 34); hand(q, -330, 120, 330, 120, 6, PAL.ink, 43); hand(q, -330, 154, 330, 154, 6, PAL.ink, 44); q.restore(); };
// an under-sheet of the stack
const underSheet = (dx, dy, rot, seed) => q => { q.save(); q.translate(PG.x + PG.w / 2 + dx, PG.y + PG.h / 2 + dy); q.rotate(rot);
  paper(q, -PG.w / 2, -PG.h / 2, PG.w, PG.h, PAL.cream, seed, 6); for (let y = -PG.h / 2 + 316; y < PG.h / 2 - 30; y += 90) hand(q, -PG.w / 2 + 20, y, PG.w / 2 - 20, y, 3, PAL.mustard, seed + y, 1.2); q.restore(); };
// the page itself: cream, punched holes, terracotta margin, mustard rules
function page(q) { paper(q, PG.x, PG.y, PG.w, PG.h, PAL.cream, 7, 8);
  for (let y = PG.y + 316; y < PG.y + PG.h - 30; y += 90) hand(q, PG.x + 14, y, PG.x + PG.w - 14, y, 3.5, PAL.mustard, 200 + y, 1.4);
  hand(q, PG.x + 128, PG.y + 14, PG.x + 128, PG.y + PG.h - 14, 3.5, PAL.terra, 300, 1.6);
  for (const y of [PG.y + 150, PG.y + PG.h / 2, PG.y + PG.h - 150]) { q.save(); q.beginPath(); q.arc(PG.x + 56, y, 22, 0, 7); q.fillStyle = PAL.cream; q.fill();
    q.fillStyle = `rgba(${SHADOW},0.3)`; q.fill(); q.lineWidth = 5; q.strokeStyle = PAL.ink; q.stroke(); q.restore(); } }
// a wooden pencil, mustard body, pink eraser (foreground, very soft)
const pencil = (x, y, rot, len = 620) => q => { q.save(); q.translate(x, y); q.rotate(rot); q.lineJoin = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = 9;
  q.fillStyle = PAL.tee; q.beginPath(); q.rect(0, -34, len, 68); q.fill(); q.stroke();
  q.fillStyle = PAL.mustard; q.fillRect(4, 8, len - 8, 22);
  q.fillStyle = PAL.pink; q.beginPath(); q.rect(-90, -34, 70, 68); q.fill(); q.stroke(); q.fillStyle = PAL.sage; q.beginPath(); q.rect(-20, -36, 20, 72); q.fill(); q.stroke();
  q.fillStyle = '#F3D2A8'; q.beginPath(); q.moveTo(len, -34); q.lineTo(len + 120, 0); q.lineTo(len, 34); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(len + 82, -12); q.lineTo(len + 120, 0); q.lineTo(len + 82, 12); q.closePath(); q.fill(); q.restore(); };
// a coloured paper clip (wire loop drawn as a thick ink-edged band)
const clip = (x, y, rot, col = PAL.terra) => q => { q.save(); q.translate(x, y); q.rotate(rot); q.lineCap = 'round'; q.lineJoin = 'round';
  const path = () => { q.beginPath(); q.moveTo(10, 120); q.lineTo(10, 18); q.arc(30, 18, 20, Math.PI, 0); q.lineTo(50, 140); q.arc(24, 140, 26, 0, Math.PI); q.lineTo(-2, 34); q.arc(-28 + 26, 34, 0.1, 0, 0); };
  path(); q.strokeStyle = PAL.ink; q.lineWidth = 17; q.stroke(); path(); q.strokeStyle = col; q.lineWidth = 8; q.stroke(); q.restore(); };
// a sticky note
const sticky = (x, y, w, h, rot, col, body) => q => { q.save(); q.translate(x, y); q.rotate(rot); paper(q, -w / 2, -h / 2, w, h, col, 91, 7);
  q.fillStyle = 'rgba(255,255,255,0.18)'; q.fillRect(-w / 2 + 6, -h / 2 + 6, w - 12, 26); body && body(q); q.restore(); };

// ---------- icons ----------
function phoneIcon(q, x, y) { q.save(); q.lineJoin = 'round'; q.translate(x, y); q.rotate(-0.12);
  q.fillStyle = PAL.indigo; wrect(q, -34, -58, 68, 116, 5, 2); q.fill(); q.lineWidth = 7; q.strokeStyle = PAL.ink; q.stroke();
  q.fillStyle = PAL.cream; q.fillRect(-23, -44, 46, 78); q.lineWidth = 4; q.strokeRect(-23, -44, 46, 78);
  q.fillStyle = PAL.ink; q.beginPath(); q.arc(0, 46, 5, 0, 7); q.fill();
  q.fillStyle = PAL.num; q.beginPath(); q.arc(31, -55, 15, 0, 7); q.fill(); q.lineWidth = 5; q.stroke();   // the ping
  q.restore(); q.save(); q.strokeStyle = PAL.ink; q.lineCap = 'round'; q.lineWidth = 6;
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const rr = 70 + k * 18, a0 = s < 0 ? Math.PI - 0.42 : -0.42, a1 = s < 0 ? Math.PI + 0.42 : 0.42; q.beginPath(); q.arc(x, y, rr, a0, a1); q.stroke(); }
  q.restore(); }
function donut(q, x, y, r = 44) { q.save(); q.lineJoin = 'round'; q.strokeStyle = PAL.ink;
  q.fillStyle = PAL.wood; q.beginPath(); q.arc(x, y, r, 0, 7); q.arc(x, y, r * 0.34, 0, 7, true); q.fill('evenodd');
  q.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, rr = r * (0.84 + (i % 2) * 0.07); i ? q.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : q.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  q.arc(x, y, r * 0.42, 0, 7, true); q.fillStyle = PAL.pink; q.fill('evenodd');
  q.lineWidth = 6; q.beginPath(); q.arc(x, y, r, 0, 7); q.stroke(); q.beginPath(); q.arc(x, y, r * 0.34, 0, 7); q.stroke();
  const r2 = rnd(9), cols = [PAL.tee, PAL.teal, PAL.cream, PAL.indigo]; q.lineCap = 'round'; q.lineWidth = 5;
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + 0.3, rr = r * 0.63, ax = x + Math.cos(a) * rr, ay = y + Math.sin(a) * rr, d = r2() * 3;
    q.strokeStyle = cols[i % 4]; q.beginPath(); q.moveTo(ax - Math.cos(d) * 5, ay - Math.sin(d) * 5); q.lineTo(ax + Math.cos(d) * 5, ay + Math.sin(d) * 5); q.stroke(); }
  q.restore(); }
function pushAway(q, x, y) { donut(q, x + 6, y + 4, 38);   // the donut, with a no-entry ring drawn over it in ink
  q.save(); q.strokeStyle = PAL.ink; q.lineWidth = 9; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, 58, 0, 7); q.stroke();
  q.beginPath(); q.moveTo(x - 40, y - 40); q.lineTo(x + 40, y + 40); q.stroke(); q.restore(); }
function downArrow(q, x, y, s = 1, col = PAL.ink, seed = 3) { hand(q, x, y - 34 * s, x, y + 30 * s, 8 * s, col, seed, 1);
  inkLine(q, [[x - 20 * s, y + 10 * s], [x, y + 34 * s], [x + 20 * s, y + 10 * s]], 8 * s, col, seed + 1, 0.5); }

// the brain bookkeeper (same design as test1_discipline/scene.js drawBrain, copied)
function brainPath(q, cx, cy, w, h) { q.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a0 = Math.PI + i / N * Math.PI * 2; const x = cx + Math.cos(a0) * w, y = cy + Math.sin(a0) * h * (Math.sin(a0) > 0 ? 0.82 : 1);
    if (i === 0) q.moveTo(x, y); else { const am = Math.PI + (i - 0.5) / N * Math.PI * 2, bx = cx + Math.cos(am) * w * 1.16, by = cy + Math.sin(am) * h * 1.16 * (Math.sin(am) > 0 ? 0.82 : 1); q.quadraticCurveTo(bx, by, x, y); } }
  q.closePath(); }
function drawBrain(q, bx, by, hands, mood = 'focus') {
  const curl = (x, y, r, a0, a1, w = 7) => { q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, r, a0, a1); q.stroke(); };
  q.save(); q.lineJoin = 'round';
  q.save(); q.translate(bx + 150, by - 120); q.rotate(0.75); q.strokeStyle = PAL.ink; q.lineWidth = 6;
  q.fillStyle = PAL.tee; q.beginPath(); q.rect(-14, -70, 28, 120); q.fill(); q.stroke();
  q.fillStyle = PAL.pink; q.beginPath(); q.rect(-14, -96, 28, 26); q.fill(); q.stroke();
  q.fillStyle = '#F3D2A8'; q.beginPath(); q.moveTo(-14, 50); q.lineTo(14, 50); q.lineTo(0, 86); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(-5, 74); q.lineTo(5, 74); q.lineTo(0, 86); q.closePath(); q.fill(); q.restore();
  brainPath(q, bx, by - 40, 150, 104); q.fillStyle = PAL.pink; q.fill(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.stroke();
  q.strokeStyle = '#B8566E'; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 62); q.stroke();
  curl(bx - 84, by - 100, 24, 3.6, 5.9); curl(bx - 112, by - 50, 18, 4.3, 6.6); curl(bx + 84, by - 100, 24, 3.5, 5.8); curl(bx + 112, by - 50, 18, 2.9, 5.1);
  curl(bx - 52, by - 46, 16, 3.4, 5.6); curl(bx + 52, by - 46, 16, 3.8, 6.0);
  if (mood === 'smug') for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, by - 8], [bx + s * 16, by + 2]], 8, PAL.ink, 70 + s, 0);
  else for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, by - 2], [bx + s * 16, by - 2]], 8, PAL.ink, 70 + s, 0);
  q.strokeStyle = PAL.ink; for (const s of [-1, 1]) { q.fillStyle = '#FFFFFF'; q.lineWidth = 6; q.beginPath(); q.ellipse(bx + s * 36, by + 24, 20, 22, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(bx + s * 36 + 2, by + 32, 9, 0, 7); q.fill();
    if (mood === 'smug') { q.fillStyle = PAL.pink; q.fillRect(bx + s * 36 - 22, by, 44, 18); inkLine(q, [[bx + s * 36 - 20, by + 18], [bx + s * 36 + 20, by + 18]], 6, PAL.ink, 75 + s, 0); } }
  if (mood === 'smug') inkLine(q, [[bx - 22, by + 58], [bx, by + 66], [bx + 24, by + 56]], 7, PAL.ink, 77, 0);
  for (const [[hx, hy], s] of [[hands[0], -1], [hands[1], 1]]) { inkLine(q, [[bx + s * 118, by + 30], [bx + s * 170, by + 58], [hx, hy]], 8, PAL.ink, 80 + s, 0);
    q.fillStyle = PAL.pink; q.lineWidth = 6; q.strokeStyle = PAL.ink; q.beginPath(); q.arc(hx, hy, 17, 0, 7); q.fill(); q.stroke(); }
  q.restore(); }
// the brain as a die-cut sticker (cream border = the sticker's backing), small
const brainSticker = (x, y, s, rot) => q => { q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s);
  const body = () => drawBrain(q, 0, 40, [[-206, 22], [206, 22]], 'focus');
  q.save(); q.shadowColor = PAL.cream; for (const [dx, dy] of [[-14, 0], [14, 0], [0, -14], [0, 14], [-10, -10], [10, 10], [10, -10], [-10, 10]]) { q.save(); q.translate(dx, dy); body(); q.restore(); }
  q.globalCompositeOperation = 'source-atop'; q.fillStyle = PAL.cream; q.fillRect(-400, -400, 800, 800); q.restore();
  q.save(); q.lineWidth = 0; body(); q.restore(); q.restore(); };

// ---------- grain + camera vignette ----------
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = layer(), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 30; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }
function finish(a) { const g = a.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(34,25,43,0)'); g.addColorStop(1, 'rgba(34,25,43,0.28)');
  a.fillStyle = g; a.fillRect(0, 0, W, H); a.save(); a.globalCompositeOperation = 'overlay'; a.globalAlpha = 0.12; a.drawImage(grain(), 0, 0); a.restore(); }

// the shared stack under every notebook frame
function stack(a, o) { desk(a); sheet(a, backBook(o.bookX, o.bookY, o.bookR), { lift: 6, blur: 7 });
  sheet(a, underSheet(-26, 22, -0.035, 11), { lift: 4, blur: 1.6 }); sheet(a, underSheet(30, 12, 0.022, 12), { lift: 5, blur: 1.0 });
  sheet(a, page, { lift: 7 }); }

// ---------- frames ----------
const FR = {};
FR.note_study = a => {
  stack(a, { bookX: 1720, bookY: 140, bookR: 0.18 });
  const L = PG.x + 170;
  sheet(a, q => {   // lettering + icons, printed on the page (no lift)
    const t = txt(q, '2012', L, PG.y + 210, 190, PAL.num);
    hand(q, L - 4, PG.y + 236, L + t.w + 6, PG.y + 232, 9, PAL.num, 17, 3);
    const nx = L + t.w + 50; txt(q, 'Hofmann', nx, PG.y + 128, 88, PAL.ink, 'left', 1440 - nx); txt(q, '& Baumeister', nx, PG.y + 218, 88, PAL.ink, 'left', 1440 - nx);
    // rows: a small ink lead-in, the key word big in the accent with a hand underline
    const rows = [[PG.y + 406, 'pinged people all day', '', ''], [PG.y + 586, 'What are you ', 'CRAVING', '?'], [PG.y + 766, 'What are you ', 'RESISTING', '?']];
    rows.forEach(([y, pre, key, post], i) => { const ix = L + 70, iy = y - 30;
      if (i === 0) phoneIcon(q, ix, iy); else if (i === 1) donut(q, ix, iy, 46); else pushAway(q, ix, iy);
      const tx = L + 200;
      if (!key) { txt(q, pre, tx, y, 88, PAL.ink, 'left', PG.x + PG.w - 60 - tx); return; }
      const sp = 78, sk = 112; const w0 = tw(q, pre, sp), wk = tw(q, key, sk), wp = tw(q, post, sp);
      txt(q, pre, tx, y, sp); txt(q, key, tx + w0, y, sk, PAL.accent); txt(q, post, tx + w0 + wk + 8, y, sp);
      hand(q, tx + w0, y + 22, tx + w0 + wk, y + 17, 10, PAL.accent, 30 + i, 3); });
  });
  sheet(a, sticky(1590, 270, 250, 230, 0.06, PAL.mustard, q => { txt(q, 'no lab,', 0, 2, 50, PAL.ink, 'center'); txt(q, 'just real', 0, 54, 50, PAL.ink, 'center'); txt(q, 'life', 0, 104, 50, PAL.ink, 'center'); }), { lift: 16 });
  sheet(a, clip(1590, 46, 0.1, PAL.terra), { lift: 9 });
  sheet(a, pencil(-270, 1110, -0.3, 560), { lift: 42, blur: 9, alpha: 0.26 });
};
FR.note_result = a => {
  stack(a, { bookX: 170, bookY: 60, bookR: -0.12 });
  const L = PG.x + 170;
  sheet(a, q => {
    const H1 = 'HIGH SELF-CONTROL';
    txt(q, H1, L, PG.y + 140, 112); hand(q, L, PG.y + 164, L + tw(q, H1, 112), PG.y + 160, 8, PAL.ink, 21, 3);
    txt(q, 'reported...', L + 6, PG.y + 232, 66);
    const sw = (x, y, col, seed) => { q.save(); q.lineJoin = 'round'; wrect(q, x, y - 52, 80, 54, seed, 3); q.fillStyle = col; q.fill(); q.lineWidth = 7; q.strokeStyle = PAL.ink; q.stroke(); q.restore(); };
    const ly = PG.y + 316, HI = PAL.num; sw(L + 6, ly, PAL.teal, 390); txt(q, 'LOW self-control', L + 106, ly, 50);
    const l2 = L + 112 + tw(q, 'LOW self-control', 50) + 40; sw(l2, ly, HI, 391); txt(q, 'HIGH self-control', l2 + 100, ly, 50);
    const rows = [['WEAKER', ' desires', PG.y + 450, 0.36], ['LESS', ' inner conflict', PG.y + 650, 0.40], ['LESS', ' resistance', PG.y + 850, 0.33]];
    const bx = L + 20, full = PG.x + PG.w - 200 - bx;
    rows.forEach(([key, rest, y, k], i) => { const wk = tw(q, key, 90); txt(q, key, L, y, 90, PAL.accent); txt(q, rest, L + wk, y, 72);
      const bars = [[y + 16, full, PAL.teal], [y + 64, full * k, HI]];
      bars.forEach(([by, w, col], j) => { q.save(); q.lineJoin = 'round'; wrect(q, bx, by, w, 38, 400 + i * 7 + j, 3); q.fillStyle = col; q.fill(); q.lineWidth = 7; q.strokeStyle = PAL.ink; q.stroke(); q.restore(); });
      downArrow(q, bx + full * k + 56, y + 83, 0.7, PAL.ink, 50 + i); });
  });
  sheet(a, brainSticker(1525, 965, 0.3, 0.1), { lift: 12 });
  sheet(a, clip(1590, 520, 0.08, PAL.sage), { lift: 9 });
  sheet(a, pencil(-270, 1110, -0.3, 560), { lift: 42, blur: 9, alpha: 0.26 });
};

window.FRAMES = ['note_study', 'note_result'];
window.renderFrame = async name => { await document.fonts.load(`700 80px InkHand`); await document.fonts.ready;
  const c = document.getElementById('c'), a = c.getContext('2d'); a.clearRect(0, 0, W, H); FR[name](a); finish(a); return 1; };
