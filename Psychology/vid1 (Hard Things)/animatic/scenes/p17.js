// p17 (paragraph 17, chapter end): "That matters, because a tank can only run down. A scale can be rebalanced."
// 3D, built on the pilot scenes/p14.js: word times from the engine, one world function of t for the room shared by both views, chalk
// through the room's back-wall hook (occluded) and surfText (fit-checked).
// The corner is p16's end state copied exactly (p16_tank / p16_battery): wallR's dashed tank outline + 'fuel tank' amber ?, the battery
// dot + red ✗ on the rack strip; p17 adds a chalk gauge inside the tank outline.
// Views: m_gauge (insert, front-on push on the gauge: the needle sinks toward E) -> m_rebalance (angled medium on the gauge: the needle
// hits E on "down", red ✗; WHIP PAN left to the scale: the beam wobbles up toward level on "scale ... rebalanced"; iris-out, chapter end).

// ---------- 1. word times (asked of the engine) ----------
let p17_t = null;
function p17_T() {
  if (p17_t) return p17_t;
  const sh = TL.shots.find(s => s.id === 'p17'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, tank: w('tank'), run: w('run'), down: w('down'), scale: w('scale'), reb: w('rebalanced') };
  T.hit = T.down + 0.12;                 // the needle slams onto E
  T.whip = T.hit + 0.45; T.whipD = 0.3;  // hold on E + its red ✗, then whip pan to the scale, landing on "scale"
  T.wob0 = T.scale - 0.06;               // the beam starts to lift on "scale"
  T.iris0 = sh.t1 - 0.45;                // chapter end
  return (p17_t = T);
}

