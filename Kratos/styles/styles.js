// EIGHT EASY-TO-ANIMATE STYLES for the Kratos channel (24 Nov 2026), all on ONE shared rig, so the owner compares looks, not
// animation quality. Every style is flat shapes drawn in code: no canvas blur or drop-shadow filters, gradients and patterns
// cached once (the things that make renders slow or inconsistent). Each style = proportions + how each part is drawn + its
// own background, tag and speech bubble. Inspired by the reference channels' mechanics, never their drawings.
// Needs ../kit/kr.js loaded first (X, clamp, lerp, ease, rnd, P, circ, ell, rr, line, ik2, poseAt, pop, spring, kick, typeText, blinking, twos).

// ---------- shared rig ----------
const POSE_SEQ_R = [[0, 'down'], [2.0, 'aim'], [3.6, 'down'], [4.2, 'up'], [5.2, 'down']];
const POSE_SEQ_L = [[0, 'down'], [4.2, 'up'], [5.2, 'down']];
const LOOP = 6;
function act(t) {                                   // the same acting in every style
  const look = t < 2 ? 0.2 : t < 3.6 ? lerp(0.2, 0.6, ease((t - 2) / 0.3)) : lerp(0.6, 0, ease((t - 3.6) / 0.3));
  const talk = t > 2.2 && t < 3.1, mouth = talk ? Math.abs(Math.sin((t - 2.2) * 18)) * 0.9 : (t > 4.2 && t < 5.1 ? 0.75 : 0);
  return { look, mouth, talk, L: poseAt(t, -1, POSE_SEQ_L, 0.35), R: poseAt(t, 1, POSE_SEQ_R, 0.35), rage: t > 4.2 && t < 5.2 };
}
// joints from proportions p (feet at 0,0, y up is negative)
function skel(p, A, t) {
  const tq = twos(t), br = 1 + 0.012 * Math.sin(2.3 * tq), nod = 0.03 * Math.sin(2.1 * tq) + (A.talk ? 0.03 * Math.sin(7 * tq) : 0);
  const sh = (A.rage ? Math.sin(t * 70) * 1.5 : 0);
  const J = { br, nod, hip: [], kn: [], ft: [], sh: [], el: [], ha: [], hk: [] };
  for (const k of [-1, 1]) {
    const hx = k * p.hipX, hy = p.hipY, fx = k * p.footX, fy = 0;
    J.hip.push([hx, hy]); J.ft.push([fx, fy]); J.kn.push(ik2(hx, hy, fx, fy, p.thigh, p.shin, k > 0 ? -1 : 1));
    const sx = k * p.shX + sh, sy = p.shY * br, tg = k < 0 ? A.L : A.R, Lm = p.uarm + p.farm;
    let hx2 = sx + tg[0] * Lm, hy2 = sy + tg[1] * Lm;
    const e = ik2(sx, sy, hx2, hy2, p.uarm, p.farm, k > 0 ? -1 : 1), d = Math.hypot(hx2 - sx, hy2 - sy);
    if (d > Lm - 0.5) { hx2 = sx + (hx2 - sx) * (Lm - 0.5) / d; hy2 = sy + (hy2 - sy) * (Lm - 0.5) / d; }
    J.sh.push([sx, sy]); J.el.push(e); J.ha.push([hx2, hy2]); J.hk.push(tg[2]);
  }
  J.head = [sh, p.headY * br]; J.neck = [0, p.neckY * br];
  return J;
}
// a capsule path between two points (limbs), widths wa -> wb
function cap(a, b, wa, wb) {
  const [ax, ay] = a, [bx, by] = b, ang = Math.atan2(by - ay, bx - ax);
  X.beginPath(); X.arc(ax, ay, wa / 2, ang + Math.PI / 2, ang - Math.PI / 2); X.arc(bx, by, wb / 2, ang - Math.PI / 2, ang + Math.PI / 2); X.closePath();
}
function fs(fill, lw = 0, col = '#1c1714') { if (fill) { X.fillStyle = fill; X.fill(); } if (lw) { X.lineWidth = lw; X.strokeStyle = col; X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); } }
// cached things (made once, never per frame)
const CACHE = {};
function cached(key, w, h, fn) { if (!CACHE[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); CACHE[key] = c; } return CACHE[key]; }
function halftone(col, step = 9, r = 2.6) { return X.createPattern(cached('ht' + col + step, step * 2, step * 2, (x, w) => { x.fillStyle = col; for (const [a, b] of [[0, 0], [step, step], [step * 2, 0], [0, step * 2], [step * 2, step * 2]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } }), 'repeat'); }
function meander(x0, y0, w, s, col) {   // Greek key border
  X.save(); X.strokeStyle = col; X.lineWidth = s * 0.22; X.lineJoin = 'miter'; X.beginPath();
  for (let x = x0; x < x0 + w; x += s) { X.moveTo(x, y0 + s * 0.8); X.lineTo(x, y0); X.lineTo(x + s * 0.8, y0); X.lineTo(x + s * 0.8, y0 + s * 0.6); X.lineTo(x + s * 0.3, y0 + s * 0.6); X.lineTo(x + s * 0.3, y0 + s * 0.3); X.lineTo(x + s * 0.55, y0 + s * 0.3); }
  X.stroke(); X.restore();
}
function sayTimes(t) { return { tagT: 1.0, bubT: 2.1, bubEnd: 3.5, tagEnd: 1.9 }; }
const HANDP = (h, kind, ang, r, fill, lw, col) => {   // fist / open / point
  X.save(); X.translate(h[0], h[1]); X.rotate(ang);
  if (kind === 'point') { cap([r * 0.2, -r * 0.2], [r * 2.1, -r * 0.2], r * 0.7, r * 0.6); fs(fill, lw, col); }
  circ(r * 0.2, 0, r); fs(fill, lw, col); X.restore();
};
const armAng = (J, k) => Math.atan2(J.ha[k][1] - J.el[k][1], J.ha[k][0] - J.el[k][0]);

// ---------- 1. STICKER CHIBI (inspired by Kino's sticker puppets: thick ink + white sticker edge; our own design) ----------
const S1 = { name: 'STICKER CHIBI', sub: 'thick ink + white sticker edge, big head (from Kino\'s cut-out puppets)', ground: 470, x: 360, s: 1.15,
  p: { headY: -196, neckY: -120, shX: 44, shY: -108, uarm: 34, farm: 32, hipX: 16, hipY: -52, thigh: 28, shin: 28, footX: 22 },
  bg(t) { X.drawImage(cached('s1bg', 960, 540, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#26324a'); g.addColorStop(0.6, '#7b5a5a'); g.addColorStop(1, '#c48a5c'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#4a3f4f'; x.beginPath(); x.moveTo(0, 360); for (let i = 0; i <= 12; i++) x.lineTo(i * 80, 300 - Math.abs(Math.sin(i * 1.7)) * 90); x.lineTo(960, 540); x.lineTo(0, 540); x.fill();
      x.fillStyle = '#6b5246'; x.beginPath(); x.moveTo(0, 420); x.quadraticCurveTo(480, 380, 960, 430); x.lineTo(960, 540); x.lineTo(0, 540); x.fill();
      x.fillStyle = '#8c6a4f'; x.fillRect(0, 460, 960, 80); x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 30; i++) { x.beginPath(); x.ellipse(rnd(i) * 960, 470 + rnd(i * 3) * 60, 10 + rnd(i * 7) * 20, 4, 0, 0, 7); x.fill(); }
      x.fillStyle = '#5a4a44'; x.fillRect(640, 250, 26, 210); x.fillRect(700, 250, 26, 210); x.fillRect(760, 250, 26, 210); x.fillRect(620, 236, 190, 18);
    }), 0, 0);
    for (let i = 0; i < 14; i++) { const ph = (t * 0.15 + rnd(i)) % 1; X.fillStyle = `rgba(255,190,120,${Math.sin(ph * Math.PI) * 0.7})`; circ(rnd(i * 2) * 960, 520 - ph * 520, 2.5); X.fill(); } },
  fig(J, A, t, mode) {
    const W = mode === 'edge', ink = W ? '#ffffff' : '#141010', lw = W ? 18 : 5.5, F = c => W ? '#ffffff' : c;
    for (const k of [0, 1]) { cap(J.hip[k], J.kn[k], 22, 20); fs(F('#e9e2d6'), lw, ink); cap(J.kn[k], J.ft[k], 20, 18); fs(F('#6b3b22'), lw, ink); ell(J.ft[k][0] + (k ? 8 : -8), -4, 15, 7); fs(F('#4a2816'), lw, ink); }
    P([[-34, -60], [34, -60], [46, -26], [-46, -26]]); fs(F('#a8322a'), lw, ink); if (!W) { line(-40, -32, 40, -32, 4, '#d9a441'); }
    rr(-38, -120 * J.br, 76, 66, 18); fs(F('#e9e2d6'), lw, ink);
    if (!W) { X.save(); rr(-38, -120 * J.br, 76, 66, 18); X.clip(); P([[6, -124], [24, -124], [4, -50], [-14, -50]]); fs('#c9312b'); X.restore(); rr(-38, -120 * J.br, 76, 66, 18); fs(null, lw, ink);
      rr(-40, -64, 80, 12, 4); fs('#5a2a1c', 4, ink); rr(-10, -66, 20, 16, 3); fs('#d9a441', 3.5, ink); }
    const hd = () => { X.save(); X.translate(...J.head); X.rotate(J.nod);
      ell(0, 0, 74, 70); fs(F('#ece6dc'), lw, ink);
      if (!W) { X.save(); ell(0, 0, 74, 70); X.clip(); const ex = A.look * 16 + 24; P([[ex - 16, -80], [ex + 14, -80], [ex + 12, 80], [ex - 12, 80]]); fs('#c9312b'); X.restore(); ell(0, 0, 74, 70); fs(null, lw, ink);
        const fx = A.look * 16, bl = blinking(t, 3);
        for (const k of [-1, 1]) { const x = fx + k * 24; if (bl) line(x - 10, 4, x + 10, 4, 4, ink); else { ell(x, 4, 9, 10); fs('#fff', 3.5, ink); circ(x + A.look * 3, 6, 4.5); fs(ink); } line(x + k * 15, -16, x - k * 9, -7, 7, ink); }
        if (A.mouth > 0.05) { ell(fx, 38, 11, 3 + 9 * A.mouth); fs('#3a1210', 3.5, ink); } else line(fx - 10, 38, fx + 10, 36, 4.5, ink);
        P([[fx - 13, 46], [fx + 13, 46], [fx, 66]]); fs(ink); }
      X.restore(); };
    hd();
    for (const k of [0, 1]) { cap(J.sh[k], J.el[k], 22, 20); fs(F('#e9e2d6'), lw, ink); cap(J.el[k], J.ha[k], 21, 19); fs(F('#6b3b22'), lw, ink); HANDP(J.ha[k], J.hk[k], armAng(J, k), 12, F('#e9e2d6'), lw, ink); }
  },
  draw(J, A, t) { this.fig(J, A, t, 'edge'); this.fig(J, A, t, 'ink'); },
  tag(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '26px Anton'; const w = X.measureText(txt).width + 30; rr(-w / 2, -20, w, 40, 8); fs('#141010', 4, '#fff'); typeText(txt, 0, 10, 26, 'Anton', '#fff', t, t - d + 0.05, 34, 'center'); X.restore(); },
  bubble(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '30px Hand'; const w = X.measureText(txt).width + 40; P([[-14, 16], [-44, 52], [8, 18]]); fs('#fff', 4, '#141010'); rr(-w / 2, -28, w, 56, 26); fs('#fff', 4, '#141010'); P([[-12, 14], [-40, 48], [6, 16]]); fs('#fff'); typeText(txt, 0, 10, 30, 'Hand', '#141010', t, t - d + 0.08, 28, 'center'); X.restore(); } };

