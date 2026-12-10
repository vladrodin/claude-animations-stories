// p19 (paragraph 19, the IKEA effect): "You can see it in something as ordinary as flat-pack furniture. People value a storage box they
// built themselves more than the same box sold already built. But only when the work gets finished. When people take apart what they've
// made, or never finish it, the extra value fades. The effort has to leave a trace."
// 3D sketch (8 Dec 2026), built on the p14 pilot's structure: word times from the engine (p19_T), ONE world function of t for the lab
// (p19_world) shared by every view, chalk through the lab's board surface (occluded, fit-checked), arriving on its words.
// Set: the lab hall (places_lab.js). Row 1's RIGHT table, by the right wall (seam to p20: its box is at x 2.3, z -1.9): the box he
// builds at [2.3, -1.9] and, beside it toward the back, the box "sold already built" (a price sticker); seen from the aisle looking at
// the right wall the built one is on the RIGHT (reward side). 'more' + green ✓ on the right wall above it (own surface 'p19wall' = p20's
// 'p20wall' area); both crumble to dust in t_fade so p20 finds the wall clean. Two counter-examples on the row-2 tables: RIGHT block a half-built box (one side panel loose), LEFT block a finished box
// that hands take apart onto a flat stack.
// Views: t_flatpack (dolly down the aisle; the carton open on the floor, panels + screws laid out on the bench; the builder walks in
// from the right door) -> t_build (medium: he turns the Allen key, strain; the last side panel closes on "built themselves") ->
// t_two_boxes (front-on wide: the two boxes; 'more' + green ✓ chalk on "more") -> t_half (close: the loose panel flops on "finished")
// -> t_apart (hands lift the lid and a side panel onto a flat stack) -> t_fade (close on the board: the ✓ crumbles to grey dust)
// -> t_trace (insert, slow push: the finished box, a chalk-dust handprint on its lid).

// ---------- 1. word times (asked of the engine) ----------
let p19_t = null;
function p19_T() {
  if (p19_t) return p19_t;
  const sh = TL.shots.find(s => s.id === 'p19'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, flat: w('flat-pack'), furn: w('furniture'), people: w('People value'), built: w('built themselves'),
    more: w('more than'), same: w('same box'), already: w('already built'), but: w('But only'), finished: w('finished'), when: w('When people'),
    apart: w('take apart'), never: w('never finish'), fades: w('fades'), effort: w('The effort'), leave: w('leave a'), trace: w('trace') };
  T.walk0 = T.t0 + 0.75; T.walk1 = T.furn - 0.1;     // the builder walks in from the right door, at the bench by "furniture"
  T.check = T.more + 0.55;                             // 'more' writes on "more", the ✓ right after it
  return (p19_t = T);
}

// ---------- 2. the props (S3D pools, made once) ----------
const P19 = { W: 0.46, H: 0.3, D: 0.34, th: 0.018 };                  // the storage box (m), p20's size
const P19_BUILT = [2.3, 0.76, -1.9], P19_SOLD = [2.25, 0.76, -2.255];  // row 1's right table (top at 0.76); built = p20's box spot
const P19_HALF = [1.6, 0.76, -5.12], P19_APART = [-1.6, 0.76, -5.0], P19_STACK = [-0.88, 0.76, -4.95];   // row-2 tables
const p19_r = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const p19_CC = k => [0.86 * k, 0.91 * k, 0.96 * k];
// a side panel leaning out about its bottom outer edge (a = 0 upright, negative = top falls out to +x)
function p19_tilt(a) { const { W, H, th } = P19;
  return [[W / 2 + (-th / 2) * Math.cos(a) - (H / 2) * Math.sin(a), th + (-th / 2) * Math.sin(a) + (H / 2) * Math.cos(a), 0], [0, 0, a]]; }
