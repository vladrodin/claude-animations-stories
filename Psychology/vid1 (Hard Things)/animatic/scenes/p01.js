// p01 (paragraph 1, the COLD OPEN): "Sunday night. You have one job: start the report that's due on Friday. You open the laptop, read
// the first line of the brief, and think: just a glass of water first."
// 3D sketch (8 Dec 2026), after the 3D pilot scenes/p14.js: word times from the engine, one world function per place shared by its
// views, chalk arriving on its words through the place's write helpers (occluded, fit-checked).
// Views: c_window (street, crane-up push into the one lit window; a zoom pulse on "one job") -> c_calendar (insert, front on: 'report'
// chalks on, a ring closes round Friday) -> c_laptop (from behind the screen: the lid lifts, cold glow on his face, eyes drop on "read")
// -> c_sideeye (medium from the window side: dutch creeps in, he side-eyes LEFT; the camera turns to the dark kitchen doorway far down the
// flat, focus racks to it on "glass of water"; a tap drips in there).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p01_t = null;
function p01_T() {
  if (p01_t) return p01_t;
  const sh = TL.shots.find(s => s.id === 'p01'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, night: w('night'), job: w('one job'), start: w('start the report'), report: w('report'), friday: w('Friday'),
    open: w('You open'), laptop: w('laptop'), read: w('read the first'), line: w('first line'), and: w('and think'), think: w('think'),
    just: w('just a glass'), glass: w('glass'), water: w('water') };
  T.lid0 = T.open - 0.05; T.lid1 = T.laptop + 0.35;     // the lid lifts across "open the laptop"
  T.turn0 = T.just - 0.3; T.turn1 = T.glass + 0.05;     // c_sideeye: the camera turns to the doorway, arriving on "glass"
  return (p01_t = T);
}

// ---------- 2. the street (one world function of t): the block of flats, the one lit window, the hero at his desk inside ----------
function p01_street(t, cam) {
  const P = STREET.at.window.p;
  PLACES.street(t, { cam, lit: 'one', dishes: 4,
    inside: () => S3D.person('hero', HERO, [P[0], P[1], P[2] + 0.05], { t, pose: 'sit', look: -0.15, lookY: 0.35, light: -1 }) });
}

