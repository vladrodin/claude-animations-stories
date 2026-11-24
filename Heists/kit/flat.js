// HEISTS FLAT KIT (14 Nov 2026): the Paper Billions-style look, drawn in code. Approved look: brinks-mat/looktest2.
// Everything is drawn on a 1280x720 canvas in screen units. Thin dark outlines, flat fills, lamp glows, tags as props.
// API (all functions draw immediately on the global context X):
//   rr(x,y,w,h,r) path; fs(fill, lineWidth=3) fill+stroke; glow(x,y,r,'rgba(r,g,b,A)',alpha); vignette(); ease(u); lerp(a,b,u); clamp
//   tag(x,y,text,u,size)  dark pop-in tag (u = seconds since it appears / 0.35);  bigText(x,y,text,size,col)  handwritten text
//   card(text,u)  black chapter/quote card with handwritten text
//   person({x,y,s,face:+1|-1,walk:phase|0,pose,hair,hairCol,skin,glasses,shades,tache,beard,eyes,mouth,col,col2,tie,badge,hat,sweat,t,hold})
//      pose: 'stand'|'sit'|'handsUp'|'lie'|'point'|'wave'|'carry'|'phone'|'write'|'kneel';  y = feet (or seat for 'sit')
//      hair: 'short'|'side'|'bald'|'curly'|'long'|'bob'|'wig'|'cap'(police)|'hood'(cloth bag)|'hat'(trilby)|'grey'
//      eyes: 'dot'|'wide'|'shut'|'worry'|'sly'|'down';  mouth: ''|'smile'|'o'|'frown'|'talk'(animated with t)
//   robber({x,y,s,face,walk,arms:'down'|'lift'|'torch'|'carry'|'point',liftU,look,eyes,col,gold,t})  the masked man (never identifiable)
//   animals: fox(x,y,s,face,walk), cat(x,y,s,t), dogShadow(x,y,s,t), gull(x,y,s,t)
//   vehicles: van(x,y,s,face,{sag,lights,wheel}), car(x,y,s,face,col), plane(x,y,s,face,t), bus(x,y,s,face,col), milkFloat(x,y,s,face)
//   props: goldBar(x,y,s,stamp), barStack(x,y,n,s), greyBox(x,y,w,h,lidOpen,gold), paper(x,y,w,h,rot,lines), newspaper(x,y,s,rot,headline),
//          ledger, calendar(x,y,s,top,big), clock(x,y,r,h,m), deskLamp(x,y,s,on), phone(x,y,s), mug(x,y,s,text), ashtray(x,y,s,t),
//          cash(x,y,s), coin(x,y,r,text), suitcase(x,y,s,col), card(x,y,w,h,title,lines), stamp(x,y,text,u,col), pin(x,y,col), crucible, furnace
//   sets: room(wallTop,wallCol,floorCol), windowFrame(x,y,w,h,sky), door(x,y,w,h,col), shelves(x,y,cols,rows,bw,bh), ceilingLamp(x,t,flick),
//         rain(t,n,alpha), streetLamp(x,y,t), fence(y), skyline(y,col,seed), trees(y,t), desk(y,col) — top-down desk: deskTop(t)
//   map: mapEurope(view) — rough coastline shapes; mapPin(x,y,label,u)
const C = document.getElementById('c'), X = C.getContext('2d'), W = 1280, H = 720;
const INK = '#1b1c26', CREAM = '#f1e6c8', SKIN = '#f0c39b', NAVY = '#16203a';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, u) => a + (b - a) * u;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function rr(x, y, w, h, r = 4) { X.beginPath(); X.roundRect(x, y, w, h, r); }
function fs(f, lw = 3) { if (f) { X.fillStyle = f; X.fill(); } if (lw) { X.lineWidth = lw; X.strokeStyle = INK; X.stroke(); } }
function circ(x, y, r) { X.beginPath(); X.arc(x, y, Math.max(0, r), 0, Math.PI * 2); }
function ell(x, y, a, b, rot = 0) { X.beginPath(); X.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, Math.PI * 2); }
function line(x1, y1, x2, y2, lw = 4, col = INK) { X.lineCap = 'round'; X.lineWidth = lw; X.strokeStyle = col; X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); X.stroke(); }
function poly(pts) { X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); }
function glow(x, y, r, col, a) {
  if (a <= 0) return; const g = X.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0));
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore();
}
function shade(alpha, col = '0,0,0') { X.fillStyle = `rgba(${col},${alpha})`; X.fillRect(-200, -200, W + 400, H + 400); }
function vignette(a = 0.55) { const v = X.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); X.fillStyle = v; X.fillRect(0, 0, W, H); }
function shadowAt(x, y, w, a = 0.35) { ell(x, y, w / 2, w / 10); X.fillStyle = `rgba(0,0,0,${a})`; X.fill(); }
// ---------- text ----------
function bigText(x, y, text, size = 40, col = CREAM, align = 'center', font = 'Hand') {
  X.font = `bold ${size}px ${font}`; X.fillStyle = col; X.textAlign = align; X.textBaseline = 'middle'; X.fillText(text, x, y);
}
// ---------- UI RECTS (16 Nov, user: bubbles must never overlap annotations/UI) ----------
// tags, counters and stamps register their box (in canvas pixels) each frame; bubbles pick a free spot. Reset per frame by uiReset().
const UI = { rects: [], frame: 0 };
function uiReset() { UI.rects.length = 0; UI.frame++; }
function uiBox(x0, y0, x1, y1, kind = 'ui', label = '') {   // local coords -> canvas-pixel AABB under the current transform
  const m = X.getTransform(), P = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  const r = { x0: Math.min(...P.map(p => p[0])), y0: Math.min(...P.map(p => p[1])), x1: Math.max(...P.map(p => p[0])), y1: Math.max(...P.map(p => p[1])), kind, label };
  UI.rects.push(r); return r;
}
const uiHit = (a, b, pad = 6) => a.x0 < b.x1 + pad && a.x1 > b.x0 - pad && a.y0 < b.y1 + pad && a.y1 > b.y0 - pad;
function tag(x, y, text, u, size = 26, bg = '#20242f', fg = CREAM) {   // MASKING TAPE (15 Nov, option D): marker writing on torn tape; a red bg -> red tape (legal notes), green -> green tape
  if (u > -40 && u <= 0) { X.save(); X.translate(x, y); X.font = `bold ${size}px Hand`; const w0 = X.measureText(text).width + size * 1.6; uiBox(-w0 / 2, -size * 0.8, w0 / 2, size * 0.8, 'tag', text); X.restore(); }
  if (u <= 0) return; X.save(); X.translate(x, y); const s = ease(u) * (1 + 0.15 * Math.sin(Math.PI * clamp(u)));
  let hsh = 0; for (let i = 0; i < text.length; i++) hsh = (hsh * 31 + text.charCodeAt(i)) % 997;
  X.rotate((hsh % 9 - 4) * 0.011); X.scale(s, s); X.font = `bold ${size}px Hand`; const w = X.measureText(text).width + size * 1.6, h = size * 1.6;
  { X.save(); X.scale(1 / Math.max(s, 0.01), 1 / Math.max(s, 0.01)); uiBox(-w / 2, -h / 2, w / 2, h / 2, 'tag', text); X.restore(); }
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(bg || ''), rgb = m ? m.slice(1).map(v => parseInt(v, 16)) : [32, 36, 47];
  const red = rgb[0] > rgb[1] + 40 && rgb[0] > rgb[2] + 30, green = rgb[1] > rgb[0] + 30 && rgb[1] > rgb[2];
  X.beginPath(); X.moveTo(-w / 2, -h / 2); for (let i = 0; i <= 6; i++) X.lineTo(-w / 2 + ((i + hsh) % 2) * 6, -h / 2 + i * h / 6); for (let i = 6; i >= 0; i--) X.lineTo(w / 2 - ((i + hsh + 1) % 2) * 6, -h / 2 + i * h / 6); X.closePath();
  X.save(); X.shadowColor = 'rgba(0,0,0,.35)'; X.shadowOffsetY = 3; X.shadowBlur = 4; X.fillStyle = red ? 'rgba(200,60,45,.94)' : green ? 'rgba(70,150,90,.94)' : 'rgba(232,214,160,.94)'; X.fill(); X.restore();
  bigText(0, 2, text, size, red || green ? '#fff' : '#1b1c26'); X.restore();
}
function card(text, u, sub) {   // black card, handwritten line typing on
  X.fillStyle = '#050608'; X.fillRect(0, 0, W, H);
  const n = Math.floor(text.length * clamp(u * 1.6)); bigText(W / 2, H / 2, text.slice(0, n), 46, '#f4f1ea');
  if (sub) bigText(W / 2, H / 2 + 60, sub, 26, 'rgba(244,241,234,.6)');
}
function counter(x, y, value, u, size = 64, col = '#f2c14e', prefix = '', suffix = '') {   // a number that counts up
  const v = Math.round(value * ease(u)); bigText(x, y, prefix + v.toLocaleString('en-GB') + suffix, size, col);
  X.font = `bold ${size}px Hand`; const cw = X.measureText(prefix + value.toLocaleString('en-GB') + suffix).width; uiBox(x - cw / 2, y - size * 0.6, x + cw / 2, y + size * 0.6, 'counter');
}
// ---------- PICTURE BUBBLES (15 Nov, user: "visual cues of what they'd say") ----------
// Words (15 Nov, user: "add some text in the bubbles"): short generic lines only, mostly for the masked robbers; never a named person's invented words.
// bubble(x, y, items, u, {tail:[tx,ty], kind:'say'|'think'|'shout', s})  x,y = bubble centre; tail points at the speaker's head; u 0..1 pops it in
// items: array of '!', '?', '!?', '...', 'lock', 'mug', 'dial', 'clock', 'gold', 'tree', 'pound', 'down', 'note'
const BUB_SPOT = new Map();
const BUB_ICONS = ['lock','mug','dial','clock','gold','tree','down'];
function bubIcon(k, x, y, s) {
  X.save(); X.translate(x, y); X.scale(s, s); X.lineJoin = 'round';
  if (k === 'lock') { X.beginPath(); X.arc(0, -10, 11, Math.PI, 0); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); rr(-16, -10, 32, 26, 4); fs('#c9a24a', 3); circ(0, 2, 3.5); fs(INK, 0); }
  else if (k === 'mug') { rr(-14, -16, 26, 30, 4); fs('#e8e2d3', 3); X.beginPath(); X.arc(14, -1, 8, -Math.PI / 2, Math.PI / 2); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); for (const d of [-6, 2]) { X.beginPath(); X.moveTo(d, -22); X.quadraticCurveTo(d + 5, -28, d, -34); X.lineWidth = 2.5; X.strokeStyle = '#8a8f97'; X.stroke(); } }
  else if (k === 'dial') { circ(0, 0, 17); fs('#c9ccd2', 3); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(Math.cos(a) * 11, Math.sin(a) * 11, Math.cos(a) * 15, Math.sin(a) * 15, 2); } circ(0, 0, 5); fs('#6d737d', 2); poly([[-4, -22], [4, -22], [0, -16]]); fs('#d0392b', 1.5); }
  else if (k === 'clock') { circ(0, 0, 17); fs('#f4efe2', 3); line(0, 0, 0, -11, 3); line(0, 0, 8, 3, 3); }
  else if (k === 'gold') { poly([[-20, 9], [20, 9], [15, -5], [-15, -5]]); fs('#f2b632', 2.5); poly([[-15, -5], [15, -5], [12, -10], [-12, -10]]); fs('#ffd35c', 2); }
  else if (k === 'tree') { poly([[0, -22], [14, 0], [6, 0], [16, 14], [-16, 14], [-6, 0], [-14, 0]]); fs('#3f8f4f', 2.5); rr(-3, 14, 6, 7, 1); fs('#6b4a2e', 2); circ(0, -24, 3.5); fs('#f2c14e', 1.5); for (const [a, b] of [[-6, 5], [7, 9], [-2, -6]]) { circ(a, b, 2.5); fs('#d0392b', 0); } }
  else if (k === 'down') { line(0, -16, 0, 12, 5); poly([[-9, 6], [9, 6], [0, 18]]); fs(INK, 0); }
  else if (k.length > 2 && !['...', 'pound', 'note'].includes(k)) bigText(0, 2, k, 30, INK, 'center', 'Hand');   // a short line of text
  else bigText(0, 2, k === 'pound' ? '£' : k === 'note' ? '♪' : k, 34, k === '!' || k === '!!' || k === '!?' ? '#c0392b' : INK, 'center', 'Hand');
  X.restore();
}
function bubble(x, y, items, u, o = {}) {
  if (u <= 0) return; const kind = o.kind || 'say', s = (o.s || 1) * easeOutBack(clamp(u)), n = items.length;
  X.font = 'bold 30px Hand'; const iw = items.map(k => BUB_ICONS.includes(k) || k === 'pound' || k === 'note' || k.length <= 2 ? 42 : X.measureText(k).width + 14);   // text items are measured
  const w = 36 + iw.reduce((a, b) => a + b, 0), h = 58;
  { const key = o.key || items.join('|') + '@' + Math.round(x) + ',' + Math.round(y), sc = o.s || 1;
    let pick = BUB_SPOT.get(key);
    if (!pick || pick.frame < UI.frame - 3) {   // decide on the first frame of a showing and keep it while it stays up
      const cand = [[0, 0], [0, -90], [0, 90], [-220, 0], [220, 0], [-220, -90], [220, -90], [0, -180], [-220, 90], [220, 90], [0, 180], [-220, 180], [220, 180], [-380, 0], [380, 0], [0, 270], [-380, 180], [380, 180]];
      const cw = C.width, ch = C.height; pick = null; let best = null;
      for (const [dx, dy] of cand) { X.save(); X.translate(x + dx, y + dy); X.scale(sc, sc); const r = { ...uiBox(-w / 2 - 40, -h / 2 - 34, w / 2 + 40, h / 2 + 34, 'probe') }; UI.rects.pop(); X.restore();
        const out = r.x0 < 8 || r.y0 < 8 || r.x1 > cw - 8 || r.y1 > ch - 8, ov = UI.rects.reduce((a, q) => a + (uiHit(r, q) ? Math.max(0, Math.min(r.x1, q.x1) - Math.max(r.x0, q.x0)) * Math.max(0, Math.min(r.y1, q.y1) - Math.max(r.y0, q.y0)) + 1 : 0), 0);
        if (!out && !ov) { pick = { dx, dy }; break; } if (!out && (!best || ov < best.ov)) best = { dx, dy, ov }; }
      if (!pick) { pick = best ? { dx: best.dx, dy: best.dy } : { dx: 0, dy: 0 }; console.warn('bubble: no free spot for', key); }
    }
    pick.frame = UI.frame; BUB_SPOT.set(key, pick); x += pick.dx; y += pick.dy; }
  X.save(); X.translate(x, y); X.scale(s, s); const [tx, ty] = o.tail ? [(o.tail[0] - x) / s, (o.tail[1] - y) / s] : [-30, 60];
  X.fillStyle = '#fbf8ef'; X.strokeStyle = INK; X.lineWidth = 3;
  if (kind === 'think') { for (let i = 1; i <= 2; i++) { circ(tx * (0.3 + i * 0.22), ty * (0.3 + i * 0.22), 4 + (3 - i) * 4); X.fill(); X.stroke(); } }
  else { const a = Math.atan2(ty, tx), L = Math.hypot(tx, ty); X.beginPath(); X.moveTo(Math.cos(a + 1.6) * 12, Math.sin(a + 1.6) * 12); X.lineTo(tx * 0.85, ty * 0.85); X.lineTo(Math.cos(a - 1.6) * 12, Math.sin(a - 1.6) * 12); X.closePath(); X.fill(); X.stroke(); }
  X.beginPath();
  if (kind === 'shout') { const R = w / 2 + 34, r2 = h / 2 + 26; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, k = i % 2 ? 0.86 : 1.06; X.lineTo(Math.cos(a) * R * k, Math.sin(a) * r2 * k); } X.closePath(); }
  else if (kind === 'think') { const lr = Math.max(16, h * 0.32); for (let i = 0; i < 11; i++) { const a = i * Math.PI * 2 / 11; X.moveTo(Math.cos(a) * w * 0.5 + lr, Math.sin(a) * h * 0.46); X.arc(Math.cos(a) * w * 0.5, Math.sin(a) * h * 0.46, lr, 0, Math.PI * 2); } }   // 16 Nov: lobes ring the whole text box (the left lobe seam showed through 'All')
  else X.ellipse(0, 0, w / 2 + 6, h / 2 + 4, 0, 0, Math.PI * 2);
  if (kind === 'think') X.lineWidth = 6; X.fill(); X.stroke(); if (kind === 'think') { X.fill(); X.lineWidth = 3; }   // cloud: stroke the lobes wide, then fill over the inner seams
  if (kind === 'think') { X.beginPath(); X.ellipse(0, 0, w * 0.5, h * 0.46, 0, 0, Math.PI * 2); X.fill(); }
  if (kind !== 'think') { X.save(); X.beginPath(); X.moveTo(Math.cos(Math.atan2(ty, tx) + 1.4) * 10, Math.sin(Math.atan2(ty, tx) + 1.4) * 10); X.lineTo(Math.cos(Math.atan2(ty, tx) - 1.4) * 10, Math.sin(Math.atan2(ty, tx) - 1.4) * 10); X.lineWidth = 5; X.strokeStyle = '#fbf8ef'; X.stroke(); X.restore(); }   // hide the seam where the tail joins
  let cx = -w / 2 + 18; items.forEach((k, i) => { bubIcon(k, cx + iw[i] / 2, 0, 1); cx += iw[i]; });
  { X.save(); X.scale(1 / s, 1 / s); X.scale(o.s || 1, o.s || 1); uiBox(-w / 2 - 40, -h / 2 - 34, w / 2 + 40, h / 2 + 34, 'bubble'); X.restore(); } X.restore();
}
// a bubble that pops in at time `from` (seconds into the cut) and out shortly before the cut ends
function bubbleAt(c, from, x, y, items, o = {}) { const u = (c.tc - from) / 0.3, out = clamp((c.dur - 0.25 - c.tc) / 0.2); if (out <= 0) return; bubble(x, y, items, Math.min(u, 1) * out, o); }
// ---------- people ----------
function head(o, hy, f) {
  const R = 58, skin = o.skin || SKIN;
  if (o.hair === 'hood') { circ(0, hy, R + 4); fs('#c8b38a'); X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 2; for (let i = -2; i <= 2; i++) { X.beginPath(); X.moveTo(i * 18, hy - R); X.lineTo(i * 22, hy + R); X.stroke(); }
    line(-30, hy + R - 8, 30, hy + R - 8, 3); return; }
  // hair behind
  const hc = o.hairCol || '#3b2a20';
  if (o.hair === 'long' || o.hair === 'bob') { rr(-R - 6, hy - R - 4, 2 * R + 12, o.hair === 'long' ? 2 * R + 30 : 2 * R - 4, 30); fs(hc); }
  if (o.hair === 'wig') { for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { ell(k * (R + 2), hy + 6 + i * 20, 16, 12); fs('#eeeae0', 2.5); } }
  circ(0, hy, R); fs(skin);
  { const L = o.light !== undefined ? o.light : window.LIGHT; if (L != null) headLight(hy, R, L, o.rim || window.RIM_COL || RIM); }   // shading on the skin only: hair, caps and hats drawn after cover it (15 Nov)
  // hair on top
  if (o.hair === 'short' || o.hair === 'side' || !o.hair) { X.beginPath(); X.arc(0, hy, R, Math.PI * 1.05, Math.PI * 1.95); X.quadraticCurveTo(o.hair === 'side' ? 20 * f : 0, hy - R * 0.55, -R * 0.98, hy - 10); fs(hc); }
  if (o.hair === 'curly') { for (let i = 0; i < 7; i++) { circ(-R * 0.8 + i * R * 0.27, hy - R * 0.75 + (i % 2) * 6, 17); fs(hc, 2); } }
  if (o.hair === 'grey') { X.beginPath(); X.arc(0, hy, R, Math.PI * 1.1, Math.PI * 1.9); X.quadraticCurveTo(0, hy - R * 0.5, -R * 0.95, hy - 14); fs('#c9c9c9'); }
  if (o.hair === 'bob') { X.beginPath(); X.arc(0, hy, R + 2, Math.PI, Math.PI * 2); X.lineTo(R + 2, hy - 8); X.quadraticCurveTo(0, hy - R * 0.2, -R - 2, hy - 8); fs(hc); }
  if (o.hair === 'long') { X.beginPath(); X.arc(0, hy, R + 2, Math.PI, Math.PI * 2); X.quadraticCurveTo(0, hy - R * 0.3, -R - 2, hy); fs(hc); }
  if (o.hair === 'wig') { X.beginPath(); X.arc(0, hy, R + 4, Math.PI * 1.02, Math.PI * 1.98); X.quadraticCurveTo(0, hy - R * 0.55, -R - 3, hy - 8); fs('#eeeae0'); }
  if (o.hair === 'cap') { X.beginPath(); X.moveTo(-R - 4, hy - 22); X.lineTo(R + 4, hy - 22); X.lineTo(R * 0.8, hy - R - 18); X.lineTo(-R * 0.8, hy - R - 18); X.closePath(); fs('#1c2540'); rr(-R - 10, hy - 28, 2 * R + 20, 12, 5); fs('#111'); circ(0, hy - R + 4, 8); fs('#d8c070', 2); }
  if (o.hair === 'hat') { rr(-R * 0.75, hy - R - 22, R * 1.5, 44, 12); fs(o.hatCol || '#4a4036'); rr(-R - 16, hy - R + 14, 2 * R + 32, 12, 6); fs(o.hatCol || '#4a4036'); }
  // face
  const ex = 14 * f, ey = hy - 2, e = o.eyes || 'dot';
  const fear = o.fear ?? (window.FEAR_FOR ? window.FEAR_FOR(o) : false);
  if (fear) {   // 16 Nov, user: "facial expressions are super important... I do not feel that they were scared"
    const T = window.CUR_T || o.t || 0, jx = Math.sin(T * 53) * 1.4, jy = Math.cos(T * 41) * 1.1;
    for (const k of [-1, 1]) { const x = ex + k * 18;
      ell(x, ey, 10, 12.5); fs('#fff', 2.5); circ(x + jx + 2 * f, ey - 2 + jy, 3.2); fs(INK, 0);   // big whites, tiny shaking pupils
      line(x - k * 9, ey - 26, x + k * 9, ey - 16, 3.5); }                                          // brows steep up in the middle
    rr(ex - 15, ey + 22, 30, 17, 7); fs('#4a1f22', 2.5); rr(ex - 12, ey + 24, 24, 6, 2); fs('#f6f1e4', 0);   // open grimace, top teeth
    for (const k of [-1, 1]) { const sx = k * 44 + ex * 0.3, sy = hy - 26 + ((T * 0.9 + (k + 1) * 0.35) % 1) * 22;   // sweat beads sliding down
      X.beginPath(); X.moveTo(sx, sy - 10); X.quadraticCurveTo(sx - 7, sy + 2, sx, sy + 5); X.quadraticCurveTo(sx + 7, sy + 2, sx, sy - 10); fs('#bfe3ff', 2); }
    return;
  }
  for (const k of [-1, 1]) {
    const x = ex + k * 18;
    if (e === 'shut') { line(x - 6, ey, x + 6, ey, 3); }
    else if (e === 'wide') { circ(x, ey, 9); fs('#fff', 2); circ(x + 2 * f, ey, 4); fs(INK, 0); }
    else if (e === 'down') { ell(x, ey + 4, 4.5, 4); fs(INK, 0); }
    else { ell(x, ey, 4.5, 6); fs(INK, 0); }
    if (e === 'worry') line(x - 8, ey - 14 - k * 3 * f, x + 8, ey - 14 + k * 3 * f, 3);
    if (e === 'sly') line(x - 8, ey - 10, x + 8, ey - 7, 3);
  }
  if (o.glasses) { for (const k of [-1, 1]) { circ(ex + k * 18, ey, 12); fs(null, 3); } line(ex - 6, ey, ex + 6, ey, 3); }
  if (o.shades) { for (const k of [-1, 1]) { rr(ex + k * 18 - 14, ey - 9, 28, 17, 6); fs('#111', 2); } line(ex - 4, ey - 4, ex + 4, ey - 4, 3); }
  if (o.tache) { X.beginPath(); X.ellipse(ex, ey + 22, 16, 6, 0, Math.PI, 0); fs(o.hairCol || '#3b2a20', 2); }
  if (o.beard) { X.beginPath(); X.arc(ex * 0.5, hy + 14, R * 0.75, 0.1 * Math.PI, 0.9 * Math.PI); fs(o.hairCol || '#3b2a20', 2.5); }
  const m = o.mouth || '', my = ey + 30;
  if (m === 'smile') { X.beginPath(); X.arc(ex, my - 8, 10, 0.2 * Math.PI, 0.8 * Math.PI); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); }
  if (m === 'frown') { X.beginPath(); X.arc(ex, my + 6, 9, 1.2 * Math.PI, 1.8 * Math.PI); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); }
  if (m === 'o') { ell(ex, my, 6, 8); fs('#5a2a2a', 2.5); }
  if (m === 'talk') { const h = 2 + 6 * Math.abs(Math.sin((o.t || 0) * 11)); ell(ex, my, 7, h); fs('#5a2a2a', 2.5); }
  if (o.sweat) { X.beginPath(); X.moveTo(-ex - 34, hy - 30); X.quadraticCurveTo(-ex - 42, hy - 14, -ex - 34, hy - 10); X.quadraticCurveTo(-ex - 26, hy - 14, -ex - 34, hy - 30); fs('#bfe3ff', 2); }
}
// ---------- LIGHT SHADING (15 Nov, art sheet v3; opt-in) ----------
// o.light = direction TO the key light in radians, screen space (0 = light on the right, Math.PI = left, -Math.PI/2 = above).
// The side away from the lamp gets one cool navy shadow tone and the lit edge a thin warm rim, so the shading follows the scene's light.
const SHADOW = 'rgba(16,26,56,.48)', RIM = 'rgba(255,212,140,.95)';
function headLight(hy, R, ang, rim = RIM) {
  const dx = Math.cos(ang) * R * 0.42, dy = Math.sin(ang) * R * 0.42;
  X.save(); circ(0, hy, R - 1.5); X.clip();
  X.beginPath(); X.rect(-R * 2, hy - R * 2, R * 4, R * 4); X.arc(dx, hy + dy, R * 1.1, 0, Math.PI * 2); X.fillStyle = SHADOW; X.fill('evenodd'); X.restore();
  X.save(); X.beginPath(); X.arc(0, hy, R, ang - 0.75, ang + 0.75); X.lineWidth = 3.5; X.lineCap = 'round'; X.strokeStyle = rim; X.stroke(); X.restore();
}
function bodyLight(x, y, w, h, r, ang, rim = RIM) {
  const dx = Math.cos(ang) * w * 0.42, dy = Math.sin(ang) * h * 0.15;
  X.save(); rr(x + 1.5, y + 1.5, w - 3, h - 3, r); X.clip();
  X.beginPath(); X.rect(x - w, y - h, w * 3, h * 3); X.roundRect(x + dx, y + dy - h * 0.05, w, h * 1.1, r); X.fillStyle = SHADOW; X.fill('evenodd'); X.restore();
  const ex = Math.cos(ang) > 0 ? x + w - 5 : x + 5; if (Math.abs(Math.cos(ang)) > 0.3) line(ex, y + r, ex, y + h - r, 3, rim.replace('.95', '.55'));
}
function glint(x, y, s = 1, t = 0) {   // a 4-point sparkle on gold, turning slowly
  const k = s * (0.75 + 0.25 * Math.sin(t * 5 + x)); X.save(); X.translate(x, y); X.rotate(t * 0.6); X.scale(k, k);
  X.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 4 : 18; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath();
  X.fillStyle = '#fff7d6'; X.fill(); X.restore(); glow(x, y, 30 * s, 'rgba(255,220,120,A)', 0.5);
}
// ---------- MOTION (14 Nov, user: "refine animations"): every figure gets these without the caller asking ----------
// walks: the leg phase comes from the x position, so feet never slide (one full stride cycle = 124 px x scale);
// knees bend on the swinging leg, arms swing against the legs, the body rises at each passing position.
// idle: breathing, a slow weight shift, a small head tilt, blinks every few seconds; each figure on its own clock (seed).
const easeOutBack = u => { u = clamp(u); const c1 = 1.9; return 1 + (c1 + 1) * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
function seedOf(o) { let h = 0; const k = String(o.col || '') + String(o.hair || '') + (o.skin || ''); for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 997; return h * 0.37 + (o.y || 0) * 0.71 + (o.s || 1) * 5.3 + (o.seed || 0); }
function motionOf(o) {
  const s = o.s || 1, t = o.t || 0, sd = seedOf(o), walking = !!o.walk;
  const phase = walking ? (o.walkInPlace ? o.walk : (o.x / (124 * s)) * Math.PI * 2) : 0;
  return { sd, walking, phase,
    bob: walking ? 2 - 5 * Math.pow(Math.cos(phase), 2) : 0,
    breathe: Math.sin(t * 2.1 + sd) * 1.6, shift: walking ? 0 : Math.sin(t * 0.6 + sd) * 2.2,
    tilt: walking ? Math.sin(phase) * 0.03 : Math.sin(t * 0.8 + sd) * 0.035,
    blink: ((t + sd) % 3.4) < 0.11,
    swing: k => walking ? -Math.sin(phase + (k > 0 ? 0 : Math.PI)) * 20 * k : Math.sin(t * 1.3 + sd + k) * 2 };
}
function legsOf(m, hip, f, col, shoe, hx = 0) {   // two-segment stick legs with knees
  for (const k of [1, -1]) {
    const lp = m.phase + (k > 0 ? 0 : Math.PI), a = m.walking ? Math.sin(lp) * 0.42 : 0, lift = m.walking ? Math.max(0, Math.cos(lp)) * 12 : 0;
    const fx = k * 9 + Math.sin(a) * 70 * f, fy = hip + Math.cos(a) * 70 - lift, kx = k * 9 + hx * 0.5 + Math.sin(a) * 35 * f + f * lift * 0.9, ky = hip + 35 - lift * 0.4;
    X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 5; X.strokeStyle = col; X.beginPath(); X.moveTo(k * 9 + hx, hip); X.lineTo(kx, ky); X.lineTo(fx, fy); X.stroke();
    ell(fx + 6 * f, fy - 3, 11, 6); fs(shoe, 2.5);
  }
}
function mitten(x, y, col = SKIN) { circ(x, y, 8.5); fs(col, 2.5); }
function person(o) {
  const s = o.s || 1, f = o.face ?? 1, pose = o.pose || 'stand', walk = o.walk || 0, t = o.t || 0;
  X.save(); X.translate(o.x, o.y); X.scale(s, s);
  if (o.fear ?? (window.FEAR_FOR && window.FEAR_FOR(o))) X.translate(Math.sin((window.CUR_T || t) * 47) * 1.8, 0);   // a scared body trembles
  if (pose === 'lie') { X.rotate(-Math.PI / 2 * f); X.translate(0, 0); }
  const m = motionOf(o), upU = pose === 'handsUp' ? (o.up ?? 1) : 0, hop = upU > 0 && upU < 1 ? Math.sin(upU * Math.PI) * 7 : 0;
  const sit = pose === 'sit', kneel = pose === 'kneel', hx = (sit || kneel) ? 0 : m.shift;
  const hip = sit ? -6 : kneel ? -40 : -70 + m.bob - hop, legCol = o.legCol || INK, hand = o.handCol || SKIN;
  // legs
  if (sit) { for (const k of [1, -1]) { line(k * 9, hip, k * 9 + 34 * f, hip, 5); line(k * 9 + 34 * f, hip, k * 9 + 34 * f, hip + 52, 5); ell(k * 9 + 40 * f, hip + 54, 11, 6); fs(o.shoe || '#2a2a2a', 2.5); } }
  else if (kneel) { for (const k of [1, -1]) { line(k * 9, hip, k * 9 + 10 * f, hip + 38, 5); line(k * 9 + 10 * f, hip + 38, k * 9 - 26 * f, hip + 40, 5); } }
  else legsOf(m, hip, f, legCol, o.shoe || '#2a2a2a', hx);
  // body (breathing stretches it a little; the weight shift moves it over the feet)
  X.save(); X.translate(hx, 0);
  const bw = o.wide ? 76 : 60, bh = 84 + m.breathe, by = hip - bh + 6;
  rr(-bw / 2, by, bw, bh, 22); fs(o.col || '#3d5a80');
  if (o.col2) { X.beginPath(); X.moveTo(-12, by + 2); X.lineTo(0, by + 30); X.lineTo(12, by + 2); X.closePath(); fs(o.col2, 2); }
  if (o.tie) { X.beginPath(); X.moveTo(-4, by + 6); X.lineTo(4, by + 6); X.lineTo(6, by + 40); X.lineTo(0, by + 48); X.lineTo(-6, by + 40); X.closePath(); fs(o.tie, 2); }
  if (o.badge) { rr(10 * f - 8, by + 18, 16, 14, 3); fs(o.badge, 2); }
  { const L = o.light !== undefined ? o.light : window.LIGHT; if (L != null) bodyLight(-bw / 2, by, bw, bh, 22, L); }
  if (o.robe) { rr(-bw / 2 - 6, by - 2, bw + 12, bh + 30, 18); fs(o.robe); rr(-8, by, 16, 18, 4); fs('#fff', 2); }
  // arms
  const sh = by + 12, arm = (sx, sy, ex, ey) => { line(sx, sy, ex, ey, 5); mitten(ex, ey, hand); };
  if (pose === 'handsUp') { const k = easeOutBack(upU), j = upU >= 1 ? Math.sin(t * 9) * 2 : 0; arm(-24, sh, lerp(-34, -78, k), lerp(sh + 60, sh - 46, k) + j); arm(24, sh, lerp(34, 78, k), lerp(sh + 60, sh - 46, k) - j); }   // out to the sides: clear of the big head; o.up 0..1 animates it
  else if (pose === 'point') { arm(-26 * f, sh + 4, -32 * f, sh + 58); arm(24 * f, sh, 92 * f, sh - 10); }
  else if (pose === 'wave') { arm(-26 * f, sh + 4, -32 * f, sh + 58); arm(24 * f, sh, 60 * f, sh - 54 + Math.sin(t * 10) * 10); }
  else if (pose === 'carry') { arm(-24, sh, 30 * f, sh + 34); arm(24, sh, 52 * f, sh + 30); if (o.hold) o.hold(46 * f, sh + 24); }
  else if (pose === 'phone') { arm(-26 * f, sh + 4, -32 * f, sh + 58); arm(24 * f, sh, 26 * f, sh - 70); rr(18 * f - 8, sh - 98, 16, 40, 6); fs('#222', 2); }
  else if (pose === 'write' || sit) { const w = pose === 'write' ? Math.sin(t * 14) * 4 : 0; arm(-22 * f, sh, 40 * f + w, sh + 46); arm(22 * f, sh, 64 * f - w, sh + 44); if (o.hold) o.hold(60 * f, sh + 40); }
  else { arm(-26, sh + 4, -34 + m.swing(-1), sh + 60); arm(26, sh + 4, 34 + m.swing(1), sh + 60); if (o.hold) o.hold(34 * f, sh + 60); }
  // head: tilts a little, blinks
  const eyesNow = m.blink && ['dot', 'wide', 'worry', 'sly', 'down', undefined].includes(o.eyes) ? 'shut' : o.eyes;
  X.save(); X.translate(0, by + 4); X.rotate(m.tilt); X.translate(0, -(by + 4)); head(eyesNow === o.eyes ? o : Object.assign({}, o, { eyes: eyesNow }), by - 52, f); X.restore();
  X.restore(); X.restore();
}
function robber(o) {
  const s = o.s || 1, f = o.face ?? 1, walk = o.walk || 0;
  X.save(); X.translate(o.x, o.y); X.scale(s, s);
  const m = motionOf(o), hip = -70 + m.bob, hx = m.shift;
  legsOf(m, hip, f, INK, '#3a2d24', hx);
  X.save(); X.translate(hx, 0); X.rotate((o.lean || 0) * f);
  rr(-30, hip - 78 - m.breathe, 60, 84 + m.breathe, 22); fs(o.col || '#2c3f63');
  { const L = o.light !== undefined ? o.light : window.LIGHT; if (L != null) bodyLight(-30, hip - 78 - m.breathe, 60, 84 + m.breathe, 22, L); }
  const arm = (sx, sy, ex, ey) => { line(sx, sy, ex, ey, 5); circ(ex, ey, 8.5); fs('#5b4636', 2.5); };
  const sh = hip - 66;
  if (o.arms === 'lift') { const u = o.liftU || 0; arm(-22, sh, lerp(-6, 30, u) * f + 40 * f, lerp(sh + 64, sh - 6, u)); arm(22, sh, lerp(30, 64, u) * f + 20 * f, lerp(sh + 60, sh - 2, u)); }
  else if (o.arms === 'torch') { arm(-26 * f, sh + 4, -34 * f, sh + 58); arm(24 * f, sh + 4, 56 * f, sh + 26); X.save(); X.translate(56 * f, sh + 22); X.rotate(f > 0 ? -0.15 : Math.PI + 0.15); rr(-4, -8, 34, 16, 4); fs('#2a2a2e', 2.5); X.restore(); }
  else if (o.arms === 'carry') { arm(-24, sh, 30 * f, sh + 30); arm(24, sh, 54 * f, sh + 26); if (o.hold) o.hold(44 * f, sh + 20); }
  else if (o.arms === 'point') { const jab = Math.max(0, Math.sin((o.t || 0) * 2.3 + m.sd)) ** 6 * 12; arm(-26 * f, sh + 4, -32 * f, sh + 58); arm(24 * f, sh, (92 + jab) * f, sh - 4 - jab * 0.3); if (o.hold) o.hold((92 + jab) * f, sh - 4); }
  else { arm(-26, sh + 4, -34 + m.swing(-1), sh + 60); arm(26, sh + 4, 34 + m.swing(1), sh + 60); if (o.hold) o.hold(34, sh + 60); }
  const hy = hip - 78 - 62 - m.breathe; X.save(); X.translate(0, hy + 60); X.rotate(m.tilt); X.translate(0, -(hy + 60));
  circ(0, hy, 64); fs('#23232b');
  X.save(); circ(0, hy, 62); X.clip(); X.strokeStyle = 'rgba(255,255,255,.05)'; X.lineWidth = 3; for (let i = -60; i < 64; i += 11) { X.beginPath(); X.moveTo(i, hy - 70); X.lineTo(i + 4, hy + 70); X.stroke(); } X.restore();
  circ(0, hy - 64, 9); fs('#23232b', 2.5);
  const ex = 14 * f + (o.look || 0) * 4; if (!o.back) { rr(-46 + ex * 0.4, hy - 16, 92, 30, 15); fs('#e8b98f', 2.5); }   // o.back: seen from behind, no eye slot
  const e = o.back ? 0 : (o.eyes || 1); for (const k of [-1, 1]) { ell(ex + k * 19, hy - 1, 5 * e, (m.blink ? 1.2 : 6.5) * e); fs(INK, 0); }
  { const L = o.light !== undefined ? o.light : window.LIGHT; if (L != null) headLight(hy, 64, L - m.tilt, 'rgba(200,215,240,.6)'); }
  if (o.gold) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createLinearGradient(0, hy + 70, 0, hy - 50); g.addColorStop(0, `rgba(255,180,40,${0.55 * o.gold})`); g.addColorStop(1, 'rgba(255,180,40,0)'); X.fillStyle = g; circ(0, hy, 64); X.fill(); X.restore(); }
  X.restore(); X.restore(); X.restore();
}
// a gloved hand alone (for close-ups): wrist from direction ang (radians), mitten at x,y
function glovedHand(x, y, s = 1, ang = Math.PI / 2, col = '#5b4636', sleeve = '#2c3f63') {
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(ang);
  rr(-26, 30, 52, 220, 18); fs(sleeve); circ(0, 0, 38); fs(col, 3); ell(-30, 6, 14, 22, 0.4); fs(col, 3); X.restore();
}
// ---------- animals ----------
function fox(x, y, s = 1, f = 1, walk = 0) { X.save(); X.translate(x, y); X.scale(s * f, s); const b = Math.sin(walk) * 0.5;
  for (const k of [-1, 1]) { line(-22 + k * 4, -24, -22 + k * 4 + Math.sin(b * k) * 10, 0, 4); line(18 + k * 4, -24, 18 + k * 4 - Math.sin(b * k) * 10, 0, 4); }
  ell(0, -30, 34, 14); fs('#d9772b'); X.beginPath(); X.moveTo(-30, -34); X.quadraticCurveTo(-70, -50 + Math.sin(walk) * 4, -66, -20); X.quadraticCurveTo(-48, -26, -30, -26); fs('#d9772b'); ell(-64, -24, 6, 5); fs('#fff', 2);
  circ(36, -42, 14); fs('#d9772b'); poly([[48, -46], [66, -38], [48, -34]]); fs('#d9772b'); poly([[28, -52], [32, -70], [40, -54]]); fs('#d9772b'); circ(40, -44, 2.5); fs(INK, 0); X.restore(); }
