// p32 (Hard Things, 3D sketch, 8 Dec 2026): "Many hard things fail at the start. It's the moment you think: start now, or in a minute?
// That moment is a decision, and decisions get weighed. The scale, as you've seen, leans toward the couch."
// h3_hover: home, the hero stands behind his desk chair, both hands on its back, not sitting; head drops on "fail", side-eye left to
//   the couch on "moment you think". h3_split: a real split screen (two renders, each clipped to its half): left the empty chair (his
//   hands still on its back), right the couch, its amber glow rising on "or", a zoom pulse on "minute". h3_now: the room, a weight
//   chalked 'now' + amber ? lowers on a line onto the reward pan, the camera craning down with it; it lands on "weighed".
//   h3_couch: the room near frontal (both plate faces read), then a pan left onto the cost pan and the lit window (the couch in it)
//   as the beam tips toward it on "leans".

let p32_t = null;
function p32_T() {
  if (p32_t) return p32_t;
  const sh = TL.shots.find(s => s.id === 'p32'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, fail: w('fail'), moment: w('moment you think'), start: w('start now'), or: w('or in'), minute: w('minute'),
    decision: w('decision'), weighed: w('weighed'), scale: w('The scale'), leans: w('leans'), couch: w('couch') };
  T.land = T.weighed + 0.05;        // the 'now?' weight touches the pan on "weighed"
  T.drop0 = T.decision - 0.9;       // it starts lowering just before "decision"
  return (p32_t = T);
}
const p32_ox = () => (typeof OFFX !== 'undefined' ? OFFX : 0);
const p32_ss = u => { u = clamp(u); return u * u * (3 - 2 * u); };

// ---------- home ----------
const P32_HERO = [7.22, 0, -1.55];   // behind the chair, both hands on its top edge
// The chair is turned to face the hover camera and set just in front of him, its back's top edge running under his two hands
// (the back drops to his hand height: the group is scaled in y for this scene's frames only and put back after the render).
let p32_fit = null;
function p32_chair(st) {
  const R = HOME.S.R, v3a = p => (p && p.isVector3 ? [p.x, p.y, p.z] : p);
  if (!p32_fit && st && st.hands && st.hands.R && st.hands.L) {
    const hR = v3a(st.hands.R), hL = v3a(st.hands.L), H = [0, 1, 2].map(i => (hR[i] + hL[i]) / 2), C = P32_C.hoverB.pos;
    const v = [0, 1, 2].map(i => C[i] - H[i]), n = Math.hypot(...v), Q = [0, 1, 2].map(i => H[i] + v[i] / n * 0.16);
    const th = Math.atan2(-(H[2] - C[2]), H[0] - C[0]) + 0.5, bx = 0.2;   // local +x (the back) away from the camera, turned ~30 deg so the seat and legs read
    p32_fit = { th, ky: (Q[1] - 0.02) / 1.0, pos: [Q[0] - Math.cos(th) * bx, 0, Q[2] + Math.sin(th) * bx] };
  }
  if (p32_fit) { R.chair.position.set(...p32_fit.pos); R.chair.rotation.y = p32_fit.th; R.chair.scale.set(1, p32_fit.ky, 1); }
}
function p32_hero(t) {
  const T = p32_T(), down = t > T.fail + 0.05 && t < T.moment - 0.1, side = t >= T.moment - 0.1;
  return S3D.person('hero', HERO, P32_HERO, { pose: 'hold', hand: { R: 'grip', L: 'grip' },
    look: side ? -0.7 : 0, lookY: down ? 0.55 : 0.1, lid: down ? 0.7 : 0.5, brow: t > T.fail ? 0.45 : 'flat', mouth: -0.15 });
}
function p32_calendar(t) { HOME.calChalk(t, { weak: true }); }
function p32_home(t, cam, o = {}) {
  PLACES.home(t, { area: 'desk', cam, lamp: 0.75, cup: 'desk', bottle: 'desk', couchGlow: o.couchGlow ?? 0.25,
    behind: () => { const st = o.hero !== false ? p32_hero(t) : null; p32_chair(st);
      if (o.chairLift !== false) S3D.light(HOME.S, 'L3', { p: [6.35, 1.45, -0.75], c: RGB('#C9BFAE', 0.62), r: 2.0 });   // a modest fill on the chair and the hero
      if (o.couchLift) S3D.light(HOME.S, 'L2', { p: [3.85, 1.25, -1.25], c: RGB(AMBER, 0.6 * o.couchLift), r: 3.0 }); },
    back: () => { HOME.S.R.chair.scale.set(1, 1, 1); if (o.cal !== false) p32_calendar(t); } });
}
// a camera whose subject sits at screen x sx (for the split halves): the look point shifts sideways by the right amount
function p32_aim(pos, subj, fov, sx, o) {
  const f = [subj[0] - pos[0], subj[1] - pos[1], subj[2] - pos[2]], d = Math.hypot(...f), rl = Math.hypot(f[0], f[2]), r = [-f[2] / rl, 0, f[0] / rl];
  const k = (960 - sx) / 960 * Math.tan(fov * Math.PI / 360) * 16 / 9 * d;
  return cam3(pos, [subj[0] + r[0] * k, subj[1], subj[2] + r[2] * k], fov, o);
}