function p19_printTex() {   // the lid's top with a chalk-dust handprint (right hand, palm down); canvas up = +x (fingers toward the wall, as p20)
  return canvasTex('p19-print', 200, 260, (q, w, h) => {
    q.fillStyle = '#7E7B74'; q.fillRect(0, 0, w, h); if (typeof grainTex === 'function') grainTex(q, w, h, 2500, 0.05, 61); q.translate(-28, 32);
    const shapes = [[142, 128, 30, 32, 0], [116, 72, 7, 25, -0.16], [132, 62, 7, 29, -0.05], [149, 64, 7, 28, 0.06], [164, 78, 6, 22, 0.2], [104, 128, 7, 21, -0.95]];
    for (let i = 0; i < 1600; i++) { const s = shapes[i % shapes.length], a = p19_r(i) * Math.PI * 2, rr = Math.sqrt(p19_r(i + 3000));
      const ex = Math.cos(a) * rr * s[2], ey = Math.sin(a) * rr * s[3], x = s[0] + ex * Math.cos(s[4]) - ey * Math.sin(s[4]), y = s[1] + ex * Math.sin(s[4]) + ey * Math.cos(s[4]);
      q.fillStyle = `rgba(232,228,220,${0.25 + 0.4 * p19_r(i + 7000)})`; const z = 1 + 2 * p19_r(i + 9000); q.fillRect(x, y, z, z); }
    for (let i = 0; i < 90; i++) { q.fillStyle = 'rgba(232,228,220,0.25)'; q.fillRect(80 + 110 * p19_r(i + 400), 40 + 130 * p19_r(i + 500), 1.5, 1.5); }   // loose dust
  });
}
// a storage box: base, back, front, L, R panels and a lid; parts = { name: [pos, rot] (relative to the box's bottom centre) | null (hidden) }
function p19_box(key, at, parts = {}, o = {}) {
  const S = LAB.S, { W, H, D, th } = P19;
  const g = S3D.pool(S, key, () => { const g = S3D.group([0, 0, 0]), P = g.userData.P = {}, col = '#75726B';
    P.base = S3D.box(W, th, D, '#6A675F', [0, 0, 0], { parent: g, idg: key + 'b' });
    P.back = S3D.box(W, H, th, col, [0, 0, 0], { parent: g, idg: key + 'k' });
    P.front = S3D.box(W, H, th, col, [0, 0, 0], { parent: g, idg: key + 'f' });
    P.L = S3D.box(th, H, D - 2 * th, col, [0, 0, 0], { parent: g, idg: key + 'L' });
    P.R = S3D.box(th, H, D - 2 * th, col, [0, 0, 0], { parent: g, idg: key + 'R' });
    P.lid = S3D.group([0, 0, 0], { parent: g });
    S3D.box(W + 0.02, th, D + 0.02, '#7E7B74', [0, 0, 0], { parent: P.lid, idg: key + 'l' });
    if (o.print) P.print = S3D.plane(D + 0.01, W + 0.01, '#ffffff', [0, th / 2 + 0.0015, 0], { parent: P.lid, rot: [-Math.PI / 2, 0, -Math.PI / 2], map: p19_printTex(), idg: key + 'l' });
    if (o.tag) S3D.plane(0.07, 0.1, '#B3AFA6', [-W / 2 - 0.002, th + H - 0.075, 0.06], { parent: g, rot: [0, -Math.PI / 2, 0.14], idg: key + 't' });   // a price sticker: "sold" (on the aisle face: reads from the aisle in t_two_boxes)
    return g; });
  g.position.set(at[0], at[1], at[2]);
  const def = { base: [[0, th / 2, 0], [0, 0, 0]], back: [[0, th + H / 2, -D / 2 + th / 2], [0, 0, 0]], front: [[0, th + H / 2, D / 2 - th / 2], [0, 0, 0]],
    L: [[-W / 2 + th / 2, th + H / 2, 0], [0, 0, 0]], R: [[W / 2 - th / 2, th + H / 2, 0], [0, 0, 0]], lid: [[0, th + H + th / 2, 0], [0, 0, 0]] };
  for (const k in def) { const m = g.userData.P[k], d = parts[k] === undefined ? def[k] : parts[k];
    if (d === null) { m.visible = false; continue; } m.visible = true; m.position.set(...d[0]); m.rotation.set(...d[1]); }
  if (g.userData.P.print) g.userData.P.print.visible = !!o.printOn;   // the handprint only once the lid is on (not on the flat lid in t_build)
  return g;
}
function p19_builtParts(t) {     // flat-pack laid out -> being built (the last side leans, closes on "built themselves") -> finished, lid on
  const T = p19_T(), { th } = P19, PI2 = Math.PI / 2;
  // laid out to the LEFT of the build spot (x 1.45..1.92) and on the spot itself; clear of the lab's file box at x 1.2 and the sold box
  if (t < T.people) return { lid: [[-0.62, th / 2, -0.2], [0, 0, 0]], base: [[-0.58, th * 1.5, -0.19], [0, 0, 0]], front: [[-0.62, th / 2, 0.14], [-PI2, 0, 0]],
    back: [[-0.58, th * 1.5, 0.13], [-PI2, 0, 0]], L: [[0, th / 2, 0.02], [0, 0, PI2]], R: [[0.03, th * 1.5, 0.04], [0, 0, PI2]] };
  if (t < T.more) { const a = -0.42 * (1 - ease(clamp((t - (T.built - 0.35)) / 0.4))) + 0.015 * Math.sin(t * 9);
    return { lid: [[-0.62, th / 2, -0.2], [0, 0, 0]], R: p19_tilt(Math.min(0, a)) }; }
  return {};
}
function p19_apartSt(t) {        // t_apart: the lid lifts onto the stack, then the right side tips out and is laid flat on top of it
  const T = p19_T(), { W, H, th } = P19, SR = [P19_STACK[0] - P19_APART[0], 0, P19_STACK[2] - P19_APART[2]];
  // DRAW pass 2 (8 Dec): the side panel is lifted and carried (lands ~when+2.0, just after the cut), so at the view's end it is IN the hand, up
  const u1 = ease(clamp((t - (T.when + 0.05)) / 0.55)), u2 = ease(clamp((t - (T.when + 0.72)) / 0.28)), u3 = ease(clamp((t - (T.when + 1.0)) / 1.0));
  const rl = 0.12 * Math.sin(Math.PI * u1);
  const lid = [[lerp(0, SR[0], u1), lerp(th + H + th / 2, th / 2, u1) + 0.16 * Math.sin(Math.PI * u1), lerp(0, SR[2], u1)], [0, 0, rl]];
  const a1 = -1.0 * u2, tl = p19_tilt(a1), flat = [SR[0], 1.5 * th + 0.001, SR[2]];
  const a = lerp(a1, -Math.PI / 2, u3), pos = [lerp(tl[0][0], flat[0], u3), lerp(tl[0][1], flat[1], u3) + 0.24 * Math.sin(Math.PI * u3), lerp(0, flat[2], u3)];
  const R = [pos, [0, 0, a]], B = P19_APART, lx = W / 2 - 0.14, lz = P19.D / 2 + 0.01, ry = H / 2 - 0.09, rz = P19.D / 2 - th;
  // grip points ON the edges + each edge's direction: the lid's front edge (right part); the right side's FRONT edge near its top (the
  // edge toward us: upright it runs up, flat it runs across, so the hand always comes in from the bottom right)
  const gl = [B[0] + lid[0][0] + lx * Math.cos(rl), B[1] + lid[0][1] + lx * Math.sin(rl), B[2] + lid[0][2] + lz], dl = [Math.cos(rl), Math.sin(rl), 0];
  const gr = [B[0] + pos[0] - ry * Math.sin(a), B[1] + pos[1] + ry * Math.cos(a), B[2] + pos[2] + rz], dr = [-Math.sin(a), Math.cos(a), 0];
  return { lid, R, gl, gr, dl, dr, u1, u2, u3 };
}
function p19_halfR(t) {          // t_half: the loose right side leans out, wobbling; it flops further on "finished"
  const T = p19_T(), d = t - (T.finished - 0.05), wob = 0.05 * Math.sin(2.6 * t);
  return p19_tilt(-(0.55 + wob * (d > 0 ? 0.3 : 1) + (d > 0 ? 0.6 * spring(d * 1.6) : 0)));
}
function p19_props(t) {
  const S = LAB.S, T = p19_T(), { th } = P19;
  S3D.light(S, 'G2', { p: [2.5, 2.3, -1.5], c: p19_CC(1.1 * buzz(t, 19)), r: 2.8 });   // a modest pool at the right end of row 1 (lifts the boxes, builder, wall chalk)
  S3D.pool(S, 'p19wallSurf', S => { S3D.surface(S, 'p19wall', { c: [3.39, 1.92, -1.85], n: [-1, 0, 0], w: 1.7, h: 0.75 }); return S3D.group([0, 0, 0]); });   // = p20's 'p20wall'
  if (t < T.but) S3D.pool(S, 'p19carton', () => {   // carried off after t_two_boxes (seam to p20: only the built box stays)
    const g = S3D.group([0.6, 0, -1.6], { rot: [0, 0.35, 0] }), c = '#6A665E', h = 0.09;   // the flat-pack carton on the floor in front of the table, open, flap folded back
    S3D.box(0.62, 0.01, 0.46, c, [0, 0.005, 0], { parent: g, idg: 'p19cb' });
    for (const sx of [-1, 1]) S3D.box(0.012, h, 0.46, c, [sx * 0.304, h / 2, 0], { parent: g, idg: 'p19cw' });
    for (const sz of [-1, 1]) S3D.box(0.62, h, 0.012, c, [0, h / 2, sz * 0.224], { parent: g, idg: 'p19cw' });
    const b = -1.9; S3D.box(0.62, 0.008, 0.46, '#6A665E', [0, h - 0.23 * Math.sin(b), -0.23 + 0.23 * Math.cos(b)], { parent: g, rot: [b, 0, 0], idg: 'p19cf' });
    S3D.plane(0.2, 0.28, '#A29E95', [0.08, 0.012, 0.03], { parent: g, rot: [-Math.PI / 2, 0, 0.3], idg: 'p19ci' });   // the instruction sheet
    S3D.contactShadow(0, 0, 0, 0.8, 0.65, 0.6, { parent: g }); return g; });
  S3D.pool(S, 'p19screws', () => { const g = S3D.group([1.5, 0.76, -1.72]);
    for (let i = 0; i < 8; i++) S3D.cyl(0.006, 0.006, 0.04, '#B8B4AB', [i * 0.032, 0.006, 0.01 * (i % 2)], { parent: g, rot: [Math.PI / 2, 0, 0], seg: 6, idg: 'p19sc' });
    return g; });
  if (t < T.people || t >= T.more) { const k = S3D.pool(S, 'p19key', () => { const g = S3D.group([0, 0, 0]);
      S3D.box(0.075, 0.009, 0.009, '#9A968F', [0, 0.0045, 0], { parent: g, idg: 'p19k' }); S3D.box(0.009, 0.009, 0.028, '#9A968F', [0.033, 0.0045, -0.014], { parent: g, idg: 'p19k' }); return g; });
    if (t < T.people) k.position.set(1.95, 0.76, -1.68); else k.position.set(2.62, 0.76, -1.68); k.rotation.y = 0.3; }
  if (t < T.but) p19_box('p19sold', P19_SOLD, {}, { tag: true });   // the sold box goes after t_two_boxes (p20 shows only the built one)
  p19_box('p19built', P19_BUILT, p19_builtParts(t), { print: true, printOn: t >= T.more });
  p19_box('p19half', P19_HALF, { lid: null, front: [[0, th / 2 + 0.002, 0.34], [-Math.PI / 2, 0, 0.06]], R: p19_halfR(t) });
  S3D.pool(S, 'p19hscrews', () => { const g = S3D.group([P19_HALF[0] + 0.3, 0.76, P19_HALF[2] + 0.2]);
    for (let i = 0; i < 3; i++) S3D.cyl(0.006, 0.006, 0.04, '#B8B4AB', [i * 0.05, 0.006, 0.03 * i], { parent: g, rot: [Math.PI / 2, 0, 0.5 * i], seg: 6, idg: 'p19hs' });
    return g; });
  const A = p19_apartSt(t); p19_box('p19apart', P19_APART, { lid: A.lid, R: A.R });
}

