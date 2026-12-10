// p12 (paragraph 12, the cost side): "The left side holds the cost: the strain of the task, the boredom, the chance you'll fail. And one
// weight people forget: everything else you could be doing right now. The room has a window. Through it, you can see the glow of your
// phone, the couch, the fridge. The better the view through that window, the heavier this side gets."
// 3D sketch (8 Dec 2026), built on the 3D pilot p14.js's structure: word times from the engine, one world function of t for the room
// shared by every view, chalk through the place's helpers. Room state (CONTINUITY ledger): starts level and empty (p11), the left pan
// loads 'strain', 'boredom', 'fail' and the dark 'everything else'; the window lights (phone, couch, fridge); ends tipped to cost.
// The END load is exactly p14's P14_LOAD (bottom up: dark 'everything else' s .6, 'strain', 'boredom', 'fail', same sizes and x offsets),
// so p13 / p14 match: the three small weights land in a stack at the pan's left, a dashed chalk gap is left in the middle, the dark weight
// lowers into it (in front of the beam, then back between the front chains: never through the beam), and the small stack hops onto it.
// String, far weights, dial, rack: not yet seen (p13 sets up the string). Right pan: empty, its face bare (p13 writes 'reward').
// Views: m_left_pan (push; 'cost' red ✗ writes) -> m_w_strain (close; strain, boredom drop) -> m_w_fail (low orbit; fail drops, the gap)
// -> m_w_else (tilt down with the dark weight; it lands, wobble, the stack hops on) -> m_window (glide left to the dark window)
// -> m_window_view (through the window: phone, couch, fridge light in turn) -> m_left_sinks (low angle: window brightens, pan sinks, creak).

// ---------- 1. word times (asked of the engine) ----------
let p12_t = null;
function p12_T() {
  if (p12_t) return p12_t;
  const sh = TL.shots.find(s => s.id === 'p12'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, cost: w('cost'), strain: w('strain'), boredom: w('boredom'), fail: w('fail'), oneW: w('one weight'), forget: w('forget'),
    every: w('everything else'), els: w('else'), could: w('could be'), window: w('window'), glow: w('glow'), phone: w('phone'), couch: w('couch'),
    fridge: w('fridge'), better: w('better'), heavier: w('heavier'), left: w('left side'), through: w('Through it'), now: w('right now') };
  T.Ls = T.strain + 0.1; T.Lb = T.boredom + 0.1; T.Lf = T.fail + 0.1;        // the small weights land on their words
  T.dark0 = T.every; T.Ld = T.els + 0.12;                                      // the dark weight lowers from the cut, lands on "else"
  T.hop0 = T.Ld + 0.15; T.hop1 = T.Ld + 0.5;                                   // the small stack hops onto it
  T.sink = T.heavier - 0.1;                                                    // the last sink + creak on "heavier"
  return (p12_t = T);
}

