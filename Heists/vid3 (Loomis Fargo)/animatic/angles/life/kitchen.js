// Background life for the trailer kitchen (25 Nov rollout, owner-approved plan).
// Only the cast is in this room: no extras. Three small things, each on ONE world spot (LF_KITCHEN_LIFE), drawn by
// lf_kitchenLife(t) right after the kitchen backdrop in every kitchen angle (lf_kitchen, and the michelle_glimpse /
// napkin_plan / pitch_beach angles that build the room from a1_kitchenBack / a1_kitchenRoom), so zoomed angles see them
// in the same place under their own camera:
//  - the box TV (already on the wall at the left) now stands on a low counter; its screen flickers and throws a soft
//    changing blue glow on the wall around it;
//  - a stovetop kettle on the counter, right of the TV, steaming;
//  - a cat asleep on top of the warm TV (the counter right of the TV is too tight beside Steve's chair), breathing,
//    with one slow tail flick every ~9 s.
// Nothing is on the table, nothing sits behind a cast head. Sound: 'kettle' once, in michelle_glimpse:kitchen_wide.
const LF_KITCHEN_LIFE = {
  counter: { x: 30, y: 400, w: 252, floor: 490 },   // TV box sits on it (TV: 90..230 x, 290..400 y)
  tv: { x: 104, y: 304, w: 96, h: 78, cx: 152, cy: 343 },
  kettle: [246, 400],   // base centre on the counter top, just right of the TV and well left of Steve's head (world x ~297+)
  cat: [150, 290],      // belly on the TV top, over the TV's middle
  tailPeriod: 9, tailPhase: 4,
  kettleSfx: 'michelle_glimpse:kitchen_wide',
};

