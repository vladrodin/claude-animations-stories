// p34 (Hard Things, stage 6 sketch, 3D): "Researchers think it works by turning a choice into a cue. ... and with staying on track."
// 450.03-468.89 s. room (h3_bell) -> home kitchen (h3_eight) -> home desk insert (h3_lid) -> lab (h3_lines, h3_finish, h3_drawers, h3_path).
// Structure copied from the 3D pilot scenes/p14.js / p23.js / p26.js (word times from the engine, one world function per place, the
// action on its word). Room state = p30's end (cost down, cup + earbud + two pebbles on the reward pan, pegs one and two used).

let p34_t = null;
function p34_T() {
  if (p34_t) return p34_t;
  const sh = TL.shots.find(s => s.id === 'p34'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, researchers: w('Researchers'), turning: w('turning'), choice: w('choice'), cue: w('cue'),
    when: w('When the'), arrives: w('arrives'), much: w('much less'), weigh: w('weigh'), action: w('The action'), already: w('already'),
    attached: w('attached'), people: w('People'), plans: w('plans'), reached: w('reached'), goals: w('goals'), than: w('than others'),
    same: w('same goal'), noPlan: w('no plan'), that: w('That held'), across: w('across'), many: w('many'), studies: w('studies'),
    helped: w('helped'), getting: w('getting started'), staying: w('staying'), track: w('track') };
  T.ifw = T.arrives - 0.2;                          // the "if" (quoted in the script): the clock's minute hand hits twelve
  T.morph = T.turning - 0.04;                       // h3_bell: the 'now?' weight becomes a bell on "turning"
  T.ring = T.choice + 0.02;                         // it rings on "choice"
  T.lift = T.cue - 0.42; T.land = T.cue + 0.08;   // off peg three, onto the reward pan on "cue"
  T.set = T.arrives + 0.32; T.walk0 = T.set + 0.16;          // h3_eight: plate down in the sink, then he goes
  T.grip = T.action - 0.08; T.lid1 = T.attached + 0.1;        // h3_lid: the lid lifts from "action" to "attached"
  T.steps = T.getting - 0.06;                                 // h3_path: the first chalk footprint
  return (p34_t = T);
}

