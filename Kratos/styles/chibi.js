// EIGHT CHIBI VARIANTS for the Kratos channel (24 Nov 2026, round 2). Owner: none of the first 8; chibi only; Deadpan Doodle
// liked most, Sticker Chibi cool but "too much highlight"; must take funny / nice accents in the animation. Sheets only.
// One shared chibi rig (about 2 heads tall) and ONE shape pipeline: every part is a point list that the current style draws
// its own way (thin doodle line, noodle limbs, soft sticker edge, no line, boiling marker + offset fill, pencil + coloured-
// pencil hatch, coloured line, Greek vase colours). Accents (anger vein, steam, sweat, stars, smear arcs...) go through the
// same pipeline, so they always match the character. Flat shapes only: no blur, no shadow filters, patterns cached.
// Needs ../kit/kr.js first (X, clamp, lerp, rnd, ik2, shade).

// ---------- rig ----------
const CP = { headY: -150, hr: 50, shX: 21, shY: -90, uarm: 25, farm: 23, hipX: 11, hipY: -42, thigh: 21, shin: 21, footX: 14 };
// the six sheet moments: hand targets in arm lengths from the shoulder (signed), face, body squash/lift/tilt, accents
const PANELS = [
  { title: 'IDLE', note: 'deadpan stare (lids half shut)', L: [-0.08, 0.92, 'fist'], R: [0.08, 0.92, 'fist'], eyes: 'half', brow: 'flat', mouth: 'flat', look: 0.1, acc: [] },
  { title: 'POINT + TALK', note: 'smear arc on the swing', L: [0.08, 0.8, 'fist'], R: [0.97, -0.04, 'point'], eyes: 'open', brow: 'angry', mouth: 'talk', look: 0.45, acc: ['smear'], bubble: "WHO'S NEXT?" },
  { title: 'RAGE', note: 'anger vein, steam, shake lines, blank eyes', L: [-0.5, -0.82, 'fist'], R: [0.5, -0.82, 'fist'], eyes: 'blank', brow: 'angry', mouth: 'yell', look: 0, sq: 1.04, acc: ['vein', 'steam', 'shake'] },
  { title: 'SHOCK', note: 'stretch jump, "!", flying sweat', L: [-0.72, -0.52, 'open'], R: [0.72, -0.52, 'open'], eyes: 'big', brow: 'up', mouth: 'O', look: 0, lift: 24, sq: 1.12, tuck: true, acc: ['bang', 'sweat3', 'jumplines'] },
  { title: 'SHRUG', note: 'big sweat drop, side glance, "..."', L: [-0.78, -0.08, 'open'], R: [0.78, -0.08, 'open'], eyes: 'half', brow: 'up', mouth: 'smirk', look: -0.45, headTilt: -0.12, acc: ['drop', 'dots'] },
  { title: 'BONK', note: 'squash, circling stars, bump', L: [-0.42, 0.82, 'open'], R: [0.42, 0.82, 'open'], eyes: 'swirl', brow: 'none', mouth: 'wavy', look: 0, sq: 0.86, tilt: 0.09, headTilt: 0.16, acc: ['stars', 'bump'] },
];
function cskel(p, S) {
  const J = { hip: [], kn: [], ft: [], sh: [], el: [], ha: [], hk: [] }, tuck = S.tuck ? 14 : 0;
  for (const k of [-1, 1]) {
    const hx = k * p.hipX, hy = p.hipY, fx = k * (p.footX + (S.tuck ? 5 : 0)), fy = -tuck;
    J.hip.push([hx, hy]); J.ft.push([fx, fy]); J.kn.push(ik2(hx, hy, fx, fy, p.thigh, p.shin, k > 0 ? -1 : 1));
    const sx = k * p.shX, sy = p.shY, tg = k < 0 ? S.L : S.R, Lm = p.uarm + p.farm;
    let hx2 = sx + tg[0] * Lm, hy2 = sy + tg[1] * Lm; const d = Math.hypot(hx2 - sx, hy2 - sy);
    if (d > Lm - 0.5) { hx2 = sx + (hx2 - sx) * (Lm - 0.5) / d; hy2 = sy + (hy2 - sy) * (Lm - 0.5) / d; }
    J.sh.push([sx, sy]); J.el.push(ik2(sx, sy, hx2, hy2, p.uarm, p.farm, k > 0 ? -1 : 1)); J.ha.push([hx2, hy2]); J.hk.push(tg[2]);
  }
  J.head = [0, p.headY]; return J;
}