// ---------- 3. the builder (OTHER, no curl) ----------
// the Allen key IN his fist (DRAW pass 8 Dec): U = the palm (px). The long arm runs across the fist and sticks out above and below it,
// the short end bends left into the box's corner; pale steel with a dark edge so it reads against the dark top; it turns on each 'key-single'
const P19_KEY = { kind: 'custom', draw: (x, y, U, t) => {
  const T = p19_T(); let r = 0;
  for (const d of [0.15, 0.6, 1.05]) { const u = clamp((t - (T.people + d - 0.1)) / 0.3); r += 0.3 * Math.sin(Math.PI * u); }
  const c = Math.cos(r), s = Math.sin(r), Q = (a, b) => [x + (a * c - b * s) * U, y + (a * s + b * c) * U];
  const pts = [Q(0.1, -1.5), Q(0.1, 0.95), Q(0.8, 1.1)];   // +x: the builder is drawn flipped, so the short end points screen-left, into the box
  X.lineCap = 'round'; X.lineJoin = 'round';
  for (const [w, col] of [[0.34, '#121316'], [0.2, '#CFCBC2']]) { X.strokeStyle = col; X.lineWidth = w * U; X.beginPath(); X.moveTo(...pts[0]); X.lineTo(...pts[1]); X.lineTo(...pts[2]); X.stroke(); }
  X.strokeStyle = '#EEEAE2'; X.lineWidth = 0.06 * U; X.beginPath(); X.moveTo(...Q(0.07, -1.4)); X.lineTo(...Q(0.07, -0.7)); X.stroke(); } };   // a glint