function cat(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, -18, 30, 18); fs('#555'); circ(26, -34, 14); fs('#555'); poly([[16, -44], [18, -58], [26, -46]]); fs('#555'); poly([[28, -46], [36, -58], [38, -42]]); fs('#555');
  X.beginPath(); X.moveTo(-28, -14); X.quadraticCurveTo(-56, -20 + Math.sin(t * 2) * 8, -48, -44); X.lineWidth = 6; X.strokeStyle = '#555'; X.stroke(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke();
  const bl = (t % 4) < 0.15; for (const k of [0, 1]) bl ? line(24 + k * 9, -36, 30 + k * 9, -36, 2) : (circ(26 + k * 9, -36, 2.4), fs(INK, 0)); X.restore(); }
function dogShadow(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.6)'; ell(0, -40, 60, 26); X.fill(); circ(58, -66, 24); X.fill(); poly([[52, -86], [60, -110], [70, -86]]); X.fill(); for (const k of [-40, -20, 20, 40]) X.fillRect(k - 4, -30, 9, 34); X.restore(); }
function gull(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); const a = Math.sin(t * 6) * 10; X.lineWidth = 4; X.strokeStyle = '#eee'; X.beginPath(); X.moveTo(-30, -a); X.quadraticCurveTo(-14, -12 - a * 0.3, 0, 0); X.quadraticCurveTo(14, -12 - a * 0.3, 30, -a); X.stroke(); X.restore(); }
// ---------- vehicles ----------
function wheel(x, y, r, t = 0) { circ(x, y, r); fs('#1a1a1e'); circ(x, y, r * 0.55); fs('#8a8f97', 2); circ(x, y, r * 0.3); fs('#5d636b', 1.5); for (let k = 0; k < 5; k++) { const a = k * Math.PI * 0.4 + t; circ(x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42, r * 0.05); fs('#3a3d44', 0); } }
function van(x, y, s = 1, f = 1, o = {}) {   // flat panel van (15 Nov: detailed to match the painted plates); body -150..150, wheels at +-100
  X.save(); X.translate(x, y); X.scale(s * f, s); const sag = o.sag || 0, col = o.col || '#d8d4c8';
  for (const wx of [-100, 100]) { X.beginPath(); X.arc(wx, -40, 30, Math.PI, 0); X.closePath(); fs('#22252b', 0); }          // wheel arches
  X.save(); X.translate(0, sag * 18);
  rr(-150, -150, 220, 110, 10); fs(col, 3);
  X.beginPath(); X.moveTo(70, -150); X.lineTo(118, -110); X.lineTo(150, -100); X.lineTo(150, -40); X.lineTo(70, -40); X.closePath(); fs(col, 3);
  X.save(); rr(-148.5, -148.5, 297, 107, 9); X.clip(); X.fillStyle = SHADOW; X.fillRect(-160, -66, 320, 30); X.restore();   // one shadow tone low on the body
  { const wc = -30 - sag * 18; X.save(); X.beginPath(); X.rect(-160, -160, 320, 120); X.clip();   // 16 Nov (user: wheels 'not under the van, not in the van'): wheel arches cut into the body
    for (const wx of [-100, 100]) { X.beginPath(); X.arc(wx, wc, 30, Math.PI, 0); X.closePath(); X.fillStyle = '#16181c'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); } X.restore(); }
  line(-146, -136, 66, -136, 2, 'rgba(0,0,0,.25)'); for (const k of [-60, 20]) line(k, -146, k, -44, 2, 'rgba(0,0,0,.3)'); line(72, -146, 74, -44, 2.5, 'rgba(0,0,0,.35)');
  rr(4, -102, 12, 4, 2); fs('#3a3d44', 0); rr(84, -98, 12, 4, 2); fs('#3a3d44', 0);                                            // door handles
  poly([[80, -140], [112, -108], [80, -108]]); fs('#9fb6c9', 2); rr(114, -116, 10, 16, 3); fs('#3a3d44', 2);                 // cab window, mirror
  rr(140, -86, 10, 14, 3); fs('#f4efe2', 2); rr(138, -50, 20, 12, 4); fs('#2a2d33', 2); rr(-158, -50, 14, 12, 4); fs('#2a2d33', 2);   // headlight, bumpers
  rr(-152, -96, 8, 18, 2); fs('#c0392b', 1.5);                                                                                   // tail light
  if (o.lights) glow(150, -78, 90, 'rgba(255,240,200,A)', 0.6); if (o.tail) glow(-150, -86, 50, 'rgba(255,40,40,A)', 0.7); X.restore();
  wheel(-100, -30, 22, o.spin || 0); wheel(100, -30, 22, o.spin || 0); X.restore(); }
