// p11 (paragraph 11, the reveal): "Picture a quiet, dark room lit by a single lamp. It's empty except for one thing in the middle: a scale."
// 3D sketch (8 Dec 2026), built on the 3D pilot scenes/p14.js: word times from the engine, one world function of t (p11_room) shared
// by both views, the room state from the CONTINUITY ledger (p11: scale level, pans empty and bare, window dark, string not yet seen,
// back wall bare, no dial, no rack).
// Views: m_lamp (wide front-on, slow push; the room at a dim ember glow, the lamp stutters and clicks on on "lit", the camera tilts
// down the cone from the lamp to the scale) -> m_scale (medium, low angle, crane up the scale; the beam settles on "one thing";
// on "scale" a chalk-ink ring ripples out across the floor from its foot, with a small zoom pulse).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p11_t = null;
function p11_T() {
  if (p11_t) return p11_t;
  const sh = TL.shots.find(s => s.id === 'p11'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, picture: w('Picture'), dark: w('dark room'), lit: w('lit by'), single: w('single lamp'), lamp: w('lamp'),
    empty: w('empty except'), one: w('one thing'), middle: w('middle'), scale: w('scale') };
  T.click = T.lit - 0.06;                         // the lamp clicks on just before "lit"
  T.ring = T.scale + 0.04;                        // the ink ring leaves the scale's foot on "scale"
  return (p11_t = T);
}

// ---------- 2. the room (one world function of t) ----------
// the lamp: a dim ember while the room is "quiet, dark" (the scale still reads, never a black frame), a two-blink stutter, then on
function p11_lamp(t) {
  const T = p11_T(), d = t - T.click;
  if (d < 0) return 0.32 + 0.04 * Math.sin(t * 7.3) * Math.sin(t * 2.1);
  if (d < 0.06) return 1; if (d < 0.13) return 0.4; if (d < 0.19) return 0.85; if (d < 0.25) return 0.45;
  return 1;
}
// the beam: level; it gives one small settling rock on "one thing" (the room's only object, alive)
function p11_tip(t) { const r = t - p11_T().one; return r > 0 ? 0.03 * Math.sin(11 * r) * Math.exp(-3 * r) : 0; }
// the ink ring on the floor around the scale's foot: two chalk ripples, projected circles on the floor (screen space, after the render)
function p11_ring(t) {
  const T = p11_T();
  for (let k = 0; k < 2; k++) {
    const d = t - T.ring - k * 0.28; if (d <= 0 || d > 1.3) continue;
    const u = easeOut(clamp(d / 1.3)), r = 0.28 + 0.72 * u, a = (1 - u) * (k ? 0.55 : 0.85), pts = [];
    for (let i = 0; i <= 64; i++) { const th = i / 64 * Math.PI * 2, s = S3D.toScreen([Math.cos(th) * r, 0.005, Math.sin(th) * r]); if (s[2] > 0.1) pts.push([s[0], s[1]]); }
    if (pts.length < 10) continue;
    X.save(); X.globalAlpha = a; chalkLine(pts, 4 - 1.5 * u, CN.chalkW, { check: false }); X.restore();
  }
}
function p11_room(t, cam, o = {}) {
  PLACES.room(t, { cam, lamp: p11_lamp(t), window: 0, tip: p11_tip(t), left: [], right: [], leftFace: null, rightFace: null,
    string: false, dial: false, rack: false, front: () => { if (o.ring) p11_ring(t); } });
}

// ---------- 3. cameras (metres; never looking down more than 35 deg) ----------
const P11_C = {
  lampA: cam3([0, 1.65, 6.4], [0, 2.2, -0.6], 46, { range: 4.0 }),          // wide, front-on, tilted up a little toward the dark lamp
  lampB: cam3([0, 1.75, 5.7], [0, 1.55, -0.6], 44, { range: 3.5 }),         // after the click: down the cone to the scale
  lampC: cam3([0, 1.78, 5.3], [0, 1.5, -0.6], 43, { range: 3.2 }),
  scaleA: cam3([0.05, 0.4, 3.4], [0, 1.35, 0], 44, { range: 2.2 }),          // low angle, close to the floor, looking up the post
  scaleB: cam3([0.2, 1.25, 4.0], [0, 1.05, 0], 46, { range: 2.2 }),        // craned up: the whole scale, its foot and the floor around it
  scaleC: cam3([0.2, 1.28, 3.8], [0, 1.05, 0], 45, { range: 2.2 }),
};

// ---------- 4. views ----------
VIEW('m_lamp', (t, V) => {          // the dark room, slow push; the lamp clicks on on "lit", the camera tilts down the cone to the scale
  const T = p11_T(), c = S3D.keys(t, [[V.t, P11_C.lampA], [T.click + 0.15, S3D.push(P11_C.lampA, 1, 0.05)], [T.lamp + 0.25, P11_C.lampB], [V.t1, P11_C.lampC]]);
  p11_room(t, c);
});
VIEW('m_scale', (t, V) => {         // low angle, crane up the scale; the beam settles on "one thing"; the ink ring ripples out on "scale"
  const T = p11_T(); let c = S3D.keys(t, [[V.t, P11_C.scaleA], [T.middle + 0.1, P11_C.scaleB], [V.t1, P11_C.scaleC]]);
  c = S3D.pulse(c, t, T.scale, 0.05);
  p11_room(t, c, { ring: true });
});

SHOT('p11', {
  plan(S) {
    const T = p11_T();
    sfx(T.click, 'light-switch', 0.45);                     // the lamp clicks on
    sfx(T.one + 0.02, 'metal-tap-pin', 0.12);               // the beam's small settle
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.ring, 'impact-whoosh-deep', 0.18);                // the ink ring ripples out from the foot
    sfx(T.ring, 'ink-drop', 0.18);  // replacement 10 Dec (owner OK)
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