function p19_cast(t) {
  const T = p19_T(), base = { t, hair: 'crop', top: '#44454B', flip: true };
  if (t < T.people) { const u = clamp((t - T.walk0) / (T.walk1 - T.walk0)), e = easeOut(u);   // up the dark lane by the right wall, to the table end
    const p = [lerp(3.05, 2.85, e), 0, lerp(-4.6, -1.55, e)], walking = u > 0 && u < 1;
    S3D.person('p19_builder', OTHER, p, { ...base, pose: walking ? 'walk' : 'stand', walk: 2.2, look: walking ? -0.3 : -0.6, lookY: walking ? 0.1 : 0.45, brow: 0.2 });
  } else if (t < T.more) {   // behind the table, right of the box, reaching left to its last side
    S3D.person('p19_builder', OTHER, [2.85, 0, -1.55], { ...base, pose: 'reachDown', lean: 0.05 + 0.04 * Math.sin(t * 9), look: -0.6, lookY: 0.6, lid: 0.6,
      brow: 'frown', teeth: true, hand: { R: 'grip' }, prop: { R: P19_KEY } });   // at the table's right end, just in front of the box: his hand on the last side, the key in it
  } else S3D.person('p19_builder', OTHER, [1.2, 0, -3.7], { ...base, pose: 'hipsHands', look: 0.7, lookY: 0.3, brow: 0.3 });   // stepped back into the cross lane: out of every later frame (t_two_boxes' wide side included)
}
function p19_doors() { return [0, 0]; }