// ---------- 2. DEADPAN DOODLE (inspired by Wallace: round white heads, thin line, dot eyes, flat backdrops) ----------
const S2 = { name: 'DEADPAN DOODLE', sub: 'thin hand line, round head, dot eyes, stick limbs (from Wallace)', ground: 470, x: 380, s: 1.25,
  p: { headY: -176, neckY: -128, shX: 24, shY: -116, uarm: 34, farm: 32, hipX: 10, hipY: -56, thigh: 30, shin: 30, footX: 16 },
  bg() { X.drawImage(cached('s2bg', 960, 540, (x) => { x.fillStyle = '#f2d7b6'; x.fillRect(0, 0, 960, 540); x.fillStyle = '#d9b48a'; x.fillRect(0, 440, 960, 100);
      x.strokeStyle = '#2a2a2a'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 440); x.lineTo(960, 442); x.stroke();
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(160, 90, 70, 22, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(720, 130, 90, 26, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#ece4d6'; x.fillRect(740, 300, 190, 140); x.strokeRect(740, 300, 190, 140); for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(765 + i * 46, 316); x.lineTo(765 + i * 46, 440); x.stroke(); }
      x.beginPath(); x.moveTo(730, 300); x.lineTo(835, 255); x.lineTo(940, 300); x.closePath(); x.fill(); x.stroke(); }), 0, 0); },
  draw(J, A, t) { const ink = '#202020', w = 3.5, wob = (x, y, k) => [x + Math.sin(k * 3.1) * 1.2, y + Math.cos(k * 2.3) * 1.2];
    for (const k of [0, 1]) { X.beginPath(); X.moveTo(...J.hip[k]); X.lineTo(...J.kn[k]); X.lineTo(...J.ft[k]); fs(null, w, ink); line(J.ft[k][0], 0, J.ft[k][0] + (k ? 12 : -12), 0, 6, '#5a3a24'); }
    P([[-26, -66], [26, -66], [32, -40], [-32, -40]]); fs('#c23a30', w, ink);
    rr(-26, -124 * J.br, 52, 64, 16); fs('#f6f3ee', w, ink); X.save(); rr(-26, -124 * J.br, 52, 64, 16); X.clip(); P([[4, -130], [16, -130], [2, -56], [-8, -56]]); fs('#c23a30'); X.restore(); rr(-26, -124 * J.br, 52, 64, 16); fs(null, w, ink);
    X.save(); X.translate(...J.head); X.rotate(J.nod); circ(0, 0, 50); fs('#f6f3ee', w, ink);
    X.save(); circ(0, 0, 50); X.clip(); const ex = A.look * 12 + 16; P([[ex - 9, -60], [ex + 9, -60], [ex + 8, 60], [ex - 8, 60]]); fs('#c23a30'); X.restore(); circ(0, 0, 50); fs(null, w, ink);
    const fx = A.look * 12, bl = blinking(t, 5);
    for (const k of [-1, 1]) { const x = fx + k * 16; if (bl) line(x - 5, 2, x + 5, 2, 3, ink); else { circ(x, 2, 4.2); fs(ink); } line(x + k * 9, -12, x - k * 5, -6, 3.5, ink); }
    if (A.mouth > 0.05) { ell(fx, 26, 7, 2 + 6 * A.mouth); fs('#3a1a1a', 2.5, ink); } else line(fx - 7, 26, fx + 7, 27, 3, ink);
    P([[fx - 8, 32], [fx + 8, 32], [fx, 44]]); fs(ink); X.restore();
    for (const k of [0, 1]) { X.beginPath(); X.moveTo(...J.sh[k]); X.lineTo(...J.el[k]); X.lineTo(...J.ha[k]); fs(null, w, ink); circ(...J.ha[k], 6); fs('#f6f3ee', 3, ink); if (J.hk[k] === 'point') { const a = armAng(J, k); line(J.ha[k][0], J.ha[k][1], J.ha[k][0] + Math.cos(a) * 12, J.ha[k][1] + Math.sin(a) * 12, 3, ink); } } },
  tag(t, x, y, txt, d) { X.save(); X.font = '28px Hand'; X.fillStyle = '#202020'; const u = clamp(d / 0.25); line(x + 40, y + 20, x + 40 + 50 * u, y + 60 * u, 3); typeText(txt, x - 30, y + 8, 28, 'Hand', '#202020', t, t - d, 34); X.restore(); },
  bubble(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '28px Hand'; const w = X.measureText(txt).width + 36; ell(0, 0, w / 2, 30); fs('#fff', 3, '#202020'); line(-20, 28, -44, 54, 3); typeText(txt, 0, 9, 28, 'Hand', '#202020', t, t - d + 0.08, 28, 'center'); X.restore(); } };

// ---------- 3. CLEAN GAME VECTOR (inspired by Story Arcade: slim flat-vector people, thin outline, name signs) ----------
const S3 = { name: 'CLEAN GAME VECTOR', sub: 'slim flat vector, thin outline, one shade tone (from Story Arcade)', ground: 470, x: 360, s: 1.05,
  p: { headY: -300, neckY: -262, shX: 40, shY: -254, uarm: 62, farm: 58, hipX: 18, hipY: -146, thigh: 74, shin: 72, footX: 22 },
  bg() { X.drawImage(cached('s3bg', 960, 540, (x) => { x.fillStyle = '#e9b27a'; x.fillRect(0, 0, 960, 540); x.fillStyle = '#d48a5a'; x.fillRect(0, 250, 960, 80);
      x.lineWidth = 3; x.strokeStyle = '#2b2b33';
      for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#c9b597' : '#d9c7a8'; x.fillRect(540 + i * 100, 220 - i * 10, 90, 250 + i * 10); x.strokeRect(540 + i * 100, 220 - i * 10, 90, 250 + i * 10); x.fillStyle = '#7d5b43'; x.fillRect(570 + i * 100, 300, 30, 40); x.strokeRect(570 + i * 100, 300, 30, 40); }
      x.fillStyle = '#b0956f'; x.fillRect(0, 460, 960, 80); x.beginPath(); x.moveTo(0, 460); x.lineTo(960, 460); x.stroke();
      x.fillStyle = '#3c2f2a'; x.fillRect(118, 300, 8, 165); x.fillStyle = '#f5efe2'; x.fillRect(60, 250, 130, 52); x.strokeRect(60, 250, 130, 52);
      x.fillStyle = '#2b2b33'; x.font = 'bold 26px Anton'; x.fillText('SPARTA', 85, 286); }), 0, 0); },
  draw(J, A, t) { const ink = '#23232b', w = 3, sk = '#ebe4d8', sd = 'rgba(40,30,40,.18)';
    for (const k of [0, 1]) { cap(J.hip[k], J.kn[k], 24, 20); fs(sk, w, ink); cap(J.kn[k], J.ft[k], 20, 18); fs('#6a4430', w, ink); P([[J.ft[k][0] - 10, 0], [J.ft[k][0] + (k ? 22 : -22), 0], [J.ft[k][0] + (k ? 18 : -18), -12], [J.ft[k][0] - 6, -14]]); fs('#4a2c1e', w, ink); }
    P([[-38, -158], [38, -158], [46, -104], [-46, -104]]); fs('#a83229', w, ink); P([[0, -158], [38, -158], [46, -104], [0, -104]]); fs(sd);
    P([[-44, -264 * J.br], [44, -264 * J.br], [36, -160], [-36, -160]]); fs(sk, w, ink);
    X.save(); P([[-44, -264 * J.br], [44, -264 * J.br], [36, -160], [-36, -160]]); X.clip(); P([[8, -270], [26, -270], [8, -150], [-8, -150]]); fs('#c4342c'); P([[0, -270], [50, -270], [50, -150], [0, -150]]); fs(sd); X.restore();
    rr(-40, -168, 80, 12, 3); fs('#4a2418', w, ink); rr(-8, -170, 16, 16, 2); fs('#d9a441', 2.5, ink);
    X.save(); X.translate(...J.head); X.rotate(J.nod); rr(-24, -34, 48, 64, 20); fs(sk, w, ink);
    X.save(); rr(-24, -34, 48, 64, 20); X.clip(); const ex = A.look * 6 + 10; P([[ex - 6, -40], [ex + 6, -40], [ex + 5, 40], [ex - 5, 40]]); fs('#c4342c'); rr(0, -40, 30, 80, 0); fs(sd); X.restore(); rr(-24, -34, 48, 64, 20); fs(null, w, ink);
    const fx = A.look * 6, bl = blinking(t, 9);
    for (const k of [-1, 1]) { const x = fx + k * 10; if (bl) line(x - 4, -4, x + 4, -4, 2.5, ink); else { ell(x, -4, 3, 3.5); fs(ink); } line(x + k * 7, -12, x - k * 4, -9, 3.5, ink); }
    if (A.mouth > 0.05) { ell(fx, 12, 5, 1.5 + 4 * A.mouth); fs('#3a1a1a', 2, ink); } else line(fx - 5, 12, fx + 5, 12, 2.5, ink);
    P([[fx - 7, 16], [fx + 7, 16], [fx, 30]]); fs('#2a1c18'); X.restore();
    for (const k of [0, 1]) { cap(J.sh[k], J.el[k], 18, 16); fs(sk, w, ink); cap(J.el[k], J.ha[k], 17, 15); fs('#7a4b30', w, ink); HANDP(J.ha[k], J.hk[k], armAng(J, k), 8, sk, w, ink); } },
  tag(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '24px Anton'; const w = X.measureText(txt).width + 34; rr(-w / 2, -22, w, 44, 6); fs('#f5efe2', 3, '#23232b'); P([[w / 2 - 8, -22], [w / 2 + 24, -22], [w / 2 + 10, 0], [w / 2 + 24, 22], [w / 2 - 8, 22]]); fs('#a83229', 3, '#23232b'); typeText(txt, -8, 9, 24, 'Anton', '#23232b', t, t - d + 0.05, 34, 'center'); X.restore(); },
  bubble(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '26px Anton'; const w = X.measureText(txt).width + 40; rr(-w / 2, -26, w, 52, 10); fs('#fff', 3, '#23232b'); P([[-20, 24], [-38, 46], [0, 24]]); fs('#fff', 3, '#23232b'); rr(-22, 20, 24, 6, 0); fs('#fff'); typeText(txt, 0, 9, 26, 'Anton', '#23232b', t, t - d + 0.08, 28, 'center'); X.restore(); } };

// ---------- 4. BLACK-FIGURE VASE (Greek pottery: black silhouettes, scratched details, added red, key border) ----------
const S4 = { name: 'BLACK-FIGURE VASE', sub: 'Greek pottery: black silhouettes on terracotta, scratched lines, added red', ground: 452, x: 380, s: 1.1,
  p: { headY: -262, neckY: -232, shX: 46, shY: -222, uarm: 56, farm: 54, hipX: 18, hipY: -128, thigh: 66, shin: 64, footX: 30 },
  bg() { X.drawImage(cached('s4bg', 960, 540, (x) => { x.fillStyle = '#c8723a'; x.fillRect(0, 0, 960, 540); x.fillStyle = '#b8652f'; for (let i = 0; i < 1200; i++) { x.globalAlpha = 0.15; x.fillRect(rnd(i) * 960, rnd(i * 3) * 540, 2, 2); } x.globalAlpha = 1;
      x.fillStyle = '#1a1210'; x.fillRect(0, 0, 960, 58); x.fillRect(0, 456, 960, 84); x.fillStyle = '#c8723a'; x.fillRect(0, 62, 960, 4); x.fillRect(0, 450, 960, 4);
      // a column and a palm as vase painters drew them
      x.fillStyle = '#1a1210'; x.fillRect(760, 200, 30, 250); x.fillRect(745, 186, 60, 16); x.fillRect(745, 440, 60, 12);
      x.strokeStyle = '#c8723a'; x.lineWidth = 2; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(768 + i * 8, 206); x.lineTo(768 + i * 8, 440); x.stroke(); } }), 0, 0);
    meander(0, 14, 960, 34, '#c8723a'); meander(0, 480, 960, 34, '#c8723a'); },
  draw(J, A, t) { const B = '#1a1210', cut = '#c8723a', red = '#8e2a20';
    for (const k of [0, 1]) { cap(J.hip[k], J.kn[k], 26, 20); fs(B); cap(J.kn[k], J.ft[k], 20, 14); fs(B); P([[J.ft[k][0] - 8, 0], [J.ft[k][0] + (k ? 30 : -30), 0], [J.ft[k][0] + (k ? 6 : -6), -12]]); fs(B); line(J.kn[k][0] - 8, J.kn[k][1] + 4, J.kn[k][0] + 8, J.kn[k][1] + 4, 2, cut); }
    P([[-40, -144], [40, -144], [52, -86], [-52, -86]]); fs(red); for (let i = -3; i <= 3; i++) line(i * 10, -140, i * 14, -88, 2, B);
    P([[-52, -232 * J.br], [52, -232 * J.br], [34, -144], [-34, -144]]); fs(B);
    X.beginPath(); X.moveTo(-30, -212); X.quadraticCurveTo(-10, -196, -2, -212); fs(null, 2, cut); X.beginPath(); X.moveTo(2, -212); X.quadraticCurveTo(14, -196, 30, -212); fs(null, 2, cut);
    for (const y of [-182, -166]) line(-12, y, 12, y, 2, cut); P([[10, -232], [24, -232], [6, -150], [-6, -150]]); fs(red);
    rr(-38, -152, 76, 10, 2); fs(B, 2, cut);
    X.save(); X.translate(...J.head); X.rotate(J.nod); ell(0, 0, 30, 36); fs(B);
    const fx = A.look * 8, bl = blinking(t, 2);
    P([[fx + 6, -36], [fx + 18, -36], [fx + 14, 36], [fx + 4, 36]]); fs(red);
    for (const k of [-1, 1]) { const x = fx + k * 12; if (bl) line(x - 6, -2, x + 6, -2, 2, cut); else { X.beginPath(); X.ellipse(x, -2, 7, 3.5, 0, 0, 7); fs('#e9d8b8'); circ(x + A.look * 2, -2, 2.2); fs(B); } line(x + k * 9, -12, x - k * 5, -8, 2.5, cut); }
    if (A.mouth > 0.05) line(fx - 6, 16, fx + 6, 16 + 5 * A.mouth, 2.5, cut); else line(fx - 6, 16, fx + 6, 16, 2, cut);
    P([[fx - 12, 22], [fx + 12, 22], [fx, 48]]); fs(B); line(fx - 6, 30, fx, 40, 1.5, cut); line(fx + 6, 30, fx, 40, 1.5, cut); X.restore();
    for (const k of [0, 1]) { cap(J.sh[k], J.el[k], 20, 17); fs(B); cap(J.el[k], J.ha[k], 17, 14); fs(B); HANDP(J.ha[k], J.hk[k], armAng(J, k), 9, B); } },
  tag(t, x, y, txt, d) { X.save(); typeText(txt.split('').join(' '), x - 60, y + 10, 30, '800 Garamond', '#1a1210', t, t - d, 30); X.restore(); },
  bubble(t, x, y, txt, d) { X.save(); typeText(txt, x - 90, y + 10, 32, '800 Garamond', '#1a1210', t, t - d, 26); X.restore(); } };   // vase painters wrote words straight from the mouth, no balloon