// ---------- 1. the room: close on peg three; 'now?' turns into a bell, rings, drops onto the reward pan ----------
const P34_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];   // = p30's
function p34_sm(u) { return u * u * (3 - 2 * u); }
function p34_tip(t) {                              // p30 left it at about -0.6; the bell's landing lifts it a hair with a small bounce
  const T = p34_T(); let v = -0.6; if (t >= T.land) { const u = t - T.land; v += 0.05 * (1 - Math.exp(-u * 5)) + 0.025 * Math.exp(-u * 3.5) * Math.sin(u * 16); }
  return v;
}
function p34_bellPos(t) {                          // hangs on peg three (index 2); swings on the ring; an arc onto the reward pan's load floor
  const T = p34_T(), s = 0.42, h = ROOM.weightH('bell', s), a = [RS.pegX(2), RS.pegY - 0.08 - h, RS.zb + 0.2], p = ROOM.pans(p34_tip(t)).R.p, b = [p[0] + 0.0, p[1], p[2] - 0.14];
  if (t < T.lift) { const r = t - T.ring, sw = r > 0 ? 0.05 * Math.exp(-r * 3) * Math.sin(r * 17) : 0; return { pos: [a[0] + sw, a[1], a[2]], hang: true }; }
  if (t >= T.land) { const u = t - T.land; return { pos: [b[0] + 0.02 * Math.exp(-u * 4) * Math.sin(u * 20), b[1], b[2]], hang: false }; }
  const u = p34_sm(clamp((t - T.lift) / (T.land - T.lift)));
  return { pos: [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 0.45 * Math.sin(Math.PI * u), lerp(a[2], b[2], u)], hang: false };
}
function p34_roomProps(t) {
  const T = p34_T(), S = ROOM.S, p = ROOM.pans(p34_tip(t)).R.p;
  S3D.light(S, 'L2', { p: [3.2, 2.3, RS.zb + 1.0], c: [1.15, 1.13, 1.1], r: 3.0 });   // the rack's own modest light (as p23 / p26)
  // p30's reward load, same spots
  ROOM.weight([p[0] - 0.16, p[1], p[2] - 0.06], 0.48, { shape: 'cup', hook: false, key: 'p34 cup', glow: 0.3, mark: '✓', markCol: GREEN });
  ROOM.weight([p[0] + 0.2, p[1], p[2] - 0.08], 0.4, { shape: 'earbud', hook: false, key: 'p34 earbud', glow: 0.3 });
  const w1 = ROOM.weight([p[0] + 0.02, p[1], p[2] + 0.17], 0.3, { shape: 'pebble', hook: false, key: 'p34 pebble1', mark: '✓', markCol: GREEN, glow: 0.35 });
  ROOM.weight([p[0] + 0.03, w1.top[1], p[2] + 0.17], 0.3, { shape: 'pebble', hook: false, key: 'p34 pebble2', mark: '✓', markCol: GREEN, glow: 0.35 });
  // peg three: the 'now?' weight squashes away on "turning" as the bell springs up in its place
  const B = p34_bellPos(t), top = [RS.pegX(2), RS.pegY - 0.015, RS.zb + 0.2];
  if (t < T.morph + 0.18) { const k = t < T.morph ? 1 : 1 - easeIn(clamp((t - T.morph) / 0.18)), s = 0.48, h = ROOM.weightH('block', s);
    ROOM.weight([top[0], RS.pegY - 0.08 - h * k, top[2]], s * Math.max(0.02, k), { shape: 'block', label: 'now?', size: 30, mark: '?', markCol: AMBER, hook: false, shadow: false, key: 'p34 now' }); }
  if (t >= T.morph) { const k = spring(t - T.morph), sq = t >= T.land ? 1 + 0.08 * Math.exp(-(t - T.land) * 5) * Math.sin((t - T.land) * 22) : 1;
    ROOM.weight(B.pos, 0.42 * Math.max(0.02, k) * sq, { shape: 'bell', hook: true, shadow: !B.hang, key: 'p34 bell', glow: t >= T.land ? 0.35 * clamp((t - T.land) / 0.3) : 0,
      mark: t >= T.land + 0.25 ? '✓' : undefined, markCol: GREEN }); }
  if (t < T.lift) rodAt(S3D.pool(S, 'p34 pegline', () => rod(null, [0, 0, 0], [0, 1, 0], 0.004, '#B8B4AC')), top, [B.pos[0], RS.pegY - 0.08, top[2]]);
}
function p34_room(t, cam) {
  const T = p34_T();
  PLACES.room(t, { cam, window: 1, dial: false, tip: p34_tip(t), left: P34_LEFT, right: [], rightGlow: t >= T.land ? 0.3 + 0.15 * Math.exp(-(t - T.land) * 3) : 0.3,
    rack: { used: t >= T.lift ? 3 : 2, hang: ['cup', 'earbud', null, null, null] }, props: () => p34_roomProps(t) });
}