function lf_kitchenLife(t, o = {}) {   // o.dim: the room's night shade (two_blind_spots:kitchen_night), so the life sits in the same light
  const L = LF_KITCHEN_LIFE, C = L.counter;
  X.save(); if (o.dim) X.filter = `brightness(${(1 - o.dim).toFixed(3)})`;
  // --- low counter under the TV (cabinet front down to the floor line)
  rr(C.x, C.y, C.w, C.floor - C.y + 4, 3); fs('#5e5246', 3);
  rr(C.x - 6, C.y - 2, C.w + 12, 14, 3); fs('#b9ae96', 3);
  for (let k = 0; k < 3; k++) { const dx = C.x + 10 + k * (C.w - 20) / 3; rr(dx, C.y + 22, (C.w - 20) / 3 - 8, 56, 3); fs('#54493e', 2); circ(dx + (C.w - 20) / 3 - 22, C.y + 50, 3.5); fs('#c9b98e', 1.5); }
  // the TV box redrawn over the counter (same spot/size as the set's TV) so it sits ON it
  rr(90, 290, 140, 110, 10); fs('#3e434e', 3);
  // --- flickering TV picture + soft changing glow on the wall
  const step = Math.floor(t * 5), r1 = rnd(step * 7 + 1), r2 = rnd(step * 7 + 4);
  const hue = [[120, 170, 230], [150, 200, 240], [200, 210, 225], [110, 190, 200], [170, 150, 220]][Math.floor(r1 * 5)];
  const lum = 0.75 + 0.25 * r2 + 0.06 * Math.sin(t * 31);
  const col = hue.map(v => Math.round(v * lum));
  glow(L.tv.cx, L.tv.cy, 150 + 20 * r2, `rgba(${col[0]},${col[1]},${col[2]},A)`, 0.12 + 0.08 * r2);
  rr(L.tv.x, L.tv.y, L.tv.w, L.tv.h, 6); fs(`rgb(${col[0]},${col[1]},${col[2]})`, 2);
  X.save(); rr(L.tv.x, L.tv.y, L.tv.w, L.tv.h, 6); X.clip();   // a vague moving picture: a bright blob and a scan band
  ell(L.tv.x + 30 + 36 * r1, L.tv.y + 44, 22, 16); X.fillStyle = 'rgba(255,255,255,.22)'; X.fill();
  X.fillStyle = 'rgba(255,255,255,.10)'; X.fillRect(L.tv.x, L.tv.y + ((t * 40) % (L.tv.h + 20)) - 10, L.tv.w, 8);
  X.restore();
  circ(214, 330, 5); fs('#2a2e36', 1.5); circ(214, 350, 5); fs('#2a2e36', 1.5);   // knobs
  line(140, 290, 124, 262, 2.5, '#2a2e36'); line(166, 290, 186, 260, 2.5, '#2a2e36');   // rabbit-ear antenna
  // --- kettle on the counter, steaming
  const [kx, ky] = L.kettle;
  X.save(); X.translate(kx, ky); X.scale(0.8, 0.8); X.translate(-kx, -ky);   // small kettle: steam stays clear of Steve's head
  ell(kx, ky + 1, 26, 4); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill();
  X.beginPath(); X.moveTo(kx - 22, ky); X.quadraticCurveTo(kx - 26, ky - 34, kx, ky - 36); X.quadraticCurveTo(kx + 26, ky - 34, kx + 22, ky); X.closePath(); fs('#8f9aa6', 2.5);
  poly([[kx + 16, ky - 14], [kx + 36, ky - 30], [kx + 38, ky - 26], [kx + 20, ky - 6]]); fs('#8f9aa6', 2.5);   // spout
  X.beginPath(); X.arc(kx, ky - 38, 15, Math.PI * 1.05, Math.PI * 1.95); X.lineWidth = 4; X.strokeStyle = '#2a2a2e'; X.stroke();   // handle
  circ(kx, ky - 37, 4); fs('#2a2a2e', 1.5);
  X.restore();
  X.save(); X.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const u = lf_loop(t, 2.4, k * 0.8), a = Math.sin(u * Math.PI) * 0.34;
    if (a <= 0.01) continue;
    X.beginPath();
    for (let i = 0; i <= 8; i++) { const s = i / 8, y = ky - 26 - (u * 44 + s * 30), x = kx + 28 - u * 14 - s * 6 + Math.sin(s * 5 + t * 2.3 + k) * (4 + s * 7); i ? X.lineTo(x, y) : X.moveTo(x, y); }
    X.lineWidth = 6; X.strokeStyle = `rgba(240,238,232,${a.toFixed(3)})`; X.stroke();
  }
  X.restore();
  const c = window.CUR;
  if (c && c.shot + ':' + c.angle === L.kettleSfx && c.tc >= 0.3) lf_sfx('kettle');
  // --- cat asleep on top of the TV: breathing, one slow tail flick now and then
  const [cx, cy] = L.cat, br = 1 + 0.045 * Math.sin(t * 2.0);
  const fk = lf_loop(t, L.tailPeriod, L.tailPhase), flick = fk < 0.12 ? Math.sin(fk / 0.12 * Math.PI) : 0;
  X.save(); X.translate(cx, cy);
  X.save(); X.scale(1, br); ell(4, -14, 32, 15); X.restore(); fs('#8a7258', 2.5);   // curled body, rises and falls
  // tail wraps round the front of the curled body; its tip lifts on a flick
  X.beginPath(); X.moveTo(34, -10); X.quadraticCurveTo(34, 3, 8, 1); X.quadraticCurveTo(-2, 0 - 6 * flick, -4 + 8 * flick, -3 - 16 * flick);
  X.lineWidth = 9; X.lineCap = 'round'; X.strokeStyle = INK; X.stroke(); X.lineWidth = 5.5; X.strokeStyle = '#8a7258'; X.stroke();
  ell(10, -18 * br, 14, 5); X.fillStyle = 'rgba(60,44,30,.35)'; X.fill();   // tabby stripe
  const hy = -14 - 3 * (br - 1) * 10;
  poly([[-30, hy - 10], [-26, hy - 22], [-19, hy - 12]]); fs('#8a7258', 2);   // ears
  poly([[-16, hy - 12], [-10, hy - 22], [-6, hy - 10]]); fs('#8a7258', 2);
  circ(-20, hy, 12); fs('#8a7258', 2.5);   // head tucked on its paws
  X.beginPath(); X.arc(-24, hy + 1, 3.5, 0.15 * Math.PI, 0.85 * Math.PI); X.lineWidth = 1.8; X.strokeStyle = INK; X.stroke();   // shut eyes
  X.beginPath(); X.arc(-14, hy + 1, 3.5, 0.15 * Math.PI, 0.85 * Math.PI); X.stroke();
  X.restore();
  X.restore();
}