// ---------- 2. the corner, as p16 leaves it (p16_tank / p16_battery copied at their end state: same size, same spot) ----------
// wallR (x 1.6..4.3, y 2.0..3.15 m): p16's dashed stadium (u 0.47..0.93, v 0.14..0.6) with its two empty hangers, 'fuel tank' amber ?
// under it; the rack strip below: the battery shrunk to a dot + red ✗. NEW in p17: a chalk gauge inside the tank outline, needle -> E.
const P17_G = { u: 0.7, v: 0.43, R: 0.2 };     // the gauge hub (wallR u, v) and its radius (m)
function p17_needle(t) {
  const T = p17_T(); let f;
  if (t < T.run) f = lerp(0.34, 0.2, ease(clamp((t - T.t0) / (T.run - T.t0)))) + 0.006 * Math.sin(t * 37);      // sinking, trembling
  else f = lerp(0.2, 0, easeIn(clamp((t - T.run) / (T.hit - T.run))));                                              // "run down": drops
  if (t >= T.hit) f = 0.035 * Math.abs(Math.sin(16 * (t - T.hit))) * Math.exp(-5 * (t - T.hit));                    // bounces on the stop
  return f;
}
function p17_corner(t, o = {}) {
  const T = p17_T(), S = ROOM.S, ck = o.check ?? true;
  surfText(S, 'wallR', 'later', 0.16, 0.22, 0.13, { wipe: [0, 0.01], check: false, name: 'p17 later' });        // p13's word, wiped
  surfText(S, 'wallL', 'certain', 0.8, 0.3, 0.2, { wipe: [0, 0.01], check: false, name: 'p17 certain' });       // p14's word, wiped
  const sf = S3D.surf(S, 'wallR'), a = sf ? faceA(sf) : 0;
  if (a > 0) {
    // p16's dashed tank outline + the empty hangers (no write-on: already there)
    const u0 = 0.47, u1 = 0.93, v0 = 0.14, v1 = 0.6, r = (v1 - v0) / 2 * 1.15 / 2.7, pts = [];
    for (let i = 0; i <= 12; i++) { const q = -Math.PI / 2 + Math.PI * i / 12; pts.push(sf.at(u1 - r + Math.cos(q) * r, (v0 + v1) / 2 + Math.sin(q) * (v1 - v0) / 2)); }
    for (let i = 0; i <= 12; i++) { const q = Math.PI / 2 + Math.PI * i / 12; pts.push(sf.at(u0 + r + Math.cos(q) * r, (v0 + v1) / 2 + Math.sin(q) * (v1 - v0) / 2)); }
    pts.push(pts[0]); const lw = sf.size(0.026);
    X.save(); X.globalAlpha = a;
    chalkLine(pts, lw, CN.chalk, { dash: [sf.size(0.07), sf.size(0.05)], check: false });
    for (const u of [u0 + 0.1, u1 - 0.1]) chalkLine([sf.at(u, v0), sf.at(u, 0.04)], lw * 0.8, CN.chalk, { dash: [sf.size(0.04), sf.size(0.04)], check: false });
    // the gauge: an arc, five ticks, the needle on its hub (wall metres round the hub; v runs down)
    const G = P17_G, P = (dx, dy) => sf.at(G.u + dx / 2.7, G.v - dy / 1.15);
    chalkLine(Array.from({ length: 25 }, (_, i) => { const q = i / 24 * Math.PI; return P(G.R * Math.cos(q), G.R * Math.sin(q)); }), lw, CN.chalkW, { check: false });
    for (let k = 0; k <= 4; k++) { const q = k / 4 * Math.PI; chalkLine([P(0.8 * G.R * Math.cos(q), 0.8 * G.R * Math.sin(q)), P(G.R * Math.cos(q), G.R * Math.sin(q))], lw * 0.9, CN.chalkW, { check: false }); }
    const q = Math.PI * (1 - p17_needle(t)), hub = P(0, 0);
    chalkLine([hub, P(0.9 * G.R * Math.cos(q), 0.9 * G.R * Math.sin(q))], lw * 1.3, CN.chalkW, { check: false });
    X.fillStyle = CN.chalkW; X.beginPath(); X.arc(hub[0], hub[1], sf.size(0.022), 0, 7); X.fill();
    X.restore();
    // E and F; on "down" a red ✗ beside E
    surfText(S, 'wallR', 'E', G.u - G.R / 2.7, G.v + 0.065 / 1.15, 0.075, { keepCase: true, col: CN.chalkW, name: 'p17 E', check: ck });
    surfText(S, 'wallR', 'F', G.u + G.R / 2.7, G.v + 0.065 / 1.15, 0.075, { keepCase: true, col: CN.chalkW, name: 'p17 F', check: ck });
    if (t >= T.hit) surfMark(S, 'wallR', '✗', G.u - (G.R + 0.1) / 2.7, G.v - 0.03 / 1.15, 0.14, RED, { t0: T.hit + 0.05, dur: 0.18, check: false });
    // p16's 'fuel tank' amber ? (same spot and size)
    surfText(S, 'wallR', 'fuel tank', 0.66, 0.77, 0.13, { col: CN.chalkW, name: 'p17 fuel tank', check: ck,
      after: (b, sf2) => chalkMark('?', b.x1 + sf2.size(0.1), (b.y0 + b.y1) / 2, sf2.size(0.17), AMBER, { check: false }) });
  }
  // p16's battery, shrunk to a dot, with its red ✗ (rack strip)
  const rs = S3D.surf(S, 'rack');
  if (rs && faceA(rs) > 0) { const [x, y] = rs.at(0.445, 0.5); X.fillStyle = CN.chalk; X.beginPath(); X.arc(x, y, Math.max(4, rs.size(0.03)), 0, Math.PI * 2); X.fill();
    const [mx, my] = rs.at(0.535, 0.5); chalkMark('✗', mx, my, rs.size(0.16), RED, { check: false }); }
}