// ---------- 2. home kitchen: the clock hits eight; plate into the sink; he goes, no pause ----------
function p34_plate(x, y, k) {                      // a dinner plate held level (seen almost edge-on), in design px (a hand is ~44): ~66 wide;
  X.save(); X.fillStyle = '#D9D5CC'; X.strokeStyle = '#8E8A82'; X.lineWidth = Math.max(1, 2.6 * k);   //   k = U / 44 (as p26_heldBottle)
  X.beginPath(); X.ellipse(x - 12 * k, y - 2 * k, 33 * k, 12 * k, 0, 0, Math.PI * 2); X.fill(); X.stroke();
  X.strokeStyle = '#B5B1A8'; X.lineWidth = Math.max(0.8, 1.8 * k); X.beginPath(); X.ellipse(x - 12 * k, y - 3 * k, 20 * k, 7 * k, 0, 0, Math.PI * 2); X.stroke(); X.restore();
}
function p34_heroK(t) {                            // he walks off toward the camera's right (a diagonal, so the front-on walk reads as going)
  const T = p34_T(), a = HOME.at.sink.p, walking = t >= T.walk0, d = walking ? t - T.walk0 : 0, x = a[0] + 2.4 * d, z = a[2] + 1.0 * Math.max(0, x + 5.4);   // along the back past the island's end, then toward the camera: legs show
  const pose = walking ? 'walk' : [[T.t0, 'hold'], [T.arrives, 'reachDown'], [T.set + 0.1, 'stand']];
  const prop = t < T.set ? { R: { kind: 'custom', draw: (x, y, U) => p34_plate(x, y - 40 * (U / 44) * (1 - clamp((t - T.arrives) / 0.3)), 1.9 * U / 44) } } : undefined;
  S3D.person('hero', HERO, [x, 0, z], { pose, blend: 0.3, walk: 2.2, prop, lookY: t < T.set + 0.1 ? 0.7 : 0.1, lid: t < T.set + 0.1 ? 0.65 : 0.5, look: walking ? 0.4 : 0, brow: 'flat' });
}
function p34_kitchen(t, cam) {                     // = p33's end: kitchen light 0.55, tap off, no dishes; the fridge plan stays (p33's own chalk)
  const T = p34_T(), c = t < T.ifw ? 20 - 0.014 * clamp((T.ifw - t) / 0.45) : 20 + (t - T.ifw) / 3600;
  PLACES.home(t, { area: 'kitchen', cam, light: 0.55, clock: c, dishes: t >= T.set ? 1 : 0, tap: 'off', behind: () => p34_heroK(t),
    front: () => p34_fridgePlan() });
}
function p34_fridgePlan() {                        // p33's fridge chalk carried as it ended (all written; the door sits at the frame's right edge:
  if (typeof p33_T !== 'function') return;          //   carried words, not fit-checked, as p33_door does for words a view doesn't frame whole)
  const off = { check: false }; if (typeof p33_head === 'function') p33_head(off);
  for (const L of p33_T().L) HOME.text('fridge', L.text, L.u ?? 0.5, L.v, L.m ?? P33_M, { ...L, name: 'p34 ' + L.name, t0: 0, dur: 0.4, check: false });
}