// ---------- 5. SHADOW THEATRE (Greek shadow puppets: jointed flat plates with rivets, backlit cloth, rods) ----------
const S5 = { name: 'SHADOW THEATRE', sub: 'Greek shadow puppets: jointed plates, brass rivets, backlit screen', ground: 455, x: 380, s: 1.1,
  p: { headY: -258, neckY: -226, shX: 40, shY: -218, uarm: 56, farm: 54, hipX: 18, hipY: -126, thigh: 64, shin: 62, footX: 26 },
  bg(t) { X.drawImage(cached('s5bg', 960, 540, (x) => { const g = x.createRadialGradient(480, 260, 40, 480, 260, 620); g.addColorStop(0, '#fff3cf'); g.addColorStop(0.55, '#f2c779'); g.addColorStop(1, '#8a4a20'); x.fillStyle = g; x.fillRect(0, 0, 960, 540);
      x.globalAlpha = 0.06; x.strokeStyle = '#5a3010'; for (let i = 0; i < 540; i += 4) { x.beginPath(); x.moveTo(0, i); x.lineTo(960, i); x.stroke(); } for (let i = 0; i < 960; i += 4) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 540); x.stroke(); } x.globalAlpha = 1;
      x.fillStyle = 'rgba(70,30,10,.55)'; x.beginPath(); x.moveTo(600, 455); x.lineTo(640, 300); x.lineTo(700, 280); x.lineTo(720, 455); x.fill(); for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(255,240,200,.8)'; x.beginPath(); x.arc(660, 330 + i * 30, 5, 0, 7); x.fill(); }
      x.fillStyle = '#20130c'; x.fillRect(0, 455, 960, 85); x.fillRect(0, 0, 960, 22); x.fillRect(0, 0, 22, 540); x.fillRect(938, 0, 22, 540); }), 0, 0);
    X.fillStyle = `rgba(255,220,150,${0.05 + 0.03 * Math.sin(t * 9)})`; X.fillRect(22, 22, 916, 433); },
  draw(J, A, t) { const O = '#1e120a', lw = 3.5, riv = (p) => { circ(p[0], p[1], 5); fs('#c99a3a', 2, O); }, holes = (pts) => pts.forEach(([x, y]) => { circ(x, y, 2.6); fs('rgba(255,236,190,.95)'); });
    for (const k of [0, 1]) { const a = J.hip[k], b = J.kn[k], c = J.ft[k]; P([[a[0] - 11, a[1]], [a[0] + 11, a[1]], [b[0] + 9, b[1]], [b[0] - 9, b[1]]]); fs('rgba(120,50,30,.88)', lw, O); P([[b[0] - 9, b[1]], [b[0] + 9, b[1]], [c[0] + 8, c[1] - 8], [c[0] - 8, c[1] - 8]]); fs('rgba(90,40,25,.9)', lw, O);
      P([[c[0] - 10, -10], [c[0] + (k ? 30 : -30), -4], [c[0] + (k ? 26 : -26), 0], [c[0] - 10, 0]]); fs('rgba(60,25,15,.92)', lw, O); riv(b); }
    P([[-40, -140], [40, -140], [54, -84], [-54, -84]]); fs('rgba(175,40,30,.85)', lw, O); holes([[-30, -100], [-10, -100], [10, -100], [30, -100]]);
    P([[-48, -226 * J.br], [48, -226 * J.br], [32, -138], [-32, -138]]); fs('rgba(235,215,185,.9)', lw, O); P([[8, -226], [24, -226], [10, -140], [-4, -140]]); fs('rgba(190,40,30,.9)');
    holes([[-28, -200], [-18, -190], [-30, -176], [28, -200]]); riv(J.hip[0]); riv(J.hip[1]);
    X.save(); X.translate(...J.head); X.rotate(J.nod); P([[-26, -34], [24, -36], [30, -4], [26, 24], [8, 40], [-14, 36], [-28, 10]]); fs('rgba(235,215,185,.92)', lw, O);
    const fx = A.look * 8, bl = blinking(t, 4); P([[fx + 6, -36], [fx + 18, -36], [fx + 16, 38], [fx + 4, 38]]); fs('rgba(190,40,30,.9)');
    for (const k of [-1, 1]) { const x = fx + k * 11; if (bl) line(x - 6, -2, x + 6, -2, 3, O); else { X.beginPath(); X.ellipse(x, -2, 6, 4, 0, 0, 7); fs('rgba(255,240,200,1)', 2, O); circ(x, -2, 2.4); fs(O); } line(x + k * 9, -12, x - k * 5, -7, 4, O); }
    const jaw = A.mouth * 7; P([[fx - 12, 24 + jaw], [fx + 12, 24 + jaw], [fx, 46 + jaw]]); fs(O); line(fx - 7, 16, fx + 7, 16 + jaw * 0.5, 3, O); X.restore(); riv(J.neck);
    for (const k of [0, 1]) { const s = J.sh[k], e = J.el[k], h = J.ha[k]; cap(s, e, 18, 16); fs('rgba(235,215,185,.9)', lw, O); cap(e, h, 16, 14); fs('rgba(110,60,35,.9)', lw, O); HANDP(h, J.hk[k], armAng(J, k), 8, 'rgba(235,215,185,.95)', lw, O); riv(s); riv(e);
      line(h[0], h[1], h[0] + (k ? 40 : -40), 470, 2.5, 'rgba(30,18,10,.7)'); } },          // the puppeteer's rods
  tag(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '800 30px Garamond'; const w = X.measureText(txt).width + 40; rr(-w / 2, -22, w, 44, 4); fs('rgba(30,18,10,.85)', 3, '#c99a3a'); typeText(txt, 0, 10, 30, '800 Garamond', '#f7dca0', t, t - d + 0.05, 30, 'center'); X.restore(); },
  bubble(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '800 30px Garamond'; const w = X.measureText(txt).width + 50; ell(0, 0, w / 2, 34); fs('rgba(255,248,225,.95)', 3, '#1e120a'); P([[-24, 26], [-50, 56], [-4, 32]]); fs('rgba(255,248,225,.95)', 3, '#1e120a'); typeText(txt, 0, 10, 30, '800 Garamond', '#1e120a', t, t - d + 0.08, 28, 'center'); X.restore(); } };