// ---------- the room ----------
const P32_NOW = { shape: 'block', label: 'now', mark: '?', markCol: AMBER, s: 0.7, key: 'p32now' };
const P32_LEFT = [{ shape: 'dark', s: 0.62 }];
function p32_tip(t) {
  const T = p32_T(), base = -0.25;
  if (t < T.land) return base;
  if (t < T.scale - 0.1) { const d = t - T.land; return base + 0.25 * (1 - Math.exp(-d * 7)) + 0.12 * Math.exp(-d * 4) * Math.sin(d * 14); }   // dips right, settles level
  const creep = -0.15 * p32_ss((t - T.scale + 0.1) / (T.leans - T.scale)), lean = -0.5 * easeOut(clamp((t - T.leans + 0.1) / 0.6));
  return creep + lean;
}
function p32_room(t, cam, o = {}) {
  const T = p32_T(), tip = p32_tip(t), landed = t >= T.land;
  PLACES.room(t, { cam, tip, rightFace: o.defFace ? undefined : { text: 'reward', mark: '✓', col: GREEN, size: 0.088, check: o.faceCheck }, window: o.window ?? 0.6, dial: false, rack: false, left: P32_LEFT, right: landed ? [P32_NOW] : [],
    props: () => {
      const S = ROOM.S, F = ROOM.pans(tip).R.p, line = S3D.pool(S, 'p32line', () => rod(null, [0, 0, 0], [0, 1, 0], 0.006, '#B8B4AC'));
      if (!landed) {                       // lowering on its line from above
        const y = F[1] + 1.3 * (1 - p32_ss((t - T.drop0) / (T.land - T.drop0))), sway = Math.sin(t * 2.1) * 0.012 * (1 - clamp((t - T.drop0) / (T.land - T.drop0)));
        const r = ROOM.weight([F[0] + sway, y, 0.02], P32_NOW.s, P32_NOW);
        rodAt(line, [F[0] + sway * 0.3, RS.ceil, 0.02], r.top);
      } else {                             // the line lets go and draws up into the dark
        const u = clamp((t - T.land - 0.1) / 0.45); if (u < 1) { const hy = F[1] + ROOM.weightH('block', P32_NOW.s) + 0.06; rodAt(line, [F[0], RS.ceil, 0.02], [F[0], hy + (RS.ceil - hy) * (u * u), 0.02]); }
      }
    } });
}

// ---------- cameras (metres; never looking down more than 35 deg) ----------
const P32_C = {
  hoverA: cam3([4.95, 1.4, 0.85], [7.1, 1.0, -1.5], 40, { range: 1.8 }),          // full figure, feet clear of the bottom edge
  hoverB: cam3([5.25, 1.38, 0.45], [7.15, 1.28, -1.5], 25, { range: 1.4 }),        // pushes in to mid-thigh up: hands on the chair, the face
  chair: p32_aim([5.25, 1.35, 0.75], [7.0, 0.9, -1.55], 44, 480, { range: 1.6 }),  // the hero whole, both feet on the floor, the empty seat in front
  couch: p32_aim([3.7, 1.3, 1.35], [3.85, 0.62, -2.5], 38, 1440, { range: 1.6 }),
  nowA: cam3([1.75, 2.35, 2.5], [1.3, 2.0, 0], 34, { range: 1.2 }),
  nowB: cam3([1.62, 1.62, 2.05], [1.3, 1.38, 0], 34, { range: 1.0 }),
  couchA: cam3([0.2, 1.6, 3.1], [-0.1, 1.45, -0.6], 48, { range: 3.0 }),          // near frontal: both plates read ('cost ✗', 'reward ✓'), the lamp clear above
  couchB: cam3([0.05, 1.6, 3.0], [-2.0, 1.45, -0.8], 46, { range: 3.0 }),          // pans left onto the cost pan and the lit window (the couch in it)
};