// ---------- 3. home desk insert: his hand already lifting the laptop lid ----------
function p34_lidU(t) { const T = p34_T(); return p34_sm(clamp((t - T.grip - 0.08) / (T.lid1 - T.grip - 0.08))); }
function p34_desk(t, cam) {
  const T = p34_T(), u = p34_lidU(t);
  PLACES.home(t, { area: 'desk', cam, lamp: 0.6, lid: u, screen: 0.8 * clamp((u - 0.5) / 0.5), cup: 'desk', bottle: 'desk', drafts: 2, gymBag: true,
    props: () => { if (typeof P26_BOTD !== 'undefined') { const R = HOME.S.R;   // p26's bottle spot beside the laptop
      R.bottle.position.x = P26_BOTD[0]; R.bottle.position.z = P26_BOTD[2]; R.botSh.position.x = P26_BOTD[0]; R.botSh.position.z = P26_BOTD[2]; if (typeof p26_wrap === 'function') p26_wrap(t, true); } },
    front: () => p34_lidHand(t) });
}
function p34_lidHand(t) {                          // slides in from his side (screen-right), takes the lid's free edge, lifts it with it
  const T = p34_T(), R = HOME.S.R; R.lid.updateMatrixWorld(true);
  const e = R.lid.localToWorld(new THREE.Vector3(0.004, 0.235, 0.09)), g = S3D.toScreen([e.x, e.y, e.z]);
  // 12th chat DRAW: the back of his right hand flat on the lid's screen face, four fingers reaching over its top edge (the fingertips
  // just past the edge), thumb low on the face; a real arm behind it: a short forearm to a bent elbow low at the right, the upper arm
  // running off the bottom-right corner (castArm, cast.js's own sleeve), never one long straight sleeve
  const U = 0.06 * S3D.ppm([e.x, e.y, e.z]);
  const inU = easeOut(clamp((t - V_T0(T) - 0.05) / 0.45)), off = (1 - inU) * 5.5 * U;          // slides in from the bottom-right
  const cx = 2050, cy = 1250, d0 = Math.hypot(g[0] - cx, g[1] - cy), f = [(g[0] - cx) / d0, (g[1] - cy) / d0], n = [-f[1], f[0]];   // f: corner to the lid edge
  const W = [g[0] - f[0] * 1.45 * U + 0.72 * off, g[1] - f[1] * 1.45 * U + 0.69 * off];           // the wrist: fingertips ~0.3 U over the edge
  const El = [W[0] - f[0] * 3.1 * U + n[0] * 0.55 * U * Math.sign(n[1] || 1), W[1] - f[1] * 3.1 * U + Math.abs(n[1]) * 0.55 * U];   // the elbow, bent a little downward
  const Sh = [El[0] + 4.5 * U, El[1] + 5.5 * U];                                                    // the shoulder, off frame bottom-right
  const ang = Math.atan2(W[1] - El[1], W[0] - El[0]), LW = Math.max(1.6, U * 0.07);
  // the fingertips end at the lid's top edge (clipped to its line): they read as curled over it, behind the lid
  const A = S3D.toScreen(p34_lidPt(R, -0.17)), B = S3D.toScreen(p34_lidPt(R, 0.17)), ex = B[0] - A[0], ey = B[1] - A[1];
  let m = [-ey, ex]; if ((W[0] - A[0]) * m[0] + (W[1] - A[1]) * m[1] < 0) m = [ey, -ex]; const ml = Math.hypot(m[0], m[1]) || 1; m = [m[0] / ml * 6000, m[1] / ml * 6000];
  X.save(); if (p34_lidU(t) > 0.15) { X.beginPath(); X.moveTo(A[0] - ex * 20, A[1] - ey * 20); X.lineTo(B[0] + ex * 20, B[1] + ey * 20); X.lineTo(B[0] + ex * 20 + m[0], B[1] + ey * 20 + m[1]); X.lineTo(A[0] - ex * 20 + m[0], A[1] - ey * 20 + m[1]); X.closePath(); X.clip(); }   // the closed lid: the hand rests over its front edge, no cut
  castArm([Sh, El, [W[0] - Math.cos(ang) * 0.12 * U, W[1] - Math.sin(ang) * 0.12 * U]], CN.top, 7, LW * 1.1, 1.12 * U, 0.86 * U);
  HAND({ x: W[0], y: W[1], ang: ang - 0.08, size: U, thumb: -1, shape: 'rest', t });
  X.restore();
}
function p34_lidPt(R, z) { const v = R.lid.localToWorld(new THREE.Vector3(0.004, 0.235, z)); return [v.x, v.y, v.z]; }
function V_T0(T) { return T.action - 0.56; }       // h3_lid's start (the cut on "The action")