// ---------- 6. INK & BLOOD (two inks only: black brush and red, on paper) ----------
function brush(pts, seed, j = 3) { P(pts.map(([x, y], i) => [x + (rnd(seed + i) - 0.5) * j, y + (rnd(seed + i * 7) - 0.5) * j])); }
const S6 = { name: 'INK & BLOOD', sub: 'two inks only: black brush and red, on paper (a unique graphic look)', ground: 470, x: 370, s: 1.1,
  p: { headY: -256, neckY: -226, shX: 46, shY: -216, uarm: 56, farm: 54, hipX: 18, hipY: -126, thigh: 64, shin: 62, footX: 28 },
  bg() { X.drawImage(cached('s6bg', 960, 540, (x) => { x.fillStyle = '#efe6d2'; x.fillRect(0, 0, 960, 540); for (let i = 0; i < 1500; i++) { x.fillStyle = `rgba(90,70,40,${rnd(i) * 0.08})`; x.fillRect(rnd(i * 2) * 960, rnd(i * 5) * 540, 2, 2); }
      x.fillStyle = '#b3201b'; x.beginPath(); x.arc(700, 190, 110, 0, 7); x.fill();
      x.fillStyle = 'rgba(20,16,14,.28)'; x.beginPath(); x.moveTo(0, 380); for (let i = 0; i <= 24; i++) x.lineTo(i * 40, 330 - Math.abs(Math.sin(i * 0.7)) * 120 + rnd(i) * 20); x.lineTo(960, 540); x.lineTo(0, 540); x.fill();
      x.fillStyle = 'rgba(20,16,14,.9)'; x.beginPath(); x.moveTo(0, 470); for (let i = 0; i <= 48; i++) x.lineTo(i * 20, 466 + rnd(i * 3) * 8); x.lineTo(960, 540); x.lineTo(0, 540); x.fill(); }), 0, 0); },
  draw(J, A, t) { const K = '#16110f', R = '#b3201b', Pp = '#efe6d2', sd = Math.floor(twos(t) * 12) % 3;   // brush edge "boils" on 3 drawings
    for (const k of [0, 1]) { cap(J.hip[k], J.kn[k], 22, 18); fs(K); cap(J.kn[k], J.ft[k], 18, 14); fs(K); brush([[J.ft[k][0] - 10, 0], [J.ft[k][0] + (k ? 30 : -30), 0], [J.ft[k][0] + (k ? 10 : -10), -14]], 40 + k + sd); fs(K); }
    brush([[-42, -142], [42, -142], [58, -82], [20, -90], [0, -80], [-24, -90], [-58, -82]], 10 + sd, 5); fs(K);
    brush([[-50, -230 * J.br], [50, -230 * J.br], [34, -142], [-34, -142]], 20 + sd, 4); fs(Pp, 6, K);
    X.save(); P([[-50, -230 * J.br], [50, -230 * J.br], [34, -142], [-34, -142]]); X.clip(); brush([[10, -236], [28, -236], [12, -140], [-6, -140]], 30, 4); fs(R); X.restore();
    X.save(); X.translate(...J.head); X.rotate(J.nod); X.beginPath(); X.ellipse(0, 0, 32, 38, 0, 0, 7); fs(Pp, 6, K);
    X.save(); X.beginPath(); X.ellipse(0, 0, 32, 38, 0, 0, 7); X.clip(); const ex = A.look * 8 + 12; brush([[ex - 8, -44], [ex + 8, -44], [ex + 7, 44], [ex - 7, 44]], 50 + sd); fs(R); X.restore();
    const fx = A.look * 8, bl = blinking(t, 6);
    for (const k of [-1, 1]) { const x = fx + k * 12; brush([[x + k * 14, -16], [x - k * 6, -6], [x - k * 6, -2], [x + k * 14, -10]], 60 + k + sd, 2); fs(K); if (!bl) { circ(x, 2, 3); fs(K); } }
    if (A.mouth > 0.05) { ell(fx, 20, 7, 2 + 6 * A.mouth); fs(K); } else line(fx - 7, 20, fx + 7, 20, 3.5, K);
    brush([[fx - 13, 24], [fx + 13, 24], [fx, 54]], 70 + sd); fs(K); X.restore();
    for (const k of [0, 1]) { cap(J.sh[k], J.el[k], 20, 17); fs(Pp, 5, K); cap(J.el[k], J.ha[k], 18, 16); fs(K); HANDP(J.ha[k], J.hk[k], armAng(J, k), 9, Pp, 4, K); } },
  tag(t, x, y, txt, d) { const u = easeOut(d / 0.25); X.save(); X.fillStyle = '#16110f'; brush([[x - 80, y - 22], [x - 80 + 200 * u, y - 26], [x - 80 + 196 * u, y + 20], [x - 80, y + 22]], 90, 6); X.fill(); typeText(txt, x + 20, y + 11, 30, 'Anton', '#efe6d2', t, t - d + 0.1, 34, 'center'); X.restore(); },
  bubble(t, x, y, txt, d) { const u = easeOut(d / 0.22); X.save(); X.fillStyle = '#efe6d2'; brush([[x - 150, y - 30], [x - 150 + 300 * u, y - 34], [x - 150 + 296 * u, y + 30], [x - 150, y + 28]], 95, 6); X.fill(); X.lineWidth = 4; X.strokeStyle = '#16110f'; X.stroke(); typeText(txt, x, y + 13, 38, 'Anton', '#16110f', t, t - d + 0.1, 26, 'center'); X.restore(); } };