// ---------- 4. chalk: 'more' + green ✓ on the right wall above the built box; in t_fade the ✓ greys and crumbles to dust, then
// 'more' goes the same way on "fades" (no wiped smudge left: p20 finds the wall clean) ----------
function p19_dust(b, t0, n, seed, lim) {
  const hgt = b.y1 - b.y0;
  for (let i = 0; i < n; i++) { const d = CN.t - (t0 + 0.9 * p19_r(i + seed)); if (d < 0) continue;
    const x = b.x0 + (b.x1 - b.x0) * p19_r(i + seed + 1) + hgt * 0.08 * Math.sin(d * 3 + i), y = Math.min(lim, b.y0 + hgt * p19_r(i + seed + 50) + hgt * (0.5 * d + 0.7 * d * d));
    const z = hgt * (0.02 + 0.025 * p19_r(i + seed + 70)); X.fillStyle = `rgba(150,147,140,${0.6 * (1 - clamp(d / 1.8))})`; X.fillRect(x, y, z, z); }
}
function p19_wall(t) {
  const T = p19_T(), S = LAB.S; if (t < T.more) return;
  const sf = S3D.surf(S, 'p19wall'); if (!sf) return; const lim = sf.y1 - 2;
  LAB.write('p19wall', () => {
    const km = ease(clamp((t - T.fades) / 0.7)), mm = (a, b) => Math.round(lerp(a, b, km));
    if (km < 1) { const bm = surfText(S, 'p19wall', 'more', 0.42, 0.45, 0.19, { t0: T.more + 0.08, dur: 0.4, col: `rgba(${mm(200, 138)},${mm(196, 135)},${mm(188, 128)},${1 - km})` });
      if (km > 0 && bm) p19_dust(bm, T.fades, 30, 400, lim); }
    if (t < T.check) return;
    const k = ease(clamp((t - T.never) / (T.fades + 0.2 - T.never))), mix = (a, b) => Math.round(lerp(a, b, k));
    const col = `rgba(${mix(69, 138)},${mix(184, 135)},${mix(152, 128)},${1 - k})`;
    if (k < 1) { const b = surfMark(S, 'p19wall', '✓', 0.66, 0.44, 0.2, col, { t0: T.check, dur: 0.25 }); if (b) p19.chk = b; }
    if (k > 0 && p19.chk) p19_dust(p19.chk, T.never, 34, 90, lim);
  });
}
const p19 = { chk: null };