// ---------- 4. the lab, far end: two chalked lanes across the floor, the finish line, the start line, footprints ----------
const P34_LA = -6.0, P34_LB = -7.3, P34_FIN = 1.2, P34_START = -2.4;   // lane z (A = card-carriers, front), finish / start line x
// positions are a function of film time (from "People"): everyone is on the lane from the first frame (nobody pops in or is cut at a
// frame edge); card-carriers cross the finish line at about 461.1, 462.2, 463.3; the no-plan line is slower and never reaches it
const P34_A = { x0: -0.68, gap: 0.82, v: 0.75, n: 4 }, P34_B = { x0: -1.4, gap: 0.95, v: 0.45, n: 3 };
const P34_HAIR = ['crop', 'bun', 'side', 'cap', 'crop'], P34_TOP = ['#3A3B41', '#34353B', '#404147', '#36373D', '#3D3E44'];
function p34_strip(key, a, b, w = 0.05, col = '#BDB9B1') {        // a chalk line on the floor: a thin flat strip between [x, z] points
  const m = S3D.pool(LAB.S, key, () => S3D.box(1, 0.003, 1, col, [0, 0, 0], { noInk: true, noCheck: true }));
  const dx = b[0] - a[0], dz = b[1] - a[1]; m.position.set((a[0] + b[0]) / 2, 0.003, (a[1] + b[1]) / 2); m.scale.set(Math.hypot(dx, dz), 1, w); m.rotation.y = -Math.atan2(dz, dx); return m;
}
function p34_lanes() {                             // two long paths (two edge lines each, drawn in short hand-chalked lengths), the finish line
  for (const [k, z] of [['A', P34_LA], ['B', P34_LB]]) for (const s of [-1, 1]) for (let i = 0; i < 7; i++) {
    const x0 = -3.3 + i * 0.95;                    // straight, overlapping lengths: one continuous chalk edge (no floor-grid steps)
    p34_strip(`p34 lane${k}${s}${i}`, [x0 - 0.02, z + s * 0.36], [Math.min(3.3, x0 + 0.99), z + s * 0.36]); }
  for (let i = 0; i < 3; i++) p34_strip('p34 fin' + i, [P34_FIN + 0.01 * i, -5.35 - i * 0.9], [P34_FIN - 0.01 * i, -6.27 - i * 0.9], 0.07);
}
function p34_people(t) {                           // card-carriers (front lane) faster and closer together; the no-plan line behind
  const t0 = p34_T().people - 0.08;
  for (const [L, z, cards] of [[P34_A, P34_LA, true], [P34_B, P34_LB, false]]) for (let i = 0; i < L.n; i++) {
    // card-carriers stop just past the finish line, one behind the other (they reached it), so nobody walks out at the frame edge
    const raw = L.x0 - i * L.gap + L.v * (t - t0), stop = cards ? 2.35 - 0.48 * i : 9, x = Math.min(raw, stop); if (x < -3.25 || x > 3.15) continue;
    S3D.person(`p34 ${cards ? 'a' : 'b'}${i}`, OTHER, [x, 0, z], { pose: raw < stop ? 'walk' : [[0, 'walk'], [t0 + (stop - L.x0 + i * L.gap) / L.v, 'stand']], blend: 0.3, walk: cards ? 1.9 : 1.5, hair: P34_HAIR[(i + (cards ? 0 : 2)) % 5], top: P34_TOP[(i + (cards ? 1 : 3)) % 5],
      s: 0.96 + 0.05 * rnd(i + (cards ? 3 : 9)), prop: cards ? { R: { kind: 'custom', draw: (px, py, U) => p34_card(px, py, U) } } : undefined, lookY: cards ? 0 : 0.5, lid: cards ? 0.5 : 0.7 });
  }
}
function p34_card(x, y, U) {                       // a postcard-size pale card (~3.3 U = 15 cm wide) with two chalk lines, gripped at its lower edge
  const w = 3.3 * U, h = 2.2 * U, lw = Math.max(1, 0.22 * U);
  X.save(); X.translate(x, y - 0.25 * U); X.rotate(-0.12); X.fillStyle = '#D6D2C9'; X.strokeStyle = '#8E8A82'; X.lineWidth = lw;
  X.fillRect(-w / 2, -h, w, h); X.strokeRect(-w / 2, -h, w, h);
  X.strokeStyle = '#6E6B65'; X.lineWidth = lw * 0.8; X.beginPath(); X.moveTo(-0.36 * w, -0.72 * h); X.lineTo(0.3 * w, -0.72 * h); X.moveTo(-0.36 * w, -0.45 * h); X.lineTo(0.16 * w, -0.45 * h); X.stroke(); X.restore();
}
function p34_finCheck(t) {                         // the green check chalks onto the finish line's near end on "than others"
  const T = p34_T(); if (t < T.than) return; const q = S3D.toScreen([P34_FIN + 0.28, 0, -5.3]);
  chalkMark('✓', q[0], q[1] - 30, 64, GREEN, { t0: T.than, dur: 0.3, name: 'p34 fin check' });
}
function p34_prints(t) {                           // the start line (3D floor strip); the prints themselves are chalk (p34_printsChalk)
  p34_strip('p34 start', [P34_START, P34_LA - 0.5], [P34_START, P34_LA + 0.5], 0.08);
}
function p34_soleW(s) {                            // a shoe sole's half-width (m) along its length s 0 heel .. 1 toe: round heel, narrow waist, wide ball
  const sm = (a, b, u) => { const v = clamp((u - a) / (b - a)); return v * v * (3 - 2 * v); };
  const heel = 0.033 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, 0.14 - s) / 0.14, 2)));
  const toe = Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, s - 0.8) / 0.2, 2)));
  return (s < 0.5 ? lerp(heel, 0.024, sm(0.22, 0.42, s)) : lerp(0.024, 0.045, sm(0.48, 0.68, s))) * (s > 0.8 ? toe : 1);
}
function p34_print(x, z, side, k) {                // one chalk shoe print flat on the floor (world x, z; side -1 left, 1 right), k 0..1 pop-in
  const L = 0.27 * k, ang = -side * 0.09, ca = Math.cos(ang), sa = Math.sin(ang);
  const P = (s, b) => { const a = (s - 0.5) * L, bb = b * k + side * 0.009 * k * Math.sin(Math.PI * s);   // the arch bows to the inside
    return S3D.toScreen([x + ca * a - sa * bb, 0.004, z + sa * a + ca * bb]); };
  const N = 22, out = [];
  for (let i = 0; i <= N; i++) { const s = i / N; out.push(P(s, -p34_soleW(s))); }
  for (let i = N; i >= 0; i--) { const s = i / N; out.push(P(s, p34_soleW(s))); }
  X.save(); X.fillStyle = 'rgba(205,201,193,0.82)'; X.strokeStyle = 'rgba(225,221,213,0.9)'; X.lineWidth = 1.6; X.lineJoin = 'round';
  X.beginPath(); out.forEach((q, i) => i ? X.lineTo(q[0], q[1]) : X.moveTo(q[0], q[1])); X.closePath(); X.fill(); X.stroke();
  X.strokeStyle = 'rgba(40,41,46,0.75)'; X.lineWidth = 2;                       // the heel's edge, a gap across the waist: a shoe, not a foot
  const h0 = P(0.3, -0.03), h1 = P(0.3, 0.03); X.beginPath(); X.moveTo(h0[0], h0[1]); X.lineTo(h1[0], h1[1]); X.stroke();
  for (const s of [0.62, 0.72, 0.84]) { const a0 = P(s, -0.03), a1 = P(s, 0.03); X.lineWidth = 1.2; X.beginPath(); X.moveTo(a0[0], a0[1]); X.lineTo(a1[0], a1[1]); X.stroke(); }   // tread
  X.restore();
}
function p34_printsChalk(t) {                      // prints out of the start line along lane A, left right left, one every 0.2 s
  const T = p34_T(), n = Math.floor((t - T.steps) / 0.2) + 1;
  for (let i = 0; i < Math.min(n, 14); i++) { const side = i % 2 ? 1 : -1;
    p34_print(P34_START + 0.2 + i * 0.34, P34_LA + side * 0.1, side, Math.max(0.02, Math.min(1, spring(t - T.steps - i * 0.2)))); }
}
function p34_lab(t, cam, o = {}) {
  PLACES.lab(t, { area: o.area || 'doors', cam, rows: o.rows ?? 2,
    props: () => { if (o.lanes) { p34_lanes(); S3D.light(LAB.S, 'G2', { p: [-0.2, 2.6, -5.4], c: [0.62, 0.66, 0.72], r: 3.6 }); }   // the far floor's own modest pool
      if (o.prints) p34_prints(t); },
    cast: () => { if (o.people) p34_people(t); },
    back: () => { if (o.checks) p34_checks(t); },
    front: () => { if (o.prints) p34_printsChalk(t); if (o.fin) p34_finCheck(t); } });
}
function p34_checks(t) {                           // the same green check on every drawer front, in a wave left to right from "across"
  const T = p34_T();
  for (let c = 0; c < 8; c++) for (let r = 0; r < 5; r++) {
    const t0 = T.across + c * 0.14 + r * 0.035; if (t < t0) continue;
    const sf = LAB.surf.drawer(c, r); if (!sf) continue; const sx = sf.at(0.5, 0.42)[0];
    surfMark(LAB.S, `drawer${c}_${r}`, '✓', 0.5, 0.42, 0.12, GREEN, { t0, dur: 0.16, check: sx > 230 && sx < 1690 });
  }
}

