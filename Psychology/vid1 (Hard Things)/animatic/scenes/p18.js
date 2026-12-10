// p18 (paragraph 18, the twist): "Here's the twist. If hard work were pure cost, nobody would run marathons or climb mountains.
// Psychologists call it the effort paradox: you avoid effort, and yet you value it. Sometimes a thing matters more to you precisely
// because it was hard to get."
// 3D sketch (8 Dec 2026), built on the 3D pilot p14.js's structure: word times from the engine, one world function of t per place
// (p18_room, p18_home, p18_road) shared by its views, chalk arriving on its words through the places' write helpers.
// Views: t_twist (room, medium dutch on the scale: on "twist" the beam flips to the reward side and rocks; SHAKE 3 of 3; on "pure cost"
// it dips back to cost, the cost pan pulsing red) -> t_runners (this scene's own night road set: runners straining toward the camera,
// the camera glides with them, then cranes right and up to a lone climber on a ridge on "climb mountains") -> t_paradox (room: glide
// onto the back wall, 'effort / paradox' chalks on, amber ? on "paradox") -> t_split (split screen: left, the hero at the desk turns
// away from the laptop on "avoid"; right, a runner's face, set and calm, pushes in on "value") -> t_medal (insert on the road: a worn
// finisher's medal on an open hand; on "precisely because" (beat t_knuckles) the fingers close over it, scuffed knuckles, chalk dust,
// the camera pushes in; the fist squeezes on "hard").

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p18_t = null;
function p18_T() {
  if (p18_t) return p18_t;
  const sh = TL.shots.find(s => s.id === 'p18'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, here: w("Here's the"), twist: w('twist'), pure: w('pure cost'), nobody: w('nobody'), marathons: w('marathons'),
    climb: w('climb mountains'), psych: w('Psychologists'), effort: w('effort paradox'), paradox: w('paradox'), avoid: w('avoid effort'),
    yet: w('and yet'), value: w('value it'), some: w('Sometimes'), prec: w('precisely'), hard: w('hard to get'), get: w('get') };
  T.pc = T.pure + 0.24;                          // "cost," (the word after "pure")
  T.close0 = T.prec - 0.06; T.close1 = T.close0 + 0.45;   // the fingers close over the medal on "precisely because"
  return (p18_t = T);
}