// ---------- 7. BEAN HERO (one capsule body, floating mitten hands and feet: no limbs, so nothing can detach) ----------
const S7 = { name: 'BEAN HERO', sub: 'one capsule body, floating hands and feet: no limbs to break', ground: 470, x: 370, s: 1.15,
  p: { headY: -150, neckY: -150, shX: 62, shY: -110, uarm: 40, farm: 40, hipX: 30, hipY: -20, thigh: 12, shin: 12, footX: 34 },
  bg() { X.drawImage(cached('s7bg', 960, 540, (x) => { x.fillStyle = '#f4b183'; x.fillRect(0, 0, 960, 540); x.fillStyle = '#e8936b'; x.beginPath(); x.ellipse(250, 470, 520, 190, 0, 0, 7); x.fill(); x.fillStyle = '#d97a5a'; x.beginPath(); x.ellipse(820, 500, 420, 170, 0, 0, 7); x.fill();
      x.fillStyle = '#b8624a'; x.fillRect(0, 466, 960, 80); x.fillStyle = '#fff1dd'; x.beginPath(); x.arc(780, 140, 60, 0, 7); x.fill();
      x.fillStyle = '#c96b52'; for (let i = 0; i < 3; i++) { x.beginPath(); x.roundRect(560 + i * 70, 280, 40, 186, 20); x.fill(); } x.beginPath(); x.roundRect(540, 262, 220, 26, 13); x.fill(); }), 0, 0); },
  draw(J, A, t) { const sk = '#efe7dc', sh = '#d9cfc2', R = '#c7352c', K = '#1c1714';
    X.fillStyle = 'rgba(80,30,20,.25)'; ell(0, 2, 70, 10); X.fill();
    for (const k of [0, 1]) { ell(J.ft[k][0] + (k ? 6 : -6), -10, 24, 13); fs('#6a3a24'); }
    const sq = 1 + (A.rage ? 0.03 * Math.sin(t * 40) : 0), top = -232 * J.br;
    X.save(); X.translate(0, -16); X.scale(1 / sq, sq); X.translate(0, 16);
    rr(-66, top, 132, -16 - top, 66); fs(sk);
    X.save(); rr(-66, top, 132, -16 - top, 66); X.clip(); rr(20, top - 10, 60, 260, 0); fs(sh); const ex = A.look * 12 + 22; P([[ex - 12, top - 10], [ex + 12, top - 10], [ex + 4, -10], [ex - 18, -10]]); fs(R); rr(-80, -70, 160, 60, 0); fs('#a3302a'); rr(-80, -76, 160, 10, 0); fs('#5a2a1c'); X.restore();
    X.restore();
    X.save(); X.translate(J.head[0], J.head[1] + 0); X.rotate(J.nod); const fx = A.look * 12, bl = blinking(t, 8);
    for (const k of [-1, 1]) { const x = fx + k * 22; if (bl) line(x - 9, 0, x + 9, 0, 4, K); else { ell(x, 0, 11, 12); fs('#fff'); circ(x + A.look * 4, 2, 6); fs(K); } P([[x + k * 16, -22], [x - k * 10, -12], [x - k * 10, -6], [x + k * 16, -14]]); fs(K); }
    if (A.mouth > 0.05) { ell(fx, 34, 12, 3 + 10 * A.mouth); fs('#5a1a14'); } else { X.beginPath(); X.moveTo(fx - 12, 36); X.quadraticCurveTo(fx, 30, fx + 12, 36); fs(null, 4.5, K); }
    P([[fx - 14, 44], [fx + 14, 44], [fx, 68]]); fs('#2a1c18'); X.restore();
    for (const k of [0, 1]) { const h = J.ha[k]; X.save(); X.translate(...h); circ(0, 0, 19); fs(sk); circ(5, -3, 7); fs(sh); if (J.hk[k] === 'point') { const a = armAng(J, k); cap([0, 0], [Math.cos(a) * 30, Math.sin(a) * 30], 12, 10); fs(sk); } X.restore(); } },
  tag(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '28px Anton'; const w = X.measureText(txt).width + 40; rr(-w / 2, -24, w, 48, 24); fs('#c7352c'); typeText(txt, 0, 10, 28, 'Anton', '#fff1dd', t, t - d + 0.05, 34, 'center'); X.restore(); },
  bubble(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '30px Anton'; const w = X.measureText(txt).width + 44; rr(-w / 2, -28, w, 56, 28); fs('#fff7ec'); P([[-20, 24], [-46, 50], [4, 26]]); fs('#fff7ec'); typeText(txt, 0, 10, 30, 'Anton', '#1c1714', t, t - d + 0.08, 28, 'center'); X.restore(); } };

