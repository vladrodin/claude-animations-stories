// p10 (paragraph 10, the dive): "Time to go inside your head."
// One view, d_dive (2.2 s). Two worlds of t, joined through the curl:
//   1. the hero's lit window room (PLACES.street), from BEHIND the standing hero, on p09's last camera (the back of his head, the
//      curl filling the frame); the camera crash-pushes onto the curl, and on "go inside" an iris closes onto the curl.
//   2. this scene's own set 'p10_dive' (inside the head): a tunnel of graphite folds (squashed rings turned a little more each,
//      so the folds spiral like the curl, plus wavy fold ridges along the walls); an iris opens from the black into it, the
//      camera flies down it with a slow roll and a smear while the folds stream past on "your head", then eases out at the
//      tunnel's mouth: a dark, faint floor beyond = the unlit room p11 opens in (lamp off).
// A modest light travels just ahead of the camera, so the near folds always read and the far ones fall to black.

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p10_t = null;
function p10_T() {
  if (p10_t) return p10_t;
  const sh = TL.shots.find(s => s.id === 'p10'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, time: w('Time to'), go: w('go inside'), inside: w('inside your'), your: w('your head'), head: w('head') };
  T.iris0 = T.go + 0.02; T.irisD = 0.3;          // the iris closes onto the curl on "go inside"
  T.sw = T.iris0 + T.irisD - 0.02;               // in the black: home -> the folds
  T.open = 0.26;                                 // the iris opens into the folds
  return (p10_t = T);
}

// ---------- 2. the hero's window room (STREET's lit room), from behind him: p09's last framing ----------
// p09 ends pushed through the lit window, close on the back of the STANDING hero's head, the curl filling the frame (P09_C.curl).
// p10 opens on that exact camera and person, then pushes on into the curl.
const P10_HERO = [-1.25, 9.0, -1.42], P10_CURL = [-1.25, 10.72, -1.42];
let p10_hero = null;
function p10_home(t, cam) {
  const T = p10_T();
  PLACES.street(t, { cam, lit: 'many',
    inside: () => { p10_hero = S3D.person('hero', HERO, P10_HERO, { t, pose: 'stand', back: true, light: -1, look: t < T.time ? -0.4 : 0 }); if (p10_hero && p10_hero.m) p10_hero.m.scale.x = 1; /* undo p09's card-turn width (purity) */ },
    front: () => { const h = p10_hero && p10_hero.head, c = h ? S3D.toScreen([h[0], h[1] + 0.12, h[2]]) : S3D.toScreen(P10_CURL);
      S3D.iris(t, T.iris0, T.irisD, [c[0], c[1]]); } });
}
const P10_C = {
  a: cam3([-1.21, 10.84, -0.78], [-1.25, 10.64, -1.35], 32, { focus: 0.6, range: 0.3, dof: 3 }),   // = p09's last camera (P09_C.curl)
  b: cam3([-1.22, 10.82, -0.86], [-1.25, 10.66, -1.36], 30, { focus: 0.52, range: 0.3, dof: 3 }), // creeping in on "Time to"
  c: cam3([-1.24, 10.78, -1.12], [-1.25, 10.72, -1.4], 24, { focus: 0.3, range: 0.2, dof: 3 }),   // crash onto the curl as the iris closes
};

