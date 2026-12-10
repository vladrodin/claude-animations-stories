// p09 (Hard Things), 3D sketch, 8 Dec 2026. "But the real question isn't why you avoid hard things. Everyone does. The question is
// what's doing the math, and how to change the numbers."
// k_rows_turn: the lab hall, slow push-in; seven people at the tables turn away from their papers one by one, on the words; the board
//   at the end gets 'why' + amber ? on "why", struck through on "things" (the real question ISN'T why).
// k_windows: the block of flats from across the street, a drift right along rows of lit windows; in each a person at a desk turns
//   away; the drift stops on the hero's window; he stops typing, stands and turns his back on the desk on "math"; on "and how to
//   change the numbers" the camera pushes through the window to the back of his head: the crown curl fills the frame (into p10's dive).

const p09_ez = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const p09_hex = (h, k) => { const n = parseInt(h.slice(1), 16); return `rgb(${Math.round((n >> 16 & 255) * k)},${Math.round((n >> 8 & 255) * k)},${Math.round((n & 255) * k)})`; };

// ---------- 1. the lab: who sits where, the word each one turns away on, how ----------
// LAB.at.seat(row, i): row 0 near .. 2 far; i 0..5 = x -2.4 .. 2.4. Acts: 'lean' (sits back, side-eye left), 'chin' (head on the hand,
// bored, looks left), 'phone' (picks up a phone, eyes down on it).
const P09_LAB = [
  { row: 0, i: 1, hair: 'bun', top: '#3A3B41', w: 'real', act: 'phone' },
  { row: 0, i: 4, hair: 'crop', top: '#44454B', w: 'question', act: 'lean' },
  { row: 1, i: 0, hair: 'cap', top: '#34353B', w: 'question', dt: 0.36, act: 'chin' },
  { row: 1, i: 3, hair: 'side', top: '#3E3F45', w: 'why', act: 'lean' },
  { row: 1, i: 2, hair: 'bun', top: '#36373D', w: 'avoid', act: 'phone' },
  { row: 2, i: 2, hair: 'crop', top: '#3A3B41', w: 'hard', act: 'chin' },
  { row: 2, i: 4, hair: 'side', top: '#404147', w: 'things', act: 'lean' },
];
// Two seated poses of this scene's own (added to cast.js's HPOSE table at load, cast.js itself untouched): 'p09phone' = seated, both
// hands up at the chest holding a phone above the table edge, eyes down on it; 'p09chin' = seated (the 'sit' legs and drop) with the
// 'chin' right arm: elbow on the table top, hand to the jaw.
if (typeof HPOSE !== 'undefined' && !HPOSE.p09phone && !HPOSE.p09chin) {   // idempotent, never overwrites an existing pose
  HPOSE.p09phone = { ...HPOSE.sit, aR: [[364, 312], [396, 452], [318, 352]], aL: [[196, 312], [160, 452], [252, 368]], lookY: 0.8, lid: 0.7 };
  HPOSE.p09chin = { ...HPOSE.sit, aR: HPOSE.chin.aR, look: -0.3 };
}
function p09_phone(x, y, k) {          // a phone (drawn 1.3x so it reads in the wide)
  k *= 1.3;
  // a phone held up in both hands (design px x k): dark body, a lit pale screen, a soft halo (modest)
  X.save(); X.translate(x - 4 * k, y - 34 * k); X.rotate(-0.12);
  const g = X.createRadialGradient(0, 0, 4 * k, 0, 0, 80 * k); g.addColorStop(0, 'rgba(176,186,190,0.30)'); g.addColorStop(1, 'rgba(176,186,190,0)');
  X.fillStyle = g; X.fillRect(-80 * k, -80 * k, 160 * k, 160 * k);
  X.fillStyle = '#16171A'; X.fillRect(-19 * k, -34 * k, 38 * k, 68 * k);
  X.fillStyle = '#B4BBBE'; X.fillRect(-14 * k, -28 * k, 28 * k, 54 * k);
  X.fillStyle = '#8C9497'; X.fillRect(-10 * k, -20 * k, 20 * k, 4 * k); X.fillRect(-10 * k, -10 * k, 14 * k, 4 * k);
  X.strokeStyle = '#9A968F'; X.lineWidth = 3 * k; X.strokeRect(-19 * k, -34 * k, 38 * k, 68 * k); X.restore();
}
function p09_labPeople(t, V) {
  P09_LAB.forEach((p, n) => {
    const a = LAB.at.seat(p.row, p.i), ti = V.w(p.w) + (p.dt || 0), u = p09_ez((t - ti) / 0.4), on = t >= ti;
    const o = { t, hair: p.hair, top: p.top, light: p.i < 3 ? 1 : -1, brow: on ? 0.3 : 'flat', lid: on ? 0.62 : 0.5, blend: 0.4, tap: 5 + n };
    if (p.act === 'phone') Object.assign(o, { pose: [[ti - 3, 'typing'], [ti, 'p09phone']], look: 0.2 * u, lookY: 0.5 + 0.4 * u, lid: on ? 0.7 : 0.5,
      hold: t >= ti + 0.15 ? { R: (x, y, k) => p09_phone(x, y, k) } : undefined });
    else if (p.act === 'chin') Object.assign(o, { pose: [[ti - 3, 'typing'], [ti, 'p09chin']], look: -0.85 * u, lookY: 0.5 - 0.5 * u, lid: on ? 0.75 : 0.5 });
    else Object.assign(o, { pose: [[ti - 3, 'typing'], [ti, 'sit']], lean: -0.12 * u, look: -0.95 * u, lookY: 0.5 - 0.7 * u });
    S3D.person('p09_lab' + n, OTHER, a.p, o);
  });
}
function p09_labProps() {              // the task: a sheet of paper and a pen on the table in front of each person
  S3D.pool(LAB.S, 'p09papers', () => { const g = S3D.group([0, 0, 0]);
    P09_LAB.forEach((p, n) => { const x = LS_X(p.i), z = LAB_ROWS[p.row] - 0.16;
      S3D.plane(0.3, 0.22, '#8E8B84', [x, 0.763, z], { rot: [-Math.PI / 2, 0, 0.12 * (n % 3 - 1)], parent: g, idg: 'p09pp' + n });
      S3D.box(0.14, 0.012, 0.012, '#1E1F23', [x + 0.12, 0.768, z + 0.04], { rot: [0, 0.5, 0], parent: g, idg: 'p09pen' + n }); });
    return g; });
}
const LS_X = i => [-2.4, -1.6, -0.8, 0.8, 1.6, 2.4][i];
function p09_board(t, V) {             // 'why' + amber ? on "why"; a white strike on "things"
  const ts = V.w('things');
  surfText(LAB.S, 'board', 'why', 0.5, 0.5, 0.3, { t0: V.w('why'), dur: 0.3, mark: '?', markCol: AMBER,
    after: (b) => { if (t >= ts) { const h = b.y1 - b.y0; chalkMark('strike', (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, h * 0.5, CN.chalk, { w: (b.x1 - b.x0) * 1.05, t0: ts, dur: 0.25, lw: Math.max(3, h * 0.08) }); } } });
}
const P09_C = {
  labA: cam3([0.35, 1.6, 5.4], [0, 1.0, -3.6], 40, { range: 4, haze: 0.15 }),
  labB: cam3([0.2, 1.6, 3.6], [0, 1.1, -4.2], 38, { range: 6, haze: 0.18 }),
  // the street: the hero's window is column 2, row 2 (x -1.25, sill 9.85, its floor 9.0)
  st0: cam3([-5.2, 8.7, 12.5], [-5.0, 10.4, 0], 34, { focus: 12.6, range: 6, haze: 0.15 }),
  st1: cam3([-1.4, 9.9, 7.6], [-1.6, 10.45, -0.8], 30, { focus: 8.4, range: 2.6 }),
  thru: cam3([-0.95, 10.95, 0.3], [-1.25, 10.62, -1.35], 34, { focus: 1.7, range: 0.8 }),
  curl: cam3([-1.21, 10.84, -0.78], [-1.25, 10.64, -1.35], 32, { focus: 0.6, range: 0.3, dof: 3 }),
};

// ---------- 2. the street: a person at a desk in every lit window, turning away ----------
const P09_ST = { cols: 6, rows: 5, dx: 2.5, x0: -6.25, fl: 3.0, ww: 1.5, wh: 1.35, sill: 0.85, hero: [2, 2] };
function p09_win(c, r) { const x = P09_ST.x0 + c * P09_ST.dx, y0 = P09_ST.fl + (P09_ST.rows - 1 - r) * P09_ST.fl + P09_ST.sill; return { x, y0, y1: y0 + P09_ST.wh }; }
function p09_windowPeople(t) {          // drawn after the render over each lit glass (same lit test and tone as places_home's street)
  for (let r = 0; r < P09_ST.rows; r++) for (let c = 0; c < P09_ST.cols; c++) {
    if (c === P09_ST.hero[0] && r === P09_ST.hero[1]) continue;
    if (!(rnd(c * 13 + r * 7) > 0.25)) continue;
    const W = p09_win(c, r), hw = P09_ST.ww / 2, z = 0.014;
    const A = S3D.toScreen([W.x - hw, W.y1, z]), B = S3D.toScreen([W.x + hw, W.y0, z]);
    if (A[2] <= 0.5 || B[2] <= 0.5) continue;
    const x0 = A[0], y0 = A[1], x1 = B[0], y1 = B[1], w = x1 - x0, h = y1 - y0;
    if (x1 < -50 || x0 > 1970 || y1 < -50 || y0 > 1130 || w < 8) continue;
    const k = 0.55 + 0.25 * rnd(c + r * 9), side = rnd(c * 5 + r) > 0.5 ? 1 : -1;    // the desk is on this side of the person
    const ti = 122.75 + c * 0.42 + 0.3 * rnd(c * 3 + r * 11), u = p09_ez((t - ti) / 0.45);
    X.save(); X.beginPath(); X.rect(x0, y0, w, h); X.clip();
    const g = X.createRadialGradient(x0 + w * 0.4, y0 + h * 0.5, 2, x0 + w / 2, y0 + h / 2, w * 0.8);
    g.addColorStop(0, p09_hex('#8A8476', k)); g.addColorStop(1, p09_hex('#3E3B36', k)); X.fillStyle = g; X.fillRect(x0, y0, w, h);
    const fx = x0 + w * (0.5 - side * 0.12), fl = y0 + h * 0.86, m = h / 1.35;        // m = px per metre on the glass
    p09_winFigure(fx, fl, m, side, u, t, c * 5 + r, k);
    X.strokeStyle = '#2E2F34'; X.lineWidth = Math.max(1.5, 0.05 * m);                    // the mullions over it
    X.beginPath(); X.moveTo(x0 + w / 2, y0); X.lineTo(x0 + w / 2, y1); X.moveTo(x0, y0 + h * 0.4); X.lineTo(x1, y0 + h * 0.4); X.stroke();
    X.restore();
  }
}
// One person seen side-on in a lit window, in metres on the glass (x toward the desk side, y up = negative): a chair back behind,
// the body on the chair, an arm reaching to the keyboard, a monitor on a stand with its lit face toward them (the rim of light on the
// head and face comes from it). On the turn (u 0 -> 1) the body sits back, the arm drops off the keys and the head turns away: the
// face profile flips to the far side (a quick squash through the turn) and the lit rim is left on the back of the head.
function p09_winFigure(fx, fl, m, side, u, t, sd, k) {
  const dark = '#17181B', lit = p09_hex('#B2B6AF', k), dim = p09_hex('#6C6F6D', k);
  X.save(); X.translate(fx, fl); X.scale(side * m, m); X.lineCap = 'round'; X.lineJoin = 'round';
  X.fillStyle = '#1F2023'; X.fillRect(-0.47, -0.55, 0.06, 0.55); X.fillRect(-0.47, -0.58, 0.1, 0.05);       // the chair back
  const tap = u < 0.02 && Math.sin(t * 15 + sd) > 0 ? 0.012 : 0;
  const shx = lerp(-0.07, -0.25, u), shy = -0.5 + 0.03 * (1 - u), hip = -0.2;
  X.fillStyle = dark; X.beginPath();                                                                           // the body on the chair
  [[hip - 0.13, 0.03], [hip + 0.13, 0.03], [shx + 0.11, shy + 0.06], [shx + 0.07, shy - 0.03], [shx - 0.08, shy - 0.03], [shx - 0.12, shy + 0.06]]
    .forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.fill();
  X.beginPath(); X.ellipse(shx, shy + 0.04, 0.13, 0.07, 0, 0, 7); X.fill();                                      // round shoulders
  X.fillRect(shx - 0.04, shy - 0.12, 0.08, 0.14);                                                                // the neck
  const hc = [shx + lerp(0.03, -0.01, u), shy - 0.19], dir = u < 0.5 ? 1 : -1, sq = Math.max(0.55, Math.abs(1 - 2 * u));
  X.save(); X.translate(hc[0], hc[1]); X.scale(sq, 1);                                                          // the head
  X.beginPath(); X.ellipse(0, 0, 0.095, 0.11, 0, 0, 7); X.fillStyle = p09_hex('#C4C7BF', k); X.fill();           // its lit rim (screen side)
  X.save(); X.beginPath(); X.ellipse(0, 0, 0.095, 0.11, 0, 0, 7); X.clip();
  X.fillStyle = dark; X.beginPath(); X.ellipse(-0.036, 0.004, 0.095, 0.115, 0, 0, 7); X.fill(); X.restore();
  X.fillStyle = dark; X.beginPath(); X.moveTo(dir * 0.07, -0.03); X.lineTo(dir * 0.118, 0.026); X.lineTo(dir * 0.088, 0.044);   // the face profile:
  X.lineTo(dir * 0.084, 0.074); X.lineTo(dir * 0.045, 0.104); X.lineTo(0, 0.06); X.closePath(); X.fill();         // nose, chin
  X.fillStyle = '#0D0E10'; X.beginPath(); X.ellipse(-dir * 0.04, -0.045, 0.065, 0.06, 0, 0, 7); X.fill();        // the hair, at the back of the head
  X.restore();
  const sh = [shx + 0.03, shy + 0.06], el = [lerp(shx + 0.14, shx + 0.05, u), lerp(-0.2, -0.14, u)], hd = [lerp(0.2, shx + 0.2, u), lerp(-0.045 - tap, -0.02, u)];
  X.strokeStyle = '#2A2B30'; X.lineWidth = 0.07; X.beginPath(); X.moveTo(...sh); X.lineTo(...el); X.lineTo(...hd); X.stroke();   // the arm
  X.fillStyle = dim; X.beginPath(); X.ellipse(hd[0], hd[1], 0.035, 0.028, 0, 0, 7); X.fill();                   // the hand
  X.fillStyle = '#26272B'; X.fillRect(-2, -0.02, 4, 2);                                                         // the desk top and the dark below
  X.fillStyle = dim; X.fillRect(0.1, -0.035, 0.22, 0.018);                                                      // the keyboard
  X.fillStyle = '#1A1B1E'; X.fillRect(0.405, -0.14, 0.03, 0.13); X.fillRect(0.34, -0.035, 0.16, 0.02);          // the monitor stand + foot
  X.fillStyle = '#222327'; X.fillRect(0.43, -0.46, 0.035, 0.34);                                                // its back edge
  X.fillStyle = lit; X.beginPath(); X.moveTo(0.37, -0.43); X.lineTo(0.43, -0.46); X.lineTo(0.43, -0.12); X.lineTo(0.37, -0.14); X.closePath(); X.fill(); // its lit face
  X.restore();
}
function p09_hero(t, V) {               // types; on "math" stops, stands and turns his back on the desk (toward the room, away from the work)
  const tm = V.w('math'), up = t >= tm, ts = tm + 0.22, back = t >= ts;
  const sd = S3D.person('hero', HERO, [-1.6 + 0.35 * p09_ez((t - tm) / 0.5), 9.0, back ? -1.42 : -1.35], back
    ? { t, pose: 'stand', back: true, light: -1, look: -0.4 }
    : { t, pose: up ? [[tm - 2, 'typing'], [tm, 'stand']] : 'typing', blend: 0.3, look: up ? -0.6 : 0, lookY: up ? 0.1 : 0.5, brow: up ? 0.3 : 'flat', light: -1 });
  // the turn: the standee narrows to an edge and opens again across the face/back switch (a card turning), 0.12 s each way
  // pure in t: set on every draw of this view (p10 resets it to 1 on its own draw)
  sd.m.scale.x = Math.max(0.12, Math.min(1, Math.abs(t - ts) / 0.12));
  return sd;
}

// WALL (label plan, batch a, 8 Dec 2026): 'what does / the math?' chalked in amber on the upper pane of the hero's window glass on
// "what's doing the math", in the world (it moves with the glass); it stays on, and fades as the camera pushes through the window
function p09_wallMath(t, V) {
  const t0 = V.w("what's doing") - 0.25, kb = V.beat('k_curl_push'); if (t < t0) return;
  const a = 1 - clamp((t - kb - 0.15) / 0.5); if (a <= 0) return;
  const W = p09_win(...P09_ST.hero), yT = W.y0 + P09_ST.wh * 0.6;        // the transom: the upper pane is above it, clear of his head
  S3D.surface(STREET.S, 'p09 glass', { c: [W.x, (yT + W.y1) / 2, -0.17], n: [0, 0, 1], w: P09_ST.ww - 0.1, h: W.y1 - yT - 0.05 });
  surfText(STREET.S, 'p09 glass', 'what does\nthe math?', 0.5, 0.3, 0.12, { t0, dur: 1.0, col: AMBER, a, name: 'p09 math', check: t < kb });
}

// ---------- 3. views ----------
VIEW('k_rows_turn', (t, V) => {         // the lab hall, slow push-in; one by one each person turns away from their task
  const c = S3D.keys(t, [[V.t, P09_C.labA], [V.t1, P09_C.labB]]);
  PLACES.lab(t, { area: 'hall', cam: c, props: () => p09_labProps(), cast: () => p09_labPeople(t, V), back: () => p09_board(t, V) });
});
VIEW('k_windows', (t, V) => {           // rows of lit windows, drift right, stop on the hero's; he turns his back on the desk; push to the curl
  const kb = V.beat('k_curl_push'), stop = V.w('math') - 0.45;
  const c = S3D.keys(t, [[V.t, P09_C.st0], [stop, P09_C.st1], [kb, P09_C.st1], [kb + 0.8, P09_C.thru, 'in'], [V.t1 - 0.1, P09_C.curl, 'out'], [V.t1, P09_C.curl]]);
  PLACES.street(t, { cam: c, lit: 'many', inside: () => p09_hero(t, V), front: () => { p09_windowPeople(t); p09_wallMath(t, V); } });
});

SHOT('p09', {
  plan(S) {
    sfx(S.w('real') + 0.05, 'paper-slide', 0.12);          // the first one pushes the paper away
    sfx(S.w('why') - 0.03, 'chalk-phrase', 0.2);            // 'why ?' chalked on the board
    sfx(S.w('avoid') + 0.05, 'paper-flick', 0.1);
    sfx(S.w('things') + 0.02, 'chalk-line', 0.25);        // the strike through 'why'
    // wind cut 10 Dec (owner): sfx(S.w('Everyone') - 0.08, 'city-night', 0.07);       // the street at night
    sfx(S.w("what's doing") - 0.2, 'chalk-phrase', 0.18);   // 'what does the math?' chalked on his window (label plan WALL)
    sfx(S.w('math') + 0.05, 'paper-slide', 0.12);          // the hero pushes back from the desk
    // swoosh cut 10 Dec: sfx(S.w('and how') - 0.05, 'whoosh-air', 0.2);          // the push through the window to the curl
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