// ---------- point lists ----------
function ptsEll(cx, cy, rx, ry, n = 36, a0 = 0, a1 = Math.PI * 2) { const o = []; for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; }
function ptsCap(a, b, wa, wb, n = 9) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), o = [];
  for (let i = 0; i <= n; i++) { const u = ang + Math.PI / 2 + Math.PI * i / n; o.push([a[0] + Math.cos(u) * wa / 2, a[1] + Math.sin(u) * wa / 2]); }
  for (let i = 0; i <= n; i++) { const u = ang - Math.PI / 2 + Math.PI * i / n; o.push([b[0] + Math.cos(u) * wb / 2, b[1] + Math.sin(u) * wb / 2]); }
  return o;
}
function ptsNoodle(a, e, b, w, n = 14) {          // rubber-hose limb: a smooth tube that passes through the IK elbow
  const c = [2 * e[0] - (a[0] + b[0]) / 2, 2 * e[1] - (a[1] + b[1]) / 2], q = u => [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]];
  const L = [], R = [];
  for (let i = 0; i <= n; i++) { const u = i / n, p = q(u), p2 = q(Math.min(1, u + 0.01)), p1 = q(Math.max(0, u - 0.01)), ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
    L.push([p[0] - Math.sin(ang) * w / 2, p[1] + Math.cos(ang) * w / 2]); R.push([p[0] + Math.sin(ang) * w / 2, p[1] - Math.cos(ang) * w / 2]); }
  const a0 = Math.atan2(q(0.01)[1] - a[1], q(0.01)[0] - a[0]), a1 = Math.atan2(b[1] - q(0.99)[1], b[0] - q(0.99)[0]), capA = [], capB = [];
  for (let i = 1; i < 6; i++) { capB.push([b[0] + Math.cos(a1 + Math.PI / 2 - Math.PI * i / 6) * w / 2, b[1] + Math.sin(a1 + Math.PI / 2 - Math.PI * i / 6) * w / 2]); capA.push([a[0] + Math.cos(a0 - Math.PI / 2 - Math.PI * i / 6) * w / 2, a[1] + Math.sin(a0 - Math.PI / 2 - Math.PI * i / 6) * w / 2]); }
  return [...L, ...capB, ...R.reverse(), ...capA];
}
function ptsRR(x, y, w, h, r) { const o = [], c = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
  for (const [cx, cy, a] of c) for (let i = 0; i <= 4; i++) { const u = a + Math.PI / 2 * i / 4; o.push([cx + Math.cos(u) * r, cy + Math.sin(u) * r]); } return o; }
function ptsStar(cx, cy, r, rot = 0) { const o = []; for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; o.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]); } return o; }
function ptsTear(cx, cy, s, ang = 0) { const o = [[0, -1.9 * s]]; for (let i = 0; i <= 14; i++) { const a = -Math.PI / 2 + 0.62 + (Math.PI * 2 - 1.24) * i / 14; o.push([Math.cos(a) * s, Math.sin(a) * s]); }
  return o.map(([x, y]) => [cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)]); }
const rot = (p, c, a) => [c[0] + (p[0] - c[0]) * Math.cos(a) - (p[1] - c[1]) * Math.sin(a), c[1] + (p[0] - c[0]) * Math.sin(a) + (p[1] - c[1]) * Math.cos(a)];

// ---------- the one shape pipeline (style decides how a point list looks) ----------
let ST = null, PASS = 'main', SEED = 0, DRAWING = 0;
const CC = {};
function cachedC(key, w, h, fn) { if (!CC[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); CC[key] = c; } return CC[key]; }
function hexMix(a, b, u) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), m = s => Math.round(lerp((A >> s) & 255, (B >> s) & 255, u)); return '#' + ((1 << 24) + (m(16) << 16) + (m(8) << 8) + m(0)).toString(16).slice(1); }
function pencilFill(col) { return X.createPattern(cachedC('pf' + col, 18, 18, (x, w, h) => { x.fillStyle = hexMix(col, '#fbf8f0', 0.42); x.fillRect(0, 0, w, h);
  x.strokeStyle = col; x.globalAlpha = 0.8; x.lineWidth = 2.4; for (let i = -18; i <= 36; i += 6) { x.beginPath(); x.moveTo(i, 18); x.lineTo(i + 18, 0); x.stroke(); } }), 'repeat'); }
function jit(pts) { if (!ST.wob) return pts; const s = SEED * 7.3 + DRAWING * 101; return pts.map(([x, y], i) => [x + (rnd(s + i * 3.1) - 0.5) * ST.wob, y + (rnd(s + i * 5.7 + 9) - 0.5) * ST.wob]); }
function pSmooth(pts, closed) { const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; X.beginPath();
  if (!closed) { X.moveTo(...pts[0]); for (let i = 1; i < n - 1; i++) { const q = m(pts[i], pts[i + 1]); X.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); } X.lineTo(...pts[n - 1]); return; }
  const s0 = m(pts[n - 1], pts[0]); X.moveTo(...s0); for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); X.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); } X.closePath(); }
function pSharp(pts, closed) { X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(...p) : X.moveTo(...p)); if (closed) X.closePath(); }
const lineCol = fill => ST.colLine && fill ? shade(fill, ST.colLine) : ST.ink;
function strokeNow(mk, col, lw, a = 1) { mk(); X.save(); X.globalAlpha = a; X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = lw; X.strokeStyle = col; X.stroke();
  if (ST.pencil) { X.translate(0.8, -0.6); X.globalAlpha = 0.35 * a; X.lineWidth = lw * 0.6; X.stroke(); } X.restore(); }
// closed (or open) filled shape. o: sharp, noLine, detail (skipped in the sticker-edge pass), lw
function shape(pts, fill, o = {}) {
  SEED++; const P2 = jit(pts), mk = () => (o.sharp ? pSharp : pSmooth)(P2, true);
  if (PASS === 'edge') { if (o.detail) return P2; mk(); X.lineJoin = 'round'; X.lineWidth = (o.lw || ST.lw) + ST.edge * 2; X.strokeStyle = ST.edgeCol; X.stroke(); X.fillStyle = ST.edgeCol; X.fill(); return P2; }
  if (fill) { X.save(); if (ST.off) X.translate(...ST.off); mk(); X.fillStyle = ST.pencil ? pencilFill(fill) : fill; X.fill(); X.restore(); }
  if ((!ST.lineless || (o.detail && o.col)) && !o.noLine) strokeNow(mk, o.col || lineCol(fill), o.lw || ST.lw);   // face parts keep their line even with no outlines
  return P2;
}
// open line (stick limbs, brows, mouths, effect lines). o: lw, col, fx (effect: skipped in edge pass), detail, smooth, a
function stroke(pts, o = {}) {
  SEED++; const P2 = jit(pts), mk = () => (o.smooth ? pSmooth : pSharp)(P2, false);
  if (PASS === 'edge') { if (o.fx || o.detail) return; strokeNow(mk, ST.edgeCol, (o.lw || ST.lw) + ST.edge * 2); return; }
  strokeNow(mk, o.col || ST.ink, o.lw || ST.lw, o.a || 1);
}