// ---------- 5. 2D hands for t_apart (the taker stands on our side of the table; arms come in from the frame bottom) ----------
function p19_hands(t) {
  const T = p19_T(), A = p19_apartSt(t), { W, H, D, th } = P19, B = P19_APART;
  // the left hand holds the box down by its front panel's top edge (left part), fingers over the edge
  const L = [B[0] - W / 2 + 0.14, B[1] + th + H, B[2] + D / 2 - th / 2];
  const lerp3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  let g, d, shape = 'grip'; const s1 = T.when + 0.6, s2 = T.when + 0.74;
  if (t < s1) { g = A.gl; d = A.dl; } else if (t < s2) { const u = ease((t - s1) / (s2 - s1)); g = lerp3(A.gl, A.gr, u); d = lerp3(A.dl, A.dr, u); shape = 'open'; }
  else { g = A.gr; d = A.dr; }
  p19_grip(L, [1, 0, 0], [0.35, -1], 'grip', -1, 191, t);
  p19_grip(g, d, [-1, -0.45], shape, 1, 192, t);
}
// DRAW pass 2 (8 Dec): one POV hand ON an edge. The fist sits across the edge (the hand points perpendicular to it on screen, leaning
// toward `pref`), and a short strip of the edge is drawn between the palm and the curled fingers, so the panel runs THROUGH the fist:
// fingers over the edge, a grip, a pull. Plain fitted sleeve from HAND (one piece out past the frame: no arm segments, no pale bands).
function p19_grip(P, dir, pref, shape, thumb, seed, t) {
  const s = S3D.toScreen(P), e = S3D.toScreen([P[0] + dir[0] * 0.1, P[1] + dir[1] * 0.1, P[2] + dir[2] * 0.1]), U = S3D.ppm(P) * 0.13;
  let ex = e[0] - s[0], ey = e[1] - s[1]; const n = Math.hypot(ex, ey) || 1; ex /= n; ey /= n;
  let px = -ey, py = ex; if (px * pref[0] + py * pref[1] < 0) { px = -px; py = -py; }
  const pn = Math.hypot(pref[0], pref[1]), qx = px + 0.45 * pref[0] / pn, qy = py + 0.45 * pref[1] / pn, ang = Math.atan2(qy, qx);
  const wx = s[0] - Math.cos(ang) * U * 0.96, wy = s[1] - Math.sin(ang) * U * 0.96, lw = Math.max(1.6, U * 0.07);
  const under = shape === 'grip' ? gp => { const h = 0.6 * U, a0 = [gp[0] - ex * h, gp[1] - ey * h], a1 = [gp[0] + ex * h, gp[1] + ey * h];
    X.lineCap = 'butt'; for (const [w, col] of [[0.16 * U + 2 * lw, '#141518'], [0.16 * U, '#7E7B74']]) { X.strokeStyle = col; X.lineWidth = w; X.beginPath(); X.moveTo(...a0); X.lineTo(...a1); X.stroke(); } } : undefined;
  // the sleeve: ONE tapered piece from under the palm out past the frame (no cuff seam, no segments: nothing pale across the forearm)
  const c = Math.cos(ang), sn = Math.sin(ang), Q = (a, b) => [wx + (a * c - b * sn) * U, wy + (a * sn + b * c) * U];
  X.save(); X.lineJoin = 'round'; X.beginPath(); for (const p of [Q(0.2, -0.38), Q(-12, -0.6), Q(-12, 0.6), Q(0.2, 0.38)]) X.lineTo(...p);
  X.fillStyle = CN.top; X.fill(); X.strokeStyle = CAST_LINE; X.lineWidth = lw * 1.1; X.beginPath(); X.moveTo(...Q(0.2, -0.38)); X.lineTo(...Q(-12, -0.6));
  X.moveTo(...Q(0.2, 0.38)); X.lineTo(...Q(-12, 0.6)); X.stroke(); X.restore();
  HAND({ x: wx, y: wy, ang, size: U, thumb, shape, t, seed, under });
}
function p19_motes(t) {          // t_trace: a few chalk motes drift up off the print in the light
  const T = p19_T();
  for (let i = 0; i < 16; i++) { const d = (t - T.effort + 1.4 * p19_r(i + 300) + 1.9) % 1.9, p = S3D.toScreen([2.32 + 0.12 * (p19_r(i) - 0.5), 1.1 + 0.12 * d, -1.9 + 0.14 * (p19_r(i + 20) - 0.5)]);
    const z = 2 + 2 * p19_r(i + 40); X.fillStyle = `rgba(226,222,214,${0.3 * Math.sin(Math.PI * d / 1.9)})`; X.fillRect(p[0], p[1], z, z); }
}