// ---------- 8. COMIC HALFTONE (bold ink, flat colour, printed dot shading, speed lines) ----------
const S8 = { name: 'COMIC HALFTONE', sub: 'bold ink, flat colour, printed dot shading, speed lines', ground: 470, x: 360, s: 1.1,
  p: { headY: -262, neckY: -230, shX: 56, shY: -222, uarm: 58, farm: 56, hipX: 20, hipY: -128, thigh: 66, shin: 64, footX: 30 },
  bg(t) { X.drawImage(cached('s8bg', 960, 540, (x) => { x.fillStyle = '#f6c14b'; x.fillRect(0, 0, 960, 540); x.fillStyle = '#ee8f2f';
      for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, b = a + 0.06; x.beginPath(); x.moveTo(700, 220); x.lineTo(700 + Math.cos(a) * 1200, 220 + Math.sin(a) * 1200); x.lineTo(700 + Math.cos(b) * 1200, 220 + Math.sin(b) * 1200); x.fill(); }
      x.fillStyle = '#7a3b2a'; x.fillRect(0, 460, 960, 80); x.lineWidth = 6; x.strokeStyle = '#121010'; x.beginPath(); x.moveTo(0, 460); x.lineTo(960, 460); x.stroke(); x.lineWidth = 14; x.strokeRect(7, 7, 946, 526); }), 0, 0);
    X.save(); X.fillStyle = halftone('rgba(120,40,20,.35)', 10, 3); X.fillRect(0, 460, 960, 80); X.restore(); },
  draw(J, A, t) { const K = '#121010', lw = 6, sk = '#eee6da', dots = halftone('rgba(40,20,30,.45)', 8, 2.2);
    const shade = (path) => { X.save(); path(); X.clip(); X.translate(30, 0); X.fillStyle = dots; X.fillRect(-200, -400, 400, 500); X.restore(); };
    for (const k of [0, 1]) { cap(J.hip[k], J.kn[k], 30, 26); fs(sk, lw, K); cap(J.kn[k], J.ft[k], 26, 22); fs('#6a3a24', lw, K); P([[J.ft[k][0] - 12, 0], [J.ft[k][0] + (k ? 30 : -30), 0], [J.ft[k][0] + (k ? 22 : -22), -16], [J.ft[k][0] - 10, -18]]); fs('#4a2414', lw, K); }
    const skirt = () => P([[-46, -142], [46, -142], [60, -82], [-60, -82]]); skirt(); fs('#c0302a', lw, K); shade(skirt);
    const tor = () => P([[-60, -232 * J.br], [60, -232 * J.br], [40, -140], [-40, -140]]); tor(); fs(sk, lw, K);
    X.save(); tor(); X.clip(); P([[10, -240], [30, -240], [12, -136], [-8, -136]]); fs('#c0302a'); X.restore(); shade(tor); tor(); fs(null, lw, K);
    X.beginPath(); X.moveTo(-36, -200); X.quadraticCurveTo(-14, -184, -4, -200); fs(null, 4, K); X.beginPath(); X.moveTo(4, -200); X.quadraticCurveTo(18, -184, 36, -200); fs(null, 4, K);
    rr(-46, -150, 92, 16, 4); fs('#4a2016', 5, K); rr(-12, -153, 24, 22, 3); fs('#e3a83a', 4, K);
    X.save(); X.translate(...J.head); X.rotate(J.nod); const hp = () => { X.beginPath(); X.moveTo(0, -42); X.bezierCurveTo(30, -42, 36, -20, 34, 4); X.quadraticCurveTo(30, 30, 14, 38); X.lineTo(-14, 38); X.quadraticCurveTo(-30, 30, -34, 4); X.bezierCurveTo(-36, -20, -30, -42, 0, -42); X.closePath(); };
    hp(); fs(sk, lw, K); X.save(); hp(); X.clip(); const ex = A.look * 8 + 13; P([[ex - 9, -46], [ex + 9, -46], [ex + 7, 40], [ex - 7, 40]]); fs('#c0302a'); X.restore(); shade(hp); hp(); fs(null, lw, K);
    const fx = A.look * 8, bl = blinking(t, 1);
    for (const k of [-1, 1]) { const x = fx + k * 13; if (bl) line(x - 7, 0, x + 7, 0, 4, K); else { X.beginPath(); X.ellipse(x, 0, 7, 5, 0, 0, 7); fs('#fff', 3, K); circ(x + A.look * 2, 0, 2.6); fs(K); } line(x + k * 11, -12, x - k * 6, -5, 6, K); }
    if (A.mouth > 0.05) { rr(fx - 9, 16, 18, 4 + 9 * A.mouth, 3); fs('#5a1a14', 3.5, K); line(fx - 8, 18, fx + 8, 18, 2.5, '#fff'); } else line(fx - 8, 18, fx + 8, 17, 4.5, K);
    P([[fx - 14, 26], [fx + 14, 26], [fx, 52]]); fs(K); X.restore();
    for (const k of [0, 1]) { cap(J.sh[k], J.el[k], 26, 22); fs(sk, lw, K); cap(J.el[k], J.ha[k], 23, 20); fs('#6a3a24', lw, K); HANDP(J.ha[k], J.hk[k], armAng(J, k), 12, sk, 5, K); } },
  tag(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-0.04); X.font = '28px Anton'; const w = X.measureText(txt).width + 30; rr(-w / 2, -22, w, 44, 0); fs('#fff36b', 5, '#121010'); typeText(txt, 0, 10, 28, 'Anton', '#121010', t, t - d + 0.05, 34, 'center'); X.restore(); },
  bubble(t, x, y, txt, d) { const s = pop(d); X.save(); X.translate(x, y); X.scale(s, s); X.font = '32px Anton'; const w = X.measureText(txt).width + 44; P([[-20, 22], [-58, 60], [6, 26]]); fs('#fff', 5, '#121010'); ell(0, 0, w / 2, 36); fs('#fff', 5, '#121010'); P([[-18, 20], [-52, 54], [4, 24]]); fs('#fff'); typeText(txt, 0, 11, 32, 'Anton', '#121010', t, t - d + 0.08, 28, 'center'); X.restore(); } };

