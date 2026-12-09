// Background life: the FBI Charlotte evidence-board office (plate fbi_board), 25 Nov rollout, owner-approved plan.
// ONE layout, in the world coordinates of the office wides (lf_fbi and a4_clockOffice share them: wall line y 500,
// corkboard x 180-1100). The only wall that is free in every office angle is the strip LEFT of the board (x 0-176):
// the right wall holds the wall phone and agent B in the fbi_clock angles, and the cast stand at x 310-340 and 980-1080.
// So the back of the office opens there: a pass-through (open interior window over a half wall) into the agents' bullpen,
// and all the life sits behind it:
//   - two agents at their desks behind the half wall: one typing at a beige computer (left), one on the desk phone (right);
//   - a coffee mug on the desk with steam curling off it, and the phone's second-line light blinking (the eye-catchers);
//   - in the far aisle, behind the desks, an agent crosses with a file box (enters and leaves behind the window jambs);
//   - the phone agent flips a page of his notepad now and then, taking notes on the call (papers).
// Every office angle draws it through lf_fbiOfficeLife(t): lf_fbi (vcr_screen, agent_bust, board_wide, the fbi_ledger
// close-ups) and the two angles that build their own office backdrop (board_blank, a4_clockOffice for every fbi_clock angle).
// Close-ups on other backdrops (vcr_hand, monitor_cu, monitor_star, the desk insert, map_mx) do not show this wall.
// lf_fbi is also the backdrop of the listening room and the interview table: life is drawn only in the three office shots.
const LF_FBI_OFFICE = {
  shots: ['fbi_watches_tape', 'fbi_ledger', 'fbi_clock'],
  win: { x: 46, y: 262, w: 122, sill: 452 },      // the opening (inside edges); jambs 8 px outside; half wall from the sill to the floor line 500
  bullpen: { wall: '#2b3445', floor: '#363d4c', floorY: 388 },
  deskTop: 446,                                   // desk top just behind the sill: everything on the desks sits on this line
  typer: { x: 74, y: 476, s: 0.32 },              // types at the computer, faces right (legs hidden by the half wall)
  pc: { x: 102 },                                 // beige monitor + keyboard
  phoner: { x: 146, y: 476, s: 0.32 },            // on the desk phone, faces left (toward the typer)
  phone: { x: 124 },                              // desk phone base, line light blinks
  mug: { x: 56 },                                 // coffee mug, steam
  pad: { x: 156 },                                // notepad at the phoner's free hand
  walker: { y: 388, s: 0.24, from: 196, to: 18, period: 11, phase: 4, speed: 52 },   // far aisle, right to left, feet above the sitters' heads
  typing: { period: 5.2, on: 0.68, phase: 0.7 }, // typing bursts and short pauses
  flip: { period: 8.5, phase: 2.3, dur: 0.5 },   // notepad page flip
};
const LF_FBI_TYPER = { col: '#3c4250', col2: '#dfe3ea', tie: '#4a3a3a', hair: 'short', hairCol: '#3a2e26', skin: '#d9a982', legCol: '#262a34', shoe: '#1a1a1e' };
const LF_FBI_PHONER = { col: '#4a4640', col2: '#e2ddd2', tie: '#3a4458', hair: 'bob', hairCol: '#2a1e18', skin: '#c99a76', legCol: '#2e2c2a', shoe: '#1e1c1a' };
const LF_FBI_WALKER = { col: '#3e4656', col2: '#dfe6ee', tie: '#4a3434', hair: 'grey', glasses: 1, skin: '#e8bc98', legCol: '#262c38', shoe: '#18181e' };

function lf_fbiOfficeOn() { const c = window.CUR; return !c || LF_FBI_OFFICE.shots.includes(c.shot); }
// is this world point inside the frame under the current camera? (sound markers only for what is on screen)
function lf_fbiSeen(x, y) {
  const m = X.getTransform(), px = m.a * x + m.c * y + m.e, py = m.b * x + m.d * y + m.f;
  return px > 0 && px < X.canvas.width && py > 0 && py < X.canvas.height;
}

