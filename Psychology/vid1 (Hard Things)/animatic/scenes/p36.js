// p36 (Hard Things, 3D sketch, 8 Dec 2026): "Remember the reward hanging far away in the dark? This habit pulls part of it closer."
// Room. h4_far: the long string off right, the three far weights (p13's report, dumbbell, exam) small in the dark, the glide of p13's
// m_far again (a callback). h4_reel: a chalk-white reel (spool) under the reward pan winds the string in; the nearest far weight
// (the report) slides along the string toward the scale on "pulls ... closer". Room state as the ledger: cost pan loaded, beam down
// on cost, reward pan bare and unlit, window lit, rack with pegs one to three used.

// ---------- 1. word times ----------
let p36_t = null;
function p36_T() {
  if (p36_t) return p36_t;
  const sh = TL.shots.find(s => s.id === 'p36'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, remember: w('Remember'), reward: w('reward'), hanging: w('hanging'), far: w('far away'), dark: w('dark'),
    this: w('This habit'), pulls: w('pulls'), part: w('part of'), closer: w('closer') };
  T.reel0 = T.this + 0.05;                     // the reel starts turning as the line starts
  T.slide0 = T.this + 0.12; T.slide1 = T.closer + 0.38;   // the report slides in over "This habit pulls part of it closer" (in frame the whole line)
  return (p36_t = T);
}
const p36_sm = u => u * u * (3 - 2 * u);

// ---------- 2. room state (the ledger: p26/p29/p34's cost load, reward pan bare, rack pegs 1-3 used) ----------
const P36_TIP = -0.55;
const P36_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },
  { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: RED }];
const P36_FAR = [{ shape: 'report' }, { shape: 'dumbbell' }, { shape: 'exam' }];   // p13's far weights, same order and slots

// how far the report has slid in (0 = its p13 slot, 1 = near the scale), and the reel's turn
function p36_slide(t) { const T = p36_T(); return p36_sm(clamp((t - T.slide0) / (T.slide1 - T.slide0))); }
function p36_tug(t) { const T = p36_T(); return 0.45 * p36_sm(clamp((t - T.reel0) / 0.6)); }

// the string is the scene's own (place string: false) so it is TIED TO THE REEL, which hangs on a bracket clear below the pan:
// the same sag sums as PLACES.room's string, from the reel's hub to the place's far end (RS.strEnd [12.5, 1.5, -1.5])
const P36_DROP = 0.36, P36_END = [12.5, 1.5, -1.5];
let P36_STR = null;
function p36_string(t, A, tugIn) {
  const B = P36_END, tug = clamp(tugIn ?? 0), sw = Math.sin(t * 0.9) * 0.05 * (1 - tug), pts = [];
  for (let i = 0; i <= 48; i++) { const u = i / 48, sag = (0.62 * (1 - tug) + sw) * Math.sin(u * Math.PI) * (1 - 0.3 * u);
    pts.push(new THREE.Vector3(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - sag, A[2] + (B[2] - A[2]) * u + Math.sin(t * 0.7 + u * 3) * 0.04 * u)); }
  const m = S3D.pool(ROOM.S, 'p36 string', () => S3D.add(new THREE.BufferGeometry(), S3D.wash('#B8B4AC', { smooth: true }), [0, 0, 0], { idg: 'p36str' }));
  const old = m.geometry; m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.011, 6, false); old.dispose();
  P36_STR = pts;
}

// a point on the string at u (0..1), interpolated (48 segments)
function p36_strAt(u) {
  const pts = P36_STR, f = clamp(u) * 48, i = Math.min(47, Math.floor(f)), k = f - i, a = pts[i], b = pts[i + 1];
  return [a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k];
}