// ---------- views ----------
VIEW('h3_hover', (t, V) => {        // the hero behind the chair, hands on its back; head drops on "fail", side-eye to the couch on "moment"
  const T = p32_T(); let c = S3D.keys(t, [[V.t, P32_C.hoverA], [V.t1, P32_C.hoverB]]);
  c = S3D.pulse(c, t, T.moment, 0.035);
  p32_home(t, c);
});
VIEW('h3_split', (t, V) => {        // split screen: left the empty chair, right the couch (glow rises on "or", pulse on "minute")
  const T = p32_T(), glow = 0.25 + 0.75 * easeOut(clamp((t - T.or + 0.05) / 0.5));
  const half = (x0, fn) => { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(x0 + p32_ox(), 0, 960, 1080); X.clip(); fn(); X.restore(); };
  half(0, () => p32_home(t, S3D.push(P32_C.chair, V.u, 0.06), { couchGlow: glow }));
  half(960, () => p32_home(t, S3D.pulse(S3D.push(P32_C.couch, V.u, 0.05), t, T.minute, 0.05), { couchGlow: glow, couchLift: 0.45 + 0.55 * glow, hero: false, cal: false, chairLift: false }));
  X.save(); X.setTransform(1, 0, 0, 1, p32_ox(), 0); X.fillStyle = '#26272C'; X.fillRect(953, 0, 14, 1080);   // the seam: a graphite gap with a chalk line down it
  X.strokeStyle = 'rgba(200,196,188,0.55)'; X.lineWidth = 2.5; X.beginPath(); X.moveTo(960, 0); for (let y = 0; y <= 1080; y += 60) X.lineTo(960 + Math.sin(y * 0.05 + 1.3) * 1.2, y); X.stroke(); X.restore();
});
VIEW('h3_now', (t, V) => {          // crane down with the 'now?' weight as it lowers onto the reward pan; lands on "weighed"
  const T = p32_T(), c = S3D.keys(t, [[V.t, P32_C.nowA], [T.land, P32_C.nowB], [V.t1, S3D.push(P32_C.nowB, 1, 0.03)]]);
  p32_room(t, c, { window: 0.6, faceCheck: t < T.weighed - 0.75 ? false : undefined });   // the plate glides up into frame with the crane
});
VIEW('h3_couch', (t, V) => {        // the whole scale and the lit window (the couch in it); the beam tips toward the window on "leans"
  const T = p32_T(), c = S3D.keys(t, [[V.t, P32_C.couchA], [T.leans - 0.3, S3D.push(P32_C.couchA, 1, 0.025)], [V.t1, P32_C.couchB]]);
  p32_room(t, c, { window: 0.75 + 0.25 * clamp((t - T.leans) / 0.5), defFace: t > T.leans + 0.15 });   // once the pan carries the plate out: the default face (only while the plate is wholly in frame)
});

SHOT('p32', {
  plan(S) {
    const T = p32_T();
    // swoosh cut 10 Dec: sfx(T.or - 0.12, 'short-wind-swoosh', 0.14);           // the split's couch half warms up
    sfx(T.drop0 + 0.2, 'creak-ship-hull', 0.1);            // the weight's line pays out
    sfx(T.land, 'metal-plate-drop', 0.3);                  // the weight lands on the reward pan
    sfx(T.land + 0.05, 'metal-tap-pin', 0.15);
    sfx(T.leans - 0.05, 'creak-ship-hull', 0.14);          // the beam tips toward the window
    sfx(T.leans + 0.45, 'metal-tap-pin', 0.16);
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