// ---------- 3. the room (one world function of t) ----------
const P17_LOAD = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'strain', s: 0.42, size: 28, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
const P17_RIGHT = [{ shape: 'block', label: 'your side', s: 0.8, key: 'p15ys' }];   // = p16's P16_RIGHT (p15's weight, same size and key)
function p17_tip(t) {
  const T = p17_T(), d = t - T.wob0; if (d <= 0) return -0.96;   // p16 ends at -0.96
  let tip = lerp(-0.96, -0.4, easeOut(clamp(d / 1.5))) + 0.1 * Math.sin(8.5 * d) * Math.exp(-1.5 * d);   // lifts, wobbling, toward level
  const r = t - T.reb; if (r > 0) tip += 0.07 * Math.sin(10 * r) * Math.exp(-3 * r);                 // a second nudge on "rebalanced"
  return tip;
}
function p17_room(t, cam, o = {}) {
  const T = p17_T();
  PLACES.room(t, { cam, window: 1, dial: 0.3, rack: false, tip: p17_tip(t), left: P17_LOAD, right: P17_RIGHT,
    props: () => S3D.light(ROOM.S, 'G2', { p: [3.4, 2.35, -1.6], c: RGB('#E8E4DA', 0.75), r: 2.0 }),   // a modest pool on the corner chalk
    back: () => p17_corner(t, o),
    front: () => { if (t > T.iris0) { const c = S3D.toScreen([0, 1.35, 0]); S3D.iris(t, T.iris0, 0.42, [c[0], c[1]]); } } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P17_C = {
  gaugeA: cam3([3.46, 2.52, -0.8], [3.49, 2.55, -2.4], 40, { range: 1.0 }),             // front-on insert: the tank outline, its gauge, 'fuel tank ?'
  gaugeB: cam3([3.52, 2.53, -0.88], [3.49, 2.56, -2.4], 39, { range: 1.0 }),
  sideA: cam3([2.45, 2.1, -0.1], [3.4, 2.45, -2.4], 40, { range: 1.8 }),                // angled medium: the corner right, the dark room left
  sideB: cam3([2.6, 2.15, -0.35], [3.45, 2.45, -2.4], 38, { range: 1.8 }),
  scaleA: cam3([0.95, 1.62, 5.0], [0.8, 1.65, 0], 44, { range: 3.5 }),                   // the scale, medium; the whole corner chalk in frame up right
  scaleB: cam3([0.85, 1.6, 4.55], [0.75, 1.63, 0], 43, { range: 3.5 }),
};

// ---------- 5. views ----------
VIEW('m_gauge', (t, V) => {         // insert on the chalk gauge, front-on, slow push: the needle sinks toward E
  p17_room(t, S3D.keys(t, [[V.t, P17_C.gaugeA], [V.t1, P17_C.gaugeB]]));
});
VIEW('m_rebalance', (t, V) => {     // the needle hits E on "down" (red ✗); whip pan to the scale; the beam wobbles toward level; iris-out
  const T = p17_T(), aEnd = S3D.keys(T.whip, [[V.t, P17_C.sideA], [T.whip, P17_C.sideB]]);
  let c;
  if (t < T.whip) c = S3D.keys(t, [[V.t, P17_C.sideA], [T.whip, P17_C.sideB]]);
  else if (t < T.whip + T.whipD) c = S3D.whip(aEnd, P17_C.scaleA, t, T.whip, T.whipD);
  else c = S3D.keys(t, [[T.whip + T.whipD, P17_C.scaleA], [V.t1, P17_C.scaleB]]);
  if (t > T.hit) c = S3D.pulse(c, t, T.hit, 0.04);
  p17_room(t, c, { check: false });   // angled / whipping / wide: the wall words are fit-checked front-on in m_gauge (as p16 does off its front-on views)
});

SHOT('p17', {
  plan(S) {
    const T = p17_T();
    sfx(T.hit, 'metal-tap-pin', 0.28);                  // the needle hits the stop
    sfx(T.hit + 0.05, 'chalk-line', 0.22);             // the red ✗ at E
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.whip - 0.02, 'quick-swoosh-accent', 0.35);    // the whip pan
    sfx(T.wob0 + 0.02, 'metal-tap-pin', 0.16);          // the beam lifts
    sfx(T.reb + 0.02, 'metal-tap-pin', 0.12);           // the second nudge
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