// the far weights, hung by the same sums PLACES.room uses (so h4_far matches p13 exactly); the report (0) slides in along the string
function p36_far(t) {
  const sl = p36_slide(t), T = p36_T(), vel = clamp((t - T.slide0) / (T.slide1 - T.slide0)) < 1 && t > T.slide0 ? Math.sin(Math.PI * clamp((t - T.slide0) / (T.slide1 - T.slide0))) : 0;
  P36_FAR.forEach((w, i) => {
    const u = i === 0 ? 0.58 + (0.2 - 0.58) * sl : 0.58 + i * 0.12, q = i === 0 ? p36_strAt(u) : (p => [p.x, p.y, p.z])(P36_STR[Math.round(u * 48)]);
    const s = 1.25, h = ROOM.weightH(w.shape, s), hang = clamp(0.22 + (i % 2) * 0.12, 0.08, q[1] - h - 0.12);
    const settle = i === 0 && t > T.slide1 ? 0.05 * Math.exp(-(t - T.slide1) * 4) * Math.sin((t - T.slide1) * 9) : 0;
    const sway = Math.sin(t * 0.8 + i) * 0.015 + (i === 0 ? 0.09 * vel - settle : 0);   // the report trails as it is pulled, then settles
    const top = [q[0] + sway, q[1] - hang, q[2]];
    ROOM.weight([top[0], top[1] - h, top[2]], s, { ...w, hook: false, shadow: false, key: 'far' + i + w.shape });
    rodAt(S3D.pool(ROOM.S, 'farline' + i, () => rod(null, [0, 0, 0], [0, 1, 0], 0.007, '#8A8780')), q, top);
  });
}

// the chalk-white reel hung on a bracket clear BELOW the reward pan (the whole wheel shows), the string tied to its hub:
// hub + two flanges, three spokes on the front flange turn. Returns the wheel's centre (front face); P36_HUB = where the string leaves.
let P36_HUB = null;
function p36_reel(t) {
  const S = ROOM.S, A = ROOM.pans(p36_tip(t)).R.bottom;
  const g = S3D.pool(S, 'p36 reel', () => { const g = S3D.group([0, 0, 0]), P = { parent: g, idg: 'p36reel' }, col = '#BDB9B0';
    S3D.cyl(0.05, 0.05, 0.17, '#8E8B85', [0, 0, 0], { ...P, rot: [Math.PI / 2, 0, 0], seg: 20 });
    S3D.cyl(0.13, 0.13, 0.014, col, [0, 0, 0.085], { ...P, rot: [Math.PI / 2, 0, 0], seg: 28, idg: 'p36flF' });
    S3D.cyl(0.13, 0.13, 0.014, col, [0, 0, -0.085], { ...P, rot: [Math.PI / 2, 0, 0], seg: 28, idg: 'p36flB' });
    const sp = S3D.group([0, 0, 0.094], { parent: g });
    for (let k = 0; k < 3; k++) S3D.box(0.2, 0.018, 0.006, '#4A4B50', [0, 0, 0], { parent: sp, rot: [0, 0, k * Math.PI / 3], idg: 'p36sp' });
    S3D.box(0.02, P36_DROP, 0.02, '#8E8B85', [0, P36_DROP / 2, -0.1], { parent: g, idg: 'p36br' });   // the bracket up to the pan (behind the back flange)
    S3D.box(0.02, 0.02, 0.22, '#8E8B85', [0, 0, -0.01], { parent: g, idg: 'p36br' });              // the axle arm
    g.userData.sp = sp; return g; });
  g.position.set(A[0], A[1] - P36_DROP, A[2]);
  P36_HUB = [A[0] + 0.03, A[1] - P36_DROP + 0.04, A[2]];
  const T = p36_T(), turn = clamp((t - T.reel0) / (T.slide1 - T.reel0));
  g.userData.sp.rotation.z = -(turn * 7.5 + p36_sm(turn) * 4);   // winds clockwise, fastest while the report slides
  return [A[0], A[1] - P36_DROP, A[2] + 0.1];
}

function p36_tip(t) { const T = p36_T(), a = clamp((t - T.pulls) / 0.3), r = clamp((t - T.slide1) / 0.5);
  return P36_TIP + 0.035 * p36_sm(a) * (1 - p36_sm(r)); }   // the reward side dips a hair as it pulls, then settles back on cost

// a white chalk curl round the reel on "pulls": the way it turns
function p36_curl(t, c) {
  const T = p36_T(); if (t < T.pulls - 0.05) return;
  const [sx, sy] = S3D.toScreen(c), r = Math.max(26, S3D.ppm(c) * 0.19), pts = [];
  for (let i = 0; i <= 16; i++) { const a = -2.5 + i / 16 * 2.3; pts.push([sx + Math.cos(a) * r, sy + Math.sin(a) * r]); }
  const tip = pts[16], back = pts[14], ang = Math.atan2(tip[1] - back[1], tip[0] - back[0]), hl = r * 0.35;
  chalkLine(pts, 5, CN.chalkW, { t0: T.pulls - 0.05, dur: 0.3 });
  if (t > T.pulls + 0.25) { chalkLine([[tip[0] - Math.cos(ang - 0.5) * hl, tip[1] - Math.sin(ang - 0.5) * hl], tip, [tip[0] - Math.cos(ang + 0.5) * hl, tip[1] - Math.sin(ang + 0.5) * hl]], 5, CN.chalkW, { t0: T.pulls + 0.25, dur: 0.15 }); }
}