// a gloved hand waving out of a van's cab window (same x,y,s,f as van())
function vanWave(x, y, s, f, t, sag = 0) {   // 16 Nov: a masked head leaning out of the cab window, a short sleeved arm, a gloved hand waving (was a pole through the roof)
  X.save(); X.translate(x, y); X.scale(s * f, s); X.translate(0, sag * 18);
  const a = Math.sin(t * 9) * 0.5, lean = Math.sin(t * 2) * 1.5;
  circ(108 + lean, -122, 19); fs('#1d1f26', 3); rr(96 + lean, -130, 26, 10, 5); fs(SKIN, 1.5); circ(104 + lean, -125, 2); fs(INK, 0); circ(114 + lean, -125, 2); fs(INK, 0);   // balaclava out of the window
  X.save(); X.translate(124, -110); X.rotate(0.45 + a * 0.6);
  rr(-7, -38, 14, 40, 7); fs('#2c3f63', 3); rr(-8, -42, 16, 6, 3); fs('#1d2233', 2);          // sleeve
  ell(0, -52, 11, 13); fs('#3a2a20', 3); ell(-10, -48, 4.5, 7); fs('#3a2a20', 2.5); X.restore();   // mitten
  X.restore(); }
function car(x, y, s = 1, f = 1, col = '#b03a2e') { X.save(); X.translate(x, y); X.scale(s * f, s);
  rr(-90, -60, 180, 36, 10); fs(col); X.beginPath(); X.moveTo(-50, -60); X.lineTo(-30, -92); X.lineTo(40, -92); X.lineTo(60, -60); X.closePath(); fs(col); poly([[-24, -86], [6, -86], [6, -62], [-42, -62]]); fs('#9fb6c9', 2);
  wheel(-55, -24, 16); wheel(55, -24, 16); X.restore(); }
