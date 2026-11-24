// CHIBI ROUND 2 (24 Nov 2026). Owner on round 1: "not quite the style or theme ... some proportions feel weird; check the
// reference channels". Measured from their frames (see CHIBI2.md):
//   Kino: ~3 heads tall, no neck, wide V torso (shoulders ~1.3 head widths, waist ~0.65), thick forearms with bracers and
//         chains, big fists, short thick legs, chunky boots, slit eyes, no mouth at rest, brown ink, one cel-shade tone,
//         white sticker edge, moody painted game-like worlds.
//   Wallace: round head on a block body about as wide as the head, stick limbs, thin line, one soft shade on one side,
//         big expressive mouths, muted textured worlds.
//   Story Arcade: slim jointed paper-doll puppets, paper grain, dark rooms with light beams, muted palette.
// Our versions use those PROPORTIONS and that MOOD, never their drawings. Loads after kr.js and chibi.js (reuses the shape
// pipeline, face, accents, bubble) and replaces the body builders.

// ---------- shape(): chibi.js's pipeline + one cel-shade tone and paper grain ----------
const PGRAIN = () => X.createPattern(cachedC('grain', 128, 128, (x, w, h) => { for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,250,240' : '60,40,25'},${0.025 + rnd(i * 3) * 0.05})`; x.fillRect(rnd(i * 7) * w, rnd(i * 11) * h, 1.6, 1.6); } }), 'repeat');
function shape(pts, fill, o = {}) {
  SEED++; const P2 = jit(pts), mk = () => (o.sharp ? pSharp : pSmooth)(P2, true);
  if (PASS === 'edge') { if (o.detail) return P2; mk(); X.lineJoin = 'round'; X.lineWidth = (o.lw || ST.lw) + ST.edge * 2; X.strokeStyle = ST.edgeCol; X.stroke(); X.fillStyle = ST.edgeCol; X.fill(); return P2; }
  if (fill) { X.save(); if (ST.off) X.translate(...ST.off); mk(); X.fillStyle = ST.pencil ? pencilFill(fill) : fill; X.fill();
    if (ST.cel && !o.detail && !o.noCel) {   // shade = the shape minus itself moved toward the light (top-left): a crescent on the lower right
      X.clip(); X.fillStyle = ST.celCol || shade(fill, ST.cel); X.fillRect(-3000, -3000, 6000, 6000);
      X.translate(-(ST.celD || 5), -(ST.celD || 5) * 0.8); mk(); X.fillStyle = fill; X.fill(); X.translate(ST.celD || 5, (ST.celD || 5) * 0.8); }
    if (ST.grain && !o.detail) { mk(); X.fillStyle = PGRAIN(); X.fill(); }
    X.restore(); }
  if ((!ST.lineless || (o.detail && o.col)) && !o.noLine) strokeNow(mk, o.col || lineCol(fill), o.lw || ST.lw);
  return P2;
}

// fists get a thumb line so they read as hands, not bone ends
const handBase = hand;
hand = function (h, kind, ang, r, fill) { handBase(h, kind, ang, r, fill);
  if (PASS === 'main' && kind === 'fist' && ST.hands !== 'dot' && r > 8) { const a = ang + Math.PI / 2, pts = []; for (let i = 0; i <= 6; i++) { const u = a - 0.9 + 1.2 * i / 6; pts.push([h[0] + Math.cos(u) * r * 0.55, h[1] + Math.sin(u) * r * 0.55]); } stroke(pts, { lw: ST.lw * 0.7, col: ST.ink, detail: true, smooth: true }); } };
// ---------- builds ----------
const BUILD = {
  hero: { headY: -262, hr: 57, shX: 56, shY: -188, uarm: 46, farm: 44, hipX: 20, hipY: -100, thigh: 50, shin: 48, footX: 24 },
  block: { headY: -206, hr: 50, shX: 52, shY: -146, uarm: 32, farm: 30, hipX: 22, hipY: -70, thigh: 36, shin: 34, footX: 24 },
  puppet: { headY: -262, hr: 46, shX: 42, shY: -196, uarm: 46, farm: 44, hipX: 16, hipY: -104, thigh: 52, shin: 50, footX: 20 },
};
const between = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
function chainWrap(a, b, u, w) {           // a chain band across a forearm
  const c = between(a, b, u), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(ang) * w / 2, ny = Math.cos(ang) * w / 2;
  stroke([[c[0] - nx, c[1] - ny], [c[0] + nx, c[1] + ny]], { lw: ST.lw * 2.2, col: ST.ink, detail: true });
  stroke([[c[0] - nx * 0.9, c[1] - ny * 0.9], [c[0] + nx * 0.9, c[1] + ny * 0.9]], { lw: ST.lw * 1.1, col: ST.c.chain || '#8d8a86', detail: true });
}
// HERO: Kino-like build in our own drawing
function bodyHero(J, S) {
  const C = ST.c, p = ST.p;
  for (const k of [0, 1]) { const sg = k ? 1 : -1, ft = J.ft[k];
    if (ST.limbs === 'stick') { stroke([J.hip[k], J.kn[k], ft], { lw: ST.lw * 1.15 }); shape(ptsEll(ft[0] + sg * 7, ft[1] - 6, 15, 8, 18), C.boot); continue; }
    shape(ptsCap(J.hip[k], J.kn[k], 27, 25), C.skin);
    const bt = shape(ptsCap(J.kn[k], [ft[0], ft[1] - 8], 30, 28), C.boot);
    if (PASS === 'main') for (const u of [0.3, 0.62]) { const c = between(J.kn[k], ft, u); stroke([[c[0] - 13, c[1] + 3], [c[0] + 13, c[1] - 3]], { lw: ST.lw * 0.7, col: ST.ink, detail: true }); }
    shape([[ft[0] - sg * 13, -2], [ft[0] - sg * 12, -18], [ft[0] + sg * 10, -18], [ft[0] + sg * 26, -8], [ft[0] + sg * 24, 0], [ft[0] - sg * 13, 0]], C.boot);
  }
  // leather strip kilt, belt
  const ky = p.hipY - 8, kb = p.hipY + 42, kpts = [[-40, ky], [40, ky]];
  for (let i = 0; i <= 8; i++) kpts.push([lerp(50, -50, i / 8), kb + (i % 2 ? -9 : 0)]);                // leather strips
  const kp = shape(kpts, C.kilt, { sharp: true });
  if (PASS === 'main' && C.hem) { X.save(); pSharp(kp, true); X.clip(); shape([[-60, kb - 16], [60, kb - 16], [60, kb - 9], [-60, kb - 9]], C.hem, { sharp: true, noLine: true, detail: true }); for (let x = -46; x < 46; x += 10) shape([[x, kb - 15], [x + 5, kb - 15], [x + 5, kb - 10], [x, kb - 10]], C.kilt, { sharp: true, noLine: true, detail: true }); X.restore(); }
  // V torso: shoulders wide, waist narrow, no neck (the head sits on the traps)
  const tp = shape([[-64, p.shY - 6], [-38, p.shY - 22], [38, p.shY - 22], [64, p.shY - 6], [58, p.shY + 26], [36, p.hipY - 10], [-36, p.hipY - 10], [-58, p.shY + 26]], C.skin);
  if (PASS === 'main') { X.save(); if (ST.off) X.translate(...ST.off); pSmooth(tp, true); X.clip();
    shape([[30, p.shY - 30], [52, p.shY - 30], [-14, p.hipY], [-36, p.hipY]], C.red, { sharp: true, noLine: true, detail: true }); X.restore();
    if (!ST.lineless) strokeNow(() => pSmooth(tp, true), lineCol(C.skin), ST.lw);
    const ml = { lw: ST.lw * 0.65, col: ST.ink, detail: true, smooth: true, a: 0.75 }, y0 = p.shY;
    stroke([[-50, y0 + 8], [-26, y0 + 20], [-3, y0 + 14]], ml); stroke([[50, y0 + 8], [26, y0 + 20], [3, y0 + 14]], ml);
    stroke([[0, y0 + 26], [0, p.hipY - 16]], ml); for (const dy of [40, 56]) { stroke([[-14, y0 + dy], [-3, y0 + dy + 2]], ml); stroke([[14, y0 + dy], [3, y0 + dy + 2]], ml); } }
  shape(ptsRR(-40, p.hipY - 16, 80, 15, 4), C.belt, { lw: ST.lw * 0.9 }); shape(ptsRR(-9, p.hipY - 19, 18, 21, 3), C.gold, { lw: ST.lw * 0.8, detail: true });
}
function armsHero(J, S) {
  const C = ST.c;
  for (const k of [0, 1]) { const a = Math.atan2(J.ha[k][1] - J.el[k][1], J.ha[k][0] - J.el[k][0]);
    if (ST.limbs === 'stick') { stroke([J.sh[k], J.el[k], J.ha[k]], { lw: ST.lw * 1.15 }); hand(J.ha[k], J.hk[k], a, ST.handR || 9, C.skin); continue; }
    shape(ptsEll(J.sh[k][0], J.sh[k][1] + 2, 19, 19, 20), C.skin);                                   // deltoid
    shape(ptsCap(J.sh[k], J.el[k], 25, 23), C.skin);
    shape(ptsCap(J.el[k], J.ha[k], 31, 28), C.bracer);                                                  // leather bracer
    if (PASS === 'main' && C.chain) { chainWrap(J.el[k], J.ha[k], 0.3, 31); chainWrap(J.el[k], J.ha[k], 0.62, 30); }
    hand(J.ha[k], J.hk[k], a, ST.handR || 14, C.skin);
  }
}
// BLOCK: Wallace-like build: a heroic block body as wide as the head, stick limbs, small mitten hands
function bodyBlock(J, S) {
  const C = ST.c, p = ST.p, top = p.shY - 14, bot = p.hipY + 4, h = bot - top;
  for (const k of [0, 1]) { const sg = k ? 1 : -1, ft = J.ft[k]; stroke([J.hip[k], J.kn[k], ft]); shape([[ft[0] - sg * 5, 0], [ft[0] - sg * 5, -8], [ft[0] + sg * 10, -8], [ft[0] + sg * 14, 0]], C.boot, { sharp: true, lw: ST.lw * 0.9 }); }
  const bp = ptsRR(-48, top, 96, h, 18).map(([x, y]) => [x * lerp(1.1, 0.9, (y - top) / h), y]);
  const b2 = shape(bp, C.skin);
  if (PASS === 'main') { X.save(); pSmooth(b2, true); X.clip();
    shape([[-80, bot - 30], [80, bot - 30], [80, bot + 10], [-80, bot + 10]], C.kilt, { sharp: true, noLine: true });
    shape([[20, top - 6], [38, top - 6], [-6, bot - 30], [-24, bot - 30]], C.red, { sharp: true, noLine: true, detail: true });
    shape([[-80, bot - 36], [80, bot - 36], [80, bot - 29], [-80, bot - 29]], C.belt, { sharp: true, noLine: true, detail: true }); X.restore();
    strokeNow(() => pSmooth(b2, true), ST.ink, ST.lw);
    stroke([[-16, top + 30], [-4, top + 36]], { lw: ST.lw * 0.7, detail: true, smooth: true }); stroke([[16, top + 30], [4, top + 36]], { lw: ST.lw * 0.7, detail: true, smooth: true }); }
}
function armsBlock(J, S) {
  for (const k of [0, 1]) { const a = Math.atan2(J.ha[k][1] - J.el[k][1], J.ha[k][0] - J.el[k][0]); stroke([J.sh[k], J.el[k], J.ha[k]]);
    if (PASS === 'main' && ST.c.bracer) stroke([between(J.el[k], J.ha[k], 0.35), between(J.el[k], J.ha[k], 0.85)], { lw: ST.lw * 2.6, col: ST.c.bracer, detail: true });
    hand(J.ha[k], J.hk[k], a, ST.handR || 7, ST.c.skin); }
}
// PUPPET: Story-Arcade-like jointed paper doll (chibi): every segment a separate plate, a brass pin at each joint
function pin(q) { if (PASS === 'main') shape(ptsEll(q[0], q[1], 3.4, 3.4, 10), ST.c.pin || '#c9a24a', { lw: ST.lw * 0.6, detail: true }); }
function bodyPuppet(J, S) {
  const C = ST.c, p = ST.p;
  for (const k of [0, 1]) { const sg = k ? 1 : -1, ft = J.ft[k];
    shape(ptsCap(J.hip[k], J.kn[k], 20, 18), C.skin); shape(ptsCap(J.kn[k], [ft[0], ft[1] - 6], 19, 18), C.boot);
    shape([[ft[0] - sg * 9, 0], [ft[0] - sg * 9, -12], [ft[0] + sg * 18, -9], [ft[0] + sg * 20, 0]], C.boot, { sharp: true }); pin(J.kn[k]); }
  shape([[-34, p.hipY - 8], [34, p.hipY - 8], [42, p.hipY + 34], [-42, p.hipY + 34]], C.kilt, { sharp: true });
  const tp = shape([[-48, p.shY - 8], [48, p.shY - 8], [40, p.shY + 30], [28, p.hipY - 6], [-28, p.hipY - 6], [-40, p.shY + 30]], C.skin, { sharp: true });
  if (PASS === 'main') { X.save(); pSharp(tp, true); X.clip(); shape([[22, p.shY - 12], [38, p.shY - 12], [-10, p.hipY], [-26, p.hipY]], C.red, { sharp: true, noLine: true, detail: true }); X.restore(); strokeNow(() => pSharp(tp, true), ST.ink, ST.lw); }
  shape(ptsRR(-32, p.hipY - 14, 64, 12, 2), C.belt, { lw: ST.lw * 0.8 }); pin(J.hip[0]); pin(J.hip[1]);
}
function armsPuppet(J, S) {
  for (const k of [0, 1]) { const a = Math.atan2(J.ha[k][1] - J.el[k][1], J.ha[k][0] - J.el[k][0]);
    shape(ptsCap(J.sh[k], J.el[k], 19, 17), ST.c.skin); shape(ptsCap(J.el[k], J.ha[k], 21, 18), ST.c.bracer); hand(J.ha[k], J.hk[k], a, ST.handR || 9, ST.c.skin); pin(J.sh[k]); pin(J.el[k]); }
}
const BUILDERS = { hero: [bodyHero, armsHero], block: [bodyBlock, armsBlock], puppet: [bodyPuppet, armsPuppet] };
function figure(S) {
  const J = cskel(ST.p, S), passes = ST.edge ? ['edge', 'main'] : ['main'], [B, A] = BUILDERS[ST.build];
  for (const ps of passes) { PASS = ps; SEED = 0; accentsBehind(J, S); B(J, S); headDraw(J, S); A(J, S); accentsFront(J, S); if (ST.build === 'puppet' && ps === 'main') pin([0, ST.p.headY + ST.p.hr * 0.95]); }
  PASS = 'main'; return J;
}

// ---------- worlds: moody, textured, muted (the references' mood; code stand-ins until the paid plates) ----------
function grainOn(x, w, h, n = 3000, a = 0.08) { for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,240,220' : '20,10,5'},${rnd(i * 3) * a})`; x.fillRect(rnd(i * 7) * w, rnd(i * 13) * h, 2, 2); } }
function temple(x, cx, base, s, col) { x.fillStyle = col; x.beginPath(); x.moveTo(cx - 70 * s, base - 120 * s); x.lineTo(cx, base - 160 * s); x.lineTo(cx + 70 * s, base - 120 * s); x.fill(); x.fillRect(cx - 66 * s, base - 122 * s, 132 * s, 10 * s);
  for (let i = 0; i < 5; i++) x.fillRect(cx - 58 * s + i * 27 * s, base - 112 * s, 12 * s, 112 * s); x.fillRect(cx - 70 * s, base - 4 * s, 140 * s, 6 * s); }
function stoneFloor(x, w, y0, h, c1, c2) { x.fillStyle = c1; x.fillRect(0, y0, w, h); x.strokeStyle = c2; x.lineWidth = 2; for (let i = 0; i < 4; i++) { const y = y0 + 6 + i * i * 7; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let i = -10; i < 20; i++) { x.beginPath(); x.moveTo(w / 2 + i * 40, y0); x.lineTo(w / 2 + i * 90, y0 + h); x.stroke(); } }
function brazier(x, cx, base) { const g = x.createRadialGradient(cx, base - 78, 4, cx, base - 78, 110); g.addColorStop(0, 'rgba(255,190,90,.55)'); g.addColorStop(1, 'rgba(255,120,40,0)'); x.fillStyle = g; x.fillRect(cx - 120, base - 200, 240, 240);
  x.fillStyle = '#2a1a14'; x.fillRect(cx - 4, base - 60, 8, 60); x.beginPath(); x.moveTo(cx - 22, base - 68); x.lineTo(cx + 22, base - 68); x.lineTo(cx + 12, base - 56); x.lineTo(cx - 12, base - 56); x.fill();
  x.fillStyle = '#f08a2a'; x.beginPath(); x.moveTo(cx - 16, base - 68); x.quadraticCurveTo(cx - 10, base - 98, cx, base - 112); x.quadraticCurveTo(cx + 8, base - 92, cx + 16, base - 68); x.fill(); x.fillStyle = '#ffd36b'; x.beginPath(); x.moveTo(cx - 7, base - 68); x.quadraticCurveTo(cx, base - 92, cx + 7, base - 68); x.fill(); }
const WORLDS = {
  dusk(x, w, h) { const g = x.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#3a2b45'); g.addColorStop(0.55, '#8a4a3c'); g.addColorStop(1, '#d08a4e'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(255,214,150,.85)'; x.beginPath(); x.arc(470, 300, 46, 0, 7); x.fill();
    x.fillStyle = '#5e3a3e'; x.beginPath(); x.moveTo(0, 340); for (let i = 0; i <= 10; i++) x.lineTo(i * 64, 300 - Math.abs(Math.sin(i * 1.3)) * 80); x.lineTo(w, 450); x.lineTo(0, 450); x.fill();
    temple(x, 500, 440, 1, '#4a2e30'); x.fillStyle = '#3e2628'; x.fillRect(0, 395, w, 50);
    stoneFloor(x, w, 440, 60, '#6b4a3a', 'rgba(30,15,10,.35)'); brazier(x, 70, 440); grainOn(x, w, h); },
  hall(x, w, h) { x.fillStyle = '#2b2220'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 3; for (let y = 0; y < 440; y += 34) for (let i = 0; i < 12; i++) { x.fillStyle = `rgb(${58 + rnd(i + y) * 14},${46 + rnd(i * 2 + y) * 10},${40 + rnd(i * 3 + y) * 8})`; const xx = i * 64 - (y / 34 % 2) * 32; x.fillRect(xx + 2, y + 2, 60, 30); }
    for (const cx of [110, 540]) { x.fillStyle = '#4b3a33'; x.fillRect(cx - 22, 60, 44, 380); x.fillStyle = '#3a2c27'; x.fillRect(cx - 30, 48, 60, 16); x.fillRect(cx + 8, 60, 14, 380); }
    brazier(x, 330, 440); brazier(x, 600, 440); stoneFloor(x, w, 440, 60, '#3e2f29', 'rgba(0,0,0,.4)'); grainOn(x, w, h, 3000, 0.1);
    const v = x.createRadialGradient(320, 260, 120, 320, 260, 460); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = v; x.fillRect(0, 0, w, h); },
  muted(x, w, h) { x.fillStyle = '#a49a83'; x.fillRect(0, 0, w, h); x.fillStyle = '#8f856f'; for (let i = 0; i < 7; i++) x.fillRect(i * 100 + 20, 0, 54, 440); x.strokeStyle = '#2a2622'; x.lineWidth = 3;
    for (let i = 0; i < 7; i++) x.strokeRect(i * 100 + 20, -10, 54, 450); x.fillStyle = '#7d735f'; x.fillRect(0, 440, w, h); x.beginPath(); x.moveTo(0, 440); x.lineTo(w, 440); x.stroke();
    x.fillStyle = '#b5523a'; x.fillRect(430, 120, 90, 130); x.strokeRect(430, 120, 90, 130); x.fillStyle = '#e1c45a'; x.beginPath(); x.arc(475, 185, 22, 0, 7); x.fill(); x.stroke(); grainOn(x, w, h, 4000, 0.09); },
  stage(x, w, h) { x.fillStyle = '#17120f'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8b48c'; x.fillRect(320, 60, 290, 200); x.fillStyle = '#9b8763'; temple(x, 465, 250, 0.9, '#8a7654'); x.fillStyle = '#6f5f45'; x.fillRect(320, 240, 290, 20);
    x.strokeStyle = '#0d0a08'; x.lineWidth = 8; x.strokeRect(320, 60, 290, 200);
    x.fillStyle = 'rgba(255,236,190,.10)'; x.beginPath(); x.moveTo(40, 120); x.lineTo(320, 60); x.lineTo(320, 260); x.lineTo(40, 170); x.fill();
    x.fillStyle = '#231b16'; x.fillRect(0, 440, w, h); x.fillStyle = '#2c221c'; x.fillRect(20, 360, 120, 80); x.fillStyle = '#3a2d25'; x.beginPath(); x.arc(50, 345, 22, 0, 7); x.arc(100, 345, 22, 0, 7); x.fill(); grainOn(x, w, h, 4000, 0.1);
    const v = x.createRadialGradient(260, 330, 80, 260, 330, 420); v.addColorStop(0, 'rgba(255,230,180,.16)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); x.fillStyle = v; x.fillRect(0, 0, w, h); },
  blood(x, w, h) { const g = x.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#1d1214'); g.addColorStop(1, '#5e1a16'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#a3241c'; x.beginPath(); x.arc(470, 230, 120, 0, 7); x.fill(); x.fillStyle = '#140c0c'; temple(x, 470, 440, 1.2, '#140c0c'); x.fillRect(0, 410, w, 40);
    x.fillStyle = '#0f0909'; x.fillRect(0, 440, w, h); grainOn(x, w, h, 3000, 0.12); },
};

// ---------- the six variants ----------
const ASH = { skin: '#e9e3d9', red: '#b3261e', kilt: '#7c2a22', hem: '#d4a54a', belt: '#3e2418', gold: '#d9a441', boot: '#4a3020', bracer: '#6b4126', chain: '#9a948c', mouth: '#4a1612', sweat: '#8fd3f4', star: '#ffd23f', beard: '#2a1a14' };
const V2 = [
  { name: 'HERO CHIBI', sub: 'Kino-like build: 3 heads, wide V torso, big fists, bracers + chains, brown ink, one cel shade, thin warm edge', build: 'hero', world: 'dusk',
    ink: '#2a1a14', lw: 3.4, edge: 2.4, edgeCol: '#f1e4cc', cel: 0.8, celD: 6, eye: 'slit', noIdleMouth: true, hands: 'fist', handR: 14, c: { ...ASH }, font: 'Anton', bubSize: 28 },
  { name: 'HERO CHIBI · NO EDGE', sub: 'same build, no sticker edge: every line a dark shade of its own colour, deeper cel shade, firelit hall', build: 'hero', world: 'hall',
    ink: '#2a1a14', lw: 3.4, colLine: 0.42, cel: 0.72, celD: 7, eye: 'slit', noIdleMouth: true, hands: 'fist', handR: 14, faceInk: '#24140f', c: { ...ASH }, font: 'Anton', bubSize: 28 },
  { name: 'HERO DOODLE', sub: 'the hero build drawn like your favourite doodle: thin black line, dot eyes, flat colour, no shading', build: 'hero', world: 'muted',
    ink: '#1e1c1a', lw: 2.8, eye: 'dot', dotR: 0.075, hands: 'fist', handR: 13, c: { ...ASH, skin: '#f4f1ea', kilt: '#a8322a', hem: null, chain: null }, font: 'Hand', bubShape: 'oval' },
  { name: 'BLOCK DOODLE', sub: 'Wallace-like build: block body as wide as the head, stick limbs, thin line, one soft shade on one side', build: 'block', world: 'muted',
    ink: '#1e1c1a', lw: 2.8, cel: 0.86, celD: 9, celCol: '#dccdc4', eye: 'dot', dotR: 0.07, hands: 'dot', handR: 6.5, c: { ...ASH, skin: '#f4f1ea', kilt: '#a8322a' }, font: 'Hand', bubShape: 'oval' },
  { name: 'PAPER PUPPET', sub: 'Story-Arcade-like jointed paper doll, chibi: separate plates, brass pins, paper grain, a dark room with a light beam', build: 'puppet', world: 'stage',
    ink: '#1d1714', lw: 2.6, grain: true, cel: 0.85, celD: 4, eye: 'dot', dotR: 0.08, hands: 'fist', handR: 9, c: { ...ASH, skin: '#ddd5c6', kilt: '#7a3328' }, font: 'Anton', bubSize: 26 },
  { name: 'HERO INK', sub: 'hero build for the dark chapters: hard black shadows, only bone, red and black, a red sun', build: 'hero', world: 'blood',
    ink: '#0e0a0a', lw: 3.6, cel: 0.2, celD: 9, celCol: '#0e0a0a', eye: 'slit', noIdleMouth: true, hands: 'fist', handR: 14, c: { ...ASH, skin: '#e6ddd0', kilt: '#8e1f18', hem: null, boot: '#2a1a16', bracer: '#3a2418', chain: '#6e6862', sweat: '#e6ddd0', star: '#e6ddd0' }, font: 'Anton', bubSize: 28 },
];
for (const v of V2) v.p = { ...BUILD[v.build] };

// one 640x500 panel
const SC2 = 1.08, FX2 = 250, GY2 = 450;
function panel2(v, S, i, label = true) {
  ST = v; DRAWING = i;
  X.drawImage(cachedC('w' + v.name, 640, 500, (x, w, h) => WORLDS[v.world](x, w, h)), 0, 0);
  const lift = S.lift || 0, sq = S.sq || 1;
  X.save(); X.translate(FX2, GY2); X.fillStyle = 'rgba(10,5,2,.32)'; X.beginPath(); X.ellipse(0, 3, 62 * SC2 * (1 - lift / 120), 8 * SC2, 0, 0, 7); X.fill();
  X.translate(0, -lift * SC2); X.rotate(S.tilt || 0); X.scale(SC2 / sq, SC2 * sq); const J = figure(S); X.restore();
  if (S.bubble) { const cel = ST.cel, gr = ST.grain; ST.cel = 0; ST.grain = false; bubble(FX2 + 230, GY2 + (J.head[1] - 30) * SC2, S.bubble); ST.cel = cel; ST.grain = gr; }
  if (label) { X.save(); X.font = '22px Anton'; const t1 = `${i + 1}  ${S.title}`, w1 = X.measureText(t1).width; X.font = '18px Hand'; const w2 = X.measureText(S.note).width;
    X.fillStyle = 'rgba(16,12,10,.82)'; X.beginPath(); X.roundRect(10, 462, w1 + w2 + 42, 32, 8); X.fill(); X.font = '22px Anton'; X.fillStyle = '#ffd36b'; X.fillText(t1, 22, 487); X.font = '18px Hand'; X.fillStyle = '#f4ecdc'; X.fillText(S.note, 22 + w1 + 14, 485); X.restore(); }
}