// ---------- 2. the room (one world function of t) ----------
// State carried from p14 (no later room scene was drawn when this was built): the same left load, right pan empty, window lit, the
// string with its far weights, no dial, no rack. p14's 'certain' (wallL) and 'later' (wallR) are faint smudges by now (ledger rule).
const P18_TIP0 = -0.4;                           // p17 ends "the beam wobbles toward level"
const P18_LOAD = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'strain', s: 0.42, size: 28, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
function p18_tip(t) {
  const T = p18_T(); let tip = P18_TIP0 + 0.004 * Math.sin(9 * (t - T.t0)) * Math.exp(-2 * Math.max(0, t - T.t0));
  const d = t - T.twist;
  if (d > 0) tip = P18_TIP0 * Math.exp(-1.5 * d) + 0.85 * Math.sin(7.5 * d) * Math.exp(-1.6 * d);   // the twist: flips to the reward side, rocks both ways
  const c = t - T.pc;                                                                                   // "pure cost": dips back toward cost
  if (c > -0.1) tip -= 0.42 * easeOut(clamp((c + 0.1) / 0.3)) * (c > 0.3 ? Math.exp(-0.5 * (c - 0.3)) : 1);
  return clamp(tip, -1, 1);
}
function p18_wall(t, o) {
  const T = p18_T(), S = ROOM.S;
  if (!o.noSmudge) surfText(S, 'wallR', 'later', 0.16, 0.22, 0.13, { wipe: [0, 0.01], check: false, name: 'p18 later' });       // p13's smudge, kept
  if (!o.noSmudge) surfText(S, 'wallL', 'certain', 0.8, 0.3, 0.2, { wipe: [0, 0.01], check: false, name: 'p18 certain' });       // p14's, wiped
  if (t > T.effort - 0.1) surfText(S, 'wallL', 'effort\nparadox', 0.36, 0.42, 0.22, { t0: T.effort - 0.05, dur: 0.85, mark: '?', markCol: AMBER,
    name: 'p18 paradox', check: o.checkWall ?? true });
}
const P18_RIGHT = [{ shape: 'block', label: 'your side', s: 0.8, key: 'p15ys' }];   // = p17's P17_RIGHT (same size and key)
const P18_G = { u: 0.7, v: 0.43, R: 0.2 };       // p17's gauge hub on wallR
function p18_corner(t) {                          // p17's corner exactly as p17 ends it: tank outline, gauge needle on E + red x, 'fuel tank ?', rack dot + x
  const S = ROOM.S, sf = S3D.surf(S, 'wallR'), a = sf ? faceA(sf) : 0;
  if (a > 0) {
    const u0 = 0.47, u1 = 0.93, v0 = 0.14, v1 = 0.6, r = (v1 - v0) / 2 * 1.15 / 2.7, pts = [];
    for (let i = 0; i <= 12; i++) { const q = -Math.PI / 2 + Math.PI * i / 12; pts.push(sf.at(u1 - r + Math.cos(q) * r, (v0 + v1) / 2 + Math.sin(q) * (v1 - v0) / 2)); }
    for (let i = 0; i <= 12; i++) { const q = Math.PI / 2 + Math.PI * i / 12; pts.push(sf.at(u0 + r + Math.cos(q) * r, (v0 + v1) / 2 + Math.sin(q) * (v1 - v0) / 2)); }
    pts.push(pts[0]); const lw = sf.size(0.026);
    X.save(); X.globalAlpha = a;
    chalkLine(pts, lw, CN.chalk, { dash: [sf.size(0.07), sf.size(0.05)], check: false });
    for (const u of [u0 + 0.1, u1 - 0.1]) chalkLine([sf.at(u, v0), sf.at(u, 0.04)], lw * 0.8, CN.chalk, { dash: [sf.size(0.04), sf.size(0.04)], check: false });
    const G = P18_G, P = (dx, dy) => sf.at(G.u + dx / 2.7, G.v - dy / 1.15);
    chalkLine(Array.from({ length: 25 }, (_, i) => { const q = i / 24 * Math.PI; return P(G.R * Math.cos(q), G.R * Math.sin(q)); }), lw, CN.chalkW, { check: false });
    for (let k = 0; k <= 4; k++) { const q = k / 4 * Math.PI; chalkLine([P(0.8 * G.R * Math.cos(q), 0.8 * G.R * Math.sin(q)), P(G.R * Math.cos(q), G.R * Math.sin(q))], lw * 0.9, CN.chalkW, { check: false }); }
    const q = Math.PI, hub = P(0, 0);                // needle rests on E
    chalkLine([hub, P(0.9 * G.R * Math.cos(q), 0.9 * G.R * Math.sin(q))], lw * 1.3, CN.chalkW, { check: false });
    X.fillStyle = CN.chalkW; X.beginPath(); X.arc(hub[0], hub[1], sf.size(0.022), 0, 7); X.fill();
    X.restore();
    surfText(S, 'wallR', 'E', G.u - G.R / 2.7, G.v + 0.065 / 1.15, 0.075, { keepCase: true, col: CN.chalkW, name: 'p18 E', check: false });
    surfText(S, 'wallR', 'F', G.u + G.R / 2.7, G.v + 0.065 / 1.15, 0.075, { keepCase: true, col: CN.chalkW, name: 'p18 F', check: false });
    surfMark(S, 'wallR', '✗', G.u - (G.R + 0.1) / 2.7, G.v - 0.03 / 1.15, 0.14, RED, { t0: -99, dur: 0.01, check: false });
    surfText(S, 'wallR', 'fuel tank', 0.66, 0.77, 0.13, { col: CN.chalkW, name: 'p18 fuel tank', check: false, t0: -99, dur: 0.01,
      after: (b, sf2) => chalkMark('?', b.x1 + sf2.size(0.1), (b.y0 + b.y1) / 2, sf2.size(0.17), AMBER, { check: false }) });
  }
  const rs = S3D.surf(S, 'rack');
  if (rs && faceA(rs) > 0) { const [x, y] = rs.at(0.445, 0.5); X.fillStyle = CN.chalk; X.beginPath(); X.arc(x, y, Math.max(4, rs.size(0.03)), 0, Math.PI * 2); X.fill();
    const [mx, my] = rs.at(0.535, 0.5); chalkMark('✗', mx, my, rs.size(0.16), RED, { check: false }); }
}
function p18_room(t, cam, o = {}) {
  const T = p18_T(), lg = t < T.pc - 0.05 ? 0 : 0.6 * Math.exp(-2.2 * (t - T.pc + 0.05));
  PLACES.room(t, { cam, window: 1, dial: 0.3, rack: false, tip: p18_tip(t), left: P18_LOAD, right: P18_RIGHT, leftGlow: lg,
    props: () => S3D.light(ROOM.S, 'G2', { p: [3.4, 2.35, -1.6], c: RGB('#E8E4DA', 0.75), r: 2.0 }),   // p17's pool on the corner chalk
    back: () => { p18_corner(t); p18_wall(t, o); } });
}