function plane(x, y, s = 1, f = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s * f, s);
  ell(0, 0, 150, 22); fs('#c8ced8'); poly([[-20, 0], [-70, 70], [-30, 70], [30, 4]]); fs('#aab1bc'); poly([[-130, -4], [-160, -50], [-135, -50], [-100, -8]]); fs('#aab1bc');
  for (let i = 0; i < 8; i++) { circ(-60 + i * 22, -4, 4); fs('#2f3d55', 0); }
  if (Math.sin(t * 9) > 0.3) { glow(-150, -48, 30, 'rgba(255,60,60,A)', 0.9); glow(-60, 70, 26, 'rgba(255,255,255,A)', 0.9); } X.restore(); }
function bus(x, y, s = 1, f = 1, col = '#c0392b') { X.save(); X.translate(x, y); X.scale(s * f, s); rr(-200, -200, 400, 170, 14); fs(col); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { rr(-180 + i * 60, -186 + r * 70, 48, 44, 5); fs('#a9c0d4', 2); }
  wheel(-130, -30, 26); wheel(130, -30, 26); X.restore(); }
function milkFloat(x, y, s = 1, f = 1) {   // 1980s electric milk float (15 Nov, flat + detailed): open crate bed, canopy, small cab at the front (+x)
  X.save(); X.translate(x, y); X.scale(s * f, s);
  rr(-100, -150, 160, 10, 3); fs('#e8e4da', 3); for (const k of [-96, 52]) { rr(k, -142, 6, 74, 2); fs('#9aa0aa', 2); }   // canopy and posts
  rr(-104, -70, 164, 44, 4); fs('#2f6b8a', 3); X.save(); rr(-102.5, -68.5, 161, 41, 3); X.clip(); X.fillStyle = SHADOW; X.fillRect(-110, -44, 180, 20); X.restore();
  for (let r = 0; r < 2; r++) { rr(-94 + r * 76, -108, 70, 38, 3); fs('#c9a24a', 2.5); for (let k = 0; k < 5; k++) { rr(-88 + r * 76 + k * 13, -126, 9, 22, 4); fs('#f6f4ee', 1.5); rr(-88 + r * 76 + k * 13, -130, 9, 6, 2); fs(k % 2 ? '#c0392b' : '#d8b04a', 1); } }
  X.beginPath(); X.moveTo(60, -26); X.lineTo(60, -140); X.lineTo(96, -140); X.lineTo(112, -100); X.lineTo(112, -26); X.closePath(); fs('#f1ede2', 3);
  poly([[66, -132], [92, -132], [104, -102], [66, -102]]); fs('#9fb6c9', 2); rr(104, -60, 10, 12, 3); fs('#f4efe2', 2);
  wheel(-70, -18, 16); wheel(80, -18, 16); X.restore(); }