// ---------- 5. cameras (metres; never looking down more than 35 deg) ----------
const P34_C = {
  pegA: cam3([3.2, RS.pegY + 0.12, RS.zb + 1.45], [3.2, RS.pegY - 0.05, RS.zb], 42, { range: 1.0 }),   // close on peg three: 'now?' hanging, its tally above
  med:  (() => { const p = ROOM.pans(-0.55).R.p, m = [lerp(p[0], RS.pegX(2), 0.3), lerp(p[1], RS.pegY, 0.35), lerp(p[2], RS.zb, 0.2)];   // closer medium:
    return cam3([m[0] + 0.35, m[1] + 0.4, p[2] + 1.15], m, 44, { range: 1.3 }); })(),          // the reward pan's load (big) and peg three in one frame
  clock: cam3([-5.0, 1.85, -0.55], [-4.95, 2.02, -3.0], 30, { range: 1.0 }),                   // the kitchen clock
  sinkM: cam3([-6.05, 1.55, 1.5], [-6.05, 1.3, -2.4], 40, { range: 2.2 }),                     // medium: the sink, the island, the clock
  sinkF: cam3([-5.2, 1.55, 1.5], [-5.15, 1.3, -2.4], 40, { range: 2.2 }),                      // following him right toward the doorway
  lidA: cam3([5.84, 1.12, -0.74], [5.79, 0.9, -1.55], 38, { range: 0.6, dof: 2 }),             // side insert: the laptop, the lid's edge
  lidB: cam3([5.82, 1.1, -0.84], [5.78, 0.92, -1.55], 36, { range: 0.6, dof: 2 }),             //   (12th chat: aimed higher, the open lid's top edge and his hand sit inside the frame)
  // the lanes seen on a diagonal from their right (finish) end: the walkers come toward us at three-quarters, so the front-on walk reads
  linesA: cam3([3.0, 2.05, -2.7], [-1.0, 0.6, -6.9], 46, { range: 3.5, haze: 0.1 }),           // wide: both lanes across the far floor (high enough
  linesB: cam3([2.9, 2.0, -2.95], [-0.7, 0.6, -6.9], 46, { range: 3.5, haze: 0.1 }),            //   that the back line shows over the front one)
  finA: cam3([2.95, 1.4, -2.6], [0.6, 0.62, -6.4], 42, { range: 2.0 }),                        // medium on the finish line, whole people, the check
  drawA: cam3([1.0, 1.3, 6.0], [-2.95, 1.15, 6.0], 40, { range: 3.0, haze: 0.08 }),            // = p08's drawer glide
  drawB: cam3([1.0, 1.3, 4.6], [-2.95, 1.15, 4.6], 40, { range: 3.0, haze: 0.08 }),
};
function p34_pathCam(fx) { return cam3([fx - 0.35, 1.2, -3.75], [fx + 0.45, 0.25, -6.0], 40, { range: 1.4 }); }