function p36_room(t, cam, o = {}) {
  let reelC = null;
  PLACES.room(t, { cam, window: 1, dial: false, tip: p36_tip(t), left: P36_LEFT, right: [], rightGlow: 0, string: false, far: [],
    rack: { used: 3, hang: ['cup', 'earbud', 'bell', 'tally', 'page'] },
    props: () => {
      reelC = p36_reel(t); p36_string(t, P36_HUB, o.tug || 0); p36_far(t);
      if (o.farLit) { const q = p36_strAt(0.7); S3D.light(ROOM.S, 'G2', { p: [q[0] - 0.6, q[1] + 0.2, q[2] + 0.8], c: RGB('#E8E4DA', o.farLit), r: 4.5 }); }
      { const q = p36_strAt(0.2), m = [0, 1, 2].map(k => reelC[k] + (q[k] - reelC[k]) * 0.78);   // a modest local light between
        S3D.light(ROOM.S, 'G', { p: [m[0] + 0.5, m[1] - 0.1, m[2] + 1.3], c: RGB('#E8E4DA', o.reelLit ?? 0.95), r: 3.2 }); }   // the reel and the report's landing
    },
    front: () => { if (o.curl && reelC) p36_curl(t, reelC); } });
}

// ---------- 3. cameras (metres; never looking down more than 35 deg) ----------
const P36_C = {
  farA: cam3([-0.3, 1.5, 4.0], [3.4, 1.0, -0.6], 44, { range: 4.5, haze: 0.05 }),   // wide: the reward pan and its reel near left, the string off into the dark
  farB: cam3([3.2, 1.5, 3.6], [7.4, 0.98, -0.85], 32, { range: 4.0, haze: 0.05 }),   // glides right along it (p13 m_far's line)
  farC: cam3([4.6, 1.4, 3.3], [8.1, 0.95, -0.9], 27, { range: 4.0, haze: 0.05 }),
  reelA: cam3([3.4, 1.35, 4.6], [3.9, 1.05, -0.5], 52, { range: 3.4 }),           // medium-wide: pan + reel left, the report on the string right
  reelB: cam3([2.8, 1.3, 4.0], [2.9, 1.0, -0.4], 46, { range: 3.0 }),            // pans left with the report as it arrives (pan whole)
};

// ---------- 4. views ----------
VIEW('h4_far', (t, V) => {           // the long string off right; the far weights small in the dark, lit softly on "reward"; push on "far away"
  const T = p36_T();
  let c = S3D.keys(t, [[V.t, P36_C.farA], [T.far, P36_C.farB], [V.t1, P36_C.farC, 'out']]);
  c = S3D.pulse(c, t, T.dark, 0.05);
  const lit = 0.45 + 0.4 * p36_sm(clamp((t - T.reward) / 0.4));
  p36_room(t, c, { farLit: lit, reelLit: 0.9 });
});

VIEW('h4_reel', (t, V) => {          // the reel winds; the report slides along the string toward the scale on "pulls ... closer"
  const T = p36_T();
  let c = S3D.keys(t, [[V.t, P36_C.reelA], [T.pulls, S3D.push(P36_C.reelA, 1, 0.05)], [V.t1, P36_C.reelB, 'out']]);
  c = S3D.pulse(c, t, T.closer, 0.04);
  p36_room(t, c, { curl: true, tug: p36_tug(t), farLit: 0.6, reelLit: 1.8 });
});

SHOT('p36', {
  plan(S) {
    const T = p36_T();
    // swoosh cut 10 Dec: sfx(T.far - 0.2, 'short-wind-swoosh', 0.12);          // the glide out toward the far weights
    sfx(T.reel0, 'rewind-tape-fast', 0.14);               // the reel starts winding
    sfx(T.pulls, 'creak-ship-hull', 0.15);                // the string tightens
    sfx(T.slide1, 'metal-tap-pin', 0.1);                  // the report stops near the scale
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