// ---------- props ----------
function goldBar(x, y, s = 1, stamp = false, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  poly([[-60, 18], [60, 18], [46, -14], [-46, -14]]); fs('#f2b632'); poly([[-46, -14], [46, -14], [38, -24], [-38, -24]]); fs('#ffd35c', 2.5);
  if (stamp) { rr(-28, -8, 56, 20, 3); fs(null, 2); bigText(0, 2, typeof stamp === 'string' ? stamp : '999.9', 12, '#7a5a10'); } X.restore(); }
function barStack(x, y, n, s = 1) {   // pyramid of n bars, bottom-centre at x,y
  let k = 0; for (let row = 0; k < n; row++) { const per = Math.max(1, 6 - row); for (let i = 0; i < per && k < n; i++, k++) goldBar(x + (i - (per - 1) / 2) * 108 * s, y - 14 * s - row * 34 * s, s); } }
function greyBox(x, y, w, h, lidOpen = 0, gold = 0) {
  const lh = 16 + Math.sin(lidOpen * Math.PI * 0.5) * h * 0.75;
  if (gold > 0) glow(x + w / 2, y - 6, 300, 'rgba(255,185,60,A)', 0.42 * gold);
  if (lidOpen > 0) { rr(x - 4, y - lh, w + 8, lh, 6); fs('#5f6670'); for (let i = 0; i < 6; i++) { rr(x + 12 + i * (w - 24) / 6, y - 14, (w - 24) / 6 - 6, 18, 3); fs('#f4b52e', 2); } }
  rr(x, y, w, h, 6); fs('#7b828c');
  if (gold > 0) { const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(255,190,80,${0.35 * gold})`); g.addColorStop(1, 'rgba(255,190,80,0)'); X.fillStyle = g; rr(x, y, w, h, 6); X.fill(); }
  rr(x + w / 2 - 22, y + h * 0.45, 44, 14, 5); fs('#5c626b', 2.5);
  if (lidOpen <= 0) { rr(x - 4, y - 16, w + 8, 16, 6); fs('#8d949e'); }
}
function paper(x, y, w, h, rot = 0, lines = 6, col = '#f4efe2') { X.save(); X.translate(x, y); X.rotate(rot); rr(-w / 2, -h / 2, w, h, 3); fs(col, 2.5);
  for (let i = 0; i < lines; i++) line(-w / 2 + 18, -h / 2 + 30 + i * (h - 50) / Math.max(1, lines), w / 2 - 18 - (i % 3) * 20, -h / 2 + 30 + i * (h - 50) / Math.max(1, lines), 3, 'rgba(0,0,0,.25)'); X.restore(); }
function newspaper(x, y, s = 1, rot = 0, headline = 'GOLD HEIST', sub = '') { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-170, -220, 340, 440, 3); fs('#efeadb'); bigText(0, -190, 'THE DAILY', 20, '#333'); line(-150, -170, 150, -170, 2);
  X.font = 'bold 46px Anton, Hand'; bigText(0, -120, headline, headline.length > 12 ? 40 : 52, '#111', 'center', 'Anton');
  if (sub) bigText(0, -66, sub, 22, '#333'); rr(-150, -40, 140, 110, 2); fs('#c9c2ae', 2); for (let i = 0; i < 8; i++) line(10, -36 + i * 16, 150, -36 + i * 16, 3, 'rgba(0,0,0,.3)');
  for (let i = 0; i < 6; i++) line(-150, 96 + i * 18, 150, 96 + i * 18, 3, 'rgba(0,0,0,.3)'); X.restore(); }
function calendar(x, y, s = 1, top = 'NOV', big = '26') { X.save(); X.translate(x, y); X.scale(s, s); rr(-50, -60, 100, 120, 6); fs('#f4efe2'); rr(-50, -60, 100, 32, 6); fs('#c0392b'); bigText(0, -44, top, 22, '#fff'); bigText(0, 14, big, big.length > 3 ? 30 : 52, '#222'); X.restore(); }
function clock(x, y, r = 40, h = 6, m = 40) { circ(x, y, r); fs('#f4efe2', 3); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, 2); }
  const am = (m / 60) * Math.PI * 2 - Math.PI / 2, ah = ((h % 12) / 12 + m / 720) * Math.PI * 2 - Math.PI / 2; line(x, y, x + Math.cos(am) * r * 0.75, y + Math.sin(am) * r * 0.75, 3); line(x, y, x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5, 4); }
function deskLamp(x, y, s = 1, on = 1, f = 1) { X.save(); X.translate(x, y); X.scale(s * f, s); ell(0, 0, 40, 10); fs('#2f5545'); line(0, 0, 10, -110, 5); X.save(); X.translate(10, -110); X.rotate(0.5); X.beginPath(); X.moveTo(-10, 0); X.lineTo(70, -10); X.lineTo(80, 30); X.lineTo(-10, 30); X.closePath(); fs('#2f5545'); X.restore(); X.restore(); if (on) glow(x + 70 * s * f, y - 70 * s, 260 * s, 'rgba(255,214,140,A)', 0.4 * on); }
function phone(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-40, -20, 80, 40, 10); fs('#222'); rr(-46, -36, 92, 18, 9); fs('#2a2a2a'); circ(0, 0, 12); fs('#ddd', 2); X.restore(); }
function mug(x, y, s = 1, text = '') { X.save(); X.translate(x, y); X.scale(s, s); rr(-26, -60, 52, 60, 6); fs('#e8e2d3'); X.beginPath(); X.arc(28, -32, 14, -Math.PI / 2, Math.PI / 2); X.lineWidth = 6; X.strokeStyle = '#e8e2d3'; X.stroke(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); if (text) bigText(0, -30, text, 9, '#333'); X.restore(); }
function ashtray(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 40, 12); fs('#8a8f97'); line(-4, -6, 40, -12, 5, '#eee'); circ(42, -12, 3); fs('#e5562e', 0);
  X.strokeStyle = 'rgba(220,220,230,.45)'; X.lineWidth = 4; X.beginPath(); for (let i = 0; i < 40; i++) { const yy = -14 - i * 4, xx = 42 + Math.sin(t * 2 + i * 0.3) * (4 + i * 0.4); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); X.restore(); }
function cash(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); for (let i = 0; i < 3; i++) { rr(-60, -16 - i * 6, 120, 36, 3); fs('#7fae6e', 2); } rr(-14, -34, 28, 36, 2); fs('#e8e2d3', 2); bigText(0, -16, '£', 20, '#2d5a27'); X.restore(); }
function coin(x, y, r = 30, text = '£1') { circ(x, y, r); fs('#e0b84a', 3); circ(x, y, r * 0.75); fs(null, 2); bigText(x, y + 1, text, r * 0.7, '#6b4e10'); }
function suitcase(x, y, s = 1, col = '#6b4a2e') { X.save(); X.translate(x, y); X.scale(s, s); rr(-70, -100, 140, 100, 10); fs(col); rr(-24, -118, 48, 20, 8); fs(null, 4); line(-70, -50, 70, -50, 3); X.restore(); }
function idCard(x, y, w, h, title, lines = [], col = '#f4efe2', rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-w / 2, -h / 2, w, h, 10); fs(col);
  bigText(0, -h / 2 + 34, title, Math.min(40, w / (title.length * 0.6)), '#222'); lines.forEach((l, i) => bigText(0, -h / 2 + 80 + i * 34, l, 24, '#333')); X.restore(); }
function stamp(x, y, text, u, col = '#c0392b', rot = -0.15, size = 54) { if (u <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); const s = lerp(2.2, 1, ease(u * 2)); X.scale(s, s); X.globalAlpha = clamp(u * 3);
  X.font = `bold ${size}px Anton, Hand`; const w = X.measureText(text).width + 30; rr(-w / 2, -size * 0.75, w, size * 1.5, 8); { X.save(); X.scale(1 / s, 1 / s); uiBox(-w / 2, -size * 0.75, w / 2, size * 0.75, 'stamp'); X.restore(); } X.lineWidth = 6; X.strokeStyle = col; X.stroke(); bigText(0, 2, text, size, col, 'center', 'Anton'); X.restore(); }
function pin(x, y, col = '#c0392b') { line(x, y, x, y - 26, 3); circ(x, y - 30, 9); fs(col, 2.5); }
function stringLine(pts, col = '#c0392b', u = 1) { X.lineWidth = 3; X.strokeStyle = col; X.beginPath(); const n = pts.length; let L = 0; for (let i = 1; i < n; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  let left = L * clamp(u); X.moveTo(...pts[0]); for (let i = 1; i < n && left > 0; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), k = Math.min(1, left / d); X.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); left -= d; } X.stroke(); }
function photo(x, y, w, h, draw, rot = 0, label) { X.save(); X.translate(x, y); X.rotate(rot); rr(-w / 2, -h / 2, w, h, 3); fs('#f4efe2'); X.save(); rr(-w / 2 + 10, -h / 2 + 10, w - 20, h - 40, 2); fs('#b9c3cc', 2); X.clip(); if (draw) draw(0, h / 2 - 30); X.restore(); if (label) bigText(0, h / 2 - 15, label, 16, '#222'); X.restore(); }
function crucible(x, y, s = 1, glowA = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-70, -110); X.lineTo(70, -110); X.lineTo(50, 0); X.lineTo(-50, 0); X.closePath(); fs('#6c5a4a'); ell(0, -110, 70, 16); fs('#ff9a2e'); X.restore(); glow(x, y - 110 * s, 160 * s, 'rgba(255,140,30,A)', 0.6 * glowA); }
function furnace(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-140, -260, 280, 260, 12); fs('#7a3b2e'); for (let r = 0; r < 8; r++) for (let i = 0; i < 5; i++) { rr(-136 + i * 56 + (r % 2) * 28, -256 + r * 32, 52, 28, 2); fs(null, 1.5); }
  rr(-70, -140, 140, 100, 50); fs('#2a1a14'); const f = 0.8 + 0.2 * Math.sin(t * 13) * Math.sin(t * 7); rr(-60, -130, 120, 84, 44); fs(`rgb(255,${Math.round(120 + 60 * f)},40)`, 0); X.restore(); glow(x, y - 90 * s, 300 * s, 'rgba(255,120,30,A)', 0.55 * f);
  for (let i = 0; i < 8; i++) { const u = ((t * 0.6 + rnd(i)) % 1); circ(x + (rnd(i + 9) - 0.5) * 120 * s + Math.sin(t * 3 + i) * 10, y - 120 * s - u * 200 * s, 3 * (1 - u) + 1); fs(`rgba(255,200,80,${1 - u})`, 0); } }
// ---------- sets ----------
function room(wallTop = 470, wallCol = '#2a3140', floorCol = '#1c212b', stripes = true) { X.fillStyle = wallCol; X.fillRect(-200, -200, W + 400, wallTop + 200); X.fillStyle = floorCol; X.fillRect(-200, wallTop, W + 400, H - wallTop + 200);
  if (stripes) for (let i = -2; i < 16; i++) line(i * 100, -200, i * 100, wallTop, 2, 'rgba(0,0,0,.15)'); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-200, wallTop, W + 400, 6); }
function windowFrame(x, y, w, h, sky = '#0e1830', t = 0, night = true) { rr(x, y, w, h, 4); fs(sky); if (night) for (let i = 0; i < 6; i++) { circ(x + rnd(i + x) * w, y + rnd(i * 3 + y) * h * 0.6, 1.5); fs('#fff', 0); }
  line(x + w / 2, y, x + w / 2, y + h, 4); line(x, y + h / 2, x + w, y + h / 2, 4); rr(x, y, w, h, 4); fs(null, 5); }
function door(x, y, w, h, col = '#5a4636') { rr(x, y, w, h, 3); fs(col); circ(x + w - 18, y + h / 2, 6); fs('#c9a24a', 2); }
function shelves(x, y, cols, rows, bw, bh, col = '#7d848f', empty = null) {
  for (let r = 0; r <= rows; r++) { rr(x - 10, y + r * (bh + 24) - 8, cols * (bw + 12) + 14, 8, 2); fs('#4a5260', 2); }
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (empty && empty(r, c)) continue; rr(x + c * (bw + 12), y + r * (bh + 24) + 24, bw, bh, 4); fs(col, 2.5); rr(x + c * (bw + 12) + bw / 2 - 10, y + r * (bh + 24) + 24 + bh * 0.4, 20, 7, 3); fs('#5d636c', 2); }
  for (const k of [0, cols]) { rr(x - 14 + k * (bw + 12), y - 10, 8, rows * (bh + 24) + 30, 2); fs('#3c4350', 2); } }
function ceilingLamp(x, t = 0, flick = 0, col = '#2f5545', len = 70) { line(x, -200, x, len, 3); X.beginPath(); X.moveTo(x - 40, len + 30); X.lineTo(x - 18, len); X.lineTo(x + 18, len); X.lineTo(x + 40, len + 30); X.closePath(); fs(col);
  const f = 1 - flick * (Math.sin(t * 37) > 0.93 ? 0.4 : 0); X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.moveTo(x - 38, len + 30); X.lineTo(x - 260, 650); X.lineTo(x + 260, 650); X.lineTo(x + 38, len + 30); X.closePath();
  const g = X.createLinearGradient(0, len + 30, 0, 650); g.addColorStop(0, `rgba(255,214,140,${0.22 * f})`); g.addColorStop(1, 'rgba(255,214,140,0)'); X.fillStyle = g; X.fill(); X.restore(); glow(x, len + 34, 70, 'rgba(255,220,150,A)', 0.8 * f); }
function stripLight(x, y, w, t = 0, flick = 0) { const f = 1 - flick * (Math.sin(t * 41) > 0.9 ? 0.5 : 0); rr(x - w / 2, y, w, 12, 4); fs('#eef4ff', 2); glow(x, y + 6, w * 0.9, 'rgba(220,235,255,A)', 0.28 * f); }
function rain(t, n = 160, a = 0.35, speed = 520) { X.strokeStyle = `rgba(190,205,230,${a})`; X.lineWidth = 1.5; for (let i = 0; i < n; i++) { const x = ((i * 97.3 + t * 60) % (W + 100)) - 50, y = (i * 53.1 + t * speed) % H; X.beginPath(); X.moveTo(x, y); X.lineTo(x - 4, y + 16); X.stroke(); } }
function nightSky(top = '#0d1424', bot = '#1f2a3d', stars = 0) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < stars; i++) { circ(rnd(i) * W, rnd(i + 50) * H * 0.5, 1.4); fs('rgba(255,255,255,.7)', 0); } }
function daySky(top = '#8fb8d8', bot = '#e8d9b8') { nightSky(top, bot); }
function streetLamp(x, y, t = 0, col = 'rgba(255,150,40,A)', h = 340) { line(x, y, x, y - h, 6); line(x, y - h, x - 40, y - h - 10, 6); rr(x - 70, y - h - 18, 40, 16, 6); fs('#f0a040', 2.5); const buzz = 0.85 + 0.15 * Math.sin(t * 50) * (Math.sin(t * 3) > 0.6 ? 1 : 0); glow(x - 50, y - h, 300, col, 0.45 * buzz); }
function fence(y, col = '#2b3342') { X.strokeStyle = col; X.lineWidth = 2; for (let i = -2; i < 42; i++) { X.beginPath(); X.moveTo(i * 34, y); X.lineTo(i * 34 + 30, y + 40); X.moveTo(i * 34 + 30, y); X.lineTo(i * 34, y + 40); X.stroke(); } line(-50, y, W + 50, y, 4, col); }
function skyline(y, col = '#151d2e', seed = 1, lit = 0.3) { for (let i = 0; i < 24; i++) { const w = 50 + rnd(i + seed) * 70, h = 60 + rnd(i * 7 + seed) * 180, x = i * 60 - 40; X.fillStyle = col; X.fillRect(x, y - h, w, h);
  for (let r = 0; r < h / 24 - 1; r++) for (let c = 0; c < w / 20 - 1; c++) if (rnd(i * 100 + r * 10 + c + seed) < lit) { X.fillStyle = 'rgba(255,214,140,.7)'; X.fillRect(x + 8 + c * 20, y - h + 10 + r * 24, 8, 10); } } }
function bareTree(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 0.8 + x) * 0.02); X.strokeStyle = '#1a1a20'; X.lineCap = 'round';
  const br = (len, ang, w, d) => { if (d > 5) return; X.lineWidth = w; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, -len); X.stroke(); X.save(); X.translate(0, -len); for (const k of [-1, 1]) { X.save(); X.rotate(k * (0.35 + 0.15 * rnd(d * 3 + k + x))); br(len * 0.72, 0, w * 0.68, d + 1); X.restore(); } X.restore(); }; br(110, 0, 12, 0); X.restore(); }
function deskTop(col = '#2f5a45', t = 0, lamp = true) {   // top-down green desk under a lamp: the episode's "insert" stage
  X.fillStyle = '#3a2618'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 30; i++) line(-200, i * 28 - 100, W + 200, i * 28 - 96 + Math.sin(i) * 6, 2, 'rgba(0,0,0,.18)');
  rr(90, 40, 1100, 640, 10); fs(col); rr(110, 60, 1060, 600, 6); fs(null, 2); if (lamp) glow(640, 330, 620, 'rgba(255,214,140,A)', 0.3); }
// ---------- maps (rough coastlines, top-down on the desk) ----------
const GB = [[0.47, 0.17], [0.52, 0.16], [0.53, 0.25], [0.5, 0.3], [0.55, 0.38], [0.6, 0.5], [0.66, 0.6], [0.67, 0.7], [0.62, 0.74], [0.56, 0.78], [0.48, 0.79], [0.42, 0.82], [0.47, 0.73], [0.5, 0.7], [0.44, 0.68], [0.48, 0.6], [0.45, 0.5], [0.42, 0.42], [0.44, 0.33], [0.41, 0.25]];
const IRL = [[0.3, 0.45], [0.36, 0.42], [0.39, 0.5], [0.37, 0.6], [0.3, 0.63], [0.26, 0.56]];
const EU = [[0.72, 0.62], [0.8, 0.55], [0.9, 0.45], [1.05, 0.4], [1.1, 0.6], [1.1, 1.1], [0.62, 1.1], [0.6, 0.95], [0.7, 0.88], [0.66, 0.75]];
function mapEngland(t = 0) {   // parchment map of Britain, screen coords: unit square scaled to 1100x620 at (90,50)
  rr(90, 40, 1100, 640, 8); fs('#e9dcb8'); X.save(); X.beginPath(); X.rect(90, 40, 1100, 640); X.clip(); X.fillStyle = '#a9c8d6'; X.fillRect(90, 40, 1100, 640);
  const P = ([u, v]) => [90 + u * 1100, 40 + v * 640]; for (const shape of [GB, IRL, EU]) { poly(shape.map(P)); fs('#e9dcb8', 3); } X.restore(); }
const MAP_E = { // Europe map: unit coords inside the 1100x640 desk frame
  land: [[[0.18, 0.08], [0.24, 0.07], [0.25, 0.2], [0.27, 0.32], [0.29, 0.42], [0.24, 0.46], [0.18, 0.44], [0.2, 0.36], [0.17, 0.28], [0.19, 0.18]],  // Britain
         [[0.1, 0.24], [0.14, 0.22], [0.15, 0.3], [0.11, 0.34], [0.08, 0.3]],  // Ireland
         [[0.3, 0.5], [0.36, 0.44], [0.42, 0.36], [0.5, 0.34], [0.6, 0.2], [0.75, 0.15], [0.98, 0.1], [0.98, 0.98], [0.62, 0.98], [0.56, 0.86], [0.5, 0.8], [0.44, 0.88], [0.36, 0.98], [0.06, 0.98], [0.04, 0.8], [0.1, 0.72], [0.22, 0.7], [0.28, 0.62]]],
  places: { London: [0.26, 0.4], Heathrow: [0.245, 0.4], Kent: [0.285, 0.42], Bristol: [0.2, 0.4], Zurich: [0.48, 0.6], Spain: [0.16, 0.86], Malaga: [0.17, 0.93], Docklands: [0.27, 0.395] } };
function mapEurope(z = 1, cx = 0.5, cy = 0.5) {
  const P = ([u, v]) => [640 + (u - cx) * 1100 * z, 360 + (v - cy) * 640 * z];
  X.fillStyle = '#9fc2d2'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 16; i++) line(-200, i * 60, W + 200, i * 60, 1, 'rgba(255,255,255,.15)');
  for (const sh of MAP_E.land) { poly(sh.map(P)); fs('#eadfbf', 3); }
  return n => P(MAP_E.places[n]);
}
function mapPin(x, y, label, u, col = '#c0392b') { if (u <= 0) return; const d = (1 - ease(u * 2)) * 60; pin(x, y - d, col); if (label) tag(x, y - 64 - d, label, u - 0.3, 20); }
function dotted(x1, y1, x2, y2, u, col = '#f2c14e', lw = 5) { X.save(); X.setLineDash([14, 12]); X.lineDashOffset = -u * 60; line(x1, y1, lerp(x1, x2, clamp(u)), lerp(y1, y2, clamp(u)), lw, col); X.restore(); }
// ---------- CLOSE-UP DETAIL (14 Nov, user: inserts "lazily made"): only for close-ups/inserts; wide shots keep mitten hands ----------
// hand({x,y,s,rot,flip,glove,col,sleeve,curl:[index,middle,ring,pinky] 0..1, thumb (radians from the palm side), thumbLen})
//   wrist at x,y; fingers point up (-y) before rot. Skin with knuckle creases and nails, or a leather glove with seams and sheen.
function handGrad(x0, y0, x1, y1, base, glove) { const g = X.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, glove ? '#7a5a44' : '#ffd9b8'); g.addColorStop(0.45, base); g.addColorStop(1, glove ? '#24170f' : '#c98e66'); return g; }
function capsule(x0, y0, x1, y1, w) { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); X.save(); X.translate(x0, y0); X.rotate(a); rr(-w / 2, -w / 2, L + w, w, w / 2); X.restore(); }
function hand(o) {   // FLAT (15 Nov, user: inserts must match the rest): one fill, one shadow tone, ink outline; no gradients, nails or creases
  const s = o.s || 1, glove = !!o.glove, base = o.col || (glove ? '#4a3426' : SKIN), curl = o.curl || [0, 0, 0, 0];
  const dark = glove ? '#33241a' : '#d29c74';
  X.save(); X.translate(o.x, o.y); X.rotate(o.rot || 0); X.scale(s * (o.flip ? -1 : 1), s); X.lineJoin = 'round';
  if (o.sleeve) { rr(-46, -8, 92, 260, 18); fs(o.sleeve, 3); rr(-46, -8, 30, 260, 14); X.fillStyle = SHADOW; X.fill(); }
  if (glove) { rr(-44, -18, 88, 30, 10); fs(dark, 3); }
  const fing = (i) => { const bx = [-33, -11, 11, 33][i], L = [70, 82, 76, 58][i] * (1 - 0.62 * curl[i]), sp = [-0.12, -0.04, 0.04, 0.12][i];
    const tx = bx + Math.sin(sp) * L, ty = -112 - Math.cos(sp) * L; capsule(bx, -104, tx, ty, 23); fs(i === 3 ? dark : base, 3); };
  for (const i of [3, 2, 1, 0]) fing(i);
  rr(-50, -118, 100, 122, 34); fs(base, 3);
  X.save(); rr(-48.5, -116.5, 97, 119, 33); X.clip(); X.fillStyle = SHADOW; X.fillRect(18, -130, 60, 150); X.restore();   // the one shadow tone, on the far side
  const ta = o.thumb ?? -0.9, tl = o.thumbLen || 64, tx = -44 + Math.sin(ta) * tl, ty = -46 - Math.cos(ta) * tl;
  capsule(-40, -40, tx, ty, 27); fs(base, 3);
  X.restore();
}
// shiny metal / plastic fills for props in close-ups
function metalGrad(x0, y0, x1, y1, a = '#fff6c8', b = '#d4a73a', c = '#6e4f12') { const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(0.35, b); g.addColorStop(0.7, c); g.addColorStop(1, b); return g; }
function grain(t, a = 0.06, n = 900) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const x = rnd(i + Math.floor(t * 24) * 13.1) * C.width, y = rnd(i * 7.3 + Math.floor(t * 24) * 3.7) * C.height; X.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; X.fillRect(x, y, 1.5, 1.5); } X.restore(); }
