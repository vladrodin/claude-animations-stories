// places_home.js: the 3D HOME (one connected apartment), WALL (= home's hall) and STREET sets (see places.js header for the pattern).
// Built by a helper, 8 Dec 2026. Loaded after places.js and cast.js (story.json extra_js); fills places.js's HOME / STREET objects and
// overrides the stubs PLACES.home / PLACES.wall / PLACES.street. Numbers in metres, y up.
//
// THE APARTMENT (plan, x left -> right; the back wall at z -3, the front at z 2.6; ceiling 2.7):
//   KITCHEN x -8.4..-2.4 (temptations side, screen-left): back counter + kettle + plate rack + wall clock + upper cabinets, the fridge
//     (chalk door) at the back right, the island with the sink in the middle (people at the sink stand BEHIND it), a cold ceiling light.
//   the kitchen's right wall (x -2.4) has the DOORWAY (z -2.1..-1.1) into the HALL x -2.4..1.8: the TALLY WALL (back wall x -2.2..0,
//     ledge under it), the front door (back wall x 0.5..1.45) with its mat, the gym bag, one bare bulb.
//   LIVING x 1.8..7.6: the couch against the back wall (x 2.8..4.9), the DESK at the far end wall (x 7.6) under the window: the hero
//     sits BEHIND the desk facing back down the flat (toward the kitchen), the laptop's back to the camera, lamp on the desk's left,
//     the calendar (left) and the board (over the desk) on the end wall, the window (right of the board).
//   Kitchen / hall cameras look down -z; desk cameras look down +x (the back wall + couch on screen-left, the window right); the
//   doorway camera stands in the dark kitchen and looks +x through the doorway, across the hall, to the desk (the same axis, z -1.55):
//   the camera can really travel kitchen -> doorway -> hall -> desk. The 4th walls are one-sided planes, so a camera outside sees in.
//
// home  areas: 'kitchen' | 'desk' (default) | 'hall' | 'doorway' | 'screen' (the laptop screen face-on insert, from the hero's side).
//   HOME.wide[area] the area's default camera. HOME.at (anchors { p: [x, y, z], cam, area }: p is on the floor where people stand):
//     kitchen: sink, island, counter (people), kitchenMid (in front of the island), fridge (in front of it), clock, kettle, rack,
//       cupboard, doorway (kitchen side of the doorway, looking at it)
//     desk: desk (standing behind the desk, right), seat (the hero's chair: S3D.person here with pose 'typing' / 'sit'), laptop,
//       calendar, board, window, couch (sitting on it), lamp, phone, tag
//     hall: hall (at the tally wall), door, bag, tallies (where the tally row starts, on the wall), ledge
//     doorway: farSeat (= the seat, framed from the dark kitchen through the doorway); screen: screen (the insert)
//   HOME.surf.<name> the projected surface (after the render; getters): fridge, cupboard, calendar (the day grid), board, wall (the
//     hall's tally wall), tag (the price tag; turns away with tag.turn), slate (upright slate by the cup), sticky (the note on the
//     laptop bezel), log (the workout log sheet). HOME.calCell(col 0..6, row 0..4) -> [sx, sy] a calendar day (Friday = col 4).
//   CHALK on them (with occlusion: people / props in front hide it): HOME.text(name, text, u, v, m, o), HOME.mark(name, kind, u, v, m,
//     col, o), HOME.tally(name, u, v, hM, n, col, o), HOME.write(name, fn) (any chalk fn on that surface); u, v 0..1 across / down,
//     m = letter size in metres. Call them in back(t) / front(t).
//   state: light (kitchen ceiling 0..1; default 1 in 'kitchen', 0.3 in 'doorway' (or kitchenLight), else 0), dishes (0..6 in the
//     sink), tap ('drip' (default) | 'run' | 'off'), rack (plates on the rack 0..6, default 5), clock (hours, default 19; the second
//     hand ticks), kettleCup (a cup by the kettle), towel (a tea towel over the island's edge; the hero's own shoulder towel is HERO
//     o.towel), lamp (desk lamp 0..1, default 1), lid (laptop 0 shut .. 1 open, default 1), screen (glow 0..1; default 0.8 when the
//     lid is open), phone (false | true | { glow: 0..1 }), tag (false | { turn: 0..1 }), cup ('desk' | 'kettle'), bottle ('fridge' |
//     'desk'; desk spot = p26's [5.62, desk, -1.34]), earbuds (two dots), budCase (true | [x, y, z]: an open earbud case + two
//     earbuds, p45's, replaces the dots), drafts (0..12 pages), timer, slate, chairEmpty (the chair pushed back, nobody), couchGlow (0..1 amber),
//     farPoint (the far lit window 0..1), gymBag, stub (a white chalk stick on the ledge, 8 x 2 cm), log (workout log on the hall wall), bulb (hall bulb
//     0..1; default 1 in 'hall', 0.7 in 'doorway', else 0), kitchenGlow (cold kitchen light spilling through the doorway into the hall, 0..1),
//     doorSpill (0..1: the doorway's own faint cold spill on the kitchen floor beyond, the hall floor through the opening and the jambs'
//     inner faces, so the opening reads from down the flat; default = kitchenGlow, or 0.8 x the kitchen light outside 'kitchen' /
//     'doorway'; 0 in 'kitchen'), fill (0..1, default 1: when the hall bulb is off, a faint low pool on the back wall between the
//     door and the couch, so the door, gym bag and couch read in wides; 0 = none), lines
//     (screen: grey text lines 0..1), cursor (screen: true), sticky (the note on the bezel), steam (cup steam, default true)
// wall  = home's hall (PLACES.home with area 'hall').
// street (the block of flats at night): lit ('one' (default) | 'many'), glowCol ('r,g,b': many windows tinted, e.g. phones), dishes
//   (beyond the hero's kitchen doorway, default 3), inside(t) (people inside the hero's room, before the render; default: the hero
//   writing at the desk), lamp (the hero's desk lamp 0..1). STREET.at: wide, window ({ p (the hero's seat inside), cam }), door.
//   STREET.room: the hero room's floor box (world m) for scenes that put their own people inside.
(() => {
  const PI = Math.PI, PI2 = PI / 2;
  const H = { zb: -3.0, zf: 2.6, ceil: 2.7, xL: -8.4, xP: -2.4, xE: 7.6, dz0: -2.1, dz1: -1.1, dh: 2.1,
    win: { z0: -0.3, z1: 1.4, y0: 0.95, y1: 2.15 }, desk: { x0: 5.5, x1: 6.2, z0: -2.7, z1: -0.2, y: 0.75 },
    hinge: [5.72, 0.772, -1.55], lamp: [5.92, 1.04, -2.18], kl: [-6.4, 2.3, -1.25], bulb: [-1.0, 2.2, -1.5] };
  HOME.H = H;
  const COLDc = [0.87, 0.91, 0.94], WARMc = [1.0, 0.93, 0.82], NEUTc = [0.93, 0.93, 0.92], AMBc = RGB(AMBER);
  const mul = (c, k) => c.map(v => v * k);

  // ---------- anchors ----------
  (() => { const a = HOME.at, A = (p, cam, area) => ({ p, cam, area });
    HOME.wide = {
      kitchen: cam3([-5.5, 1.62, 4.3], [-5.7, 1.2, -1.8], 44, { range: 3.2 }),
      desk: cam3([1.7, 1.55, -0.95], [7.0, 1.12, -1.35], 44, { range: 3.0 }),
      hall: cam3([-0.35, 1.6, 3.5], [-0.5, 1.35, -2.6], 42, { range: 3.0 }),
      doorway: cam3([-5.6, 1.5, -1.6], [6.6, 1.05, -1.55], 24, { focus: 11.5, range: 4.0, haze: 0.25 }),
      screen: cam3([6.3, 0.99, -1.55], [5.70, 0.89, -1.55], 40, { range: 0.6, dof: 2 }) };
    // kitchen
    a.sink = A([-7.35, 0, -1.95], cam3([-6.8, 1.6, 1.7], [-7.0, 1.2, -1.7], 38, { range: 1.8 }), 'kitchen');
    a.island = A([-6.0, 0, -1.95], cam3([-6.2, 1.58, 2.2], [-6.3, 1.2, -1.6], 40, { range: 2.0 }), 'kitchen');
    a.counter = A([-7.95, 0, -1.95], cam3([-7.5, 1.6, 1.4], [-7.9, 1.2, -2.0], 38, { range: 1.8 }), 'kitchen');
    a.kitchenMid = A([-4.9, 0, 0.25], cam3([-4.5, 1.5, 3.4], [-5.0, 1.2, 0.0], 38, { range: 2.0 }), 'kitchen');
    a.fridge = A([-3.9, 0, -1.4], cam3([-3.9, 1.3, 1.1], [-3.9, 1.0, -2.1], 40, { range: 1.6 }), 'kitchen');
    a.clock = A([-4.95, 2.05, -2.98], cam3([-4.95, 1.85, -0.2], [-4.95, 2.02, -3.0], 26, { range: 1.0 }), 'kitchen');
    a.kettle = A([-4.95, 0.92, -2.75], cam3([-4.85, 1.3, -0.6], [-4.95, 1.02, -2.75], 30, { range: 0.9 }), 'kitchen');
    a.rack = A([-5.58, 1.55, -2.9], cam3([-5.55, 1.62, 0.2], [-5.58, 1.5, -3.0], 32, { range: 1.0 }), 'kitchen');
    a.cupboard = A([-5.61, 0.48, -0.79], cam3([-5.5, 0.85, 1.4], [-5.6, 0.5, -0.8], 36, { range: 1.0 }), 'kitchen');
    a.doorway = A([-2.95, 0, -1.6], cam3([-5.3, 1.5, -0.35], [-2.4, 1.15, -1.6], 40, { range: 2.0 }), 'kitchen');
    // desk / living
    a.seat = A([6.45, 0, -1.55], cam3([4.2, 1.3, -1.25], [6.4, 1.05, -1.5], 36, { range: 1.5 }), 'desk');
    a.desk = A([6.5, 0, -0.55], cam3([3.6, 1.45, -0.4], [6.4, 1.1, -0.8], 38, { range: 1.8 }), 'desk');
    a.laptop = A([5.84, 0.77, -1.55], cam3([4.65, 1.12, -1.35], [5.85, 0.95, -1.55], 32, { range: 0.9 }), 'desk');
    a.calendar = A([7.58, 1.41, -2.45], cam3([5.55, 1.42, -2.45], [7.6, 1.42, -2.45], 32, { range: 1.0 }), 'desk');
    a.board = A([7.58, 1.92, -1.2], cam3([4.9, 1.7, -1.2], [7.6, 1.85, -1.2], 36, { range: 1.4 }), 'desk');
    a.window = A([7.6, 1.55, 0.55], cam3([5.0, 1.5, 0.55], [7.6, 1.55, 0.55], 38, { range: 1.5 }), 'desk');
    a.couch = A([3.85, 0, -2.05], cam3([3.6, 1.35, 1.6], [3.85, 0.8, -2.4], 40, { range: 2.0 }), 'desk');
    a.lamp = A(H.lamp, cam3([4.95, 1.25, -1.45], [5.9, 1.0, -2.2], 34, { range: 1.0 }), 'desk');
    a.phone = A([5.8, 0.76, -0.72], cam3([4.95, 1.18, -0.6], [5.8, 0.78, -0.72], 32, { range: 0.7 }), 'desk');
    a.tag = A([5.62, 0.88, -1.5], cam3([4.95, 1.02, -1.45], [5.62, 0.9, -1.5], 28, { range: 0.6 }), 'desk');
    // hall
    a.hall = A([-1.0, 0, -2.25], cam3([-0.7, 1.55, 1.7], [-1.0, 1.35, -2.6], 40, { range: 2.0 }), 'hall');
    a.door = A([0.95, 0, -2.3], cam3([0.7, 1.55, 1.5], [0.95, 1.2, -3.0], 40, { range: 2.0 }), 'hall');
    a.bag = A([0.05, 0, -2.6], cam3([-0.3, 0.95, -0.5], [0.05, 0.35, -2.6], 38, { range: 1.0 }), 'hall');
    a.tallies = A([-2.0, 1.38, -3.0], cam3([-1.3, 1.5, -0.3], [-1.3, 1.5, -3.0], 36, { range: 1.2 }), 'hall');
    a.ledge = A([-0.15, 1.06, -2.95], cam3([-0.45, 1.32, -1.5], [-0.3, 1.08, -3.0], 32, { range: 0.8 }), 'hall');
    a.farSeat = A([6.45, 0, -1.55], HOME.wide.doorway, 'doorway');
    a.screen = A([5.70, 0.89, -1.55], HOME.wide.screen, 'screen'); })();

  // ---------- textures (colour lives in the texture, base #ffffff) ----------
  const FX = [H.xL, H.xE], FZ = [H.zb, 7.0];
  function floorTex() { return canvasTex('home-floor', 2048, 1280, (q, w, h) => { const px = x => (x - FX[0]) / (FX[1] - FX[0]) * w, pz = z => (z - FZ[0]) / (FZ[1] - FZ[0]) * h;
    q.fillStyle = '#2A2B2F'; q.fillRect(0, 0, w, h);
    q.fillStyle = '#2D2E32'; q.fillRect(0, 0, px(H.xP), h);                                           // kitchen tiles
    q.strokeStyle = 'rgba(12,12,15,0.55)'; q.lineWidth = 2; for (let x = H.xL; x < H.xP; x += 0.4) { q.beginPath(); q.moveTo(px(x), 0); q.lineTo(px(x), h); q.stroke(); }
    for (let z = H.zb; z < 7; z += 0.4) { q.beginPath(); q.moveTo(0, pz(z)); q.lineTo(px(H.xP), pz(z)); q.stroke(); }
    q.strokeStyle = 'rgba(12,12,15,0.32)'; q.lineWidth = 1.5; for (let x = H.xP; x < H.xE; x += 0.17) { q.beginPath(); q.moveTo(px(x), 0); q.lineTo(px(x), h); q.stroke(); }   // boards
    const r = rng(41); q.strokeStyle = 'rgba(12,12,15,0.25)'; for (let i = 0; i < 160; i++) { const x = H.xP + r() * (H.xE - H.xP), z = H.zb + r() * 10; q.beginPath(); q.moveTo(px(Math.floor((x - H.xP) / 0.17) * 0.17 + H.xP), pz(z)); q.lineTo(px(Math.floor((x - H.xP) / 0.17) * 0.17 + H.xP + 0.17), pz(z)); q.stroke(); }
    q.fillStyle = '#212226'; q.fillRect(px(2.5), pz(-2.05), px(5.25) - px(2.5), pz(1.0) - pz(-2.05));           // the living-room rug
    q.strokeStyle = 'rgba(70,70,76,0.35)'; q.lineWidth = 3; q.strokeRect(px(2.58), pz(-1.97), px(5.17) - px(2.58), pz(0.92) - pz(-1.97));
    grainTex(q, w, h, 30000, 0.05, 3); }); }
  function backTex() { return canvasTex('home-back', 3072, 518, (q, w, h) => { const px = x => (x - H.xL) / (H.xE - H.xL) * w, py = y => (1 - y / H.ceil) * h;
    q.fillStyle = CN.wall; q.fillRect(0, 0, w, h);
    q.fillStyle = '#4A4B52'; q.fillRect(px(-8.3), py(1.55), px(-4.5) - px(-8.3), py(0.92) - py(1.55));           // the kitchen splashback tiles
    q.strokeStyle = 'rgba(12,12,15,0.5)'; q.lineWidth = 1.5; for (let x = -8.3; x <= -4.5; x += 0.15) { q.beginPath(); q.moveTo(px(x), py(1.55)); q.lineTo(px(x), py(0.92)); q.stroke(); }
    for (let y = 0.92; y <= 1.56; y += 0.15) { q.beginPath(); q.moveTo(px(-8.3), py(y)); q.lineTo(px(-4.5), py(y)); q.stroke(); }
    const r = rng(19); for (let i = 0; i < 10; i++) { const x = px(-2.1 + r() * 2.0), y = py(1.25 + r() * 1.0); q.save(); q.translate(x, y); q.scale(1, 0.35); const g = q.createRadialGradient(0, 0, 0, 0, 0, 40 + r() * 70);
      g.addColorStop(0, 'rgba(150,146,138,0.08)'); g.addColorStop(1, 'rgba(150,146,138,0)'); q.fillStyle = g; q.fillRect(-160, -160, 320, 320); q.restore(); }      // old wiped chalk on the tally wall
    grainTex(q, w, h, 26000, 0.05, 5); }); }
  const plainTex = (key, col, seed) => canvasTex(key, 512, 512, (q, w, h) => { q.fillStyle = col; q.fillRect(0, 0, w, h); grainTex(q, w, h, 5000, 0.05, seed); });
  function doorsTex(key, n, col, hx) { return canvasTex(key, 1024, 256, (q, w, h) => { q.fillStyle = col; q.fillRect(0, 0, w, h); grainTex(q, w, h, 3000, 0.04, 11);
    for (let i = 0; i < n; i++) { const x0 = i * w / n + 5, x1 = (i + 1) * w / n - 5; q.strokeStyle = 'rgba(8,8,10,0.85)'; q.lineWidth = 4; q.strokeRect(x0, 6, x1 - x0, h - 12);
      q.fillStyle = '#6A6B70'; const hxp = hx === 'top' ? [x1 - 34, 20, 8, 46] : [x1 - 30, 20, 8, 50]; q.fillRect(...hxp); } }); }
  function winTex(fp) { return canvasTex('home-win-' + fp, 512, 384, (q, w, h) => { const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0B0C0F'); g.addColorStop(1, '#16171B'); q.fillStyle = g; q.fillRect(0, 0, w, h);
    q.fillStyle = '#08080A'; for (const [x0, x1, y0] of [[0.02, 0.3, 0.42], [0.34, 0.55, 0.3], [0.6, 0.95, 0.5]]) q.fillRect(x0 * w, y0 * h, (x1 - x0) * w, h);
    for (let i = 0; i < 9; i++) { q.fillStyle = `rgba(200,190,170,${0.08 + 0.1 * rnd(i * 5)})`; q.fillRect((0.06 + rnd(i) * 0.86) * w, (0.55 + rnd(i * 3) * 0.4) * h, 5, 6); }
    q.fillStyle = `rgba(236,226,200,${0.7 * fp})`; q.fillRect(0.78 * w, 0.62 * h, 6, 7);
    const gg = q.createRadialGradient(0.78 * w + 3, 0.62 * h + 3, 0, 0.78 * w + 3, 0.62 * h + 3, 22); gg.addColorStop(0, `rgba(255,238,210,${0.18 * fp})`); gg.addColorStop(1, 'rgba(255,238,210,0)'); q.fillStyle = gg; q.fillRect(0, 0, w, h);
    q.fillStyle = 'rgba(255,255,255,0.025)'; q.beginPath(); q.moveTo(0, 0); q.lineTo(w * 0.35, 0); q.lineTo(0, h * 0.55); q.fill(); }); }
  function calTex() { return canvasTex('home-cal', 512, 640, (q, w, h) => { q.fillStyle = '#44454B'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 4000, 0.05, 21);
    const hd = h * 0.13 / 0.93, mb = hd * 0.56; q.fillStyle = '#5A5B62'; q.fillRect(0, 0, w, mb); q.fillStyle = '#1B1C1F'; q.fillRect(0, mb - 2, w, 2);
    q.fillStyle = 'rgba(200,196,188,0.28)'; q.fillRect(w * 0.36, mb * 0.4, w * 0.28, 6); q.fillRect(w * 0.42, mb * 0.4 + 12, w * 0.16, 3);
    q.fillStyle = '#1B1C1F'; q.fillRect(0, mb, w, hd - mb); q.fillStyle = '#4A4B52'; q.fillRect(0, mb, w, hd - mb - 1);
    q.fillStyle = 'rgba(215,211,203,0.6)'; q.font = 'bold ' + Math.round((hd - mb) * 0.62) + 'px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle';
    'MTWTFSS'.split('').forEach((ch, i) => q.fillText(ch, (i + 0.5) * w / 7, mb + (hd - mb) * 0.52));
    q.globalAlpha = 0.34; q.strokeStyle = '#9A9AA0'; q.lineWidth = 1; for (let i = 1; i < 7; i++) { q.beginPath(); q.moveTo(i * w / 7, hd); q.lineTo(i * w / 7, h); q.stroke(); }
    for (let j = 0; j < 5; j++) { q.beginPath(); q.moveTo(0, hd + j * (h - hd) / 5); q.lineTo(w, hd + j * (h - hd) / 5); q.stroke(); } q.globalAlpha = 1;
    [w * 0.3, w * 0.7].forEach(x => { q.fillStyle = '#0E0E10'; q.beginPath(); q.arc(x, 14, 8, 0, 6.2832); q.fill(); q.strokeStyle = 'rgba(200,196,188,0.55)'; q.lineWidth = 3; q.beginPath(); q.arc(x, 14, 8, 0, 6.2832); q.stroke(); }); }); }
  function boardTex() { return canvasTex('home-board', 768, 384, (q, w, h) => { q.fillStyle = '#1D1E21'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 5000, 0.05, 23);
    const r = rng(29); for (let i = 0; i < 6; i++) { q.save(); q.translate((0.15 + r() * 0.7) * w, (0.2 + r() * 0.6) * h); q.scale(1, 0.3); const g = q.createRadialGradient(0, 0, 0, 0, 0, 60 + r() * 50);
      g.addColorStop(0, 'rgba(150,146,138,0.09)'); g.addColorStop(1, 'rgba(150,146,138,0)'); q.fillStyle = g; q.fillRect(-150, -150, 300, 300); q.restore(); } }); }
  function screenTex(lines, cur) { const n = Math.floor(lines * 14), fr = Math.round(((lines * 14) % 1) * 20) / 20;
    return canvasTex(`home-scr-${n}-${fr}-${cur ? 1 : 0}`, 640, 400, (q, w, h) => { q.fillStyle = '#B4B8BC'; q.fillRect(0, 0, w, h); q.fillStyle = '#A3A7AB'; q.fillRect(0, 0, w, 22);
      q.fillStyle = '#C9CCCF'; q.fillRect(w * 0.19, 34, w * 0.62, h - 34); const lh = 20; let cx = w * 0.24, cy = 54;
      for (let i = 0; i < n; i++) { const lw = i % 5 === 4 ? 150 + rnd(i) * 80 : 280 + rnd(i) * 20; q.fillStyle = '#8E9296'; q.fillRect(w * 0.24, 50 + i * lh, lw, 7); cx = w * 0.24 + lw + 5; cy = 50 + i * lh; }
      if (lines > 0) { const lw = fr * 290; if (lw > 2) { q.fillStyle = '#8E9296'; q.fillRect(w * 0.24, 50 + n * lh, lw, 7); } cx = w * 0.24 + lw + 4; cy = 50 + n * lh; }
      if (cur) { q.fillStyle = '#26262A'; q.fillRect(cx, cy - 5, 3, 17); } }); }

  // ---------- the set ----------
  S3D.set('home', {
    clear: '#08080A', haze: '#0A0A0C', amb: [0.19, 0.19, 0.205],
    key: { p: H.kl, c: COLDc, r: 5.0, spot: true },                       // the kitchen ceiling light (state: light)
    L2: { p: [H.lamp[0] + 0.45, H.lamp[1], H.lamp[2]], c: WARMc, r: 2.8 },  // the desk lamp (state: lamp): the pool sits toward the end wall, washing the calendar
    L3: { p: H.bulb, c: [0, 0, 0], r: 4.0 },                              // the hall bulb (state: bulb), or the low fill when the bulb is off (state: fill)
    G: { p: [5.98, 0.95, -1.55], c: [0, 0, 0], r: 1.1 },                  // the laptop screen's cold glow (state: screen)
    G2: { p: [5.8, 0.86, -0.72], c: [0, 0, 0], r: 0.9 },                  // the phone / couch amber, or the kitchen spill into the hall
    cam: HOME.wide.desk,
    build(S) { const R = S.R = {}, zb = H.zb, ceil = H.ceil;
      // shell: floor, back wall, ceiling (one-sided, faces down), the kitchen's left wall, the end wall with the window, the front wall
      S3D.plane(FX[1] - FX[0], FZ[1] - FZ[0], '#ffffff', [(FX[0] + FX[1]) / 2, 0, (FZ[0] + FZ[1]) / 2], { rot: [-PI2, 0, 0], map: floorTex(), idg: 'floor' });
      S3D.plane(H.xE - H.xL, ceil, '#ffffff', [(H.xL + H.xE) / 2, ceil / 2, zb], { map: backTex(), idg: 'back' });
      S3D.plane(H.xE - H.xL, H.zf - zb, '#0D0E10', [(H.xL + H.xE) / 2, ceil, (zb + H.zf) / 2], { rot: [PI2, 0, 0], emit: true, idg: 'ceil' });
      const wallT = plainTex('home-wall', CN.wall, 7);
      S3D.plane(H.zf - zb, ceil, '#ffffff', [H.xL, ceil / 2, (zb + H.zf) / 2], { rot: [0, PI2, 0], map: wallT, idg: 'wallL' });
      S3D.plane(H.xE - H.xL, ceil, '#ffffff', [(H.xL + H.xE) / 2, ceil / 2, H.zf], { rot: [0, PI, 0], map: wallT, idg: 'front' });
      { const W = H.win, x = H.xE, piece = (z0, z1, y0, y1) => S3D.plane(z1 - z0, y1 - y0, '#ffffff', [x, (y0 + y1) / 2, (z0 + z1) / 2], { rot: [0, -PI2, 0], map: wallT, idg: 'endW' });
        piece(zb, W.z0, 0, ceil); piece(W.z1, H.zf, 0, ceil); piece(W.z0, W.z1, 0, W.y0); piece(W.z0, W.z1, W.y1, ceil);
        const zc = (W.z0 + W.z1) / 2, yc = (W.y0 + W.y1) / 2, ww = W.z1 - W.z0, wh = W.y1 - W.y0, fc = '#3A3B40';
        R.glass = S3D.plane(ww, wh, '#ffffff', [x + 0.13, yc, zc], { rot: [0, -PI2, 0], emit: true, map: winTex(0.6) });
        for (const y of [W.y0, W.y1]) S3D.plane(ww, 0.13, '#1C1D21', [x + 0.065, y, zc], { rot: [y === W.y0 ? -PI2 : PI2, -PI2, 0], idg: 'wrev' + y });
        for (const z of [W.z0, W.z1]) S3D.plane(0.13, wh, '#1C1D21', [x + 0.065, yc, z], { rot: [0, z === W.z0 ? 0 : PI, 0], idg: 'wrev' + z });
        S3D.box(0.07, 0.07, ww + 0.14, fc, [x - 0.02, W.y1 + 0.02, zc], { idg: 'wframe' }); S3D.box(0.18, 0.05, ww + 0.24, '#4A4B51', [x - 0.06, W.y0 - 0.02, zc], { idg: 'wsill' });
        for (const z of [W.z0, W.z1]) S3D.box(0.07, wh + 0.1, 0.07, fc, [x - 0.02, yc, z], { idg: 'wframe' });
        S3D.box(0.05, wh, 0.05, fc, [x + 0.1, yc, zc], { idg: 'mull' }); S3D.box(0.05, 0.05, ww, fc, [x + 0.1, W.y0 + wh * 0.55, zc], { idg: 'mull' }); }
      // the kitchen's right wall (both faces seen), the doorway in it, its frame
      { const x = H.xP, t = 0.14, col = '#2A2B30';
        S3D.box(t, ceil, H.dz0 - zb, col, [x, ceil / 2, (zb + H.dz0) / 2], { idg: 'part' });
        S3D.box(t, ceil, H.zf - H.dz1, col, [x, ceil / 2, (H.dz1 + H.zf) / 2], { idg: 'part' });
        S3D.box(t, ceil - H.dh, H.dz1 - H.dz0, col, [x, (ceil + H.dh) / 2, (H.dz0 + H.dz1) / 2], { idg: 'part' });
        for (const z of [H.dz0, H.dz1]) S3D.box(t + 0.04, H.dh, 0.06, '#34353A', [x, H.dh / 2, z + (z === H.dz0 ? 0.03 : -0.03)], { idg: 'dframe' });
        S3D.box(t + 0.04, 0.06, H.dz1 - H.dz0, '#34353A', [x, H.dh - 0.03, (H.dz0 + H.dz1) / 2], { idg: 'dframe' });
        // the doorway's own cold spill (state: doorSpill): soft additive light on the kitchen floor beyond, the hall floor through the
        // opening and the jambs' inner faces, so the opening reads from down the flat (a faint pool, never a bright patch)
        const sTex = (key, draw) => canvasTex(key, 128, 128, (q, w, h) => { q.fillStyle = '#000'; q.fillRect(0, 0, w, h); draw(q, w, h); });
        const rad = (q, cx, cy, r) => { const g = q.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, '#fff'); g.addColorStop(0.4, '#8a8a8a'); g.addColorStop(1, '#000'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); };
        const sMesh = (w, h, tex, pos, rot, k) => { const m = S3D.add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, color: 0x000000, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), pos, { rot, noInk: true }); m.userData.k = k; m.visible = false; return m; };
        const zc = (H.dz0 + H.dz1) / 2, jamb = sTex('home-spillJ', (q, w, h) => { const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a2a2a'); g.addColorStop(0.55, '#9a9a9a'); g.addColorStop(1, '#ffffff'); q.fillStyle = g; q.fillRect(0, 0, w, h); });
        R.spill = [
          sMesh(1.9, 1.7, sTex('home-spillK', (q, w, h) => rad(q, w * 0.72, h * 0.5, w * 0.62)), [x - 1.0, 0.004, zc], [-PI2, 0, 0], 0.3),   // the kitchen floor beyond
          sMesh(1.5, 1.6, sTex('home-spillH', (q, w, h) => rad(q, 0, h * 0.5, w * 0.95)), [x + 0.82, 0.005, zc], [-PI2, 0, 0], 0.13),        // the hall floor through the opening
          sMesh(t + 0.04, H.dh - 0.06, jamb, [x, (H.dh - 0.06) / 2, H.dz0 + 0.062], [0, 0, 0], 0.17),                                       // the jambs' inner faces
          sMesh(t + 0.04, H.dh - 0.06, jamb, [x, (H.dh - 0.06) / 2, H.dz1 - 0.062], [0, PI, 0], 0.17)]; }
      // skirting along the back wall and the walls
      const sk = '#18191C'; S3D.box(H.xE - H.xL, 0.09, 0.03, sk, [(H.xL + H.xE) / 2, 0.045, zb + 0.015], { idg: 'skirt' });
      S3D.box(0.03, 0.09, H.zf - zb, sk, [H.xL + 0.015, 0.045, (zb + H.zf) / 2], { idg: 'skirt' });

      // ===== KITCHEN =====
      // back counter (base cabinets with doors, the top), the upper cabinets, the plate rack, the clock, the kettle
      S3D.box(3.8, 0.88, 0.6, '#4A4B52', [-6.4, 0.44, zb + 0.3], { idg: 'kbase' });
      S3D.plane(3.76, 0.8, '#ffffff', [-6.4, 0.46, zb + 0.602], { map: doorsTex('home-kbase', 5, '#4A4B52', 'top'), idg: 'kbase' });
      S3D.box(3.86, 0.045, 0.65, '#4A4B51', [-6.4, 0.9, zb + 0.32], { idg: 'ktop' });
      S3D.box(2.0, 0.8, 0.35, '#303136', [-7.3, 1.95, zb + 0.175], { idg: 'kupper' });
      S3D.plane(1.96, 0.76, '#ffffff', [-7.3, 1.95, zb + 0.352], { map: doorsTex('home-kup', 3, '#303136', 'bot'), idg: 'kupper' });
      S3D.box(1.2, 0.03, 0.24, '#55565C', [-5.58, 1.33, zb + 0.12], { idg: 'rack' });
      for (let i = 0; i < 8; i++) rod(null, [-6.15 + i * 1.14 / 7, 1.33, zb + 0.2], [-6.15 + i * 1.14 / 7, 1.74, zb + 0.2], 0.005, '#6A6B70', { idg: 'rackw' });
      rod(null, [-6.17, 1.74, zb + 0.2], [-5.0, 1.74, zb + 0.2], 0.006, '#6A6B70', { idg: 'rackw' });
      R.plates = []; for (let i = 0; i < 6; i++) R.plates.push(S3D.cyl(0.15, 0.15, 0.014, '#9E9A92', [-6.02 + i * 0.175, 1.5, zb + 0.13], { rot: [PI2 - 0.1, 0, 0.06], seg: 32, idg: 'plate' + i }));
      { const g = R.clock = S3D.group([-4.95, 2.05, zb + 0.02]);
        S3D.cyl(0.19, 0.19, 0.035, '#1A1B1E', [0, 0, 0], { parent: g, rot: [PI2, 0, 0], seg: 40, idg: 'clock' });
        S3D.cyl(0.165, 0.165, 0.037, '#7E7B74', [0, 0, 0.002], { parent: g, rot: [PI2, 0, 0], seg: 40, idg: 'clockF' });
        for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; S3D.box(0.008, i % 3 ? 0.018 : 0.03, 0.004, '#26262A', [Math.sin(a) * 0.14, Math.cos(a) * 0.14, 0.022], { parent: g, rot: [0, 0, -a], noInk: true }); }
        const hand = (L, w, d) => { const hg = S3D.group([0, 0, 0.024 + d], { parent: g }); S3D.box(w, L, 0.004, '#202024', [0, L / 2 - 0.015, 0], { parent: hg, noInk: true }); return hg; };
        R.hH = hand(0.085, 0.012, 0); R.hM = hand(0.125, 0.008, 0.004); R.hS = hand(0.14, 0.003, 0.008); }
      { const g = S3D.group([-4.95, 0.925, zb + 0.28]);
        S3D.lathe([[0.001, 0], [0.11, 0], [0.115, 0.02], [0.1, 0.17], [0.06, 0.2], [0.001, 0.21]], '#55565C', [0, 0, 0], { parent: g, idg: 'kettle' });
        S3D.torus(0.075, 0.012, '#3A3B40', [-0.1, 0.12, 0], { parent: g, rot: [0, 0, PI2], arc: PI, idg: 'kettleH' });
        S3D.cyl(0.012, 0.022, 0.12, '#55565C', [0.12, 0.13, 0], { parent: g, rot: [0, 0, -0.9], seg: 10, idg: 'kettleS' }); }
      S3D.contactShadow(-6.4, 0.925, zb + 0.32, 3.9, 0.7, 0.5);
      // the fridge: chalk door (lower), freezer, handles
      S3D.box(1.0, 1.9, 0.9, '#3A3B40', [-3.9, 0.95, zb + 0.45], { idg: 'fridge' });
      S3D.box(1.0, 0.016, 0.02, '#0E0F11', [-3.9, 1.37, zb + 0.905], { noInk: true });
      for (const [y0, y1] of [[0.85, 1.25], [1.45, 1.7]]) S3D.box(0.025, y1 - y0, 0.035, '#6A6B70', [-4.33, (y0 + y1) / 2, zb + 0.93], { idg: 'fhandle' + y0 });
      S3D.contactShadow(-3.9, 0, zb + 0.5, 1.3, 1.2, 0.8);
      S3D.surface(S, 'fridge', { c: [-3.85, 0.72, zb + 0.903], n: [0, 0, 1], w: 0.78, h: 1.14 });
      // the island: cabinet doors (the right one = the 'cupboard' chalk surface), the top, the sink, the tap
      S3D.box(2.7, 0.9, 0.75, '#34353A', [-6.55, 0.45, -1.175], { idg: 'island' });
      S3D.plane(2.66, 0.82, '#ffffff', [-6.55, 0.46, -0.798], { map: doorsTex('home-island', 3, '#34353A', 'top'), idg: 'island' });
      S3D.box(2.8, 0.05, 0.82, '#4E4F55', [-6.55, 0.925, -1.175], { idg: 'itop' });
      S3D.box(0.8, 0.006, 0.45, '#141518', [-7.05, 0.951, -1.18], { noInk: true });
      S3D.contactShadow(-6.55, 0, -1.175, 3.2, 1.3, 0.85);
      S3D.surface(S, 'cupboard', { c: [-5.66, 0.5, -0.795], n: [0, 0, 1], w: 0.66, h: 0.62 });
      R.dishes = []; for (let i = 0; i < 6; i++) R.dishes.push(S3D.cyl(0.13 - (i % 3) * 0.012, 0.11 - (i % 3) * 0.012, 0.016, i % 2 ? '#A8A49C' : '#9A968F', [-7.25 + (i % 3) * 0.2, 0.97 + Math.floor(i / 3) * 0.03, -1.12 - (i % 2) * 0.09], { rot: [0.08 * (i % 2 ? 1 : -1), 0, 0.12 * (i % 3 - 1)], seg: 28, idg: 'dish' + i }));
      const tp = [[-7.05, 0.95, -1.47], [-7.05, 1.27, -1.47], [-7.05, 1.33, -1.4], [-7.05, 1.32, -1.32], [-7.05, 1.24, -1.28]];
      S3D.tube(tp, 0.016, '#8A8780', { idg: 'tap' }); S3D.cyl(0.03, 0.035, 0.03, '#6A6B70', [-7.05, 0.965, -1.47], { seg: 16, idg: 'tapB' });
      R.drop = S3D.sphere(0.011, '#B8C0C4', [-7.05, 1.2, -1.28], { seg: 10, seg2: 8, noInk: true });
      R.stream = S3D.cyl(0.005, 0.006, 0.26, '#A9B1B5', [-7.05, 1.1, -1.28], { seg: 8, noInk: true });
      R.towel = S3D.group([-6.15, 0.95, -0.79]);
      S3D.box(0.34, 0.012, 0.14, '#6E6F75', [0, 0, -0.07], { parent: R.towel, idg: 'towel' }); S3D.box(0.34, 0.3, 0.012, '#6E6F75', [0, -0.15, 0.006], { parent: R.towel, idg: 'towel' });
      S3D.box(0.34, 0.03, 0.014, '#55565C', [0, -0.24, 0.008], { parent: R.towel, noInk: true });
      // the ceiling light: cord, shade, a dim cold diffuser (never a bright disc), a faint cone and dust
      S3D.cyl(0.006, 0.006, ceil - H.kl[1] - 0.1, '#141518', [H.kl[0], (ceil + H.kl[1] + 0.1) / 2, H.kl[2]], { seg: 6 });
      S3D.lathe([[0.04, 0.12], [0.07, 0.1], [0.24, -0.02], [0.25, -0.05]], '#4A4B52', [H.kl[0], H.kl[1], H.kl[2]], { idg: 'kshade' });
      R.kdiff = S3D.cyl(0.235, 0.235, 0.01, '#8E9498', [H.kl[0], H.kl[1] - 0.045, H.kl[2]], { emit: true, seg: 36, noInk: true });
      R.kcone = S3D.lightCone([H.kl[0], H.kl[1] - 0.05, H.kl[2]], 0.22, 1.3, H.kl[1] - 0.05, COLDc, 0.03);
      R.kdust = S3D.dust([H.kl[0], H.kl[1] - 0.1, H.kl[2]], 1.1, 2.1, 50, [0.9, 0.93, 0.95], 0.28);
      // cups and the bottle (moved by state)
      const cup = () => { const g = S3D.group([0, 0, 0]); S3D.lathe([[0.001, 0], [0.036, 0], [0.042, 0.09], [0.038, 0.09], [0.032, 0.01], [0.001, 0.01]], '#A8A49C', [0, 0, 0], { parent: g, idg: 'cup' });
        S3D.torus(0.024, 0.006, '#A8A49C', [0.045, 0.05, 0], { parent: g, rot: [0, 0, PI2], arc: PI, idg: 'cupH' }); return g; };
      R.cupK = cup(); R.cupD = cup();
      R.bottle = S3D.group([0, 0, 0]);
      S3D.lathe([[0.001, 0], [0.04, 0], [0.042, 0.005], [0.042, 0.17], [0.02, 0.22], [0.016, 0.26], [0.016, 0.28], [0.001, 0.28]], '#55565C', [0, 0, 0], { parent: R.bottle, idg: 'bottle' });
      S3D.cyl(0.0435, 0.0435, 0.08, '#8E8B85', [0, 0.1, 0], { parent: R.bottle, seg: 24, idg: 'blabel' });
      R.cupKsh = S3D.contactShadow(0, 0, 0, 0.14, 0.14, 0.7); R.cupDsh = S3D.contactShadow(0, 0, 0, 0.14, 0.14, 0.7); R.botSh = S3D.contactShadow(0, 0, 0, 0.14, 0.14, 0.7);

      // ===== HALL =====
      S3D.box(2.25, 0.04, 0.1, '#4A4B51', [-1.1, 1.04, zb + 0.05], { idg: 'ledge' });
      S3D.surface(S, 'wall', { c: [-1.1, 1.73, zb + 0.004], n: [0, 0, 1], w: 2.2, h: 1.2 });
      { const x0 = 0.5, x1 = 1.45, xc = (x0 + x1) / 2;          // the front door: frame, slab, panels, handle, peephole, mat
        S3D.box(x1 - x0 + 0.12, 2.14, 0.05, '#4A4B51', [xc, 1.07, zb + 0.025], { idg: 'doorF' });
        S3D.box(x1 - x0 - 0.04, 2.06, 0.05, '#3E3F45', [xc, 1.03, zb + 0.05], { idg: 'door' });
        for (const [y0, y1] of [[1.15, 1.9], [0.14, 0.95]]) S3D.box(x1 - x0 - 0.28, y1 - y0, 0.012, '#38393F', [xc, (y0 + y1) / 2, zb + 0.08], { idg: 'dpanel' + y0 });
        S3D.sphere(0.03, '#8A8780', [x0 + 0.1, 1.0, zb + 0.1], { seg: 12, idg: 'dknob' }); S3D.cyl(0.008, 0.008, 0.02, '#111114', [xc, 1.6, zb + 0.08], { rot: [PI2, 0, 0], seg: 8, noInk: true });
        S3D.box(x1 - x0 + 0.1, 0.012, 0.45, '#232428', [xc, 0.006, zb + 0.3], { idg: 'mat' }); }
      R.bag = S3D.group([0.05, 0, zb + 0.4]);
      S3D.box(0.56, 0.26, 0.28, '#3A3B41', [0, 0.13, 0], { parent: R.bag, rot: [0, 0.25, 0.04], idg: 'bag' });
      S3D.cyl(0.13, 0.13, 0.58, '#3A3B41', [0, 0.2, 0], { parent: R.bag, rot: [0, 0.25, PI2], seg: 18, idg: 'bag' });
      S3D.torus(0.14, 0.012, '#55565C', [0, 0.33, 0], { parent: R.bag, rot: [0, 0.25, 0], arc: PI, seg: 20, idg: 'bagH' });
      S3D.contactShadow(0, 0, 0, 0.9, 0.55, 0.85, { parent: R.bag });
      R.stub = S3D.box(0.08, 0.02, 0.02, '#ECE8DF', [-0.15, 1.071, zb + 0.06], { rot: [0, 0.3, 0], idg: 'stub' });   // a chalk stick on the ledge: white, squared ends (12th chat; was a 6 cm speck)
      R.log = S3D.box(0.34, 0.46, 0.004, '#8E8B85', [0.25, 1.39, zb + 0.004], { idg: 'log' });
      S3D.surface(S, 'log', { obj: R.log, w: 0.3, h: 0.42, off: [0, 0, 0.003] });
      // the bulb: a bare bulb on a cord, dim grey (never blown), a faint cone
      S3D.cyl(0.005, 0.005, ceil - H.bulb[1] - 0.05, '#141518', [H.bulb[0], (ceil + H.bulb[1] + 0.05) / 2, H.bulb[2]], { seg: 6 });
      S3D.cyl(0.022, 0.022, 0.06, '#4A4B52', [H.bulb[0], H.bulb[1] + 0.03, H.bulb[2]], { seg: 12, idg: 'socket' });
      R.bulbM = S3D.sphere(0.045, '#8E8A82', [H.bulb[0], H.bulb[1] - 0.04, H.bulb[2]], { emit: true, seg: 16, idg: 'socket' });
      R.bcone = S3D.lightCone([H.bulb[0], H.bulb[1] - 0.06, H.bulb[2]], 0.08, 1.1, H.bulb[1] - 0.06, NEUTc, 0.022);

      // ===== LIVING: the couch, the desk, the chair, the lamp, the laptop, the calendar, the board =====
      { const g = S3D.group([3.85, 0, zb]), col = '#3A3B41';
        S3D.box(2.1, 0.42, 0.88, col, [0, 0.21, 0.46], { parent: g, idg: 'couch' }); S3D.box(2.1, 0.5, 0.22, col, [0, 0.66, 0.13], { parent: g, idg: 'couchB' });
        for (const sd of [-1, 1]) S3D.box(0.2, 0.62, 0.88, '#36373D', [sd * 1.0, 0.31, 0.46], { parent: g, idg: 'couchA' + sd });
        for (const sd of [-1, 1]) S3D.box(0.83, 0.13, 0.62, '#45464C', [sd * 0.44, 0.485, 0.55], { parent: g, idg: 'cush' + sd });
        S3D.contactShadow(0, 0, 0.46, 2.4, 1.15, 0.85, { parent: g }); }
      { const D = H.desk, xc = (D.x0 + D.x1) / 2, zc = (D.z0 + D.z1) / 2, wz = D.z1 - D.z0;
        S3D.box(D.x1 - D.x0, 0.045, wz, '#55565C', [xc, D.y - 0.022, zc], { idg: 'dtop' });
        S3D.box(0.02, 0.42, wz - 0.1, '#26272B', [D.x0 + 0.06, 0.49, zc], { idg: 'dpanel' });
        for (const z of [D.z0 + 0.04, D.z1 - 0.04]) S3D.box(D.x1 - D.x0 - 0.06, D.y - 0.045, 0.04, '#26272B', [xc, (D.y - 0.045) / 2, z], { idg: 'dleg' + z });
        S3D.contactShadow(xc, 0, zc, 1.1, 2.8, 0.8); S3D.contactShadow(xc, D.y, zc, 0.8, 2.6, 0.25); }
      R.chair = S3D.group([6.75, 0, -1.55]);
      S3D.box(0.44, 0.05, 0.44, '#2A2B2F', [0, 0.46, 0], { parent: R.chair, idg: 'chair' }); S3D.box(0.04, 0.5, 0.42, '#2A2B2F', [0.22, 0.75, 0], { parent: R.chair, rot: [0, 0, 0.08], idg: 'chairB' });
      for (const [dx, dz] of [[-0.19, -0.19], [-0.19, 0.19], [0.19, -0.19], [0.19, 0.19]]) S3D.box(0.03, 0.44, 0.03, '#1E1F22', [dx, 0.22, dz], { parent: R.chair, idg: 'chairL' });
      S3D.contactShadow(0, 0, 0, 0.7, 0.7, 0.75, { parent: R.chair });
      // the desk lamp: base, two arms, a tilted shade with a dim warm diffuser, a faint cone
      { const [lx, ly, lz] = H.lamp, b = [lx + 0.06, H.desk.y, lz - 0.08], e = [lx + 0.12, H.desk.y + 0.27, lz - 0.08], hd = [lx, ly + 0.06, lz];
        S3D.cyl(0.075, 0.085, 0.025, '#3A3B40', [b[0], b[1] + 0.012, b[2]], { seg: 24, idg: 'lampB' });
        rod(null, [b[0], b[1] + 0.02, b[2]], e, 0.009, '#4A4B51', { idg: 'lampA' }); rod(null, e, hd, 0.009, '#4A4B51', { idg: 'lampA' });
        const sh = S3D.group(hd, { rot: [-0.35, 0, 0.3] });
        S3D.lathe([[0.025, 0.05], [0.05, 0.035], [0.1, -0.06], [0.105, -0.075]], '#4A4B51', [0, 0, 0], { parent: sh, idg: 'lampS' });
        R.ldiff = S3D.cyl(0.098, 0.098, 0.006, '#8C857A', [0, -0.07, 0], { parent: sh, emit: true, seg: 28, noInk: true });
        R.lcone = S3D.lightCone([lx - 0.02, ly - 0.02, lz + 0.02], 0.08, 0.45, ly - H.desk.y - 0.02, WARMc, 0.03);
        R.ldust = S3D.dust([lx, ly - 0.05, lz], 0.4, 0.3, 18, [0.95, 0.9, 0.82], 0.25);
        S3D.contactShadow(b[0], H.desk.y, b[2], 0.22, 0.22, 0.6); }
      // the laptop: base, keys, the lid on its hinge (screen + the sticky note inside), its back toward the camera
      { const [hx, hy, hz] = H.hinge;
        S3D.box(0.25, 0.018, 0.34, '#3E3F45', [hx + 0.125, hy - 0.009, hz], { idg: 'lapB' });
        S3D.box(0.12, 0.002, 0.29, '#26272B', [hx + 0.08, hy + 0.001, hz], { noInk: true });
        S3D.contactShadow(hx + 0.125, H.desk.y, hz, 0.36, 0.44, 0.55);
        const lid = R.lid = S3D.group([hx, hy, hz]);
        S3D.box(0.012, 0.235, 0.34, '#3E3F45', [-0.006, 0.1175, 0], { parent: lid, idg: 'lid' });
        R.scr = S3D.plane(0.31, 0.195, '#ffffff', [0.0008, 0.12, 0], { parent: lid, rot: [0, PI2, 0], emit: true, map: screenTex(0, false), noInk: true });
        R.sticky = S3D.plane(0.065, 0.055, '#ffffff', [0.0016, 0.205, -0.135], { parent: lid, rot: [0, PI2, 0.06], map: canvasTex('home-sticky', 64, 56, (q, w, h) => { q.fillStyle = '#9A968F'; q.fillRect(0, 0, w, h); q.fillStyle = '#8A8780'; q.fillRect(0, 0, w, 9); }), noInk: true });
        S3D.surface(S, 'sticky', { obj: R.sticky, w: 0.06, h: 0.04, off: [0, -0.005, 0.001] });
        S3D.surface(S, 'screen', { obj: R.scr, w: 0.3, h: 0.19, off: [0, 0, 0.001] }); }
      R.tag = S3D.group([0, 0, 0]); R.tagCard = S3D.group([0, 0, 0], { parent: R.tag });
      S3D.box(0.004, 0.05, 0.07, '#9E9A92', [0, -0.025, 0], { parent: R.tagCard, idg: 'tag' });
      R.tagFace = S3D.group([-0.0025, -0.025, 0], { parent: R.tagCard, rot: [0, -PI2, 0] });
      S3D.surface(S, 'tag', { obj: R.tagFace, w: 0.064, h: 0.044 });
      R.tagStr = S3D.add(new THREE.BufferGeometry(), S3D.wash('#B8B4AC', { smooth: true }), [0, 0, 0], { noInk: true });
      // the phone (face up), earbuds, drafts, the timer, the slate
      R.phone = S3D.group([5.8, H.desk.y, -0.72]);
      S3D.box(0.075, 0.009, 0.15, '#26272B', [0, 0.0045, 0], { parent: R.phone, idg: 'phone' });
      R.phScr = S3D.plane(0.064, 0.136, '#ffffff', [0, 0.0095, 0], { parent: R.phone, rot: [-PI2, 0, 0], emit: true, noInk: true,
        map: canvasTex('home-phone', 64, 136, (q, w, h) => { q.fillStyle = '#E8BC5C'; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(40,30,10,0.35)'; q.fillRect(8, 20, w - 16, 14); q.fillRect(8, 42, w - 26, 6); }) });
      R.buds = S3D.group([5.84, H.desk.y, -1.17]); for (const dz of [-0.025, 0.025]) S3D.sphere(0.014, '#C8C4BC', [0, 0.01, dz], { parent: R.buds, seg: 12, noInk: true });
      // state budCase: an open earbud case (white pill-box, lid tipped back) + two earbuds in front of it (copied from p45's p45_buds,
      // 12th chat). Default spot = p45's [5.86, desk, -1.12]; o.budCase may be [x, y, z]. Shown instead of the two dots (earbuds).
      R.budCase = (() => {
        const g = S3D.group([0, 0, 0]), q = S3D.group([0, 0, 0], { parent: g, rot: [0, 0.85, 0] }), C = '#E4E0D6', E = '#D4CFC5', W = 0.058, Hc = 0.036, D = 0.026, Hl = 0.012, k = 0.02;
        const oval = (par, h, y, col, o = {}) => S3D.cyl(k, k, h, col, [0, y + h / 2, 0], { parent: par, seg: 28, smooth: true, scale: [W / (2 * k), 1, D / (2 * k)], ...o });
        const cs = S3D.group([0, 0, -0.032], { parent: q });
        oval(cs, Hc, 0, C, { idg: 'budcase' });
        oval(cs, 0.0015, Hc, '#2A2B2F', { scale: [(W - 0.008) / (2 * k), 1, (D - 0.007) / (2 * k)], noInk: true });
        for (const sx of [-1, 1]) S3D.cyl(0.0042, 0.0042, 0.002, '#5A5B61', [sx * 0.012, Hc + 0.0018, 0], { parent: cs, seg: 12, noInk: true });
        const lid = S3D.group([0, Hc, -D / 2 + 0.001], { parent: cs, rot: [-2.15, 0, 0] });
        S3D.box(0.014, 0.005, 0.005, '#9A968E', [0, Hc - 0.001, -D / 2 + 0.0015], { parent: cs, idg: 'budcase' });
        const lc = S3D.group([0, 0, D / 2], { parent: lid });
        oval(lc, Hl, 0, E, { idg: 'budlid' });
        S3D.sphere(k, E, [0, Hl, 0], { parent: lc, seg: 20, scale: [W / (2 * k), 0.006 / k, D / (2 * k)], idg: 'budlid' });
        S3D.contactShadow(0, 0.001, -0.032, 0.09, 0.06, 0.55, { parent: q });
        for (const [bx, bz] of [[-0.022, 0.022], [-0.016, 0.048]]) {
          const b = S3D.group([bx, 0, bz], { parent: q });
          S3D.sphere(0.0095, C, [0, 0.0085, 0], { parent: b, seg: 16, scale: [1.05, 0.9, 1.2], rot: [0, 0.35, 0], idg: 'bud' + bz });
          S3D.cyl(0.0032, 0.0032, 0.031, C, [0.0225, 0.0034, 0.002], { parent: b, rot: [0, 0, -Math.PI / 2], seg: 12, idg: 'bud' + bz });
          S3D.cyl(0.0033, 0.0033, 0.002, '#8E8B84', [0.0385, 0.0034, 0.002], { parent: b, rot: [0, 0, -Math.PI / 2], seg: 12, noInk: true });
          S3D.sphere(0.0034, '#3A3B40', [-0.003, 0.0145, 0.004], { parent: b, seg: 8, noInk: true });
          S3D.contactShadow(bx + 0.012, 0.001, bz, 0.05, 0.022, 0.5, { parent: q }); }
        return g; })();
      R.drafts = []; for (let i = 0; i < 12; i++) R.drafts.push(S3D.box(0.3, 0.007, 0.22, i % 2 ? '#8E8B85' : '#86837D', [5.83 + (rnd(i) - 0.5) * 0.03, H.desk.y + 0.004 + i * 0.008, -0.4 + (rnd(i + 7) - 0.5) * 0.02], { rot: [0, (rnd(i + 3) - 0.5) * 0.1, 0], idg: 'draft' + i }));
      R.dsh = S3D.contactShadow(5.83, H.desk.y, -0.4, 0.38, 0.3, 0.5);
      R.timer = S3D.group([5.8, H.desk.y, -2.0]); S3D.cyl(0.04, 0.045, 0.05, '#6A6B70', [0, 0.025, 0], { parent: R.timer, seg: 24, idg: 'timer' });
      S3D.cyl(0.032, 0.032, 0.004, '#8A8780', [-0.001, 0.051, 0], { parent: R.timer, seg: 24, noInk: true });
      R.timerH = S3D.box(0.003, 0.002, 0.028, '#202024', [0, 0.054, 0], { parent: R.timer, noInk: true });
      R.slate = S3D.group([5.72, H.desk.y, -0.45]);
      const slg = S3D.group([0, 0, 0], { parent: R.slate, rot: [0, 0, -0.12] });
      S3D.box(0.025, 0.24, 0.36, '#4A4B51', [0, 0.12, 0], { parent: slg, idg: 'slateF' });
      R.slateFace = S3D.group([-0.0135, 0.12, 0], { parent: slg, rot: [0, -PI2, 0] });
      S3D.plane(0.32, 0.2, '#1D1E21', [0, 0, 0.0005], { parent: R.slateFace, idg: 'slate' });
      S3D.surface(S, 'slate', { obj: R.slateFace, w: 0.3, h: 0.18, off: [0, 0, 0.002] });
      // the calendar (slate, header, the faint day grid) and the board over the desk, on the end wall
      { const x = H.xE;
        S3D.box(0.025, 0.97, 0.82, '#55565C', [x - 0.0125, 1.475, -2.45], { idg: 'calF' });
        S3D.plane(0.78, 0.93, '#ffffff', [x - 0.026, 1.475, -2.45], { rot: [0, -PI2, 0], map: calTex(), idg: 'cal' });
        S3D.surface(S, 'calendar', { c: [x - 0.027, 1.41, -2.45], n: [-1, 0, 0], w: 0.78, h: 0.79 });
        rod(null, [x - 0.03, 1.95, -2.45], [x - 0.005, 2.02, -2.45], 0.003, '#55565C', { noInk: true });
        S3D.box(0.03, 0.81, 1.46, '#4A4B51', [x - 0.015, 1.925, -1.2], { idg: 'boardF' });
        S3D.plane(1.38, 0.73, '#ffffff', [x - 0.031, 1.925, -1.2], { rot: [0, -PI2, 0], map: boardTex(), idg: 'board' });
        S3D.surface(S, 'board', { c: [x - 0.032, 1.925, -1.2], n: [-1, 0, 0], w: 1.32, h: 0.68 }); }
    },
  });

  // ---------- chalk on HOME surfaces ----------
  ['fridge', 'cupboard', 'calendar', 'board', 'wall', 'tag', 'slate', 'sticky', 'log', 'screen'].forEach(nm => Object.defineProperty(HOME.surf, nm, { get: () => HOME.S ? S3D.surf(HOME.S, nm) : null, configurable: true, enumerable: true }));
  HOME.write = (name, fn) => S3D.write(HOME.S, name, fn);
  HOME.text = (name, text, u, v, m, o = {}) => S3D.write(HOME.S, name, () => surfText(HOME.S, name, text, u, v, m, o));
  HOME.mark = (name, kind, u, v, m, col, o = {}) => S3D.write(HOME.S, name, () => surfMark(HOME.S, name, kind, u, v, m, col, o));
  HOME.tally = (name, u, v, hM, n, col, o = {}) => S3D.write(HOME.S, name, () => { const sf0 = S3D.surf(HOME.S, name), a = faceA(sf0); if (a <= 0) return null;
    return inSurf(sf0, sf => { const [x, y] = sf.at(u, v); X.save(); X.globalAlpha = a; const b = chalkTally(x, y, sf.size(hM), n, col || CN.chalkW, { surface: sf, ...o }); X.restore(); return b; }); });
  HOME.calCell = (c, r) => { const sf = S3D.surf(HOME.S, 'calendar'); return sf.at((c + 0.5) / 7, (r + 0.5) / 5); };
  // HOME.calSmear(b, u): the soft chalk smear a thumb leaves over a wiped word (box b), grown to u (0..1) along the drag: a few faint
  //   blurred streaks, never a board-coloured box (moved here from p03, 8 Dec calendar pass).
  HOME.calSmear = (b, u = 1) => { if (u <= 0) return; const x1 = b.x0 - 10, x0 = lerp(b.x0 - 10, b.x1 + 6, u), cy = (b.y0 + b.y1) / 2 + 3, h = b.y1 - b.y0;
    X.save(); X.lineCap = 'round'; X.filter = `blur(${Math.max(1.5, h * 0.12).toFixed(1)}px)`;
    for (let i = 0; i < 4; i++) { const dy = (i - 1.5) * h * 0.17 + (rnd(i * 13 + 1) - 0.5) * h * 0.08, wob = rnd(i * 17 + 5) * h * 0.5;
      X.strokeStyle = `rgba(214,210,202,${0.09 + 0.05 * rnd(i * 3 + 2)})`; X.lineWidth = h * (0.14 + 0.1 * rnd(i * 7 + 4));
      X.beginPath(); X.moveTo(x1 - wob, cy + dy); X.quadraticCurveTo((x0 + x1) / 2, cy + dy + h * 0.06 * Math.sin(i * 2.1), x0 + wob * 0.4, cy + dy + h * 0.04); X.stroke(); }
    X.restore(); };
  // HOME.calChalk(t, o): THE calendar chalk for every scene from p03 on (8 Dec calendar pass: one layout, so it can't drift). p01's exact
  //   spots and letters: 'report' top-left (u 0.36, v 0.2), 'fri' over Friday's square, the ring round Friday (HOME.calCell(4, 2)).
  //   o.report: default 'smear' (a faint ghost of the word under p03's soft smear) | { wipe: [t0, t1], check } (p03: the word rubs off
  //     left to right behind the thumb, the smear growing; no wipe mask) | false. Its chalkBox name is 'p01 report'.
  //   o.fri / o.ring: false hides them. o.hard: true | { t0, under, check, name } ('the hard thing' + underline, p05-p08; v 0.72, below the ring: at p05's
  //     old v 0.62 it ran into the ring once the ring sat on p01's row 2).
  //   o.weak: true | { t0, strike, check, name } ('weak' + red strike + red ✗, p14 on; same size and spot everywhere).
  //   o.more(sf): scene-only chalk drawn in the same write (sf = the calendar surface).
  HOME.calChalk = (t, o = {}) => HOME.write('calendar', () => { const sf0 = S3D.surf(HOME.S, 'calendar'), a = sf0 ? faceA(sf0) : 0; if (a <= 0) return;
    inSurf(sf0, sf => {
      const txt = (text, u, v, m, oo) => { const [x, y] = sf.at(u, v), size = sf.size(m); return chalkText(sf, text, x, y + size * 0.3, size, { align: 'center', ...oo, a: a * (oo.a ?? 1) }); };
      const mark = (kind, x, y, m, col, oo) => { X.save(); X.globalAlpha = a; const b = chalkMark(kind, x, y, m, col, { surface: sf, ...oo }); X.restore(); return b; };
      const rp = o.report === undefined ? 'smear' : o.report;
      if (rp) { const wp = rp.wipe, u = wp ? ease(clamp((t - wp[0]) / Math.max(0.01, wp[1] - wp[0]))) : 1;
        if (u < 1) { const [x] = sf.at(0.36, 0.2), W = chalkLayout('report', sf.size(0.095), {}).W0, fx = lerp(x - W / 2 - 10, x + W / 2 + 6, u);
          X.save(); X.beginPath(); X.rect(fx, -1e5, 2e5, 2e5); X.clip(); txt('report', 0.36, 0.2, 0.095, { name: 'p01 report', check: !!rp.check }); X.restore(); }
        if (u > 0) { const b = txt('report', 0.36, 0.2, 0.095, { name: 'p01 report', a: 0.07, check: !!rp.check }); if (b) HOME.calSmear(b, u); } }
      if (o.fri !== false) txt('fri', 4.5 / 7, 0.3, 0.06, { name: 'p01 fri', check: false });
      if (o.ring !== false) { const [rx, ry] = sf.at(4.5 / 7, 2.5 / 5); mark('ring', rx, ry, sf.size(0.15), CN.chalk, { lw: 3, w: sf.size(0.78 / 7 * 1.02), h: sf.size(0.79 / 5 * 0.98), check: false }); }
      if (o.hard) { const k = o.hard === true ? {} : o.hard;
        if (k.t0 === undefined || t >= k.t0) { const b = txt('the hard thing', 0.5, 0.72, 0.085, { name: k.name || 'p05 hard', t0: k.t0, dur: 0.4, check: !!k.check });
          if (b && (k.under === undefined || t >= k.under)) mark('underline', (b.x0 + b.x1) / 2, b.y1 + 4, 8, CN.chalkW, { w: b.x1 - b.x0 + 8, t0: k.under, dur: 0.25, check: false }); } }
      if (o.weak) { const k = o.weak === true ? {} : o.weak;
        if (k.t0 === undefined || t >= k.t0) { const b = txt('weak', 0.3, 0.7, 0.12, { name: k.name || 'p14 weak', t0: k.t0, check: !!k.check });
          if (b && (k.strike === undefined || t >= k.strike)) { const cy = (b.y0 + b.y1) / 2;
            mark('strike', (b.x0 + b.x1) / 2, cy + 2, (b.y1 - b.y0) * 0.5, RED, { w: b.x1 - b.x0 + 10, t0: k.strike, dur: 0.18, check: false });
            mark('✗', b.x1 + sf.size(0.09), cy, sf.size(0.1), RED, { t0: k.strike === undefined ? undefined : k.strike + 0.12, dur: 0.2, ...(k.check ? {} : { check: false }) }); } } }
      if (o.more) o.more(sf);
    }); });

  // ---------- per frame ----------
  function steam(p, t, seed) { const P = S3D.toScreen(p); if (!P || P[2] <= 0.1) return; const k = S3D.ppm(p) * 0.001;
    X.save(); X.globalAlpha = 0.3; for (let i = 0; i < 2; i++) { const pts = []; for (let j = 0; j <= 10; j++) pts.push([P[0] + (-9 + i * 18 + Math.sin(t * 2 + j * 0.7 + i + seed) * 7) * k * 0.6, P[1] - (8 + j * 9) * k * 0.6]);
      chalkPath(pts, Math.max(1.2, 3.5 * k * 0.6), CN.chalk, 70 + i + seed, 1); } X.restore(); }
  const place = (g, p, rotY = 0) => { g.position.set(...p); g.rotation.y = rotY; g.visible = true; };
  PLACES.home = function (t, o = {}) { CN.t = t; const area = o.area || 'desk', S = S3D.begin('home', t), R = S.R; HOME.S = S; HOME.area = area;
    // lights: the kitchen ceiling (key), the desk lamp (L2), the hall bulb (L3), the screen (G), amber / spill (G2)
    const kl = clamp(o.light ?? (area === 'kitchen' ? 1 : area === 'doorway' ? (o.kitchenLight ?? 0.3) : 0)) * buzz(t, 1);
    S3D.light(S, 'key', { c: mul(COLDc, 1.25 * kl) }); R.kdiff.material.uniforms.uBase.value.setRGB(...RGB('#8E9498', 0.12 + 0.6 * kl));
    R.kcone.material.uniforms.uA.value = R.kcone.userData.a0 * kl; R.kdust.material.uniforms.uA.value = R.kdust.userData.a0 * kl; R.kcone.visible = R.kdust.visible = kl > 0.02;
    const lp = clamp(o.lamp ?? 1) * buzz(t, 2); S3D.light(S, 'L2', { c: mul(WARMc, 1.35 * lp) }); R.ldiff.material.uniforms.uBase.value.setRGB(...RGB('#8C857A', 0.12 + 0.62 * lp));
    R.lcone.material.uniforms.uA.value = R.lcone.userData.a0 * lp; R.ldust.material.uniforms.uA.value = R.ldust.userData.a0 * lp; R.lcone.visible = R.ldust.visible = lp > 0.02;
    const bl = clamp(o.bulb ?? (area === 'hall' ? 1 : area === 'doorway' ? 0.7 : 0)) * buzz(t, 3); S3D.light(S, 'L3', { c: mul(NEUTc, 1.35 * bl) }); R.bulbM.material.uniforms.uBase.value.setRGB(...RGB('#8E8A82', 0.15 + 0.65 * bl));
    R.bcone.material.uniforms.uA.value = R.bcone.userData.a0 * bl; R.bcone.visible = bl > 0.02;
    const lid = clamp(o.lid ?? 1), scr = lid > 0.5 ? clamp(o.screen ?? 0.8) : 0;
    R.lid.rotation.z = lerp(-PI2 + 0.03, 0.26, lid);
    S3D.light(S, 'G', { c: mul(COLDc, 0.42 * scr) });
    R.scr.material.uniforms.uMap.value = screenTex(clamp(o.lines ?? 0), o.cursor !== false && Math.floor(t * 1.9) % 2 === 0); R.scr.material.uniforms.uHasMap.value = 1;
    R.scr.material.uniforms.uBase.value.setRGB(...RGB('#ffffff', 0.06 + 0.3 * scr)); R.sticky.visible = o.sticky !== undefined && o.sticky !== false;
    const ph = o.phone ? (o.phone.glow ?? 0.8) : 0; R.phone.visible = !!o.phone; R.phScr.material.uniforms.uBase.value.setRGB(...RGB('#ffffff', 0.06 + 0.5 * ph));
    if (ph > 0) S3D.light(S, 'G2', { p: [5.8, 0.9, -0.72], c: mul(AMBc, 0.45 * ph), r: 0.9 });
    else if (o.couchGlow) S3D.light(S, 'G2', { p: [3.85, 0.85, -2.3], c: mul(AMBc, 0.4 * o.couchGlow), r: 1.4 });
    else if (o.kitchenGlow) S3D.light(S, 'G2', { p: [-1.95, 0.8, -1.6], c: mul(COLDc, 0.8 * clamp(o.kitchenGlow)), r: 2.3 });
    else S3D.light(S, 'G2', { c: [0, 0, 0] });
    // the doorway's own cold spill (doorSpill 0..1; default: kitchenGlow, or the kitchen light seen from beyond the kitchen)
    const sp = clamp(o.doorSpill ?? (area === 'kitchen' ? 0 : Math.max(clamp(o.kitchenGlow ?? 0), area === 'doorway' ? 0 : 0.8 * kl)));
    R.spill.forEach(m => { m.visible = sp > 0.01; m.material.color.setRGB(...mul(COLDc, m.userData.k * sp)); });
    // the low fill (fill 0..1, default 1): when the hall bulb is off, L3 becomes a faint pool low on the back wall between the door
    // and the couch, so the door, the gym bag and the couch read as shapes in the wides (no source on screen, no veil)
    const fl = clamp(o.fill ?? 1); if (bl < 0.05 && fl > 0) S3D.light(S, 'L3', { p: [1.6, 0.12, -2.6], c: mul(NEUTc, 0.45 * fl), r: 3.2 });
    R.glass.material.uniforms.uMap.value = winTex(Math.round(clamp(o.farPoint ?? 0.6) * 8) / 8);
    // the kitchen
    const nd = Math.round(clamp(o.dishes ?? 0, 0, 6)); R.dishes.forEach((d, i) => d.visible = i < nd);
    const nr = Math.round(clamp(o.rack ?? 5, 0, 6)); R.plates.forEach((d, i) => d.visible = i < nr);
    const hrs = o.clock ?? 19.0, sec = (Math.floor(t) % 60) / 60 * 2 * PI + (o.clockSec ?? 0);
    R.hH.rotation.z = -(hrs % 12) / 12 * 2 * PI; R.hM.rotation.z = -(hrs % 1) * 2 * PI; R.hS.rotation.z = -sec;
    const tap = o.tap ?? 'drip', dp = (t % 1.7) / 1.7; R.stream.visible = tap === 'run'; R.drop.visible = tap === 'drip' && dp < 0.45;
    if (R.drop.visible) { const u = dp < 0.25 ? 0 : (dp - 0.25) / 0.2; R.drop.position.y = lerp(1.215, 0.96, u * u); R.drop.scale.setScalar(dp < 0.25 ? 0.4 + 0.6 * dp / 0.25 : 1); }
    R.towel.visible = !!o.towel;
    const cupK = o.kettleCup || o.cup === 'kettle', cupD = o.cup === 'desk';
    R.cupK.visible = R.cupKsh.visible = cupK; if (cupK) { place(R.cupK, [-5.35, 0.925, H.zb + 0.3], 0.4); R.cupKsh.position.set(-5.35, 0.929, H.zb + 0.3); }
    R.cupD.visible = R.cupDsh.visible = cupD; if (cupD) { place(R.cupD, [5.82, H.desk.y, -1.0], 2.5); R.cupDsh.position.set(5.82, H.desk.y + 0.004, -1.0); }
    R.bottle.visible = R.botSh.visible = o.bottle === 'fridge' || o.bottle === 'desk';
    if (o.bottle === 'fridge') { place(R.bottle, [-3.75, 1.9, H.zb + 0.6]); R.botSh.position.set(-3.75, 1.904, H.zb + 0.6); }
    if (o.bottle === 'desk') { place(R.bottle, [5.62, H.desk.y, -1.34]); R.botSh.position.set(5.62, H.desk.y + 0.004, -1.34); }   // = p26's P26_BOTD (clear of the timer at z -2.0)
    // the desk things
    R.budCase.visible = !!o.budCase; if (o.budCase) R.budCase.position.set(...(Array.isArray(o.budCase) ? o.budCase : [5.86, H.desk.y, -1.12]));
    R.buds.visible = !!o.earbuds && !o.budCase; const ndr = Math.round(clamp(o.drafts ?? 0, 0, 12)); R.drafts.forEach((d, i) => d.visible = i < ndr); R.dsh.visible = ndr > 0;
    R.timer.visible = !!o.timer; if (o.timer) R.timerH.rotation.y = -t * 0.5;
    R.slate.visible = !!o.slate;
    if (o.chairEmpty) { R.chair.position.set(6.95, 0, -1.25); R.chair.rotation.y = 0.45; } else { R.chair.position.set(6.75, 0, -1.55); R.chair.rotation.y = 0; }
    R.tag.visible = R.tagStr.visible = !!o.tag;
    if (o.tag) { R.lid.updateMatrixWorld(true); const top = R.lid.localToWorld(new THREE.Vector3(-0.008, 0.232, 0.1)), sw = Math.sin(t * 1.3) * 0.01 * (1 - (o.tag.turn ?? 0));
      const hang = [top.x - 0.035 + sw * 0.3, top.y - 0.11, top.z + sw]; R.tag.position.set(...hang); R.tagCard.rotation.y = (o.tag.turn ?? 0) * PI;
      const g = R.tagStr.geometry; R.tagStr.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([top, new THREE.Vector3((top.x + hang[0]) / 2 - 0.01, (top.y + hang[1]) / 2, (top.z + hang[2]) / 2), new THREE.Vector3(...hang)]), 12, 0.0012, 4, false); g.dispose(); }
    // the hall
    R.bag.visible = !!o.gymBag; R.stub.visible = !!o.stub; R.log.visible = !!o.log;
    hook(o, 'props', t); hook(o, 'behind', t); hook(o, 'cast', t);
    S3D.draw3D(S, o.cam, t, HOME.wide[area] || HOME.wide.desk);
    // the set's own marks: cup steam (chalk wisps), then the scene's chalk
    if (o.steam !== false) { if (cupK) steam([-5.35, 1.03, H.zb + 0.3], t, 1); if (cupD) steam([5.82, H.desk.y + 0.1, -1.0], t, 2); }
    hook(o, 'back', t); hook(o, 'front', t);
  };
  PLACES.wall = function (t, o = {}) { PLACES.home(t, { ...o, area: 'hall' }); };

  // =====================================================================================================================================
  // STREET: the block of flats at night; one lit window = the hero's, a real little room behind it (the desk, the lamp, the hero
  // writing, the far kitchen doorway with dishes beyond). Cameras look down -z at the facade (z 0), from the street (looking up).
  // =====================================================================================================================================
  const ST = { cols: 6, rows: 5, dx: 2.5, x0: -6.25, fl: 3.0, ww: 1.5, wh: 1.35, sill: 0.85, top: 18.0, hw: 7.8, hero: [2, 2] };
  ST.win = (c, r) => { const x = ST.x0 + c * ST.dx, y0 = ST.fl + (ST.rows - 1 - r) * ST.fl + ST.sill; return { x, y0, y1: y0 + ST.wh, x0: x - ST.ww / 2, x1: x + ST.ww / 2 }; };
  const HW = ST.win(...ST.hero), RF = HW.y0 - ST.sill;          // the hero's window; RF = its floor
  STREET.room = { x0: HW.x - 1.5, x1: HW.x + 1.5, y: RF, z0: -3.45, z1: -0.25 };
  STREET.at.wide = { p: [0, 0, 3], cam: cam3([1.2, 1.7, 25], [0, 8.8, 0], 42, { focus: 25, range: 8, haze: 0.2 }) };
  STREET.at.window = { p: [HW.x, RF, -1.4], cam: cam3([HW.x + 0.3, RF + 1.2, 6.5], [HW.x, RF + 1.25, -1.0], 30, { focus: 7.6, range: 2.0 }) };
  STREET.at.door = { p: [0, 0, 1.2], cam: cam3([0.6, 1.5, 8], [0, 1.6, 0], 38) };
  function facadeTex() { return canvasTex('st-facade', 1024, 1180, (q, w, h) => { const px = x => (x + ST.hw) / (2 * ST.hw) * w, py = y => (1 - y / ST.top) * h;
    q.fillStyle = '#34353A'; q.fillRect(0, 0, w, h); q.strokeStyle = 'rgba(10,10,12,0.28)'; q.lineWidth = 1;
    for (let y = 0; y < ST.top; y += 0.25) { q.beginPath(); q.moveTo(0, py(y)); q.lineTo(w, py(y)); q.stroke(); }
    q.fillStyle = 'rgba(10,10,12,0.5)'; for (let r = 0; r <= ST.rows; r++) q.fillRect(0, py(ST.fl + r * ST.fl) - 3, w, 6);
    grainTex(q, w, h, 20000, 0.05, 31); }); }
  function uvPlane(x0, x1, y0, y1, z, map, o = {}) { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0), uv = g.attributes.uv, U = x => (x + ST.hw) / (2 * ST.hw), V = y => y / ST.top;
    for (let i = 0; i < uv.count; i++) { uv.setXY(i, U(uv.getX(i) ? x1 : x0), V(uv.getY(i) ? y1 : y0)); }
    return S3D.add(g, S3D.wash('#ffffff', { map }), [(x0 + x1) / 2, (y0 + y1) / 2, z], o); }
  const stWinTex = (kind, seed) => canvasTex('st-win-' + kind + seed, 128, 112, (q, w, h) => {
    if (kind === 'dark') { q.fillStyle = '#121317'; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(255,255,255,0.035)'; q.beginPath(); q.moveTo(0, 0); q.lineTo(w * 0.4, 0); q.lineTo(0, h * 0.5); q.fill(); return; }
    const g = q.createRadialGradient(w * 0.4, h * 0.5, 4, w / 2, h / 2, w * 0.8); g.addColorStop(0, '#8A8476'); g.addColorStop(1, '#3E3B36'); q.fillStyle = g; q.fillRect(0, 0, w, h);
    const sx = 30 + rnd(seed) * 60; q.fillStyle = '#1E1F23'; q.beginPath(); q.arc(sx, h - 46, 11, 0, 7); q.fill(); q.fillRect(sx - 14, h - 36, 28, 36); q.fillStyle = '#2A2B30'; q.fillRect(0, h - 16, w, 16); });
  function skyTex() { return canvasTex('st-sky', 2048, 768, (q, w, h) => { const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#060607'); g.addColorStop(1, '#111215'); q.fillStyle = g; q.fillRect(0, 0, w, h);
    const r = rng(51); for (let i = 0; i < 60; i++) { q.fillStyle = `rgba(226,222,212,${0.06 + 0.12 * r()})`; q.fillRect(r() * w, r() * h * 0.5, 2, 2); }
    q.fillStyle = '#0B0C0E'; let x = 0; while (x < w) { const bw = 80 + r() * 160, bh = 120 + r() * 260; q.fillRect(x, h - bh, bw, bh); for (let k = 0; k < 4; k++) if (r() > 0.6) { q.fillStyle = 'rgba(200,190,170,0.12)'; q.fillRect(x + 10 + r() * (bw - 30), h - bh + 20 + r() * (bh - 40), 8, 10); q.fillStyle = '#0B0C0E'; } x += bw + 6; } }); }
  S3D.set('street', {
    clear: '#070708', haze: '#0B0B0E', amb: [0.28, 0.28, 0.31],
    key: { p: [-8.6, 4.4, 3.4], c: [1.2, 1.1, 0.93], r: 8.0 },                       // the street lamp's dim pool
    L2: { p: [HW.x - 0.55, RF + 1.15, -0.85], c: WARMc, r: 4.8 },                         // the hero's desk lamp, inside
    L3: { p: [HW.x + 0.6, RF + 1.9, -4.4], c: mul(COLDc, 0.75), r: 2.4 },                  // the far kitchen, faint
    G: { p: [HW.x, HW.y0 + 0.5, 0.5], c: mul(WARMc, 0.4), r: 2.8 },                     // the window's spill on the facade
    G2: { p: [0, 0, 0], c: [0, 0, 0], r: 1 },
    cam: STREET.at.wide.cam,
    build(S) { const R = S.R = {}, ft = facadeTex(), { x0: hx0, x1: hx1, y0: hy0, y1: hy1 } = HW;
      S3D.plane(80, 40, '#ffffff', [0, 14, -45], { emit: true, map: skyTex(), noInk: true });
      S3D.plane(80, 40, '#1A1B1E', [0, 0, 0], { rot: [-PI2, 0, 0], idg: 'road' });
      S3D.box(2 * ST.hw + 6, 0.14, 4.0, '#26272B', [0, 0.07, 2.0], { idg: 'pave' }); S3D.box(2 * ST.hw + 6, 0.15, 0.2, '#34353A', [0, 0.075, 4.05], { idg: 'kerb' });
      // the facade: four pieces round the hero's window (a real hole), the cornice, floor bands; the side blocks
      uvPlane(-ST.hw, hx0, 0, ST.top, 0, ft, { idg: 'fac' }); uvPlane(hx1, ST.hw, 0, ST.top, 0, ft, { idg: 'fac' });
      uvPlane(hx0, hx1, 0, hy0, 0, ft, { idg: 'fac' }); uvPlane(hx0, hx1, hy1, ST.top, 0, ft, { idg: 'fac' });
      S3D.box(2 * ST.hw + 0.3, 0.35, 0.3, '#26272C', [0, ST.top + 0.1, 0.1], { idg: 'cornice' });
      for (const sd of [-1, 1]) S3D.box(0.3, ST.top, 0.3, '#1A1B1E', [sd * (ST.hw + 0.15), ST.top / 2, 0.0], { idg: 'edge' + sd });
      S3D.box(8, 13, 6, '#121316', [-ST.hw - 4.6, 6.5, -1.5], { idg: 'blockL' }); S3D.box(8, 10, 6, '#121316', [ST.hw + 4.6, 5, -2.5], { idg: 'blockR' });
      // every window: a dark recess frame, a sill, a glass (state: lit); the hero's has no glass, just its frame and mullions
      R.wins = [];
      for (let r = 0; r < ST.rows; r++) for (let c = 0; c < ST.cols; c++) { const W = ST.win(c, r), hero = c === ST.hero[0] && r === ST.hero[1], xc = W.x, yc = (W.y0 + W.y1) / 2;
        S3D.box(ST.ww + 0.3, 0.07, 0.16, '#34353A', [xc, W.y0 - 0.05, 0.08], { idg: 'sill' + r + c });
        if (hero) continue;
        const gl = S3D.plane(ST.ww, ST.wh, '#ffffff', [xc, yc, 0.012], { emit: true, map: stWinTex('dark', 0), noInk: true });   // flush on the facade (one plane, no holes but the hero's)
        S3D.box(0.05, ST.wh, 0.04, '#4A4B52', [xc, yc, 0.03], { idg: 'mull' + r + c }); S3D.box(ST.ww, 0.05, 0.04, '#4A4B52', [xc, W.y0 + ST.wh * 0.6, 0.03], { idg: 'mull' + r + c });
        for (const sd of [-1, 1]) S3D.box(0.06, ST.wh + 0.06, 0.05, '#4A4B52', [xc + sd * ST.ww / 2, yc, 0.025], { idg: 'wfr' + r + c }); S3D.box(ST.ww + 0.06, 0.06, 0.05, '#4A4B52', [xc, W.y1, 0.025], { idg: 'wfr' + r + c });
        R.wins.push({ gl, c, r }); }
      // the hero's window: reveals, frame, mullions, and the room behind it
      { const xc = HW.x, yc = (hy0 + hy1) / 2, t = 0.25;
        for (const sd of [-1, 1]) S3D.plane(t, ST.wh, '#1C1D21', [xc + sd * ST.ww / 2, yc, -t / 2], { rot: [0, -sd * PI2, 0], idg: 'hrev' + sd });
        S3D.plane(ST.ww, t, '#1C1D21', [xc, hy1, -t / 2], { rot: [PI2, 0, 0], idg: 'hrevT' }); S3D.plane(ST.ww, t, '#2A2B30', [xc, hy0, -t / 2], { rot: [-PI2, 0, 0], idg: 'hrevB' });
        S3D.box(0.045, ST.wh, 0.045, '#3A3B40', [xc, yc, -0.2], { idg: 'hmull' }); S3D.box(ST.ww, 0.045, 0.045, '#3A3B40', [xc, hy0 + ST.wh * 0.6, -0.2], { idg: 'hmull' }); }
      { const Rm = STREET.room, y = Rm.y, w = Rm.x1 - Rm.x0, d = -Rm.z0, xc = HW.x, hgt = 2.75, z0 = -0.25;
        S3D.plane(w, d, '#3A3B40', [xc, y, z0 - d / 2], { rot: [-PI2, 0, 0], idg: 'rfloor' });
        S3D.plane(w, d, '#0E0F11', [xc, y + hgt, z0 - d / 2], { rot: [PI2, 0, 0], emit: true, idg: 'rceil' });
        for (const sd of [-1, 1]) S3D.plane(d, hgt, '#57534C', [xc + sd * w / 2, y + hgt / 2, z0 - d / 2], { rot: [0, -sd * PI2, 0], idg: 'rside' + sd });
        // back wall with the doorway to the kitchen (x +0.25..+0.95 of the window centre), the kitchen niche beyond with its dishes
        const bz = z0 - d, dx0 = xc + 0.25, dx1 = xc + 0.95, dh = 2.05;
        S3D.plane(dx0 - Rm.x0, hgt, '#57534C', [(Rm.x0 + dx0) / 2, y + hgt / 2, bz], { idg: 'rback' }); S3D.plane(Rm.x1 - dx1, hgt, '#57534C', [(dx1 + Rm.x1) / 2, y + hgt / 2, bz], { idg: 'rback' });
        S3D.plane(dx1 - dx0, hgt - dh, '#57534C', [(dx0 + dx1) / 2, y + dh + (hgt - dh) / 2, bz], { idg: 'rback' });
        S3D.plane(1.6, hgt, '#26272C', [(dx0 + dx1) / 2, y + hgt / 2, bz - 1.4], { idg: 'kback' }); S3D.plane(1.6, 1.4, '#2A2B2F', [(dx0 + dx1) / 2, y, bz - 0.7], { rot: [-PI2, 0, 0], idg: 'kfloor' });
        S3D.box(1.2, 0.9, 0.5, '#4A4B52', [(dx0 + dx1) / 2 + 0.2, y + 0.45, bz - 1.15], { idg: 'kcount' });
        R.sdish = []; for (let i = 0; i < 6; i++) R.sdish.push(S3D.cyl(0.12, 0.1, 0.02, '#8E8B85', [(dx0 + dx1) / 2 + 0.05, y + 0.915 + i * 0.03, bz - 1.05], { seg: 20, idg: 'sdish' + i }));
        // the desk at the window, the lamp, the laptop (its back to the window), the chair
        S3D.box(1.5, 0.04, 0.55, '#3A3B40', [xc, y + 0.74, -0.85], { idg: 'rdesk' }); S3D.box(1.46, 0.4, 0.02, '#26272B', [xc, y + 0.5, -0.6], { idg: 'rdeskP' });
        S3D.contactShadow(xc, y, -0.85, 1.8, 0.8, 0.7);
        S3D.box(0.3, 0.012, 0.22, '#3E3F45', [xc + 0.05, y + 0.765, -0.95], { idg: 'rlap' }); S3D.box(0.3, 0.2, 0.012, '#3E3F45', [xc + 0.05, y + 0.86, -0.83], { rot: [-0.25, 0, 0], idg: 'rlid' });
        const lb = [xc - 0.55, y + 0.76, -0.95]; S3D.cyl(0.06, 0.07, 0.02, '#3A3B40', lb, { seg: 18, idg: 'rlampB' }); rod(null, lb, [lb[0] + 0.05, y + 1.1, -0.95], 0.008, '#4A4B51', { idg: 'rlampA' });
        S3D.lathe([[0.02, 0.04], [0.04, 0.03], [0.09, -0.05], [0.095, -0.06]], '#4A4B51', [lb[0] + 0.05, y + 1.12, -0.93], { rot: [-0.3, 0, 0.3], idg: 'rlampS' });
        R.rldiff = S3D.cyl(0.088, 0.088, 0.005, '#8C857A', [lb[0] + 0.07, y + 1.06, -0.91], { rot: [-0.3, 0, 0.3], emit: true, seg: 24, noInk: true });
        S3D.box(0.42, 0.04, 0.42, '#2A2B2F', [xc, y + 0.45, -1.6], { idg: 'rchair' }); S3D.box(0.42, 0.5, 0.04, '#2A2B2F', [xc, y + 0.72, -1.82], { idg: 'rchairB' }); }
      // the street lamp (left, on the pavement): pole, head, a dim diffuser
      S3D.cyl(0.06, 0.08, 4.4, '#26272B', [-8.6, 2.2, 3.4], { seg: 12, idg: 'pole' }); S3D.box(0.5, 0.1, 0.22, '#26272B', [-8.4, 4.45, 3.4], { idg: 'lhead' });
      R.sdiff = S3D.box(0.4, 0.012, 0.16, '#8C857A', [-8.4, 4.394, 3.4], { emit: true, noInk: true });
      S3D.lightCone([-8.4, 4.38, 3.4], 0.15, 1.6, 4.25, [0.62, 0.57, 0.48], 0.02);
      // the entrance
      S3D.box(2.2, 2.6, 0.3, '#17181B', [0, 1.3, -0.1], { idg: 'entr' }); S3D.box(2.4, 0.12, 0.6, '#4A4B52', [0, 2.7, 0.25], { idg: 'canopy' });
    },
  });
  PLACES.street = function (t, o = {}) { CN.t = t; const S = S3D.begin('street', t), R = S.R; STREET.S = S;
    const many = o.lit === 'many', lp = clamp(o.lamp ?? 1) * buzz(t, 5);
    S3D.light(S, 'L2', { c: mul(WARMc, 1.9 * lp) }); R.rldiff.material.uniforms.uBase.value.setRGB(...RGB('#8C857A', 0.15 + 0.6 * lp)); R.sdiff.material.uniforms.uBase.value.setRGB(...RGB('#8C857A', 0.55));
    S3D.light(S, 'G', { c: mul(WARMc, 0.4 * lp) });
    R.wins.forEach(({ gl, c, r }) => { const lit = many && rnd(c * 13 + r * 7) > 0.25, u = gl.material.uniforms;
      u.uMap.value = stWinTex(lit ? 'lit' : 'dark', lit ? c * 5 + r : 0); u.uHasMap.value = 1;
      const k = lit ? 0.55 + 0.25 * rnd(c + r * 9) : 0.5; if (lit && o.glowCol && rnd(c * 3 + r) > 0.5) { const g = o.glowCol.split(',').map(v => +v / 255); u.uBase.value.setRGB(g[0] * k, g[1] * k, g[2] * k); } else u.uBase.value.setRGB(k, k, k); });
    const nd = Math.round(clamp(o.dishes ?? 3, 0, 6)); R.sdish.forEach((d, i) => d.visible = i < nd);
    hook(o, 'props', t);
    if (o.inside) o.inside(t); else S3D.person('hero', HERO, [HW.x, RF, -1.35], { t, pose: 'typing', look: 0, lookY: 0.5, light: -1 });
    hook(o, 'behind', t); hook(o, 'cast', t);
    S3D.draw3D(S, o.cam, t, STREET.at.wide.cam);
    hook(o, 'back', t); hook(o, 'front', t);
  };
})();