// ---------- 6. the views ----------
VIEW('h3_bell', (t, V) => {          // close on peg three: 'now?' becomes a bell on "turning", rings on "choice", drops onto the reward pan on "cue"
  const T = p34_T(), A = P34_C.pegA;
  let c = S3D.keys(t, [[V.t, A], [T.morph, S3D.push(A, 1, 0.05)], [T.lift, S3D.push(A, 1, 0.07)], [T.land + 0.05, P34_C.med, 'out'], [V.t1, S3D.push(P34_C.med, 1, 0.03)]]);
  c = S3D.pulse(c, t, T.ring, 0.03);
  p34_room(t, c);
});
VIEW('h3_eight', (t, V) => {         // the kitchen clock hits eight on "if"; pull out: he sets the dinner plate in the sink and goes right
  const T = p34_T();
  let c = S3D.keys(t, [[V.t, P34_C.clock], [T.ifw + 0.1, S3D.push(P34_C.clock, 1, 0.04)], [T.arrives - 0.02, P34_C.sinkM, 'out'], [T.walk0, S3D.push(P34_C.sinkM, 1, 0.02)],
    [V.t1, S3D.mix(P34_C.sinkM, P34_C.sinkF, 0.6)]]);   // the camera follows only a little: he crosses the frame
  c = S3D.pulse(c, t, T.ifw, 0.04);
  p34_kitchen(t, c);
});
VIEW('h3_lid', (t, V) => {           // insert: his hand comes in and is already lifting the laptop lid; the screen comes up
  const T = p34_T();
  const c = S3D.keys(t, [[V.t, P34_C.lidA], [V.t1, S3D.push(P34_C.lidB, 1, 0.04)]]);
  p34_desk(t, c);
});
VIEW('h3_lines', (t, V) => {         // wide: two lines walk the long chalked lanes; the front line carries small chalk cards
  const c = S3D.keys(t, [[V.t, P34_C.linesA], [V.t1, P34_C.linesB]]);
  p34_lab(t, c, { lanes: true, people: true });
});
VIEW('h3_finish', (t, V) => {        // medium on the finish line: card-carriers cross one after another; a green check on "than others"
  const T = p34_T();
  let c = S3D.keys(t, [[V.t, P34_C.finA], [V.t1, S3D.push(P34_C.finA, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.noPlan, 0.025);
  p34_lab(t, c, { lanes: true, people: true, fin: true });
});
VIEW('h3_drawers', (t, V) => {       // the drawer wall again (p08's glide); the same green check chalks onto every drawer
  const T = p34_T(); let c = S3D.keys(t, [[V.t, P34_C.drawA, 'out'], [V.t1, P34_C.drawB]]);
  c = S3D.pulse(c, t, T.many, 0.04);
  p34_lab(t, c, { area: 'drawers', rows: 3, checks: true });
});
VIEW('h3_path', (t, V) => {          // follow: chalk footprints step out of the start line and keep going along the lane
  const T = p34_T(), lead = P34_START + 0.22 + Math.max(0, (t - T.steps) / 0.2) * 0.34;
  const fx = lerp(P34_START + 0.3, Math.min(lead, 2.0), clamp((t - T.steps) / 0.6)) - 0.25;
  let c = p34_pathCam(fx);
  c = S3D.pulse(c, t, T.staying, 0.025);
  p34_lab(t, c, { lanes: true, prints: true });
});

SHOT('p34', {
  plan(S) {
    const T = p34_T();
    sfx(T.morph, 'pop-explainer', 0.28);            // h3_bell: 'now?' pops into a bell
    sfx(T.ring, 'service-bell', 0.22);              // it rings
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.lift, 'short-wind-swoosh', 0.14);         // off the peg
    sfx(T.lift, 'hook-lift', 0.14);  // replacement 10 Dec (owner OK)
    sfx(T.land, 'wood-hard-hit', 0.14);             // onto the reward pan
    sfx(T.ifw, 'wall-clock-tick', 0.35);            // h3_eight: the minute hand hits twelve
    sfx(T.set - 0.02, 'metal-plate-drop', 0.1);     // the plate set in the sink
    sfx(T.walk0 + 0.2, 'wood-porch-step', 0.08); sfx(T.walk0 + 0.65, 'wood-porch-step', 0.08);
    sfx(T.grip, 'paper-slide', 0.12);               // h3_lid: the lid lifts
    sfx(T.people, 'footsteps-tunnel', 0.1);         // h3_lines: the lines walking
    sfx(T.than, 'chalk-tick', 0.2);                // h3_finish: the green check
    sfx(T.than + 0.62, 'pop-bubble', 0.12); sfx(T.than + 1.45, 'pop-bubble', 0.12);   // card-carriers cross
    sfx(T.across, 'chalk-tick', 0.22);             // h3_drawers: the checks chalk on
    // swoosh cut 10 Dec: sfx(T.that - 0.05, 'short-wind-swoosh', 0.14);  // the glide
    for (let i = 0; i < 12; i += 2) sfx(T.steps + i * 0.2, 'grass-step', 0.06);   // h3_path: footprints
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