// ---------- the chibi Kratos, drawn through the pipeline ----------
function hand(h, kind, ang, r, fill) {
  if (ST.hands === 'dot') { shape(ptsEll(h[0], h[1], r, r, 16), fill); if (kind === 'point') stroke([h, [h[0] + Math.cos(ang) * r * 2.2, h[1] + Math.sin(ang) * r * 2.2]], { lw: ST.lw * 0.9 }); return; }
  if (kind === 'point') shape(ptsCap([h[0] + Math.cos(ang) * r * 0.3, h[1] + Math.sin(ang) * r * 0.3], [h[0] + Math.cos(ang) * r * 2.0, h[1] + Math.sin(ang) * r * 2.0], r * 0.75, r * 0.65, 6), fill);
  if (kind === 'open') { const ta = ang - 1.3; shape(ptsEll(h[0] + Math.cos(ta) * r * 0.9, h[1] + Math.sin(ta) * r * 0.9, r * 0.45, r * 0.45, 12), fill); }
  shape(ptsEll(h[0], h[1], kind === 'open' ? r * 1.12 : r, kind === 'open' ? r * 1.12 : r, 18), fill);
}
function body(J, S) {
  const p = ST.p, C = ST.c, lw = ST.lw, limbSkin = ST.limbSkin || C.skin;
  // legs and feet
  for (const k of [0, 1]) { const sg = k ? 1 : -1, ft = J.ft[k];
    if (ST.limbs === 'stick') { stroke([J.hip[k], J.kn[k], ft]); stroke([[ft[0] - sg * 2, ft[1]], [ft[0] + sg * 11, ft[1]]], { lw: lw * 2, col: C.boot }); }
    else if (ST.limbs === 'noodle') { shape(ptsNoodle(J.hip[k], J.kn[k], [ft[0], ft[1] - 4], ST.limbW), limbSkin); shape(ptsEll(ft[0] + sg * 6, ft[1] - 5, 14, 8, 20), C.boot); }
    else { shape(ptsCap(J.hip[k], J.kn[k], ST.limbW, ST.limbW * 0.92), limbSkin); shape(ptsCap(J.kn[k], [ft[0], ft[1] - 5], ST.limbW * 0.92, ST.limbW * 0.85), C.boot); shape(ptsEll(ft[0] + sg * 5, ft[1] - 5, ST.limbW * 0.75, ST.limbW * 0.45, 20), C.boot); }
  }
  // kilt, torso (ash skin, red tattoo), belt
  const ty = p.shY - 10, by = p.hipY + 6, tw = ST.torsoW || 22;
  shape([[-tw - 1, p.hipY - 6], [tw + 1, p.hipY - 6], [tw + 9, p.hipY + 19], [-tw - 9, p.hipY + 19]], C.kilt, { sharp: true });
  const tp = shape(ptsRR(-tw, ty, tw * 2, by - ty, 13), C.skin);
  if (PASS === 'main') { X.save(); if (ST.off) X.translate(...ST.off); pSmooth(tp, true); X.clip(); shape([[4, ty - 4], [15, ty - 4], [2, by + 4], [-9, by + 4]], C.red, { sharp: true, noLine: true, detail: true }); X.restore();
    if (!ST.lineless) strokeNow(() => pSmooth(tp, true), lineCol(C.skin), lw); }
  shape(ptsRR(-tw - 2, p.hipY - 9, tw * 2 + 4, 9, 3), C.belt, { lw: lw * 0.85 }); shape(ptsRR(-6, p.hipY - 11, 12, 13, 2), C.gold, { lw: lw * 0.8, detail: true });
}
function face(S, r) {
  const ink = ST.faceInk || ST.ink, fx = (S.look || 0) * r * 0.26, dl = ST.lw * (ST.faceW || 1), my = r * 0.5 + (S.mouth === 'yell' ? r * 0.06 : 0);
  for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02, dr = r * (ST.dotR || 0.085);
    if (S.eyes === 'big') { shape(ptsEll(x, y, r * 0.16, r * 0.18, 20), '#ffffff', { lw: dl * 0.8, col: ink, detail: true }); shape(ptsEll(x, y + r * 0.02, r * 0.04, r * 0.04, 10), ink, { noLine: true, detail: true }); }
    else if (S.eyes === 'blank') { shape(ptsEll(x, y, r * 0.13, r * 0.09, 18), '#ffffff', { lw: dl * 0.8, col: ink, detail: true }); }
    else if (S.eyes === 'swirl') { const sp = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 4 * k, rr2 = r * 0.15 * i / 24; sp.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2]); } stroke(sp, { lw: dl * 0.7, col: ink, detail: true, smooth: true }); }
    else { const ex = (S.look || 0) * r * 0.05;
      const half = S.eyes === 'half', lh = ST.eye === 'oval' ? r * 0.15 : dr * 1.3;
      if (half && ST.eye !== 'slit') { X.save(); X.beginPath(); X.rect(x - r, y - lh * 0.05, r * 2, r); X.clip(); }   // lids: only the lower half of the eye shows
      if (ST.eye === 'slit') { const ew = r * 0.16, eh = r * (S.blink ? 0.018 : half ? 0.07 : 0.135), tilt = k * (S.brow === 'up' ? -0.12 : 0.22), pts = [];   // Kino-like slit eyes: flat top, slanted in
        for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; pts.push([x + Math.cos(a) * ew, y + Math.sin(a) * eh]); }
        shape(pts.map(q => rot(q, [x, y], tilt)), ink, { noLine: true, detail: true }); }
      else if (ST.eye === 'oval') { shape(ptsEll(x, y, r * 0.12, r * 0.14, 18), '#ffffff', { lw: dl * 0.8, col: ink, detail: true }); shape(ptsEll(x + ex * 1.4, y + r * 0.02, r * 0.065, r * 0.075, 12), ink, { noLine: true, detail: true }); }
      else shape(ptsEll(x + ex, y, dr, dr * 1.1, 12), ink, { noLine: true, detail: true });
      if (half && ST.eye !== 'slit') { X.restore(); stroke([[x - lh * 1.1, y - lh * 0.05], [x + lh * 1.1, y - lh * 0.05]], { lw: dl * 0.8, col: ink, detail: true }); } }
    const bw = dl * (ST.browW || 1.2);
    if (S.brow === 'angry') stroke([[x + k * r * 0.24, y - r * 0.3], [x - k * r * 0.1, y - r * 0.15]], { lw: bw, col: ink, detail: true });
    else if (S.brow === 'up') stroke([[x + k * r * 0.22, y - r * 0.2], [x - k * r * 0.08, y - r * 0.32]], { lw: bw, col: ink, detail: true });
    else if (S.brow === 'flat') stroke([[x + k * r * 0.2, y - r * 0.24], [x - k * r * 0.08, y - r * 0.22]], { lw: bw, col: ink, detail: true });
    if (ST.blush) shape(ptsEll(x + k * r * 0.1, y + r * 0.28, r * 0.11, r * 0.06, 14), ST.blush, { noLine: true, detail: true });
  }
  const mk = ST.c.mouth || '#5a1a16';
  if (S.mouth === 'talk') shape(ptsEll(fx, my, r * 0.12, r * 0.11 * Math.max(0.25, S.open ?? 1), 16), mk, { lw: dl * 0.8, col: ink, detail: true });
  else if (S.mouth === 'yell') { const mp = shape([[fx - r * 0.22, my - r * 0.1], [fx + r * 0.22, my - r * 0.1], [fx + r * 0.12, my + r * 0.16], [fx - r * 0.12, my + r * 0.16]], mk, { lw: dl * 0.8, col: ink, detail: true });
    shape([[fx - r * 0.18, my - r * 0.09], [fx + r * 0.18, my - r * 0.09], [fx + r * 0.16, my - r * 0.03], [fx - r * 0.16, my - r * 0.03]], '#ffffff', { sharp: true, noLine: true, detail: true }); }
  else if (S.mouth === 'O') shape(ptsEll(fx, my, r * 0.07, r * 0.09, 14), mk, { lw: dl * 0.8, col: ink, detail: true });
  else if (S.mouth === 'smirk') stroke([[fx - r * 0.13, my + r * 0.02], [fx, my + r * 0.02], [fx + r * 0.14, my - r * 0.06]], { lw: dl, col: ink, detail: true, smooth: true });
  else if (S.mouth === 'wavy') { const w = []; for (let i = 0; i <= 8; i++) w.push([fx - r * 0.16 + r * 0.32 * i / 8, my + Math.sin(i * 1.6) * r * 0.035]); stroke(w, { lw: dl * 0.9, col: ink, detail: true, smooth: true }); }
  else if (!ST.noIdleMouth) stroke([[fx - r * 0.13, my], [fx + r * 0.13, my + r * 0.01]], { lw: dl, col: ink, detail: true });
  const gy = S.mouth === 'yell' ? my + r * 0.18 : my + r * 0.12;   // goatee, pushed down by a big yell
  shape([[fx - r * 0.14, gy], [fx + r * 0.14, gy], [fx, gy + r * 0.26]], ST.c.beard || ink, { sharp: true, noLine: true, detail: true });
}
function headDraw(J, S) {
  const r = ST.p.hr, C = ST.c; X.save(); X.translate(...J.head); X.rotate(S.headTilt || 0);
  if ((S.acc || []).includes('bump')) shape(ptsEll(r * 0.12, -r * 0.92, r * 0.24, r * 0.22, 18), C.skin);   // the bump grows out of the head
  const hp = shape(ptsEll(0, 0, r * (ST.hx || 1), r, 44), C.skin);
  if (PASS === 'main') {
    X.save(); if (ST.off) X.translate(...ST.off); pSmooth(hp, true); X.clip(); const ex = (S.look || 0) * r * 0.24 + r * 0.34;
    shape([[ex - r * 0.15, -r * 1.2], [ex + r * 0.15, -r * 1.2], [ex + r * 0.13, r * 1.2], [ex - r * 0.13, r * 1.2]], C.red, { sharp: true, noLine: true, detail: true }); X.restore();
    if (!ST.lineless) strokeNow(() => pSmooth(hp, true), lineCol(C.skin), ST.lw);
    face(S, r);
  }
  X.restore();
}
function arms(J, S) {
  const C = ST.c, limbSkin = ST.limbSkin || C.skin, hr = ST.handR || 7;
  for (const k of [0, 1]) { const a = Math.atan2(J.ha[k][1] - J.el[k][1], J.ha[k][0] - J.el[k][0]);
    if (ST.limbs === 'stick') stroke([J.sh[k], J.el[k], J.ha[k]]);
    else if (ST.limbs === 'noodle') shape(ptsNoodle(J.sh[k], J.el[k], J.ha[k], ST.limbW * 0.9), limbSkin);
    else { shape(ptsCap(J.sh[k], J.el[k], ST.limbW * 0.9, ST.limbW * 0.85), limbSkin); shape(ptsCap(J.el[k], J.ha[k], ST.limbW * 0.85, ST.limbW * 0.8), C.bracer); }
    hand(J.ha[k], J.hk[k], a, hr, limbSkin);
  }
}