const STYLES = [S1, S2, S3, S4, S5, S6, S7, S8];

// one 960x540 tile: background, Kratos idle -> tag -> points and talks -> back -> rages -> back (6 s loop)
function tile(st, t) {
  st.bg(t); const A = act(t), J = skel(st.p, A, t);
  X.save(); X.translate(st.x, st.ground); X.scale(st.s, st.s); st.draw(J, A, t); X.restore();
  const hx = st.x + J.head[0] * st.s, hy = st.ground + J.head[1] * st.s;
  if (t > 1.0 && t < 1.9) st.tag(t, hx - 170, hy - 40, 'KRATOS', t - 1.0);
  if (t > 2.1 && t < 3.6) st.bubble(t, st.x + 300, hy - 30, "WHO'S NEXT?", t - 2.1);
}
function label(i, st) {
  X.save(); X.fillStyle = 'rgba(12,10,10,.82)'; X.fillRect(0, 486, 960, 54);
  X.font = '30px Anton'; X.fillStyle = '#ffd36b'; X.fillText(`${i + 1}  ${st.name}`, 18, 523);
  const nw = X.measureText(`${i + 1}  ${st.name}`).width; X.font = '20px Hand'; X.fillStyle = '#f1e9da'; X.fillText(st.sub, 18 + nw + 22, 520); X.restore();
}