// ---------- 3. home (the desk), for the split's left half: the hero turns away from the laptop ----------
function p18_calendar() {     // shared HOME.calChalk: p03's smear, 'fri', the Friday ring, p14's 'weak' red strike + ✗ (fully written)
  HOME.calChalk(0, { weak: true });
}
function p18_hero(t) {
  const T = p18_T(), away = t > T.avoid - 0.05, u = ease(clamp((t - T.avoid + 0.05) / 0.45));
  return S3D.person('hero', HERO, HOME.at.seat.p, { t, pose: [[T.t0, 'typing'], [T.avoid - 0.05, 'sit']], blend: 0.45,
    look: away ? -1 : -0.15, lookY: away ? -0.3 : 0.35, lean: -0.42 * u, brow: away ? 0.75 : 'flat', mouth: away ? -0.45 : 0, lid: away ? 0.35 : 0.5 });
}
function p18_home(t, cam) { PLACES.home(t, { area: 'desk', cam, behind: () => p18_hero(t), back: () => p18_calendar() }); }

// ---------- 4. the night road (this scene's own set): a long road under street lamps, a ridge off right ----------
const P18_LAMPZ = [26, 10, -1, -19, -37, -55, -73];
S3D.set('p18_road', {
  clear: '#0B0C0F', haze: '#101115', amb: [0.13, 0.13, 0.15],
  key: { p: [2.65, 4.9, -1], c: [1.0, 0.95, 0.84], r: 15 },        // the near street lamp
  L2: { p: [2.65, 4.9, -19], c: [0.7, 0.67, 0.6], r: 11 },          // the next lamp down the road
  L3: { p: [8.2, 6.8, 13], c: [0.9, 0.92, 1.0], r: 9 },             // a cold moonlit rim on the ridge top
  G: { p: [0, 1, 0], c: [0, 0, 0], r: 1 }, G2: { p: [0, 1, 0], c: [0, 0, 0], r: 1 },
  build(S) {
    const PI2 = Math.PI / 2;
    S3D.plane(300, 420, '#202126', [0, 0, -10], { rot: [-PI2, 0, 0], idg: 'p18 ground' });
    S3D.plane(5.6, 220, '#2C2D33', [0.4, 0.004, -70], { rot: [-PI2, 0, 0], idg: 'p18 road' });
    for (let z = 38; z > -160; z -= 5) S3D.plane(0.12, 2.1, '#5A5853', [0.4, 0.008, z], { rot: [-PI2, 0, 0], idg: 'p18 dash', noInk: true });
    for (const x of [-2.4, 3.2]) S3D.box(0.16, 0.12, 220, '#34353A', [x, 0.06, -70], { idg: 'p18 kerb' });
    for (const z of P18_LAMPZ) {                    // street lamps on the right verge: pole, arm, a dim grey head (never a bright bulb)
      S3D.cyl(0.07, 0.09, 5.2, '#2C2D31', [3.6, 2.6, z], { idg: 'p18 pole' + z });
      S3D.box(1.0, 0.06, 0.06, '#2C2D31', [3.12, 5.15, z], { idg: 'p18 pole' + z });
      S3D.box(0.42, 0.1, 0.24, '#5E5C57', [2.65, 5.08, z], { emit: true, idg: 'p18 head' + z });
    }
    // the ridge across the road, ahead of the runners (screen-right in the side track): the climber's knoll (flat top at y 5), the crag he reaches for
    S3D.cyl(0.6, 5, 5, '#26272B', [10, 2.5, 9], { idg: 'p18 knoll' });
    S3D.cyl(0.25, 3.6, 6.3, '#222327', [11.5, 3.15, 10.6], { idg: 'p18 crag' });
    S3D.cyl(0.3, 20, 14, '#1C1D21', [60, 7, 30], { idg: 'p18 hill4' });
    S3D.cyl(0.3, 22, 16, '#18191D', [78, 8, -20], { idg: 'p18 hill5' });
    S3D.cyl(0.3, 18, 11, '#1C1D21', [55, 5.5, 80], { idg: 'p18 hill6' });
    S3D.cyl(0.3, 10, 9, '#1C1D21', [19, 4.5, -32], { idg: 'p18 hill1' });
    S3D.cyl(0.3, 13, 12, '#18191D', [34, 6, -58], { idg: 'p18 hill2' });
    S3D.cyl(0.3, 15, 10, '#17181C', [-32, 5, -64], { idg: 'p18 hill3' });
    // the night sky and a faint horizon band (unlit, dark)
    S3D.plane(420, 130, '#23262E', [0, 40, -120], { emit: true, noInk: true });
    S3D.plane(420, 14, '#30323A', [0, 5, -119], { emit: true, noInk: true });
    for (const r of [PI2, -PI2]) {                   // the same sky across the road (the side track and the crane look +x)
      S3D.plane(520, 130, '#23262E', [140 + (r > 0 ? 0 : 0.5), 40, 0], { rot: [0, r, 0], emit: true, noInk: true });
      S3D.plane(520, 14, '#30323A', [139 + (r > 0 ? 0 : 0.5), 5, 0], { rot: [0, r, 0], emit: true, noInk: true }); }
  },
});
const P18_RUN = [[0.0, 0.3, 3.12, 'crop'], [0.7, -1.5, 3.08, 'cap'], [1.3, 1.4, 3.14, 'bun'], [2.2, -2.5, 3.06, 'side'], [2.6, 2.4, 3.1, 'crop']];   // [x, z at the view start - P18_Z0, m/s, hair]
const P18_Z0 = -4.5, P18_TRK = 3.1;               // the pack's centre at the view start, the side track's speed (m/s, along +z = screen-right)
function p18_road(t, cam, o = {}) {
  const T = p18_T(), S = S3D.begin('p18_road', t); CN.t = t;
  if (o.handLight) S3D.light(S, 'L3', { p: [1.5, 2.1, 3.1], c: [0.42, 0.4, 0.37], r: 4 });   // a modest local light on the insert's hand
  if (o.runners) {                                // the pack runs along the road toward screen-right ('run': fists pumping, a stride), a running bob per stride
    S3D.light(S, 'L2', { p: [2.65, 4.9, 10], c: [0.8, 0.77, 0.7], r: 13 });   // the next lamp up the road lights where they run to
    P18_RUN.forEach(([x, z0, v, hair], i) => { const sr = v * 0.95, tt = t + i * 0.13;
      S3D.person('p18r' + i, OTHER, [x, 0.06 * Math.abs(Math.sin(Math.PI * sr * tt)), P18_Z0 + z0 + v * (t - o.runners)],
        { t: tt, pose: 'run', run: sr, hair, brow: 'frown', teeth: i < 3, lid: 0.55 }); }); }
  if (o.climber) S3D.light(S, 'G', { p: [8.4, 7.2, 11.8], c: [0.6, 0.6, 0.62], r: 6 });   // a cold rim on the climber and the knoll top
  if (o.climber) S3D.person('p18climber', OTHER, [10, 5, 9], { t, pose: 'reach', hair: 'cap', brow: 'frown', teeth: true, look: 0.6, lookY: -0.4 });
  if (o.runner) for (const [dx, y, dz, r, a] of [[9, 1.9, -1.4, 1.3, 0.3], [13, 2.7, 1.1, 1.6, 0.26], [18, 1.4, -0.3, 1.1, 0.22], [7, 1.3, 1.5, 1.0, 0.2], [24, 1.8, 0.4, 7, 0.1]])
    halo(S, 'p18b' + dx, [o.runner[0] + dx, y, o.runner[2] + dz], r, RGB('#E8DCC4', 1), a);   // lamps far across the road behind him, out of focus
  if (o.runner) S3D.person('p18runner', OTHER, o.runner, { t, pose: 'run', run: 3.1, lean: 0.03 * Math.sin(9.4 * t), hair: 'cap', brow: 0.25, lid: 0.3, mouth: 0 });
  if (o.runner) S3D.light(S, 'G2', { p: [3.2, 2.6, o.runner[2] - 0.8], c: [0.85, 0.82, 0.75], r: 6.5 });   // a lamp glow behind him
  S3D.draw3D(S, cam, t);
  if (o.front) o.front();
}