// ---------- 6. the world (one function of t) ----------
function p19_world(t, cam, o = {}) {
  PLACES.lab(t, { area: 'hall', cam, strips: 0.55, doors: p19_doors(t), props: () => p19_props(t), cast: () => p19_cast(t),
    back: () => {}, front: () => { p19_wall(t); if (o.front) o.front(); } });
}
const P19_C = {
  flatA: cam3([-0.6, 1.55, 3.0], [2.0, 0.95, -2.1], 32, { range: 4, haze: 0.12 }),     // from the entrance end, over row 0, to row 1's right table
  flatB: cam3([0.0, 1.45, 1.0], [1.7, 0.7, -2.0], 34, { range: 3, haze: 0.1 }),    // ends lower and closer: the open carton in the aisle by the table
  buildA: cam3([2.1, 1.45, 0.15], [2.45, 1.12, -2.2], 36, { range: 1.6 }),             // medium, front-on from the cross lane: builder + box
  buildB: cam3([2.2, 1.42, -0.15], [2.45, 1.1, -2.2], 34, { range: 1.6 }),
  twoA: cam3([-0.25, 1.3, -2.08], [3.0, 1.3, -2.08], 44, { range: 2.5 }),               // from the aisle, square to the right wall: both boxes, chalk above
  twoB: cam3([0.1, 1.3, -2.05], [3.0, 1.32, -2.05], 44, { range: 2.5 }),
  halfA: cam3([2.55, 1.2, -4.15], [1.6, 1.0, -5.12], 30, { range: 0.8 }),             // close, from the right: the loose side panel
  halfB: cam3([2.42, 1.18, -4.3], [1.62, 1.0, -5.12], 30, { range: 0.8 }),
  apartA: cam3([-1.15, 1.45, -3.72], [-1.35, 0.98, -5.0], 34, { range: 1.0 }),           // medium on the table: box -> stack
  apartB: cam3([-1.16, 1.42, -3.8], [-1.26, 0.98, -5.0], 40, { range: 1.0 }),   // a touch wider + right (DRAW pass 8 Dec): the hand laying the side panel stays in frame
  fadeA: cam3([1.35, 1.8, -1.82], [3.39, 1.85, -1.8], 26, { range: 1.0 }),              // square on the wall's chalk: 'more' + ✓
  fadeB: cam3([1.62, 1.8, -1.72], [3.39, 1.86, -1.7], 24, { range: 1.0 }),
  traceA: cam3([1.55, 1.52, -1.25], [2.3, 1.08, -1.9], 30, { range: 0.6 }),               // insert: the lid and its handprint, slow push
  traceB: cam3([1.7, 1.48, -1.38], [2.3, 1.08, -1.9], 30, { range: 0.6 }),
};

