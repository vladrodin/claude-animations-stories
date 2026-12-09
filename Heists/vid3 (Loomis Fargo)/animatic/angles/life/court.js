// Background life: the federal courtroom, Western District of North Carolina (plate court_room), 25 Nov rollout, owner-approved plan.
// ONE layout, in the world coordinates of lf_court (floor line y 510, judge's bench x 378-902, clock at 1090,130).
// The middle of the room below the bench stays clear (the WESTERN DISTRICT tag, the gavel and Ghantt live there), so:
//   - LEFT of the bench: the public gallery: five muted people seated on a pew behind the bar (a wooden partition hides
//     their legs), facing the bench; they shift, one turns to whisper to her neighbour, one nods, one adjusts his glasses;
//   - RIGHT of the bench, below it: the court stenographer typing at a small desk (her legs behind the desk front);
//   - under the clock: a side door, and the bailiff standing beside it, who glances up at the clock now and then
//     (the eye-catcher).
// Every court angle draws it through lf_courtLife():
//   - lf_court(t) (court_wide, gavel_court, ghantt_dock, and every tally close-up via a4_courtBackdrop) draws it in world
//     coordinates. Behind the tally board only the edges show (gallery at left, door and bailiff at right; the stenographer
//     sits under the board).
//   - court_rest:campbell_dock builds its own side-angle room, so it calls lf_courtLife with its camera: people placed by the
//     bench (gallery, stenographer) follow the bench (centre 640 -> 340, x1.08); the door and bailiff follow the clock
//     (1090 -> 1110). There the gallery is off frame left, the stenographer sits just right of the bench, the bailiff by the
//     door at right.
//   - court_main:court_seal (close-up on the seal tilting down to the judge) frames all of it out (below and beside the frame).
const LF_COURT_LIFE = {
  floor: 510,
  gallery: {
    pew: [16, 282, 416],             // pew back: x0, x1, top (behind them)
    bar: [10, 286, 462],             // the bar in front of them: x0, x1, rail top (partition down to the floor); ends x<=292 so campbell_dock frames it all out
    seatY: 484, s: 0.42,
    people: [                        // extra index, x (they face the bench at right)
      { i: 0, x: 36 },
      { i: 3, x: 90 },                // leans in to listen
      { i: 1, x: 144 },               // turns to whisper to her left neighbour now and then
      { i: 2, x: 198 },               // glasses: nods slowly
      { i: 4, x: 252 },
    ],
  },
  steno: { x: 966, s: 0.5, desk: [914, 994], deskTop: 470 },   // faces left (toward the witness / the well), types on the machine
  door: { x0: 1078, x1: 1146, top: 334 },
  bailiff: { x: 1200, s: 0.56 },
  clock: { x: 1090, y: 130 },
  bailiffLook: { period: 5.9, phase: 4.9, dur: 1.6 },          // glance at the clock: turn + lean, then back (lands in gavel_court, ghantt_dock, campbell_dock)
  whisper: { period: 9.1, phase: 2.2, dur: 2.2 },            // lands in gavel_court and ghantt_dock
  nod: { period: 6.4, phase: 1.1, dur: 0.9 },
  hidden: ['tally_top', 'tally_mck', 'court_main_cut4', 'tally_row3', 'tally_row4', 'tally_row5'],   // stenographer under the tally board
};
const LF_COURT_STENO = { col: '#5e5470', col2: '#e8e4ee', hair: 'bob', hairCol: '#2a1e18', skin: '#e6bf9e', legCol: '#33303c', shoe: '#22202a' };
const LF_COURT_BAILIFF = { col: '#3a4458', col2: '#d8dde4', tie: '#1e2430', badge: '#9c8c56', hair: 'short', hairCol: '#2a2420', skin: '#b98a66', legCol: '#3c3f48', shoe: '#18181c' };

// smooth 0..1..0 pulse inside a repeating window (global time)
function lf_courtPulse(t, p) {
  const u = lf_loop(t, p.period, p.phase) * p.period;
  if (u > p.dur) return 0;
  const k = u / p.dur, ramp = 0.22;
  return ease(clamp(Math.min(k / ramp, (1 - k) / ramp)));
}
function lf_courtSeen(x, y) {
  const m = X.getTransform(), px = m.a * x + m.c * y + m.e, py = m.b * x + m.d * y + m.f;
  return px > 0 && px < X.canvas.width && py > 0 && py < X.canvas.height;
}
// draw fn in world coords around anchor ax (on the floor line), placed by the map at map(ax) and scaled k
function lf_courtAt(ax, map, k, fn) {
  const F = LF_COURT_LIFE.floor;
  X.save(); X.translate(map(ax), F); X.scale(k, k); X.translate(-ax, -F); fn(); X.restore();
}