// ---------- 5. the hand and the medal (the insert): hand-drawn flat, like the cast, placed at a world point ----------
function p18_path(pts, fill, lw, stroke) {
  X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.closePath();
  if (fill) { X.fillStyle = fill; X.fill(); } if (lw) { X.lineWidth = lw; X.strokeStyle = stroke; X.lineJoin = 'round'; X.stroke(); }
}
function p18_cap(a, b, w) {                       // a capsule from a to b, w wide (a finger, a forearm)
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx), r = w / 2, pts = [];
  for (let i = 0; i <= 10; i++) { const q = ang + Math.PI / 2 + i / 10 * Math.PI; pts.push([a[0] + r * Math.cos(q), a[1] + r * Math.sin(q)]); }
  for (let i = 0; i <= 10; i++) { const q = ang - Math.PI / 2 + i / 10 * Math.PI; pts.push([b[0] + r * Math.cos(q), b[1] + r * Math.sin(q)]); }
  return pts;
}
function p18_ell(c, rx, ry, rot, n = 36) { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
  pts.push([c[0] + x * Math.cos(rot) - y * Math.sin(rot), c[1] + x * Math.sin(rot) + y * Math.cos(rot)]); } return pts; }
function p18_ribbon(pts, ws, fold) {                // a flat fabric band along pts (screen px), width ws[i]; from index fold on, its back side
  const N = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
  const side = (i, k) => [pts[i][0] + N[i][0] * ws[i] / 2 * k, pts[i][1] + N[i][1] * ws[i] / 2 * k], lw = Math.max(1.5, ws[0] * 0.06);
  for (let i = 0; i < pts.length - 1; i++) {
    const back = i >= fold, q = [side(i, 1), side(i + 1, 1), side(i + 1, -1), side(i, -1)];
    p18_path(q, back ? '#2B303C' : '#3C4458', 0);
    if (!back) { X.strokeStyle = 'rgba(200,196,188,0.75)'; X.lineWidth = ws[i] * 0.16; X.lineCap = 'butt'; X.beginPath(); X.moveTo(pts[i][0], pts[i][1]); X.lineTo(pts[i + 1][0], pts[i + 1][1]); X.stroke(); }   // the centre stripe
  }
  X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = '#1C1F27'; X.lineWidth = lw;
  for (const k of [1, -1]) { X.beginPath(); pts.forEach((p, i) => { const s = side(i, k); i ? X.lineTo(s[0], s[1]) : X.moveTo(s[0], s[1]); }); X.stroke(); }
  const a = side(fold, 1), b = side(fold, -1); X.strokeStyle = 'rgba(160,156,148,0.6)'; X.lineWidth = lw * 1.2; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke();   // the fold crease
  const e = pts.length - 1, c = side(e, 1), d = side(e, -1); X.strokeStyle = '#1C1F27'; X.lineWidth = lw; X.beginPath(); X.moveTo(c[0], c[1]); X.lineTo(d[0], d[1]); X.stroke();
}
function p18_medal(M, R) {                         // the worn bronze-grey medal: raised rim, embossed star, scratches (R = screen radius)
  const r = R / 2.9;
  p18_path(p18_ell(M, R, R * 0.92, -0.2), '#8C7F66', Math.max(2.5, 0.2 * r), '#4E4638');
  p18_path(p18_ell(M, R * 0.78, R * 0.71, -0.2), null, Math.max(2, 0.16 * r), '#6A604E');
  const star = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? 0.55 : 1.25) * r; star.push([M[0] + q * Math.cos(a), M[1] + q * Math.sin(a) * 0.9]); }
  p18_path(star, '#7C705A', Math.max(1.5, 0.1 * r), '#5E5544');
  X.strokeStyle = 'rgba(200,190,166,0.7)'; X.lineWidth = Math.max(1.5, 0.12 * r); X.beginPath(); X.ellipse(M[0], M[1], R * 0.9, R * 0.82, -0.2, 3.5, 4.6); X.stroke();
  X.strokeStyle = 'rgba(206,198,178,0.5)'; X.lineWidth = Math.max(1, 0.07 * r);
  for (let i = 0; i < 6; i++) { const a = rnd(i + 31) * 6.28, q = rnd(i + 41) * 0.65 * R, x = M[0] + q * Math.cos(a), y = M[1] + q * Math.sin(a) * 0.9, l = (0.4 + rnd(i + 51) * 0.6) * r, b = rnd(i + 61) * 3;
    X.beginPath(); X.moveTo(x, y); X.lineTo(x + l * Math.cos(b), y + l * Math.sin(b)); X.stroke(); }
}
function p18_bokeh(t) {                            // the road behind the insert, out of focus: a dim lift and soft lamp discs (never bright)
  X.save(); let g = X.createRadialGradient(980, 470, 40, 980, 470, 760); g.addColorStop(0, 'rgba(150,146,138,0.13)'); g.addColorStop(1, 'rgba(150,146,138,0)');
  X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
  for (const [x, y, r, a] of [[300, 190, 95, 0.15], [560, 110, 60, 0.11], [1620, 170, 80, 0.13], [1780, 430, 55, 0.09], [190, 640, 70, 0.08]]) {
    g = X.createRadialGradient(x, y, r * 0.55, x, y, r); g.addColorStop(0, `rgba(214,204,182,${a})`); g.addColorStop(1, 'rgba(214,204,182,0)');
    X.fillStyle = g; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); }
  X.restore();
}
function p18_hand(t, H) {                          // the runner's right hand (cast HAND): open with the medal on the palm -> a fist around it
  const T = p18_T(), s = S3D.toScreen(H); if (!(s[2] > 0.05)) return;
  const u = S3D.ppm(H) * 0.01, cl = ease(clamp((t - T.close0) / (T.close1 - T.close0)));     // u = screen px per cm
  const tr = t > T.hard && t < T.hard + 0.7 ? Math.sin(t * 70) * 0.05 * u * (1 - (t - T.hard) / 0.7) : 0;   // the squeeze on "hard"
  const shape = cl < 0.2 ? 'open' : cl < 0.45 ? 'rest' : cl < 0.75 ? 'grip' : 'fist', closed = cl >= 0.45;
  const U = 8.5 * u * (1 + 0.05 * cl), a = -2.55, ca = Math.cos(a), sa = Math.sin(a);
  const W = [s[0] - 0.62 * U * ca + tr, s[1] - 0.62 * U * sa], L = (x, y) => [W[0] + (x * ca - y * sa) * U, W[1] + (x * sa + y * ca) * U];
  const M = closed ? L(0.95, 0.3) : L(0.5, 0.02), R = (closed ? 0.3 : 0.36) * U, dn = [sa, -ca];   // dn: toward the little-finger edge
  // the ribbon: from the clasp ring at the medal, over the little-finger edge, a fold, then hanging down past the wrist
  const lp = [M[0] + dn[0] * R * 1.05, M[1] + dn[1] * R * 1.05], E = closed ? L(0.62, -0.62) : L(0.42, -0.66), F = [E[0] - 0.04 * U, E[1] + 0.2 * U];
  const sw = 0.1 * U * Math.sin(1.3 * t), pts = [], ws = [], RW = 0.3 * U;
  for (let i = 0; i <= 4; i++) { const k = i / 4; pts.push([lp[0] + (E[0] - lp[0]) * k, lp[1] + (E[1] - lp[1]) * k]); ws.push(RW * (0.8 + 0.2 * k)); }
  pts.push(F); ws.push(RW * 0.82);
  for (let i = 1; i <= 8; i++) { const k = i / 8; pts.push([F[0] - 0.12 * U * k + sw * k * k, F[1] + 2.6 * U * k]); ws.push(RW * (0.9 + 0.1 * Math.cos(k * 3))); }
  const ring = () => { X.strokeStyle = '#6A604E'; X.lineWidth = Math.max(2, 0.035 * U); X.beginPath(); X.arc(lp[0], lp[1], 0.07 * U, 0, 7); X.stroke(); };
  X.save(); X.filter = 'brightness(0.92)';
  const SL = { sleeve: '#3A3B41', sleeveFit: true, sleeveLen: 4.6, sleeveLine: '#77746E' };   // the runner's grey sleeve: HAND's fitted cuff (the wrist's width)
  if (closed) {                                   // the ribbon behind, the medal in the grip under the curled fingers, its rim out between thumb and index
    p18_ribbon(pts, ws, 5); ring();
    HAND({ x: W[0], y: W[1], ang: a, size: U, thumb: 1, shape, t, seed: 18, ...SL, under: () => p18_medal(M, R) });
  } else {
    HAND({ x: W[0], y: W[1], ang: a, size: U, thumb: 1, shape, t, seed: 18, ...SL });
    p18_ribbon(pts, ws, 5); ring(); p18_medal(M, R);
  }
  X.fillStyle = 'rgba(240,238,232,0.55)';         // chalk dust on the palm / fingers
  for (let j = 0; j < 26; j++) { const p = L(0.15 + rnd(j + 71) * (closed ? 1.05 : 0.75), (rnd(j + 81) - 0.5) * 0.8); if (Math.hypot(p[0] - M[0], p[1] - M[1]) > R * 1.05) X.fillRect(p[0], p[1], Math.max(2, 0.012 * U), Math.max(2, 0.012 * U)); }
  if (cl > 0.75) {                                // the knuckle row: bumps along the fist's top, scuffs, dust ground in
    const k = clamp((cl - 0.75) / 0.2); X.globalAlpha = k; X.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const y = 0.3 - i * 0.2, sc = L(1.08, y - 0.02);   // scuffs on the curled fingers' backs
      X.fillStyle = 'rgba(150,120,106,0.5)'; X.beginPath(); X.ellipse(sc[0], sc[1], 0.05 * U, 0.028 * U, a, 0, 7); X.fill();
      X.strokeStyle = 'rgba(112,88,78,0.85)'; X.lineWidth = Math.max(1.2, 0.01 * U);
      for (let j = 0; j < 2; j++) { const p = L(1.02 + rnd(i * 5 + j) * 0.08, y - 0.05 + rnd(i * 5 + j + 2) * 0.08); X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(p[0] + 0.05 * U, p[1] - 0.02 * U); X.stroke(); } }
    X.globalAlpha = 1; }
  // the puff of chalk dust as the fist closes (screen space, falls and fades)
  const d = t - T.close1 + 0.15, P = L(0.95, 0);
  if (d > 0 && d < 1.3) for (let i = 0; i < 80; i++) { const x0 = P[0] - 0.25 * U + rnd(i + 91) * 0.5 * U, y0 = P[1] - 0.2 * U + rnd(i + 101) * 0.4 * U, vx = (rnd(i + 111) - 0.5) * 0.7 * U, vy = -(0.15 + rnd(i + 121) * 0.5) * U;
    X.fillStyle = `rgba(230,226,218,${0.5 * (1 - d / 1.3)})`; const sz = Math.max(3, (0.02 + 0.03 * rnd(i + 131)) * U); X.beginPath(); X.arc(x0 + vx * d, y0 + vy * d + 0.6 * U * d * d, sz, 0, 6.3); X.fill(); }
  X.restore();
}