// ---------- accents (same pipeline, so they match the style) ----------
function cloud(x, y, s) { const cs = [[0, 0, 1], [-0.8, 0.25, 0.7], [0.8, 0.25, 0.7], [0.2, -0.55, 0.65]]; const saveL = ST.lineless;
  for (const [a, b, c] of cs) shape(ptsEll(x + a * s, y + b * s, c * s, c * s, 16), '#ffffff', { lw: ST.lw * 0.8, col: ST.ink });
  ST.lineless = true; for (const [a, b, c] of cs) shape(ptsEll(x + a * s, y + b * s, c * s - ST.lw * 0.45, c * s - ST.lw * 0.45, 16), '#ffffff', { detail: true }); ST.lineless = saveL; }
function accentsBehind(J, S) {
  const p = ST.p, Lm = p.uarm + p.farm;
  for (const a of S.acc || []) {
    if (a === 'smear') { const s = J.sh[1]; for (const [rf, al, w] of [[0.62, 0.35, 0.6], [0.8, 0.55, 0.8], [0.98, 0.8, 1]]) { const pts = []; for (let i = 0; i <= 12; i++) { const an = 1.25 - 1.2 * i / 12; pts.push([s[0] + Math.cos(an) * Lm * rf * 1.08, s[1] + Math.sin(an) * Lm * rf * 1.08]); } stroke(pts, { lw: ST.lw * w, a: al * (S.smearA ?? 1), fx: true, smooth: true }); } }
    if (a === 'jumplines') for (const x of [-16, 0, 16]) stroke([[x, 10], [x, 10 + (S.lift || 0) * 0.75]], { lw: ST.lw * 0.8, fx: true, a: 0.8 });
    if (a === 'shake') for (const k of [-1, 1]) for (const dy of [0, 22]) { const x = k * (ST.p.hr * 1.15), y = -70 + dy; stroke([[x, y], [x + k * 5, y + 8], [x, y + 16]], { lw: ST.lw * 0.8, fx: true, smooth: true }); }
  }
}
function accentsFront(J, S) {
  const r = ST.p.hr, h = J.head, C = ST.c; X.save(); X.translate(...h); X.rotate(S.headTilt || 0);
  for (const a of S.acc || []) {
    if (a === 'vein') { const cx = -r * 0.52, cy = -r * 0.6, s = r * 0.2 * (S.veinS ?? 1); /* on the left: the red tattoo is on the right */ for (let q = 0; q < 4; q++) { const th = Math.PI / 4 + q * Math.PI / 2, ox = cx + Math.cos(th) * s * 1.25, oy = cy + Math.sin(th) * s * 1.25, pts = [];
        for (let i = 0; i <= 8; i++) { const u = th + Math.PI - 0.75 + 1.5 * i / 8; pts.push([ox + Math.cos(u) * s * 0.9, oy + Math.sin(u) * s * 0.9]); } stroke(pts, { lw: Math.max(ST.lw * 1.3, r * 0.08), col: ST.c.vein || '#d8322a', smooth: true }); } }
    if (a === 'steam') for (const k of [-1, 1]) { cloud(k * r * 1.05, -r * 0.8, r * 0.17); cloud(k * r * 1.32, -r * 1.12, r * 0.12); }
    if (a === 'bang') { const x = r * 1.2, y = -r * 0.62; shape([[x - r * 0.07, y - r * 0.42], [x + r * 0.09, y - r * 0.42], [x + r * 0.03, y + r * 0.05], [x - r * 0.03, y + r * 0.05]], C.red, { sharp: true });
      shape(ptsEll(x + r * 0.0, y + r * 0.17, r * 0.06, r * 0.06, 12), C.red);
      for (const an of [-2.4, -1.9, -1.45]) stroke([[Math.cos(an) * r * 1.12, Math.sin(an) * r * 1.12], [Math.cos(an) * r * 1.38, Math.sin(an) * r * 1.38]], { lw: ST.lw * 0.9, fx: true }); }
    if (a === 'sweat3') for (const [x, y, an, s] of [[-r * 1.1, -r * 0.35, -0.9, 0.09], [r * 1.12, -r * 0.2, 0.9, 0.08], [-r * 0.95, -r * 0.72, -0.5, 0.07]]) shape(ptsTear(x, y, r * s, an), ST.c.sweat || '#8fd3f4', { lw: ST.lw * 0.8 });
    if (a === 'drop') shape(ptsTear(r * 0.88, -r * 0.45, r * 0.15, 0.15), ST.c.sweat || '#8fd3f4', { lw: ST.lw * 0.9 });
    if (a === 'dots') for (let i = 0; i < 3; i++) shape(ptsEll(r * 0.75 + i * r * 0.2, -r * 1.2 - i * r * 0.04, r * 0.045, r * 0.045, 10), ST.ink, { noLine: true, detail: true });
    if (a === 'stars') { const orb = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * Math.PI * 2; orb.push([Math.cos(u) * r * 0.95, -r * 1.08 + Math.sin(u) * r * 0.2]); }
      stroke(orb, { lw: ST.lw * 0.6, a: 0.5, fx: true, smooth: true });
      for (const [u, s] of [[0.3, 0.16], [2.3, 0.13], [4.1, 0.15]]) shape(ptsStar(Math.cos(u) * r * 0.95, -r * 1.08 + Math.sin(u) * r * 0.2, r * s, u), ST.c.star || '#ffd23f', { sharp: true, lw: ST.lw * 0.8 }); }
    if (a === 'bump') for (const an of [-1.2, -0.75]) stroke([[r * 0.12 + Math.cos(an) * r * 0.32, -r * 0.92 + Math.sin(an) * r * 0.32], [r * 0.12 + Math.cos(an) * r * 0.46, -r * 0.92 + Math.sin(an) * r * 0.46]], { lw: ST.lw * 0.8, fx: true });
  }
  X.restore();
}
// whole figure (two passes when the style has a sticker edge)
function figure(S) {
  const J = cskel(ST.p, S), passes = ST.edge ? ['edge', 'main'] : ['main'];
  for (const ps of passes) { PASS = ps; SEED = 0; accentsBehind(J, S); body(J, S); headDraw(J, S); arms(J, S); accentsFront(J, S); }
  PASS = 'main'; return J;
}