// ---------- 3. home (one world function of t): the desk end of the flat; the calendar chalk; the hero at the desk ----------
function p01_lid(t) { const T = p01_T(); return t < T.lid0 ? 0 : easeOut(clamp((t - T.lid0) / (T.lid1 - T.lid0))); }
function p01_calendar(t, chk = true) {   // chk false: the calendar is only soft background (c_laptop push slides it past the frame edge)
  const T = p01_T(), S = HOME.S;
  HOME.write('calendar', () => {
    surfText(S, 'calendar', 'report', 0.36, 0.2, 0.095, { t0: T.start - 0.05, dur: 0.42, name: 'p01 report', check: chk });
    if (t >= T.friday - 0.08) { surfText(S, 'calendar', 'fri', 4.5 / 7, 0.3, 0.06, { align: 'center', t0: T.friday - 0.06, dur: 0.2, name: 'p01 fri', check: chk });
      surfMark(S, 'calendar', 'ring', 4.5 / 7, 2.5 / 5, 0.15, CN.chalk, { lw: 3, w: 0.78 / 7 * 1.02, h: 0.79 / 5 * 0.98, t0: T.friday - 0.08, dur: 0.5, check: false }); }
  });
}
function p01_hero(t, dx = 0) {
  const T = p01_T(), opening = t > T.lid0 - 0.3 && t < T.lid1 + 0.15;
  const look = t > T.and ? -1 : (t > T.read ? 0 : -0.1);
  const lookY = t > T.read - 0.05 && t < T.and ? 0.75 : (t > T.lid1 ? 0.35 : 0.15);
  const sp = HOME.at.seat.p; return S3D.person('hero', HERO, [sp[0] + dx, sp[1], sp[2]], { t, pose: [[T.t0, 'sit'], [T.lid0 - 0.3, 'typing'], [T.lid1 + 0.15, 'sit']], blend: 0.35, tap: 0,
    look, lookY, brow: t > T.and ? 0.35 : 'flat', lid: opening ? 0.45 : (t > T.lid1 ? 0.55 : 0.5), mouth: -0.1, light: -1 });
}
// the tap drip in the dark kitchen is a SOUND only (pop-bubble x2): a drawn drop at the doorway was a few px and read as a door knob
// (crop 8 Dec, 9.7 s), and no tap shows through the doorway, so it was cut.
// the laptop screen's cold light on his face: a soft cool wash from below-front (the screen sits low in front of him), modest, only
// while the screen is on (the place lights the screen at lid > 0.5); drawn after the render over the standee's head
function p01_faceGlow(st, lid, k = 1) {
  if (!st || !st.head || lid <= 0.5) return; const c = S3D.toScreen(st.head); if (!(c[2] > 0.1)) return;
  const r = S3D.ppm(st.head) * 0.17, a = k * clamp((lid - 0.5) / 0.3), cy = c[1] + 0.45 * r;
  const tint = X.createRadialGradient(c[0], cy, 0, c[0], cy, 1.5 * r);        // multiply: the off-white face turns cool, the dark stays dark
  tint.addColorStop(0, `rgba(150,182,212,${0.6 * a})`); tint.addColorStop(0.6, `rgba(165,192,218,${0.35 * a})`); tint.addColorStop(1, 'rgba(180,200,220,0)');
  const lift = X.createRadialGradient(c[0], c[1] + 1.1 * r, 0, c[0], c[1] + 1.1 * r, 1.6 * r);   // a faint cold lift under the chin
  lift.addColorStop(0, `rgba(70,95,120,${0.22 * a})`); lift.addColorStop(1, 'rgba(70,95,120,0)');
  X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = tint; X.fillRect(c[0] - 2 * r, c[1] - 1.6 * r, 4 * r, 4 * r);
  X.globalCompositeOperation = 'screen'; X.fillStyle = lift; X.fillRect(c[0] - 2 * r, c[1] - 1.2 * r, 4 * r, 4.4 * r); X.restore();
}
// a thin lamp-side highlight along the lid's top back edge (the lamp is screen-left from the laptop camera), so the lid is not a flat slab
function p01_lidEdge(lid) {
  const H = [5.72, 0.772, -1.55], a = lerp(-Math.PI / 2 + 0.03, 0.26, lid), ca = Math.cos(a), sa = Math.sin(a), x = -0.013, y = 0.234;
  const P = z => S3D.toScreen([H[0] + x * ca - y * sa, H[1] + x * sa + y * ca, H[2] + z]), p0 = P(-0.165), p1 = P(0.165);
  if (!(p0[2] > 0.1 && p1[2] > 0.1)) return; const g = X.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
  g.addColorStop(0, 'rgba(176,172,164,0.5)'); g.addColorStop(0.6, 'rgba(150,147,140,0.18)'); g.addColorStop(1, 'rgba(140,137,130,0.05)');
  X.save(); X.strokeStyle = g; X.lineCap = 'round'; X.lineWidth = Math.max(2, S3D.ppm(H) * 0.006); X.beginPath(); X.moveTo(p0[0], p0[1]); X.lineTo(p1[0], p1[1]); X.stroke(); X.restore();
}
// the chair scoots with the hero (heroDx) so he sits ON it
function p01_home(t, cam, o = {}) {
  const lid = p01_lid(t); let st = null;
  PLACES.home(t, { area: 'desk', cam, lid, dishes: 4, phone: false, light: o.kitchen ?? 0, kitchenGlow: o.kitchenGlow, doorSpill: o.doorSpill,
    behind: () => { if (o.lampP) S3D.light(HOME.S, 'L2', { p: o.lampP }); if (o.heroDx) HOME.S.R.chair.position.x += o.heroDx; st = p01_hero(t, o.heroDx ?? 0); }, back: () => p01_calendar(t, o.chk ?? true),
    front: () => { if (o.face) p01_faceGlow(st, lid, o.face); if (o.edge) p01_lidEdge(lid); } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P01_C = {
  winA: cam3([1.2, 1.7, 25], [0, 8.8, 0], 42, { focus: 25, range: 8, haze: 0.2 }),                 // the street wide, looking up at the block
  winB: cam3([-0.55, 6.6, 16], [-1.2, 9.9, -0.6], 31, { focus: 16.5, range: 5, haze: 0.15 }),     // craned up, pushed in
  winC: cam3([-0.8, 10.55, 12.4], [-1.25, 9.9, -1.0], 21, { focus: 13.4, range: 3 }),             // the lit window framing him (sill clear)
  calA: cam3([5.2, 1.5, -2.4], [7.6, 1.5, -2.45], 34, { range: 0.8, dof: 2 }),                   // the calendar, front on (its edges on the wall)
  lapA: cam3([5.2, 1.02, -1.5], [6.45, 1.22, -1.55], 38, { range: 0.6, dof: 3 }),                  // from behind the screen, low: the lid's back fills the bottom
  lapB: cam3([5.38, 1.02, -1.53], [6.45, 1.24, -1.55], 35, { range: 0.6, dof: 3 }),
  sideA: cam3([7.3, 1.25, 2.3], [6.2, 1.18, -1.3], 30, { range: 1.2, dof: 3 }),                    // medium on the hero from the window side
  sideB: cam3([7.25, 1.24, 2.25], [4.04, 1.12, -1.58], 50, { focus: 10.4, range: 2.5, dof: 3 }),      // turned left: hero right third, the doorway left third
};

// ---------- 5. views ----------
VIEW('c_window', (t, V) => {        // from the street: crane-up push into the one lit window; a zoom pulse toward it on "one job"
  const T = p01_T(); let c = S3D.keys(t, [[V.t, P01_C.winA], [T.job - 0.1, P01_C.winB, 'smooth'], [V.t1, P01_C.winC, 'smooth']]);
  c = S3D.pulse(c, t, T.job, 0.05);
  p01_street(t, c);
});
VIEW('c_calendar', (t, V) => {      // insert, front on: 'report' chalks on, a ring closes round Friday (slow push, a pulse on Friday)
  const T = p01_T(); let c = S3D.push(P01_C.calA, V.u, 0.06); c = S3D.pulse(c, t, T.friday + 0.2, 0.035);
  p01_home(t, c);
});
VIEW('c_laptop', (t, V) => {        // from behind the screen: the lid lifts, cold glow on his deadpan face, eyes drop on "read"
  const c = S3D.keys(t, [[V.t, P01_C.lapA], [V.t1, P01_C.lapB]]);
  p01_home(t, c, { chk: false, face: 1, edge: true });
});
VIEW('c_sideeye', (t, V) => {       // he side-eyes left; dutch creeps in; the camera turns to the dark doorway, focus racks to it
  const T = p01_T(), dH = 3.95, dD = 10.4;
  let c = S3D.keys(t, [[V.t, P01_C.sideA], [T.turn0, S3D.push(P01_C.sideA, 1, 0.05)], [T.turn1, P01_C.sideB], [V.t1, S3D.push(P01_C.sideB, 1, 0.04)]]);
  c = S3D.dutch(c, -5 * ease(clamp(V.u * 1.3)));
  c = { ...c, focus: S3D.rack(t, T.turn0 + 0.1, 0.5, dH, dD) };
  p01_home(t, c, { kitchen: 1, kitchenGlow: 1, face: 0.6, lampP: [6.4, 0.95, -1.6], heroDx: -0.22 });   // he scoots up to the laptop (billboard figure seen side-on: 0.7 m read as far off)   // lamp light moved off the back wall: its pool read as a halo behind his head
});

SHOT('p01', {
  plan(S) {
    const T = p01_T();
    // swoosh cut 10 Dec: sfx(T.job, 'short-wind-swoosh', 0.12);                   // the zoom pulse at the window
    sfx(T.start - 0.05, 'chalk-word', 0.22);                // 'report' chalked
    sfx(T.friday - 0.08, 'chalk-circle', 0.22);               // the ring round Friday
    sfx(T.lid0 + 0.05, 'lock-tap', 0.18);                    // the lid unlatches
    sfx(T.and - 0.1, 'pop-bubble', 0.1);                     // the tap drips in the kitchen
    // swoosh cut 10 Dec: sfx(T.turn0, 'whoosh-air', 0.12);                        // the camera turns to the doorway
    sfx(T.water + 0.05, 'pop-bubble', 0.12);                 // and drips again
  },
  amb: [{ name: 'suspense-ambience', gain: 0.05 }],   // wind cut 10 Dec (owner): city-night removed
});