// ---------- 6. split screen helper: put a subject at a screen x inside its half ----------
function p18_aim(eye, tgt, px, fov) {             // the look point that puts tgt px pixels right of the frame centre
  const f = [tgt[0] - eye[0], tgt[1] - eye[1], tgt[2] - eye[2]], d = Math.hypot(...f), h = Math.hypot(f[0], f[2]) || 1, r = [-f[2] / h, 0, f[0] / h];
  const sh = -px / 540 * Math.tan(fov * Math.PI / 360) * d; return [tgt[0] + r[0] * sh, tgt[1], tgt[2] + r[2] * sh];
}

// ---------- 7. cameras (metres; never looking down more than 35 deg) ----------
const P18_C = {
  p17end: cam3([0.85, 1.6, 4.55], [0.75, 1.63, 0], 43, { range: 3.5 }),   // = p17's scaleB, its last frame
  twA: cam3([0.5, 1.55, 3.9], [0, 1.55, 0], 40, { roll: -4, range: 2.4 }),
  twB: cam3([-0.3, 1.45, 3.3], [0, 1.6, 0], 42, { roll: 7, range: 2.2 }),
  twC: cam3([-0.45, 1.4, 3.0], [-0.15, 1.55, 0], 40, { roll: 5, range: 2.2 }),
  run: z => cam3([-5.4, 1.25, z - 0.3], [1.2, 1.05, z + 0.1], 38, { range: 7, haze: 0.15 }),   // the side track: level with the pack across the road
  runC: cam3([-3.0, 4.6, 4.0], [10, 5.7, 9], 19, { range: 6, haze: 0.2 }),
  parA: cam3([-2.2, 1.75, 2.4], [-2.8, 2.1, -2.4], 44, { range: 3 }),
  parB: cam3([-2.85, 2.0, 0.6], [-2.95, 2.2, -2.4], 40, { range: 2.5 }),
  medA: cam3([0.62, 1.42, 2.74], [0.6, 1.2, 2.05], 30, { range: 0.25, dof: 4 }),
  medB: cam3([0.745, 1.37, 2.52], [0.615, 1.2, 2.05], 26, { range: 0.22, dof: 4 }),
  medC: cam3([0.765, 1.35, 2.46], [0.625, 1.2, 2.05], 23, { range: 0.2, dof: 4 }),
};