// ---------- speech bubble (same pipeline) ----------
function bubble(x, y, txt) {
  X.save(); X.font = `${ST.bubSize || 30}px ${ST.font || 'Hand'}`; const w = X.measureText(txt).width + 44, h = 60;
  const b = ST.bubShape === 'oval' ? ptsEll(x, y, w * 0.58, h * 0.62, 40) : ptsRR(x - w / 2, y - h / 2, w, h, ST.bubShape === 'square' ? 6 : 28);
  shape(b, ST.bubFill || '#ffffff');
  const tail = [[x - w * 0.22, y + h * 0.3], [x - w * 0.36, y + h * 0.95], [x - w * 0.06, y + h * 0.3]];
  const sl = ST.lineless; ST.lineless = true; shape(tail, ST.bubFill || '#ffffff', { sharp: true }); ST.lineless = sl;
  if (!ST.lineless) { stroke([tail[0], tail[1], tail[2]], { lw: ST.lw * 0.9, col: ST.ink }); }
  X.fillStyle = ST.bubInk || ST.ink; X.textAlign = 'center'; X.fillText(txt, x, y + (ST.bubSize || 30) * 0.35); X.restore();
}

// ---------- the eight variants ----------
const INKD = '#202020';
const KR = { skin: '#f6f3ee', red: '#c23a30', kilt: '#b8322a', belt: '#4a2a1c', gold: '#d9a441', boot: '#5a3a24', bracer: '#6b4126' };
const V = [
  { name: 'DOODLE CHIBI', sub: 'Deadpan Doodle made chibi: thin line, dot eyes, stick limbs, dot hands', ink: INKD, lw: 3.2, limbs: 'stick', hands: 'dot', handR: 5.5, eye: 'dot', faceW: 1, p: { ...CP }, c: { ...KR },
    bg(x, w, h) { x.fillStyle = '#f2d7b6'; x.fillRect(0, 0, w, h); x.fillStyle = '#e0bd93'; x.fillRect(0, 440, w, h - 440); x.strokeStyle = INKD; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 440); x.lineTo(w, 441); x.stroke();
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(110, 70, 56, 18, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#ece4d6'; x.fillRect(520, 330, 100, 110); x.strokeRect(520, 330, 100, 110); x.beginPath(); x.moveTo(546, 345); x.lineTo(546, 440); x.moveTo(570, 345); x.lineTo(570, 440); x.moveTo(594, 345); x.lineTo(594, 440); x.moveTo(510, 330); x.lineTo(570, 300); x.lineTo(630, 330); x.closePath(); x.fill(); x.stroke(); } },
  { name: 'NOODLE DOODLE', sub: 'doodle head on rubber-hose limbs and mitten hands: arms stretch and swing for gags', ink: INKD, lw: 3.2, limbs: 'noodle', limbW: 9, hands: 'mitten', handR: 7.5, eye: 'dot', p: { ...CP, uarm: 29, farm: 27, hipY: -48, thigh: 25, shin: 24, shY: -92 }, c: { ...KR },
    bg(x, w, h) { x.fillStyle = '#f7e6c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#e7c58f'; x.fillRect(0, 440, w, h - 440); x.strokeStyle = INKD; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 440); x.lineTo(w, 440); x.stroke();
      x.fillStyle = '#f0b44c'; x.beginPath(); x.arc(560, 90, 40, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#efe3cc'; for (const cx of [60, 130]) { x.fillRect(cx, 250, 26, 190); x.strokeRect(cx, 250, 26, 190); x.fillRect(cx - 8, 238, 42, 12); x.strokeRect(cx - 8, 238, 42, 12); } } },
  { name: 'SOFT STICKER', sub: 'Sticker Chibi toned down: thin warm edge instead of the thick white glow, softer ink, muted colours', ink: '#2a2220', lw: 3.6, edge: 2.6, edgeCol: '#f6ecda', limbs: 'tube', limbW: 13, hands: 'fist', handR: 7.5, eye: 'oval', p: { ...CP }, c: { ...KR, skin: '#ece6dc', red: '#b5402f', kilt: '#a33a2c' },
    bg(x, w, h) { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5d5a74'); g.addColorStop(0.7, '#a78074'); g.addColorStop(1, '#c79a72'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#6f6177'; x.beginPath(); x.moveTo(0, 330); for (let i = 0; i <= 8; i++) x.lineTo(i * 80, 280 - Math.abs(Math.sin(i * 1.7)) * 70); x.lineTo(w, h); x.lineTo(0, h); x.fill();
      x.fillStyle = '#93725c'; x.fillRect(0, 440, w, h - 440); x.fillStyle = '#7c6152'; x.fillRect(470, 250, 22, 190); x.fillRect(525, 250, 22, 190); x.fillRect(455, 236, 108, 16); } },
  { name: 'LINELESS FLAT', sub: 'no outlines at all: flat shapes, darker limbs to separate them, modern explainer chibi', ink: '#2b2120', lw: 3, lineless: true, limbs: 'tube', limbW: 14, hands: 'fist', handR: 8, eye: 'dot', dotR: 0.09, faceW: 1.1, limbSkin: '#ddd5c8', p: { ...CP }, c: { ...KR, skin: '#f1ece4', beard: '#2b2120' },
    bg(x, w, h) { x.fillStyle = '#f4c9a0'; x.fillRect(0, 0, w, h); x.fillStyle = '#eab48a'; x.beginPath(); x.ellipse(180, 470, 380, 150, 0, 0, 7); x.fill(); x.fillStyle = '#e09f79'; x.beginPath(); x.ellipse(560, 480, 300, 120, 0, 0, 7); x.fill();
      x.fillStyle = '#c98466'; x.fillRect(0, 440, w, h - 440); x.fillStyle = '#fff4e4'; x.beginPath(); x.arc(540, 100, 44, 0, 7); x.fill(); x.fillStyle = '#d89273'; for (const cx of [470, 520, 570]) { x.beginPath(); x.roundRect(cx, 300, 26, 140, 13); x.fill(); } x.beginPath(); x.roundRect(455, 286, 156, 18, 9); x.fill(); } },
  { name: 'MARKER WOBBLE', sub: 'thick felt-marker line that boils on 3 drawings, colour printed a little off the line, paper grain', ink: '#1f2a44', lw: 5, wob: 2.2, off: [2.6, 2], limbs: 'stick', hands: 'dot', handR: 6, eye: 'dot', faceW: 0.8, browW: 1.1, p: { ...CP }, c: { ...KR, skin: '#fbf4e6', red: '#ef4a3c', kilt: '#ef4a3c', gold: '#f6b93b', boot: '#1f2a44', belt: '#1f2a44', sweat: '#5cc8e8' },
    bg(x, w, h) { x.fillStyle = '#f3ecdf'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { x.fillStyle = `rgba(60,50,40,${rnd(i) * 0.1})`; x.fillRect(rnd(i * 2) * w, rnd(i * 5) * h, 2, 2); }
      x.fillStyle = 'rgba(92,200,232,.55)'; x.fillRect(0, 445, w, h - 445); x.strokeStyle = '#1f2a44'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(10, 442); for (let i = 1; i <= 16; i++) x.lineTo(i * 40, 440 + Math.sin(i * 2.1) * 3); x.stroke();
      x.fillStyle = 'rgba(239,74,60,.85)'; x.beginPath(); x.arc(548, 96, 40, 0, 7); x.fill(); x.beginPath(); x.arc(544, 92, 40, 0, 7); x.stroke(); } },
  { name: 'NOTEBOOK PENCIL', sub: 'pencil doodle in a school notebook: graphite line, coloured-pencil hatch fills, ruled paper', ink: '#3b3b40', lw: 2.6, pencil: true, limbs: 'tube', limbW: 11, hands: 'fist', handR: 6.5, eye: 'dot', faceW: 1.1, p: { ...CP }, c: { ...KR, skin: '#f4eee2', red: '#d0443a', kilt: '#c43c33', boot: '#7a5236', bracer: '#8a5a38', gold: '#e0a93c' },
    bg(x, w, h) { x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#9cc3e4'; x.lineWidth = 1.6; for (let y = 48; y < h; y += 34) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
      x.strokeStyle = '#e8838a'; x.lineWidth = 2; x.beginPath(); x.moveTo(70, 0); x.lineTo(70, h); x.stroke(); x.fillStyle = '#e9e4d8'; for (const y of [90, 250, 410]) { x.beginPath(); x.arc(32, y, 12, 0, 7); x.fill(); }
      x.strokeStyle = '#3b3b40'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(90, 442); x.lineTo(630, 438); x.stroke(); x.beginPath(); x.moveTo(520, 438); x.lineTo(520, 320); x.lineTo(600, 320); x.lineTo(600, 438); x.moveTo(505, 320); x.lineTo(560, 290); x.lineTo(615, 320); x.closePath(); x.stroke(); } },
  { name: 'TOY CHIBI', sub: 'vinyl-toy chibi: chunky round limbs, every line a darker shade of its own colour, cheek blush, no shine', ink: '#3a2420', lw: 3.4, colLine: 0.55, limbs: 'tube', limbW: 16, hands: 'fist', handR: 9, eye: 'oval', hx: 1.08, blush: '#f2a7a0', faceInk: '#3a2420', torsoW: 24, p: { ...CP, shX: 23, hipX: 12, footX: 15 }, c: { ...KR, skin: '#f3ede6', red: '#d2453a', kilt: '#c63d33', beard: '#3a2420' },
    bg(x, w, h) { x.fillStyle = '#bfe3e8'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; for (const [cx, cy, s] of [[120, 90, 1], [520, 70, 0.8]]) { for (const [a, b, c] of [[0, 0, 30], [-30, 8, 22], [30, 8, 22]]) { x.beginPath(); x.arc(cx + a * s, cy + b * s, c * s, 0, 7); x.fill(); } }
      x.fillStyle = '#e8c99a'; x.beginPath(); x.roundRect(-20, 440, w + 40, h, 30); x.fill(); x.fillStyle = '#f3ede6'; x.strokeStyle = '#b9a58a'; x.lineWidth = 3; for (const cx of [480, 540]) { x.beginPath(); x.roundRect(cx, 290, 34, 150, 17); x.fill(); x.stroke(); } x.fillStyle = '#d2453a'; x.beginPath(); x.roundRect(462, 272, 130, 26, 13); x.fill(); } },
  { name: 'GREEK DOODLE', sub: 'the doodle chibi in vase colours: cream figure, black line, terracotta world, Greek-key bands', ink: '#1a1210', lw: 3.4, limbs: 'stick', hands: 'dot', handR: 5.5, eye: 'dot', p: { ...CP }, c: { ...KR, skin: '#f3e6cc', red: '#9e2a1e', kilt: '#1a1210', belt: '#9e2a1e', gold: '#f3e6cc', boot: '#9e2a1e', star: '#f3e6cc', sweat: '#f3e6cc', vein: '#9e2a1e' },
    bg(x, w, h) { x.fillStyle = '#cf7a3e'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1210'; x.fillRect(0, 0, w, 40); x.fillRect(0, 440, w, h - 440); x.fillStyle = '#cf7a3e'; x.fillRect(0, 44, w, 3); x.fillRect(0, 434, w, 3);
      x.strokeStyle = '#cf7a3e'; x.lineWidth = 4; const s = 26; for (const y0 of [8, 452]) { x.beginPath(); for (let xx = 0; xx < w; xx += s) { x.moveTo(xx, y0 + s * 0.8); x.lineTo(xx, y0); x.lineTo(xx + s * 0.8, y0); x.lineTo(xx + s * 0.8, y0 + s * 0.6); x.lineTo(xx + s * 0.3, y0 + s * 0.6); x.lineTo(xx + s * 0.3, y0 + s * 0.3); x.lineTo(xx + s * 0.55, y0 + s * 0.3); } x.stroke(); }
      x.fillStyle = '#1a1210'; x.fillRect(540, 240, 26, 194); x.fillRect(528, 228, 50, 14); x.strokeStyle = '#cf7a3e'; x.lineWidth = 2; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(546 + i * 7, 246); x.lineTo(546 + i * 7, 430); x.stroke(); } } },
];
V[0].font = V[1].font = V[4].font = V[5].font = V[7].font = 'Hand'; V[2].font = V[3].font = V[6].font = 'Anton'; V[2].bubSize = V[3].bubSize = V[6].bubSize = 28;
V[0].bubShape = V[1].bubShape = V[5].bubShape = V[7].bubShape = 'oval'; V[4].bubShape = 'square'; V[7].bubFill = '#f3e6cc';

// one 640x500 panel: the style's world, the ground shadow, Kratos in this moment, accents, bubble, label
const SC = 1.5, FX = 250, GY = 442;
function panel(v, S, i, label = true) {
  ST = v; DRAWING = i;
  X.drawImage(cachedC('bg' + v.name, 640, 500, (x, w, h) => v.bg(x, w, h)), 0, 0);
  const lift = S.lift || 0, sq = S.sq || 1;
  X.save(); X.translate(FX, GY); X.fillStyle = 'rgba(40,20,10,.18)'; X.beginPath(); X.ellipse(0, 3, 46 * SC * (1 - lift / 120) * (ST.hx || 1), 7 * SC, 0, 0, 7); X.fill();
  X.translate(0, -lift * SC); X.rotate(S.tilt || 0); X.scale(SC / sq, SC * sq); const J = figure(S); X.restore();
  if (S.bubble) bubble(FX + 225, GY + (J.head[1] - 40) * SC, S.bubble);
  if (label) { X.save(); X.font = '22px Anton'; const t1 = `${i + 1}  ${S.title}`, w1 = X.measureText(t1).width; X.font = '18px Hand'; const w2 = X.measureText(S.note).width;
    X.fillStyle = 'rgba(16,12,10,.8)'; X.beginPath(); X.roundRect(10, 460, w1 + w2 + 42, 32, 8); X.fill(); X.font = '22px Anton'; X.fillStyle = '#ffd36b'; X.fillText(t1, 22, 485); X.font = '18px Hand'; X.fillStyle = '#f4ecdc'; X.fillText(S.note, 22 + w1 + 14, 483); X.restore(); }
}