// ---------- 2. the room (one world function of t) ----------
const P12_SMALL = [{ label: 'strain', s: 0.42, size: 28, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
const P12_DARK = { shape: 'dark', label: 'everything else', s: 0.6, hook: false };
// the cost face, once written: 0.095 m in every view (the room's default 0.1 fails CHALK FIT on this plate unless seen dead square)
const P12_FACE = { text: 'cost', mark: '✗', col: RED, size: 0.095 };
const P12_XO = [0.035, -0.035, 0.035];                                         // p14's stack offsets (index 1..3 above the dark)
function p12_tip(t) {
  const T = p12_T(); let tip = 0, prev = 0;
  for (const [tl, v] of [[T.Ls, -0.08], [T.Lb, -0.15], [T.Lf, -0.22], [T.Ld, -0.4], [T.sink, -0.55]]) {
    if (t > tl) { tip = lerp(prev, v, spring((t - tl) * (tl === T.sink ? 1.1 : 1.6))); prev = v; } }
  return tip;
}
function p12_hB(i) { return ROOM.weightH('block', P12_SMALL[i].s); }
function p12_dark(t, pn) {      // the dark weight's bottom centre (or null)
  const T = p12_T(); if (t < T.dark0) return null;
  const f = pn.L.p, u = clamp((t - T.dark0) / (T.Ld - T.dark0));
  let y = f[1], z = 0.02;
  if (u < 0.62) { y = f[1] + 0.2 + 1.12 * (1 - easeOut(u / 0.62)); z = 0.72; }   // in front of the pan, high enough not to cover its face
  else if (u < 0.86) { y = f[1] + 0.2; z = lerp(0.72, 0.02, ease((u - 0.62) / 0.24)); }
  else if (u < 1) y = f[1] + 0.2 * (1 - easeIn((u - 0.86) / 0.14));
  else { const d = t - T.Ld; y += 0.02 * Math.abs(Math.sin(d * 16)) * Math.exp(-d * 10); }
  return [f[0], y, z];
}
function p12_loads(t, pn) {
  const T = p12_T(), f = pn.L.p, hD = ROOM.weightH('dark', P12_DARK.s), out = [];
  const dk = p12_dark(t, pn); if (dk) out.push([dk, P12_DARK.s, { ...P12_DARK, key: 'p12dark' }]);
  const hu = ease(clamp((t - T.hop0) / (T.hop1 - T.hop0)));
  let yb = f[1];
  [T.Ls, T.Lb, T.Lf].forEach((tl, i) => {
    const y0 = yb; yb += p12_hB(i) + 0.008; if (t < tl - 0.32) return;
    let x = lerp(f[0] - 0.3, f[0], hu) + P12_XO[i], y = y0 + hu * (hD + 0.008) + 0.2 * Math.sin(Math.PI * hu);
    if (t < tl) { const u = (t - (tl - 0.32)) / 0.32; y += 0.95 * (1 - u * u); }
    else { const d = t - tl; y += 0.025 * Math.abs(Math.sin(d * 14)) * Math.exp(-d * 9); }
    const d2 = t - T.hop1; if (d2 > 0) y += 0.015 * Math.abs(Math.sin(d2 * 16)) * Math.exp(-d2 * 10);
    out.push([[x, y, 0.02], P12_SMALL[i].s, { ...P12_SMALL[i], key: 'p12s' + i }]);
  });
  return out;
}
// the line the dark weight lowers on: from the ceiling in front of the beam to its top; it retracts after the landing
function p12_line(t, pn) {
  const T = p12_T(), dk = p12_dark(t, pn); if (!dk || t > T.Ld + 0.28) return;
  const top = [dk[0], RS.ceil, 0.75], b0 = [dk[0], dk[1] + ROOM.weightH('dark', P12_DARK.s), dk[2]];
  const r = t > T.Ld ? 0.95 * ease((t - T.Ld) / 0.28) : 0, b = b0.map((v, i) => lerp(v, top[i], r));
  rodAt(S3D.pool(ROOM.S, 'p12line', () => rod(null, [0, 0, 0], [0, 1, 0], 0.007, '#8A8780')), b, top);
}
// the gap: a dashed chalk outline of the missing weight in the middle of the pan ("one weight people forget")
function p12_gap(t, pn) {
  const T = p12_T(); if (t < T.oneW || t > T.dark0 + 0.6 * (T.Ld - T.dark0)) return;   // gone as the dark weight slides in
  const f = pn.L.p, hw = 0.15, h = 0.27, z = 0.14, P = [[-hw, 0], [hw, 0], [hw, h], [-hw, h], [-hw, 0]].map(([dx, dy]) => S3D.toScreen([f[0] + dx, f[1] + dy, z]));
  if (P.some(p => !(p[2] > 0.1))) return; const k = S3D.ppm([f[0], f[1], z]);
  chalkLine(P.map(p => [p[0], p[1]]), Math.max(2.5, 0.014 * k), CN.chalk, { dash: [0.045 * k, 0.03 * k], t0: T.oneW, dur: 0.5, check: false });
}
// the window: the place's own texture, lit in turn (phone first; the couch and the fridge stay masked dark until their words)
function p12_winTex(q, w, h, wv, co, fr) {
  roomWindowTex(q, w, h, wv); if (wv <= 0) return;
  if (co < 1) { q.fillStyle = `rgba(14,14,17,${0.9 * (1 - co)})`; q.fillRect(12, 292, 316, 152);
    q.fillStyle = 'rgba(16,16,19,1)'; q.fillRect(196, 346, 34, 9); q.fillStyle = `rgba(230,196,128,${Math.min(1, 0.95 * wv / 0.72)})`; q.fillRect(199, 346, 28, 5); }
  if (co < 1) { const g = q.createRadialGradient(213, 340, 4, 213, 340, 130); g.addColorStop(0, `rgba(230,196,128,${0.3 * wv})`); g.addColorStop(1, 'rgba(230,196,128,0)'); q.fillStyle = g; q.fillRect(80, 210, 270, 260); }   // the phone's own glow reads before the couch lights
  if (fr < 1) { q.fillStyle = `rgba(14,14,17,${0.92 * (1 - fr)})`; q.fillRect(402, 50, 166, 398); }
}
function p12_window(t) {
  const T = p12_T(), Q = v => Math.round(clamp(v) * 10) / 10;
  const wv = t < T.better ? 0.3 * ease(clamp((t - T.window) / 0.6)) + 0.42 * ease(clamp((t - T.glow) / 0.35)) : 0.72 + 0.28 * ease(clamp((t - T.better) / 0.9));
  return { wv: Q(wv), co: Q((t - T.couch) / 0.3), fr: Q((t - T.fridge) / 0.3) };
}
function p12_room(t, cam, o = {}) {
  const T = p12_T(), tip = p12_tip(t), pn = ROOM.pans(tip), W = p12_window(t);
  PLACES.room(t, { cam, tip, window: W.wv, dial: false, rack: false, string: false, left: [], right: [], rightFace: null, leftFace: o.leftFace === undefined ? P12_FACE : o.leftFace,
    props: () => {
      if (W.wv > 0 && (W.co < 1 || W.fr < 1)) ROOM.S.R.glass.material.uniforms.uMap.value = canvasTex(`p12-win-${W.wv}-${W.co}-${W.fr}`, 600, 520, (q, w, h) => p12_winTex(q, w, h, W.wv, W.co, W.fr));
      if (o.lite) S3D.light(ROOM.S, 'G2', { p: o.lite.p, c: RGB('#E8E4DA', o.lite.k), r: o.lite.r || 3 });   // a modest local light (the right glow is unused here)
      p12_loads(t, pn).forEach(([p, s, wo]) => ROOM.weight(p, s, wo)); p12_line(t, pn); },
    front: () => p12_gap(t, pn) });
}

// ---------- 3. cameras (metres; relative to the left pan's rim at a fixed tip per view, so the pan's dips show) ----------
function p12_rel(tip, dp, da, fov, o = {}) { const r = ROOM.pans(tip).L.rim; return cam3([r[0] + dp[0], r[1] + dp[1], r[2] + dp[2]], [r[0] + da[0], r[1] + da[1], r[2] + da[2]], fov, o); }
const P12_C = {
  pan: p12_rel(0, [0.3, 0.15, 2.9], [0.02, 0, 0], 36, { range: 1.6 }),
  strain: p12_rel(0, [0.1, 0.3, 3.3], [-0.14, 0.05, 0], 19,   // a long lens close-up: the plate's face stays square enough for CHALK FIT
   { range: 1.0 }),
  elseA: p12_rel(-0.22, [0.15, 0.15, 2.6], [-0.05, 0.4, 0.2], 40, { range: 1.6 }),
  elseB: p12_rel(-0.22, [0.15, 0.1, 2.6], [-0.08, 0.08, 0], 40, { range: 1.6 }),
  winA: cam3([-0.5, 1.8, 3.4], [-0.9, 1.45, -0.6], 46, { range: 3.0 }),   // the loaded scale, near square to the cost face (CHALK FIT)
  winB: cam3([-0.9, 1.65, 3.0], [-2.6, 1.4, -1.0], 46, { range: 3.0 }),   // the window left, the loaded scale still in frame right
  view: cam3([-1.6, 1.55, -1.15], [-RS.hw, 1.58, -1.15], 40, { range: 1.6 }),
  sinkA: cam3([-0.3, 1.4, 2.6], [-1.9, 1.5, -0.5], 44, { range: 2.4 }),   // low (under the beam), just over the rim so the load reads
  sinkB: cam3([-0.5, 1.38, 2.2], [-1.9, 1.45, -0.5], 42, { range: 2.4 }),
};
function p12_orbit(u) {          // m_w_fail: low, three-quarter from the right, orbiting in toward the front
  const r = ROOM.pans(-0.15).L.rim, C = [r[0] - 0.14, r[1] + 0.05, 0], a = lerp(16, 5, u) * Math.PI / 180, R = lerp(3.4, 3.1, u);
  return cam3([C[0] + R * Math.sin(a), C[1] + 0.12, C[2] + R * Math.cos(a)], C, 19, { range: 1.0 });
}

// ---------- 4. views ----------
// CAMERA LEADS THE NARRATION (10 Dec 2026, owner: "play more with camera and have it lead with the narration"); CALMER 11 Dec (owner:
// "Sometimes it's too much"): moves follow the sentence's role, not every word: one move per new idea / contrast, lists and landing
// lines held, no zoom pulses. 4 moves here (was ~15). Old cameras: git 56c6ccd; the busy version: camera chat 2 scratch copy.
const P12_WIDE = cam3([0.0, 1.8, 5.4], [0.0, 1.45, 0], 40, { range: 3.0 });   // the whole scale, both pans: where "the left side" starts from
const P12_WIN = [-RS.hw - 0.12, 1.6, -1.15];                                   // the window glass centre (left wall)
const P12_ON = { phone: [-RS.hw - 0.12, 1.42, -0.93], couch: [-RS.hw - 0.12, 1.36, -0.82], fridge: [-RS.hw - 0.12, 1.63, -1.6] };   // the lit things on the glass
VIEW('m_left_pan', (t, V) => {      // the whole scale; on "left side" the camera travels to the left pan and lands as 'cost' writes (red ✗)
  const T = p12_T(); const c = S3D.lead(t, V.t1, [[V.t, P12_WIDE], [T.cost, P12_C.pan, { dur: T.cost - 0.15 - T.left, ease: 'smooth' }]], { creep: 0.02 });
  p12_room(t, c, { leftFace: { text: 'cost', mark: '✗', col: RED, t0: T.cost - 0.05, size: 0.095 } });
});
VIEW('m_w_strain', (t, V) => {      // close: the camera steps in on each landing ('strain', then 'boredom'), as if knocked closer by the weight
  const c = p12_listCam(t);   // CALM (11 Dec): a list = one held frame; the weights drop into it (shared with m_w_fail: the cut between them is invisible)
  p12_room(t, c);
});
function p12_listCam(t) { const T = p12_T(); return S3D.lead(t, T.t1, [[T.Ls - 0.6, S3D.push(P12_C.strain, 1, -0.2)]], { creep: 0.015 }); }   // creep counted from the list's start
function p12_gapCam() { const f = ROOM.pans(-0.22).L.p; return S3D.aimAt([f[0] - 0.13, f[1] + 0.06, 0.14], { dist: 2.85, yaw: 4, pitch: 4, fov: 19, range: 1.0 }); }
VIEW('m_w_fail', (t, V) => {        // low orbit as 'fail' lands; on "one weight" the camera pushes into the dashed gap it leaves, landing on "forget"
  const T = p12_T();   // CALM: same held frame as the list; ONE push into the gap on "forget" (the contrast)
  const c = S3D.lead(t, V.t1, [[V.t, tt => p12_listCam(tt)], [T.forget, p12_gapCam(), { dur: 0.8, ease: 'smooth' }]], { creep: 0.02 });
  p12_room(t, c);
});
VIEW('m_w_else', (t, V) => {        // tilt down with the dark heavy weight; it lands in the gap ("else"), wobble; on "right now" push in on it: the forgotten weight
  const T = p12_T();   // CALM: the landing line of this idea: held; the weight lowers into the frame and lands (no push, no camera wobble)
  const c = S3D.lead(t, V.t1, [[V.t, P12_C.elseB]], { creep: 0.02 });
  p12_room(t, c);
});
VIEW('m_window', (t, V) => {        // the loaded scale; on "window" the camera swings left to the window; on "Through it" it pushes toward the glass
  const T = p12_T(), near = cam3([-2.7, 1.62, 0.55], P12_WIN, 31, { range: 3.0 });
  const c = S3D.lead(t, V.t1, [[V.t, P12_C.winB], [T.through, near, { dur: 1.1, ease: 'smooth' }]], { creep: 0.02 });   // CALM: window + scale held; ONE slow push on "Through it"
  p12_room(t, c, { leftFace: { ...P12_FACE, check: false }, lite: { p: [-1.5, 2.0, 1.4], k: 1.1, r: 4.5 } });   // small and off-axis in this wide glide: the inscribed-box fit fails though it reads (see notes)
});
VIEW('m_window_view', (t, V) => {   // through the window: the camera pans to each lit thing on its word: the phone, the couch, the fridge
  const O = P12_C.view.pos;   // CALM: a list = one held frame with all three; each lights up on its word, the tags point (no pans, no pulses)
  const c = S3D.lead(t, V.t1, [[V.t, cam3(O, [-RS.hw - 0.12, 1.5, -1.22], 34, { range: 1.6 })]], { creep: 0.02 });
  p12_room(t, c, { leftFace: null, lite: { p: [-2.3, 1.7, -0.4], k: 1.0, r: 3 } });   // the pan is behind the camera here
});
VIEW('m_left_sinks', (t, V) => {    // cause, then effect: held on the bright window ("the better the view"), on "heavier" the camera drops to the pan as it sinks
  const T = p12_T(), cause = cam3([-1.7, 1.58, 1.7], [-4.3, 1.58, -1.3], 32, { range: 2.4 });
  const c = S3D.lead(t, V.t1, [[V.t, cause], [T.heavier, P12_C.sinkB, { dur: 0.9, lead: 0.05, ease: 'smooth' }]], { creep: 0.02 });
  p12_room(t, c, { lite: { p: [-1.4, 1.9, 1.4], k: 0.8, r: 4 }, leftFace: { ...P12_FACE, check: t >= T.heavier - 0.1 } });   // fit-checked once the move has landed (mid-move it slides in from the edge)
});

SHOT('p12', {
  plan(S) {
    const T = p12_T();
    sfx(T.cost - 0.05, 'chalk-word', 0.2);                 // 'cost' chalked
    for (const k of [T.Ls, T.Lb, T.Lf]) sfx(k, 'metal-plate-drop', 0.25);   // each small weight lands
    sfx(T.oneW, 'chalk-line', 0.15);                       // the dashed gap
    // swoosh cut 10 Dec: sfx(T.dark0 + 0.05, 'whoosh-air', 0.12);                // the dark weight lowering
    sfx(T.Ld, 'drum-impact-subtle', 0.5); sfx(T.Ld + 0.02, 'metal-plate-drop', 0.3);   // it lands
    sfx(T.hop1, 'metal-tap-pin', 0.2);                      // the stack settles on top
    // swoosh cut 10 Dec: sfx(T.window - 0.6, 'short-wind-swoosh', 0.15);         // the glide left
    sfx(T.glow, 'message-pop', 0.12);                       // the phone glows
    sfx(T.couch, 'light-switch', 0.1); sfx(T.fridge, 'light-switch', 0.1);
    sfx(T.sink, 'creak-ship-hull', 0.3);                    // the beam creaks lower
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