// ---------- 8. views ----------
VIEW('t_twist', (t, V) => {         // medium dutch on the scale: on "twist" the beam flips to reward and rocks (SHAKE 3 of 3); "pure cost" dips it back
  const T = p18_T(); let c = S3D.keys(t, [[V.t, P18_C.p17end], [V.t + 0.75, P18_C.twA], [T.twist - 0.04, S3D.push(P18_C.twA, 1, 0.05)], [T.twist + 0.24, P18_C.twB, 'out'], [V.t1, P18_C.twC]]);
  c = S3D.shake(c, t, T.twist, 0.07); c = S3D.pulse(c, t, T.pc, 0.04);
  p18_room(t, c, { checkWall: false });
});
VIEW('t_runners', (t, V) => {       // night runners straining toward the camera, the camera glides with them; crane right and up to the climber on "climb"
  const T = p18_T(), trk = P18_C.run(P18_Z0 + P18_TRK * (Math.min(t, T.climb) - V.t));   // the camera trucks with the pack, then cranes up and over to the climber
  const c = S3D.keys(t, [[V.t, trk], [T.climb - 0.1, S3D.push(trk, 1, 0.04)], [T.climb + 0.1, cam3([trk.pos[0] + 0.5, 2.1, trk.pos[2] + 0.4], [10, 6.4, 9], 30, { range: 7, haze: 0.18 })], [T.climb + 0.5, P18_C.runC], [V.t1, S3D.push(P18_C.runC, 1, 0.12)]]);
  p18_road(t, c, { runners: V.t, climber: true });
});
VIEW('t_paradox', (t, V) => {       // glide onto the back wall, front on: 'effort / paradox' chalks on, the amber ? on "paradox"
  const T = p18_T(); let c = S3D.keys(t, [[V.t, P18_C.parA], [T.effort - 0.1, P18_C.parB, 'out'], [V.t1, S3D.push(P18_C.parB, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.paradox + 0.05, 0.04);
  p18_room(t, c, { checkWall: t > T.effort - 0.1, noSmudge: true });   // the wiped-word smudges read as blurred white bars on the board close up
  X.save(); const g = X.createRadialGradient(960, 500, 60, 960, 500, 720);   // a dim lift on the board around the words (modest)
  g.addColorStop(0, 'rgba(170,166,158,0.2)'); g.addColorStop(1, 'rgba(170,166,158,0)'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); X.restore();
});
VIEW('t_split', (t, V) => {         // left: the hero at the desk turns away on "avoid"; right: a runner's face, set and calm, pushes in on "value"
  const T = p18_T(), dv = Math.round(lerp(1920, 960, easeOut(clamp((t - V.t) / 0.3))));   // the right half wipes in from the right
  // left half: the hero, centred in it
  const sp = HOME.at.seat ? HOME.at.seat.p : [6.6, 0, -1.5], hv = [sp[0], 1.08, sp[2]], fl = 32 - 2 * V.u;
  const eL = [sp[0] - 2.25 + 0.25 * V.u, 1.32, sp[2] + 0.22];
  X.save(); X.beginPath(); X.rect(-40, -40, dv + 40, 1160); X.clip();
  p18_home(t, cam3(eL, p18_aim(eL, hv, dv > 1900 ? 0 : -215, fl), fl, { range: 0.9 }));
  X.restore();
  if (dv >= 1918) return;
  // right half: the runner running toward the camera, the camera backing off with him; a push on "value it"
  const rz = -7 + 3.3 * (t - V.t), rb = 0.06 * Math.abs(Math.sin(Math.PI * 3.1 * (t - V.t))), rp = [0.6, rb, rz], hd = [0.6, 1.3, rz], fr = 30 - 4 * ease(clamp((t - T.value + 0.1) / 0.5));
  const eR = [-1.6, 1.38 + rb * 0.5, rz - 0.1];  // side track, waist up: he runs screen-right ('run': fists pumping), away from where the hero turns
  X.save(); X.beginPath(); X.rect(dv, -40, 1960 - dv, 1160); X.clip();
  p18_road(t, cam3(eR, p18_aim(eR, hd, 480, fr), fr, { range: 1.4, dof: 3 }), { runner: rp });
  X.restore();
  X.fillStyle = '#0A0A0C'; X.fillRect(dv - 7, -40, 14, 1160);                  // the seam between the halves
  X.fillStyle = 'rgba(200,196,188,0.22)'; X.fillRect(dv - 8, -40, 1.5, 1160); X.fillRect(dv + 6.5, -40, 1.5, 1160);
});
VIEW('t_medal', (t, V) => {         // insert: the worn medal on an open hand; on "precisely" the fingers close over it (beat t_knuckles), push in on the knuckles
  const T = p18_T(), rise = 0.035 * (1 - easeOut(clamp((t - V.t) / 0.35))), H = [0.6, 1.2 - rise, 2.05];
  const c = S3D.keys(t, [[V.t, P18_C.medA], [T.close0, S3D.push(P18_C.medA, 1, 0.05)], [T.close1 + 0.15, P18_C.medB, 'out'], [V.t1, P18_C.medC]]);
  p18_road(t, c, { handLight: true, front: () => { p18_bokeh(t); p18_hand(t, H); } });
});

SHOT('p18', {
  plan(S) {
    const T = p18_T();
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.twist - 0.06, 'quick-swoosh-accent', 0.3);       // the dutch snap
    sfx(T.twist, 'impact-blow', 0.45); sfx(T.twist + 0.02, 'metal-tap-pin', 0.3);   // the beam flips: SHAKE 3 of 3
    sfx(T.pc, 'metal-tap-pin', 0.16);                      // the beam dips back to cost
    sfx(T.nobody - 0.05, 'running-forest', 0.22);          // the runners' feet
    // swoosh cut 10 Dec: sfx(T.climb, 'short-wind-swoosh', 0.18);               // the crane up to the ridge
    sfx(T.effort - 0.05, 'chalk-phrase', 0.22);             // 'effort paradox' chalked
    sfx(T.paradox + 0.6, 'chalk-line', 0.18);             // the amber ?
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.avoid - 0.24, 'quick-swoosh-accent', 0.16);      // the split wipes in (view start)
    sfx(T.avoid + 0.3, 'running-forest', 0.12);            // the runner's feet in the right half
    sfx(T.some, 'coins-clink', 0.2);                       // the medal settles in the palm
    sfx(T.close0 + 0.2, 'coin-bag-touch', 0.32);           // the fist closes on it
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