// ---------- 3. inside the head: the fold tunnel (this scene's own set) ----------
const P10_N = 26, P10_DZ = 0.95;
S3D.set('p10_dive', {
  clear: '#050506', haze: '#060608', amb: [0.03, 0.03, 0.035],
  key: { p: [0, 0.3, -1], c: [1.1, 1.07, 1.02], r: 7 },
  L2: { p: [0, 0.6, -32], c: [0.42, 0.42, 0.45], r: 8 }, L3: { p: [0, 1, 0], c: [0, 0, 0], r: 1 },
  G: { p: [0, 1, 0], c: [0, 0, 0], r: 1 }, G2: { p: [0, 1, 0], c: [0, 0, 0], r: 1 },
  build(S) {
    const C = ['#2E2F35', '#35363C', '#292A2F'];
    for (let i = 0; i < P10_N; i++) {               // the folds: wavy rings like brain folds (gyri), each turned a little more (the spiral of the curl)
      const z = -i * P10_DZ, R = 1.72 + 0.2 * Math.sin(i * 1.7), pts = [];
      for (let j = 0; j <= 72; j++) { const a = j / 72 * 2 * Math.PI + i * 0.38, rr = R + 0.24 * Math.sin(5 * a + i * 1.3) + 0.1 * Math.sin(9 * a + i);
        pts.push([0.12 * Math.sin(i * 0.9) + rr * Math.cos(a) * 1.12, 0.08 * Math.cos(i * 1.1) + rr * Math.sin(a) * 0.88, z + 0.16 * Math.sin(3 * a + i)]); }
      S3D.tube(pts, 0.3 + 0.06 * Math.sin(i * 2.3 + 1), C[i % 3], { idg: 'p10 f' + i, seg: 220, rad: 10 });
    }
    for (let k = 0; k < 7; k++) {                  // fold ridges winding along the walls between the rings
      const pts = []; for (let z = 1; z >= -P10_N * P10_DZ; z -= 0.5) { const a = k * 2 * Math.PI / 7 + 0.3 * Math.sin(z * 0.7 + k) - z * 0.09, rr = 2.0 + 0.14 * Math.sin(z * 2.1 + k);
        pts.push([rr * Math.cos(a) * 1.1, rr * Math.sin(a) * 0.9, z]); }
      S3D.tube(pts, 0.2 + 0.04 * (k % 2), C[(k + 1) % 3], { idg: 'p10 g' + k, seg: 160 });
    }
    S3D.cyl(2.55, 2.55, P10_N * P10_DZ + 2, '#1F2024', [0, 0, -P10_N * P10_DZ / 2 + 0.5], { rot: [Math.PI / 2, 0, 0], open: true, side: THREE.BackSide, noInk: true });   // the dark outer wall
    const zm = -P10_N * P10_DZ;                    // past the mouth: the unlit room, a faint floor and back wall
    S3D.plane(30, 24, '#1C1D21', [0, -1.25, zm - 10], { rot: [-Math.PI / 2, 0, 0] });
    S3D.plane(30, 12, '#18191C', [0, 3, zm - 16]);
  },
});
function p10_dive(t, cam) {
  const T = p10_T(), S = S3D.begin('p10_dive', t);
  S3D.light(S, 'key', { p: [cam.pos[0], cam.pos[1] + 0.35, cam.pos[2] - 1.7] });   // the light travels just ahead of the camera
  S3D.draw3D(S, cam, t);
  const u = clamp((t - T.sw) / T.open);            // the iris opens from the black into the folds
  if (u < 1) { const r = Math.max(0.1, 1150 * easeOut(u));
    X.save(); X.beginPath(); X.rect(-20, -20, 1960, 1120); X.arc(960, 540, r, 0, Math.PI * 2, true); X.fillStyle = '#060608'; X.fill('evenodd');
    X.lineWidth = 3; X.strokeStyle = 'rgba(200,196,188,0.35)'; X.beginPath(); X.arc(960, 540, r, 0, Math.PI * 2); X.stroke(); X.restore(); }
}
const P10_D = {
  a: cam3([0, 0, 1.6], [0, 0, -4], 62, { range: 3, haze: 0.6, roll: -8 }),
  b: cam3([0, 0, -6.5], [0, -0.05, -12], 56, { range: 3, haze: 0.6, roll: 22, smear: 16 }),
  c: cam3([0, 0, -17.6], [0, -0.1, -24], 52, { range: 3, haze: 0.45, roll: 44, smear: 8 }),
  d: cam3([0, 0, -21.3], [0, -0.3, -30], 50, { range: 3.5, haze: 0.3, roll: 52, smear: 0 }),
};

// ---------- 4. the view ----------
VIEW('d_dive', (t, V) => {          // behind the standing hero (p09's last framing), crash onto the curl, iris through it; fly down the graphite folds
  const T = p10_T();
  if (t < T.sw) p10_home(t, S3D.keys(t, [[V.t, P10_C.a], [T.time + 0.1, P10_C.b], [T.iris0 + T.irisD, P10_C.c, 'in']]));
  else p10_dive(t, S3D.keys(t, [[T.sw, P10_D.a], [T.sw + 0.36, P10_D.b, 'in'], [T.head + 0.45, P10_D.c, 'lin'], [V.t1, P10_D.d, 'out']]));
});

SHOT('p10', {
  plan(S) {
    const T = p10_T();
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.iris0 - 0.1, 'quick-swoosh-accent', 0.22);    // the crash onto the curl
    // swoosh cut 10 Dec: sfx(T.sw + 0.08, 'short-wind-swoosh', 0.16);        // the folds streaming past
  },
  amb: [],                                             // the dive is silent apart from the two moves
});