function lf_fbiOfficeLife(t) {
  if (!lf_fbiOfficeOn()) return;
  const L = LF_FBI_OFFICE, Wn = L.win, dy = L.deskTop, T = L.typer, P = L.phoner;
  // --- the bullpen beyond the opening (clipped to it) ---
  X.save(); X.beginPath(); X.rect(Wn.x, Wn.y, Wn.w, Wn.sill - Wn.y); X.clip();
  X.fillStyle = L.bullpen.wall; X.fillRect(Wn.x, Wn.y, Wn.w, 300);
  X.fillStyle = L.bullpen.floor; X.fillRect(Wn.x, L.bullpen.floorY, Wn.w, 120);
  X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(Wn.x, L.bullpen.floorY, Wn.w, 3);
  rr(Wn.x - 10, 280, Wn.w + 20, 8, 3); fs('#e6eef8', 1.5);                      // strip light on the far wall
  glow(Wn.x + Wn.w / 2, 296, 90, 'rgba(220,235,255,A)', 0.16);
  // far aisle: an agent crosses with a file box, entering and leaving behind the jambs (global time: same spot across cuts)
  const Wk = L.walker, wu = lf_loop(t, Wk.period, Wk.phase) * Wk.period, wd = (Wk.from - Wk.to) / Wk.speed;
  if (wu < wd) {
    const wx = Wk.from - wu * Wk.speed;
    lf_extra(2, Object.assign({}, LF_FBI_WALKER, { x: wx, y: Wk.y, s: Wk.s, face: -1, walk: t * 5, pose: 'carry', t,
      hold: (hx, hy) => { rr(hx - 30, hy - 26, 50, 36, 3); fs('#cdb88c', 3); line(hx - 30, hy - 16, hx + 20, hy - 16, 2.5); rr(hx - 12, hy - 8, 14, 6, 3); fs('#5a4a32', 0); } }));
  }
  // the two agents at their desks (their legs are behind the half wall)
  const Ty = L.typing, tu = lf_loop(t, Ty.period, Ty.phase), typing = tu < Ty.on;
  const typT = typing ? t : t - (tu - Ty.on) * Ty.period;   // hands rest between bursts
  lf_extra(0, Object.assign({}, LF_FBI_TYPER, { x: T.x, y: T.y, s: T.s, face: 1, pose: 'write', eyes: 'dot', t: typT }));
  lf_extra(1, Object.assign({}, LF_FBI_PHONER, { x: P.x, y: P.y, s: P.s, face: -1, pose: 'phone', mouth: lf_loop(t, 3.1) < 0.6 ? 'talk' : undefined, t: t + 1.9 }));
  // handset at his ear, drawn over the head as on agent B's wall phone (a4_clockOffice), mirrored: he faces left
  X.save(); X.translate(P.x, P.y); X.scale(P.s, P.s);
  X.save(); X.translate(-54, -196); X.rotate(-0.12); rr(-9, -30, 18, 60, 8); fs('#1c2028', 2.5); X.restore();
  line(-28, -128, -60, -178, 5); mitten(-64, -184, LF_FBI_PHONER.skin);
  X.restore();
  // desk top behind the sill, and what stands on it
  X.fillStyle = '#5e4a38'; X.fillRect(Wn.x, dy - 2, Wn.w, Wn.sill - dy + 2);
  const C = L.pc.x;   // beige computer: monitor faces the typer
  rr(C - 13, dy - 30, 26, 24, 3); fs('#cfc6ae', 2.5);
  rr(C - 9, dy - 26, 11, 16, 2); fs(typing && Math.sin(t * 9) > 0 ? '#3e6e5a' : '#2f564a', 1.5);
  rr(C - 6, dy - 7, 12, 5, 1); fs('#bdb49c', 1.5);
  rr(C - 26, dy - 4, 20, 4, 1); fs('#d8d0ba', 1.5);                             // keyboard under the typer's hands
  // desk phone: coiled cord up to the handset, second-line light blinking
  const Ph = L.phone.x, hsx = P.x - 54 * P.s, hsy = P.y - 168 * P.s;
  rr(Ph - 9, dy - 8, 18, 8, 2); fs('#2a2e36', 2);
  X.save(); X.strokeStyle = '#14171f'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(Ph - 4, dy - 6);
  for (let i = 1; i <= 14; i++) { const u = i / 14; X.lineTo(lerp(Ph - 4, hsx, u) + Math.sin(u * 34) * 1.3, lerp(dy - 6, hsy, u) + Math.sin(Math.PI * u) * 6); }
  X.stroke(); X.restore();
  const blink = lf_loop(t, 1.0) < 0.5;
  circ(Ph + 5, dy - 4, 2.5); fs(blink ? '#ff5a3a' : '#5a2a22', 0);
  if (blink) glow(Ph + 5, dy - 4, 12, 'rgba(255,110,70,A)', 0.85);
  // notepad at the phoner's free hand; a page flips now and then (he is taking notes on the call)
  const Pd = L.pad.x, F = L.flip, fu = lf_loop(t, F.period, F.phase) * F.period;
  rr(Pd - 8, dy - 3, 16, 3, 1); fs('#f2eee2', 1.2);
  if (fu < F.dur) {
    const k = fu / F.dur;
    X.save(); X.translate(Pd - 8, dy - 3); X.scale(1, Math.abs(Math.cos(Math.PI * k)) * 0.8 + 0.2);
    rr(0, k < 0.5 ? -10 : 0, 16, 10, 1); fs('#faf6ea', 1.2); X.restore();
    circ(Pd + 6, dy - 5, 8.5 * P.s); fs(LF_FBI_PHONER.skin, 1.2);   // his free hand turns the page (a mitten at his scale)
    if (lf_fbiSeen(Pd, dy)) lf_sfx('papers');
  }
  // coffee mug with steam
  const M = L.mug.x;
  rr(M - 5, dy - 9, 10, 9, 2); fs('#e9e2d2', 1.8);
  X.beginPath(); X.arc(M - 6, dy - 5, 3, Math.PI * 0.5, Math.PI * 1.5); X.lineWidth = 1.8; X.strokeStyle = INK; X.stroke();
  X.save(); X.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const u = lf_loop(t, 2.6, k * 0.87), a = Math.sin(u * Math.PI) * 0.5;
    if (a <= 0.02) continue;
    X.beginPath();
    for (let i = 0; i <= 8; i++) { const s = i / 8, y = dy - 10 - (u * 22 + s * 16), x = M - 2 + k * 2 + Math.sin(s * 5 + t * 2.3 + k) * (2 + s * 3); i ? X.lineTo(x, y) : X.moveTo(x, y); }
    X.lineWidth = 2.6; X.strokeStyle = `rgba(240,236,226,${a.toFixed(3)})`; X.stroke();
  }
  X.restore();
  X.restore();
  // --- half wall, sill and the opening's frame (over the clip edges, so the walker comes and goes behind the jambs) ---
  rr(Wn.x - 8, Wn.sill, Wn.w + 16, 500 - Wn.sill, 0); fs('#283042', 2.5);
  line(Wn.x + Wn.w / 2, Wn.sill + 10, Wn.x + Wn.w / 2, 494, 2, 'rgba(0,0,0,.25)');
  rr(Wn.x - 12, Wn.sill - 4, Wn.w + 24, 9, 2); fs('#4f5666', 2.5);
  rr(Wn.x - 8, Wn.y - 8, 8, Wn.sill - Wn.y + 4, 2); fs('#454b58', 2.5);
  rr(Wn.x + Wn.w, Wn.y - 8, 8, Wn.sill - Wn.y + 4, 2); fs('#454b58', 2.5);
  rr(Wn.x - 8, Wn.y - 8, Wn.w + 16, 8, 2); fs('#454b58', 2.5);
  if (typing && lf_fbiSeen(T.x, T.y - 60)) lf_sfx('typing');
}