// o.bench / o.kb: map + scale for things placed by the bench; o.wall / o.kw: for things placed by the clock (default: world)
function lf_courtLife(t, o = {}) {
  const L = LF_COURT_LIFE, F = L.floor, id = x => x;
  const mb = o.bench || id, kb = o.kb || 1, mw = o.wall || id, kw = o.kw || 1;

  // --- public gallery: pew, five seated people, the bar in front ---
  const G = L.gallery;
  lf_courtAt((G.bar[0] + G.bar[1]) / 2, mb, kb, () => {
    rr(G.pew[0], G.pew[2], G.pew[1] - G.pew[0], G.seatY - G.pew[2] + 4, 5); fs('#4a3626', 3);   // pew back
    line(G.pew[0] + 6, G.pew[2] + 10, G.pew[1] - 6, G.pew[2] + 10, 2, 'rgba(0,0,0,.25)');
    const wh = lf_courtPulse(t, L.whisper), nd = lf_courtPulse(t, L.nod);
    G.people.forEach((p, n) => {
      const sway = Math.sin(t * 0.45 + n * 1.9) * 1.6;                 // slow shifting on the pew
      let f = 0.55, dy = 0;
      if (n === 2) f = lerp(0.55, -0.9, wh);                            // turns to her neighbour
      if (n === 1) f = lerp(0.55, 0.85, wh);                            // he leans in to listen
      if (n === 3) dy = Math.sin(clamp(nd) * Math.PI * 2) * 1.6;        // a slow nod
      lf_extra(p.i, { x: p.x + sway + (n === 1 ? wh * 3 : 0), y: G.seatY + dy, s: G.s, face: f, pose: 'sit', t: t + n * 0.9 });
    });
    // the bar: rail + panel down to the floor (hides their legs)
    rr(G.bar[0], G.bar[2] + 8, G.bar[1] - G.bar[0], F - G.bar[2] - 8, 2); fs('#5a3c26', 3);
    for (let x = G.bar[0] + 36; x < G.bar[1] - 10; x += 48) line(x, G.bar[2] + 16, x, F - 6, 2, 'rgba(0,0,0,.25)');
    rr(G.bar[0] - 6, G.bar[2], G.bar[1] - G.bar[0] + 12, 12, 4); fs('#7a5436', 3);
  });

  // --- stenographer at her desk, right of the bench ---
  const S = L.steno;
  lf_courtAt(S.x, mb, kb, () => {
    const [d0, d1] = S.desk, dt = S.deskTop;
    // stenotype machine on the desk (her hands rest on its keys), a fold of paper tape feeding out the back
    rr(d0 + 6, dt - 22, 12, 10, 2); fs('#efe9da', 2);
    rr(d0 + 2, dt - 12, 32, 12, 3); fs('#2e3038', 2.5);
    lf_extra(1, Object.assign({}, LF_COURT_STENO, { x: S.x, y: F, s: S.s, face: -1, pose: 'write', t }));
    // desk: top + front panel (hides her legs)
    rr(d0 - 4, dt, d1 - d0 + 8, 8, 3); fs('#7a5436', 2.5);
    rr(d0, dt + 8, d1 - d0, F - dt - 8, 2); fs('#5e3e28', 2.5);
  });
  if (!(window.CUR && L.hidden.includes(window.CUR.angle))) {
    const [d0] = S.desk; let seen = false;
    lf_courtAt(S.x, mb, kb, () => { seen = lf_courtSeen(d0 + 18, S.deskTop - 6); });
    if (seen) lf_sfx('typing');
  }

  // --- side door under the clock, and the bailiff beside it ---
  const D = L.door, B = L.bailiff;
  lf_courtAt(D.x0, mw, kw, () => {
    rr(D.x0 - 6, D.top - 6, D.x1 - D.x0 + 12, F - D.top + 6, 3); fs('#2e2018', 2.5);       // frame
    rr(D.x0, D.top, D.x1 - D.x0, F - D.top, 2); fs('#5e3e28', 2.5);                       // door
    rr(D.x0 + 10, D.top + 14, D.x1 - D.x0 - 20, 60, 3); fs(null, 2);
    rr(D.x0 + 10, D.top + 90, D.x1 - D.x0 - 20, 70, 3); fs(null, 2);
    circ(D.x0 + 10, D.top + 98, 4); fs('#c8a248', 1.5);                                    // brass knob (hinge side right)
  });
  lf_courtAt(B.x, mw, kw, () => {
    const g = lf_courtPulse(t, L.bailiffLook);
    // he looks out over the room; now and then he turns and leans back a touch to glance up at the clock (up-left)
    X.save(); X.translate(B.x, F); X.rotate(-0.045 * g); X.translate(-B.x, -F);
    person(Object.assign({ extra: 1 }, LF_COURT_BAILIFF, { x: B.x, y: F, s: B.s, face: lerp(-0.25, -1, g), t: t + 0.4 }));
    X.restore();
  });
}