// ---------- 7. views ----------
VIEW('t_flatpack', (t, V) => {      // dolly down the aisle; the right door opens, the builder walks in to the bench by "furniture"
  const T = p19_T(); let c = S3D.keys(t, [[V.t, P19_C.flatA], [V.t1, P19_C.flatB]]); c = S3D.pulse(c, t, T.flat, 0.03);
  p19_world(t, c);
});
VIEW('t_build', (t, V) => {         // he turns the Allen key, strain; the last side closes on "built themselves"
  const T = p19_T(); let c = S3D.keys(t, [[V.t, P19_C.buildA], [V.t1, P19_C.buildB]]); c = S3D.pulse(c, t, T.built + 0.05, 0.03);
  p19_world(t, c);
});
VIEW('t_two_boxes', (t, V) => {     // the two identical boxes; 'more' + green ✓ chalk on the board above the built one
  const T = p19_T(); let c = S3D.keys(t, [[V.t, P19_C.twoA], [V.t1, P19_C.twoB]]); c = S3D.pulse(c, t, T.already, 0.025);
  p19_world(t, c);
});
VIEW('t_half', (t, V) => {          // a half-built box on the next table, no lid, front lying flat; the loose side flops on "finished"
  const T = p19_T(); let c = S3D.keys(t, [[V.t, P19_C.halfA], [V.t1, P19_C.halfB]]); c = S3D.pulse(c, t, T.finished, 0.035);
  p19_world(t, c);
});
VIEW('t_apart', (t, V) => {         // hands lift the lid onto a flat stack, then tip the right side out and lay it on top
  const c = S3D.keys(t, [[V.t, P19_C.apartA], [V.t1, P19_C.apartB]]);
  p19_world(t, c, { front: () => p19_hands(t) });
});
VIEW('t_fade', (t, V) => {          // close on the board: the green ✓ above the built box crumbles to grey chalk dust
  const c = S3D.keys(t, [[V.t, P19_C.fadeA], [V.t1, P19_C.fadeB]]);
  p19_world(t, c);
});
VIEW('t_trace', (t, V) => {         // insert, slow push in: the finished box, a chalk-dust handprint on its lid
  const c = S3D.keys(t, [[V.t, P19_C.traceA], [V.t1, P19_C.traceB]]);
  p19_world(t, c, { front: () => p19_motes(t) });
});

SHOT('p19', {
  plan(S) {
    const T = p19_T();
    for (let i = 0; i < 4; i++) sfx(T.walk0 + 0.2 + i * 0.45, 'wood-porch-step', 0.08);   // his steps to the table
    for (const d of [0.15, 0.6, 1.05]) sfx(T.people + d, 'key-single', 0.14);  // the Allen key turns
    sfx(T.built - 0.02, 'wood-hard-hit', 0.14);                               // the last side closes
    sfx(T.more + 0.08, 'chalk-word', 0.22);                                  // 'more' chalked
    sfx(T.check, 'chalk-tick', 0.14);                                        // the ✓
    sfx(T.finished - 0.05, 'wood-hard-hit', 0.12);                            // the loose panel flops
    sfx(T.when + 0.58, 'wood-plank-pile', 0.14);                              // the lid lands on the stack
    sfx(T.when + 1.98, 'wood-plank-pile', 0.1);                               // the side panel lands on it (just after the cut)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.never + 0.05, 'sweep-small', 0.1);                                  // the ✓ crumbles to dust
    sfx(T.never + 0.05, 'chalk-eraser', 0.1);  // replacement 10 Dec (owner OK)
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
