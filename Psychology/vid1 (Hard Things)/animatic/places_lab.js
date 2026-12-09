// places_lab.js: 3D sets (see places.js header for the pattern). Built by a helper, 8 Dec 2026.
// The LAB hall, the GYM and the two DESKS in 3D (stage3d.js; the 2D versions are in _2d/places.js). Loaded after places.js and cast.js:
// fills places.js's LAB / GYM / DESKS objects and replaces the stubs PLACES.lab / .gym / .desk. Metres, y up, the main cameras look down -z.
// Every anchor is { p: [x, y, z] (on the floor where people stand / the thing itself), cam } like ROOM.at; X.surf.<name> is the projected
// surface (after the render: pass it as chalkText's surface, or use surfText(X.S, name, ...)); X.write(name, fn) draws fn's chalk on that
// surface with occlusion (people and props in front hide it). Hooks as in places.js: props / behind / cast (BEFORE the render: standees,
// S3D.pool props) -> render -> back (chalk on the area's main surface, occluded) -> front.
//
// lab (the lab hall: three rows of tables under modest cold strip lights, a wall of file drawers on the LEFT near the entrance, two doors
//   and a board at the far end, the rat set on the floor of the aisle near the entrance)
//   areas: 'hall' (default: the wide down the aisle) | 'doors' (the end wall: board between the two doors) | 'drawers' (the drawer wall
//     square on) | 'rats' (the rat set, a LOW camera; the hall lights dim, one pool over the set)
//   state: strips (0..1 all row lights), rows (how many table rows, 1..3, default 3: near first), doors ([0..1, 0..1] the left / right door
//     open, swinging into the hall), open ({ c, r, u } a drawer pulled out by u), ratSet (default: only in area 'rats'), ramp ('fork'
//     (default: the short flat lane LEFT to a small bowl, the ramp RIGHT up to the big bowl) | 'ramp' (the ramp only)), bowls ('big'
//     (default: small bowl left, big full bowl right) | 'same' (the same full bowl at both ends, p07)), boxes (default true: grey file boxes and paper
//     stacks on the tables; false = clear tables)
//   LAB_ROWS: the rows' table centre z (near to far). LAB.at: wide (= hall), mid (row 1 medium), seat(row 0..2, i 0..5) (people sit
//     behind the tables facing the camera; p = feet), aisle(z), board, doors, doorL, doorR, drawers, drawer(c 0..7, r 0..4) (+ .surf name),
//     rats (the low wide), fork, flatEnd, rampFoot, rampTop (p on the set's floor / the platform top: where the RAT stands)
//   LAB.surf: board, doorL, doorR, drawers (the whole drawer wall), drawer(c, r), wallL (left wall past the drawers), wallR (right wall)
// gym (night: strip lights over three treadmills facing us, a weight-stack machine, a weight bench, the front desk with the locked glass
//   cabinet (headphones inside) left foreground, tall night windows and the door on the back wall, eight lockers + bench on the RIGHT wall)
//   areas: 'floor' (default) | 'lockers' (the lockers square on)
//   state: strips (0..1), door (0..1 swing), cabinet (0..1 the glass door open; the padlock goes past 0.5), open (a locker index, its door
//     swings open; or { i, u }), belt (0..1 treadmill belts running)
//   GYM.at: wide, treadmill(i 0..2) (p on the belt: a runner faces us), desk (behind the front desk), cabinet, door, doorWall, machine,
//     bench(x) (the lockers' bench seat; x 0..1 along it), lockers, locker(i 0..7)
//   GYM.surf: doorWall (back wall right of the door, for tallies), locker(i) (its door, while shut). GYM.locker(i) = GYM.surf.locker(i).
// desk (two builders' desks under ONE pendant lamp; a dim back row of empty desks; a board on the back wall): desk 1 RIGHT keeps going,
//   desk 2 LEFT gives up
//   state: lamp (0..1), figures1 / figures2 (finished chalk-white figures lined up on desk 1 / 2), parts2 (loose grey parts on desk 2),
//     chair2Empty (true: desk 2's chair pushed back askew | 'gone')
//   DESKS.at: wide, d1 (RIGHT seat, p = feet), d2 (LEFT seat), top1(u) / top2(u) (world points on the desk tops, u 0..1 left to right),
//     board, lamp. DESKS.surf: board.
const LAB_ROWS = [1.0, -2.0, -5.0];
(() => {
  const PI2 = Math.PI / 2, CC = k => [0.86 * k, 0.91 * k, 0.96 * k], WW = k => [1.0 * k, 0.95 * k, 0.86 * k];
  const getters = (obj, S, names) => { for (const n of names) Object.defineProperty(obj, n, { get: () => S3D.surf(S(), n), enumerable: true, configurable: true }); };
  const grainWall = (key, w, h, base, seams, seed) => canvasTex(key, w, h, (q) => { q.fillStyle = base; q.fillRect(0, 0, w, h); grainTex(q, w, h, w * h / 40, 0.05, seed);
    if (seams) { q.strokeStyle = 'rgba(10,10,12,0.4)'; q.lineWidth = 2; for (let x = 0; x <= w; x += w / seams) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, h); q.stroke(); } } });
  // a ceiling strip fixture: a dark housing, a dim grey diffuser underneath (never near-white), hung on two rods
  function strip(S, x, y, z, len, ceil, parent) { S3D.box(len, 0.07, 0.24, '#26272B', [x, y + 0.035, z], { idg: 'strip' + x + z, parent });
    const d = S3D.plane(len - 0.06, 0.18, '#ffffff', [x, y - 0.002, z], { rot: [PI2, 0, 0], emit: true, noInk: true, parent });
    for (const sx of [-1, 1]) S3D.cyl(0.006, 0.006, ceil - y - 0.07, '#141518', [x + sx * len * 0.38, (ceil + y + 0.07) / 2, z], { seg: 6, parent }); return d; }
  const setDiff = (d, k) => d.material.uniforms.uBase.value.setRGB(...RGB('#8E9296', 0.25 + 0.75 * k).map(v => v * 0.85));
  // a table: top, apron, four legs (x0..x1, centre z, depth d)
  function table(S, x0, x1, z, d, col, top, parent, o = {}) { const w = x1 - x0, cx = (x0 + x1) / 2, id = 'tbl' + cx + z;
    S3D.box(w, 0.04, d, top, [cx, 0.74, z], { idg: id, parent }); S3D.box(w - 0.1, 0.1, d - 0.1, col, [cx, 0.67, z], { idg: id + 'a', parent });
    for (const lx of [x0 + 0.05, x1 - 0.05]) for (const lz of [z - d / 2 + 0.05, z + d / 2 - 0.05]) S3D.box(0.045, 0.62, 0.045, '#1E1F23', [lx, 0.31, lz], { idg: id + 'l', parent });
    if (o.panel) S3D.box(w - 0.12, 0.4, 0.02, '#26272B', [cx, 0.42, z + d / 2 - 0.05], { idg: id + 'p', parent });
    S3D.contactShadow(cx, 0, z, w + 0.4, d + 0.5, 0.75, { parent }); }
  function chair(S, x, z, col, parent, face = 1) { const g = S3D.group([x, 0, z], { parent }), id = 'ch' + x + z;
    S3D.box(0.42, 0.04, 0.4, col, [0, 0.45, 0], { parent: g, idg: id }); S3D.box(0.42, 0.42, 0.03, col, [0, 0.69, -0.2 * face], { parent: g, idg: id + 'b' });
    for (const lx of [-0.18, 0.18]) for (const lz of [-0.17, 0.17]) S3D.box(0.03, 0.44, 0.03, '#1A1B1E', [lx, 0.22, lz], { parent: g, idg: id + 'l' });
    S3D.contactShadow(0, 0, 0, 0.6, 0.55, 0.6, { parent: g }); return g; }
  const bowl = (S, r, h, col, pos, parent) => S3D.lathe([[0.001, 0], [r * 0.72, 0], [r, h], [r * 0.9, h], [r * 0.66, 0.012], [0.001, 0.012]], col, pos, { parent, seg: 32, idg: 'bowl' + r + pos[0] });

  // =================================================================================================================================
  // LAB
  // =================================================================================================================================
  const LS = { hw: 3.4, ceil: 3.2, zb: -8.5, zf: 8.6, lampY: 2.9, seatDz: -0.74, xs: [-2.4, -1.6, -0.8, 0.8, 1.6, 2.4],
    dr: { z0: 7.8, cw: 0.6, n: 8, rows: 5, rh: 0.44, y0: 0.1, d: 0.45 }, RZ: 3.7, base: 0.02, doors: [[-2.0, -1.1], [1.1, 2.0]], doorH: 2.05, board: [-0.85, 0.85, 1.0, 1.85] };
  const drZ = c => LS.dr.z0 - LS.dr.cw / 2 - c * LS.dr.cw, drY = r => LS.dr.y0 + (LS.dr.rows - 1 - r) * LS.dr.rh + LS.dr.rh / 2, drFX = -LS.hw + LS.dr.d;
  (() => { const a = LAB.at, Z = LAB_ROWS, zb = LS.zb, hw = LS.hw, RZ = LS.RZ, b = LS.base;
    a.wide = at3([0, 0, 0], cam3([0.55, 1.75, 7.4], [0, 1.0, -4.5], 46, { range: 6, haze: 0.18 })); a.hall = a.wide;
    a.mid = at3([0, 0, Z[1]], cam3([1.3, 1.5, 3.0], [-0.3, 1.0, -2.6], 40, { range: 2.5 }));
    a.seat = (row, i) => { const x = LS.xs[i], z = Z[row] + LS.seatDz; return at3([x, 0, z], cam3([x * 0.7 + (x < 0 ? 0.3 : -0.3), 1.3, Z[row] + 2.5], [x, 1.05, z], 36, { range: 1.2 })); };
    a.aisle = z => at3([0, 0, z], cam3([0.4, 1.55, z + 3.6], [0, 1.15, z], 38, { range: 1.8 }));
    a.board = at3([0, (LS.board[2] + LS.board[3]) / 2, zb], cam3([0.1, 1.5, zb + 3.3], [0, 1.43, zb], 38, { range: 1.5 }));
    a.doors = at3([0, 0, zb], cam3([0.25, 1.6, zb + 5.8], [0, 1.15, zb], 44, { range: 3 }));
    a.doorL = at3([-1.55, 0, zb + 0.6], cam3([-0.85, 1.5, zb + 3.9], [-1.45, 1.1, zb + 0.3], 38, { range: 1.6 }));
    a.doorR = at3([1.55, 0, zb + 0.6], cam3([0.85, 1.5, zb + 3.9], [1.45, 1.1, zb + 0.3], 38, { range: 1.6 }));
    a.drawers = at3([drFX, 1.2, 5.4], cam3([1.25, 1.35, 5.4], [drFX, 1.12, 5.4], 42, { range: 2.6 }));
    a.drawer = (c, r) => ({ ...at3([drFX, drY(r), drZ(c)], cam3([drFX + 1.55, drY(r) + 0.5, drZ(c) + 0.9], [drFX + 0.12, drY(r), drZ(c)], 34, { range: 1.0 })), surf: `drawer${c}_${r}` });
    a.rats = at3([0, b, RZ], cam3([0.12, 0.55, RZ + 2.2], [0.12, 0.1, RZ - 0.05], 42, { range: 1.0, dof: 3 }));
    a.fork = at3([0, b, RZ], cam3([-0.05, 0.17, RZ + 0.95], [0, 0.09, RZ], 38, { range: 0.45, dof: 3.5 }));
    a.flatEnd = at3([-0.84, b, RZ], cam3([-0.6, 0.2, RZ + 0.95], [-0.95, 0.08, RZ], 38, { range: 0.45, dof: 3.5 }));
    a.rampFoot = at3([0.32, b, RZ], cam3([0.08, 0.3, RZ + 0.95], [0.5, 0.17, RZ], 38, { range: 0.45, dof: 3.5 }));
    a.rampTop = at3([1.12, b + 0.28, RZ], cam3([1.0, 0.42, RZ + 1.05], [1.2, 0.33, RZ], 38, { range: 0.45, dof: 3.5 })); })();
  LAB.write = (name, fn) => S3D.write(LAB.S, name, fn);
  getters(LAB.surf, () => LAB.S, ['board', 'doorL', 'doorR', 'drawers', 'wallL', 'wallR']);
  LAB.surf.drawer = (c, r) => S3D.surf(LAB.S, `drawer${c}_${r}`);

  S3D.set('lab', {
    clear: '#08080A', haze: '#0A0A0C', amb: [0.15, 0.15, 0.16],
    key: { p: [0, LS.lampY - 0.1, LAB_ROWS[1]], c: CC(1.5), r: 4.0, spot: true },     // row 1 (the middle row); in 'rats' it moves over the rat set
    L2: { p: [0, 2.45, LAB_ROWS[0]], c: CC(1.9), r: 5.2 },                            // row 0 (near)
    L3: { p: [0, 2.45, LAB_ROWS[2]], c: CC(1.9), r: 5.2 },                            // row 2 (far)
    G: { p: [0, 2.0, LS.zb + 1.4], c: CC(0.9), r: 4.0 },                               // the end wall's faint wash (board, doors)
    G2: { p: [-1.2, 2.3, 5.4], c: CC(0.0), r: 3.8 },                                   // the drawer wall's own light (area 'drawers')
    cam: LAB.at.wide.cam,
    build(S) { const R = S.R = {}, { hw, ceil, zb, zf } = LS, FX = [-hw, hw], FZ = [zb, 11], fw = FX[1] - FX[0], fd = FZ[1] - FZ[0];
      const floorTex = canvasTex('lab-floor', 1024, 2048, (q, w, h) => { const px = x => (x - FX[0]) / fw * w, pz = z => (z - FZ[0]) / fd * h, ppm = h / fd;
        q.fillStyle = '#2A2B2F'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 30000, 0.05, 21);
        q.strokeStyle = 'rgba(12,12,15,0.4)'; q.lineWidth = 1.5; for (let x = -hw; x <= hw; x += 0.6) { q.beginPath(); q.moveTo(px(x), 0); q.lineTo(px(x), h); q.stroke(); }
        for (let z = zb; z < 11; z += 0.6) { q.beginPath(); q.moveTo(0, pz(z)); q.lineTo(w, pz(z)); q.stroke(); }
        for (let z = -7.6; z < 2.4; z += 0.8) chalkPath([[px(0), pz(z)], [px(0) + 1, pz(z + 0.42)]], 0.045 * ppm, 'rgba(200,196,188,0.32)', z * 7 + 80, 1, q); });   // a dashed centre line down the aisle (stops short of the rat set)
      const wallTex = grainWall('lab-wall', 1024, 512, CN.wall, 4, 23), sideTex = grainWall('lab-side', 2048, 512, CN.wall, 12, 25);
      shell3(S, { hw, ceil, zb, zf, floorX: FX, floorZ: FZ, floorTex, wallTex, sideTex });
      S3D.box(2 * hw, 0.06, 0.04, '#1A1B1F', [0, 1.05, zb + 0.02], { idg: 'rail' });
      for (const sd of [-1, 1]) S3D.box(0.04, 0.06, zf - zb, '#1A1B1F', [sd * (hw - 0.02), 1.05, (zb + zf) / 2], { idg: 'rail' + sd });
      // rows of tables (two blocks each side of the aisle), the chairs behind them, a strip light over each block
      R.row = []; R.diff = []; R.fbox = [];   // R.fbox: the grey file boxes and paper stacks on the tables (state boxes: false hides them)
      LAB_ROWS.forEach((z, ri) => { const g = S3D.group([0, 0, 0]); R.row.push(g); R.diff[ri] = [];
        for (const [x0, x1] of [[-2.9, -0.35], [0.35, 2.9]]) { table(S, x0, x1, z, 0.8, '#2E2F34', '#55565C', g, { panel: true });
          for (let k = 0; k < 3; k++) { if (k === 2) continue; const px = (x0 < 0 ? [-2.0, -1.2] : [1.2, 2.0])[k] + (rnd(ri * 7 + k) - 0.5) * 0.1;      // papers and a file box on each table
            if ((ri + k) % 3 === 1) R.fbox.push(S3D.box(0.26, 0.1, 0.32, '#3E3F45', [px, 0.81, z + 0.05], { parent: g, idg: 'fbox' + ri + k + x0, rot: [0, rnd(k + ri) * 0.4 - 0.2, 0] }));
            else R.fbox.push(S3D.box(0.22, 0.012 + 0.02 * rnd(k * 3 + ri), 0.3, '#64625E', [px, 0.768, z + 0.1], { parent: g, idg: 'paper' + ri + k + x0, rot: [0, rnd(k * 5 + ri) * 0.6 - 0.3, 0] })); } R.diff[ri].push(strip(S, (x0 + x1) / 2, LS.lampY, z + 0.1, 1.9, ceil, g)); }
        for (const x of LS.xs) chair(S, x, z + LS.seatDz - 0.16, '#2A2B2F', g); });
      // the file-drawer wall: a cabinet block on the left wall near the entrance, 8 x 5 drawers, each a front, a handle and a label slot
      const d = LS.dr, zc = d.z0 - d.n * d.cw / 2, H = d.rows * d.rh + 0.14;
      S3D.box(d.d - 0.02, H, d.n * d.cw + 0.06, '#26272B', [-hw + (d.d - 0.02) / 2, H / 2 - 0.02, zc], { idg: 'cabinet' });
      S3D.box(d.d + 0.02, 0.04, d.n * d.cw + 0.1, '#3A3B41', [-hw + d.d / 2, H, zc], { idg: 'cabTop' });
      R.drawer = {};
      for (let c = 0; c < d.n; c++) for (let r = 0; r < d.rows; r++) { const g = S3D.group([drFX, drY(r), drZ(c)]), id = 'dr' + c + '_' + r;
        S3D.box(0.42, d.rh - 0.04, d.cw - 0.04, '#3E3F45', [-0.2, 0, 0], { parent: g, idg: id });
        S3D.box(0.02, 0.03, 0.16, '#8A8780', [0.012, -0.1, 0], { parent: g, idg: id + 'h' });
        S3D.box(0.006, 0.07, 0.15, '#55565C', [0.003, 0.09, 0], { parent: g, idg: id + 'l' });
        S3D.surface(S, `drawer${c}_${r}`, { c: [drFX + 0.002, drY(r) + 0.04, drZ(c)], n: [1, 0, 0], w: d.cw - 0.12, h: d.rh - 0.16 }); R.drawer[c + '_' + r] = g; }
      S3D.surface(S, 'drawers', { c: [drFX + 0.002, d.y0 + d.rows * d.rh / 2, zc], n: [1, 0, 0], w: d.n * d.cw - 0.06, h: d.rows * d.rh - 0.06 });
      S3D.contactShadow(-hw + 0.3, 0, zc, 1.0, d.n * d.cw + 0.4, 0.6);
      // the end wall: two doors (a black opening behind each leaf; the leaf swings into the hall) and the board between them
      R.door = LS.doors.map(([x0, x1], i) => { const w = x1 - x0, cx = (x0 + x1) / 2, h = LS.doorH;
        S3D.plane(w, h, '#050506', [cx, h / 2, zb + 0.004], { emit: true, idg: 'gap' + i });
        for (const [bw, bh, bx, by] of [[0.08, h + 0.08, x0 - 0.04, h / 2], [0.08, h + 0.08, x1 + 0.04, h / 2], [w + 0.16, 0.08, cx, h + 0.04]]) S3D.box(bw, bh, 0.06, '#4A4B51', [bx, by, zb + 0.03], { idg: 'casing' + i });
        const hx = i === 0 ? x0 : x1, g = S3D.group([hx, 0, zb + 0.03]), sd = i === 0 ? 1 : -1;
        S3D.box(w - 0.02, h - 0.02, 0.045, '#45464C', [sd * w / 2, h / 2, 0], { parent: g, idg: 'leaf' + i });
        S3D.box(0.12, 0.03, 0.04, '#8A8780', [sd * (w - 0.12), 1.0, 0.04], { parent: g, idg: 'knob' + i });
        S3D.plane(w * 0.42, 0.3, '#ffffff', [sd * w / 2, 1.6, 0.0235], { parent: g, emit: true, map: canvasTex('lab-doorwin', 64, 64, q => { q.fillStyle = '#16171A'; q.fillRect(0, 0, 64, 64); }), idg: 'dwin' + i });
        return g; });
      { const [x0, x1, y0, y1] = LS.board, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        S3D.box(x1 - x0 + 0.12, y1 - y0 + 0.12, 0.04, '#4A4B51', [cx, cy, zb + 0.02], { idg: 'bframe' });
        S3D.box(x1 - x0, y1 - y0, 0.02, '#ffffff', [cx, cy, zb + 0.035], { idg: 'board', map: canvasTex('lab-slate', 512, 256, (q, w, h) => { q.fillStyle = '#1B1C1F'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 6000, 0.06, 27); }) });
        S3D.box(x1 - x0, 0.03, 0.08, '#55565C', [cx, y0 - 0.07, zb + 0.06], { idg: 'tray' });
        S3D.surface(S, 'board', { c: [cx, cy, zb + 0.046], n: [0, 0, 1], w: x1 - x0 - 0.06, h: y1 - y0 - 0.06 }); }
      for (const [i, [x0, x1]] of LS.doors.entries()) S3D.surface(S, i ? 'doorR' : 'doorL', { obj: R.door[i], w: x1 - x0 - 0.16, h: 0.8, off: [(i ? -1 : 1) * (x1 - x0) / 2, 1.25, 0.024] });
      S3D.surface(S, 'wallL', { c: [-hw + 0.005, 1.95, -2.9], n: [1, 0, 0], w: 9.6, h: 1.5 });
      S3D.surface(S, 'wallR', { c: [hw - 0.005, 1.95, -1.0], n: [-1, 0, 0], w: 13, h: 1.5 });
      // the rat set on the floor of the aisle: a low base board; the stem from us to the fork; the short flat lane LEFT to the small bowl;
      // the ramp RIGHT up to a platform with the big bowl (screen direction: easy LEFT, hard RIGHT). Low graphite lane walls.
      { const RZ = LS.RZ, b = LS.base, g = R.rats = S3D.group([0, 0, RZ]), wc = '#3E3F45', wh = 0.075, lw = 0.18;
        const baseTex = canvasTex('lab-ratbase', 1024, 384, (q, w, h) => { const ppm = w / 3.4, px = x => (x + 1.55) * ppm, pz = z => (z + 0.5) * ppm;
          q.fillStyle = '#34353A'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 9000, 0.06, 29);
          q.setLineDash([0.07 * ppm, 0.05 * ppm]); q.strokeStyle = 'rgba(200,196,188,0.45)'; q.lineWidth = 0.012 * ppm;
          q.beginPath(); q.moveTo(px(-1.15), pz(0)); q.lineTo(px(0.25), pz(0)); q.moveTo(px(0), pz(0.05)); q.lineTo(px(0), pz(0.6)); q.stroke(); q.setLineDash([]);
          chalkPath([[px(-0.05), pz(0.62)], [px(0.05), pz(0.62)]], 0.016 * ppm, 'rgba(200,196,188,0.55)', 4, 1, q); });
        S3D.box(3.4, b, 1.12, '#ffffff', [0.15, b / 2, 0.06], { parent: g, map: baseTex, idg: 'ratBase' });
        S3D.contactShadow(0.15, 0, 0.06, 3.7, 1.4, 0.7, { parent: g });
        const wall = (x0, x1, z, id) => S3D.box(x1 - x0, wh, 0.018, wc, [(x0 + x1) / 2, b + wh / 2, z], { parent: g, idg: id });
        const wallZ = (z0, z1, x, id) => S3D.box(0.018, wh, z1 - z0, wc, [x, b + wh / 2, (z0 + z1) / 2], { parent: g, idg: id });
        wallZ(lw, 0.62, -lw, 'stemL'); wallZ(lw, 0.62, lw, 'stemR');                                  // the stem toward us
        wall(-1.3, 0.3, -lw, 'backWall');                                                             // behind the fork and both lanes' start
        R.flat = S3D.group([0, 0, 0], { parent: g });
        { S3D.box(1.3 - lw, 0.035, 0.018, wc, [(-1.3 - lw) / 2, b + 0.0175, lw], { parent: R.flat, idg: 'flatFront' });   // a low curb: the low camera sees the small bowl over it
          S3D.box(0.018, wh, 2 * lw, wc, [-1.3, b + wh / 2, 0], { parent: R.flat, idg: 'flatEnd' });
          R.bowlL = S3D.group([-1.08, b, 0], { parent: R.flat }); bowl(S, 0.075, 0.035, '#8A8780', [0, 0, 0], R.bowlL);
          R.foodL = S3D.group([0, 0, 0], { parent: R.bowlL }); for (let i = 0; i < 6; i++) S3D.sphere(0.012, '#D8D4CA', [(rnd(i) - 0.5) * 0.08, 0.028, (rnd(i + 9) - 0.5) * 0.08], { parent: R.foodL, seg: 8, seg2: 6, idg: 'foodL' }); }
        // the ramp: x 0.32 -> 0.92 rising 0.28 m (25 deg) between low rails, cleats across it; the platform; the big bowl
        const rx0 = 0.32, rx1 = 0.92, rh = 0.28, run = rx1 - rx0, L = Math.hypot(run, rh), ang = Math.atan2(rh, run);
        S3D.box(L, 0.02, 2 * lw, '#4A4B51', [(rx0 + rx1) / 2, b + rh / 2, 0], { parent: g, rot: [0, 0, ang], idg: 'ramp' });
        for (let i = 1; i < 7; i++) { const u = i / 7; S3D.box(0.012, 0.012, 2 * lw - 0.02, '#2A2B2F', [rx0 + run * u, b + rh * u + 0.014, 0], { parent: g, idg: 'cleat' }); }
        for (const sz of [-lw, lw]) { S3D.box(L, wh, 0.018, wc, [(rx0 + rx1) / 2, b + rh / 2 + wh / 2, sz], { parent: g, rot: [0, 0, ang], idg: 'rail' + sz });
          S3D.box(0.018, rh, 0.018, '#2A2B2F', [rx1 - 0.01, b + rh / 2, sz], { parent: g, idg: 'post' }); }
        wall(lw, rx0, lw, 'forkFront');
        S3D.box(0.62, rh, 0.5, '#3A3B40', [rx1 + 0.31, b + rh / 2, 0], { parent: g, idg: 'platform' });
        S3D.box(0.64, 0.02, 0.52, '#4E4F55', [rx1 + 0.31, b + rh + 0.01, 0], { parent: g, idg: 'platTop' });
        R.bowlR = S3D.group([1.2, b + rh + 0.02, 0], { parent: g }); bowl(S, 0.13, 0.055, '#8A8780', [0, 0, 0], R.bowlR);
        for (let i = 0; i < 12; i++) S3D.sphere(0.014, '#D8D4CA', [(rnd(i + 3) - 0.5) * 0.15, 0.045 + (i % 3) * 0.012, (rnd(i + 17) - 0.5) * 0.15], { parent: R.bowlR, seg: 8, seg2: 6, idg: 'foodR' }); }
    },
  });

  PLACES.lab = function (t, o = {}) { CN.t = t; const area = o.area || 'hall', S = S3D.begin('lab', t), R = S.R; LAB.S = S;
    const on = clamp(o.strips ?? 1), rows = o.rows ?? 3, rats = o.ratSet ?? (area === 'rats'), dimRows = area === 'rats' ? 0.3 : 1;
    const lv = LAB_ROWS.map((z, i) => (i < rows ? 1 : 0) * on * buzz(t, 5 + i) * dimRows);
    S3D.light(S, 'L2', { c: CC(2.35 * lv[0]), r: 4.7 }); S3D.light(S, 'L3', { c: CC(2.35 * lv[2]), r: 4.7 }); S3D.light(S, 'G', { c: CC({ rats: 0.3, doors: 1.6 }[area] ?? 0.9), r: area === 'doors' ? 4.8 : 4.0 });   // rows r 4.7: each row a pool, brightest by the aisle
    if (area === 'rats') S3D.light(S, 'key', { p: [0.1, 1.9, LS.RZ + 0.1], c: CC(1.0 * buzz(t, 8)), r: 2.3 }); else S3D.light(S, 'key', { c: CC(1.5 * lv[1]) });
    if (area === 'drawers') S3D.light(S, 'G2', { p: [-2.0, 2.3, 5.2], c: CC(2.0 * on * buzz(t, 7)), r: 3.3 });
    (R.fbox || []).forEach(b => b.visible = o.boxes !== false);   // the grey file boxes and paper stacks on the tables (boxes: false = clear tables, p42's classroom)
    R.row.forEach((g, i) => { g.visible = i < rows; R.diff[i].forEach(d => setDiff(d, lv[i] / dimRows * (area === 'rats' ? 0.5 : 1))); });
    const op = o.doors || [0, 0]; R.door[0].rotation.y = -clamp(op[0] || 0) * 1.3; R.door[1].rotation.y = clamp(op[1] || 0) * 1.3;
    for (const k in R.drawer) R.drawer[k].position.x = drFX; if (o.open) { const g = R.drawer[o.open.c + '_' + o.open.r]; if (g) { g.position.x = drFX + 0.34 * clamp(o.open.u ?? 1);
      const fl = S3D.pool(S, 'drFiles', () => { const q = S3D.group([0, 0, 0]), w = LS.dr.cw - 0.1;   // the open drawer: a dark inside and file cards standing in it
        S3D.box(0.36, 0.004, w, '#121316', [-0.21, LS.dr.rh / 2 - 0.018, 0], { parent: q, idg: 'drIn', noInk: true });
        for (let i = 0; i < 6; i++) S3D.box(0.006, 0.17 + 0.03 * rnd(i + 40), w - 0.04, i % 2 ? '#8E8B84' : '#A29E95', [-0.07 - i * 0.05, LS.dr.rh / 2 - 0.08 + 0.015 * rnd(i + 50), 0], { parent: q, idg: 'drCard' + i, rot: [0, 0, 0.12 * (rnd(i + 60) - 0.5)] });
        return q; }); fl.position.copy(g.position); } }
    R.rats.visible = rats; R.flat.visible = o.ramp !== 'ramp'; const same = o.bowls === 'same';
    R.bowlL.scale.setScalar(same ? 0.13 / 0.075 : 1); R.foodL.visible = true; R.bowlR.scale.setScalar(1);
    hook(o, 'props', t); hook(o, 'behind', t); hook(o, 'cast', t);
    const dc = { hall: 'wide', doors: 'doors', rats: 'rats', drawers: 'drawers' }[area] || 'wide';
    S3D.draw3D(S, o.cam, t, LAB.at[dc].cam);
    const main = { hall: 'board', doors: 'board', drawers: 'drawers' }[area];
    if (main) S3D.write(S, main, () => hook(o, 'back', t)); else hook(o, 'back', t);
    hook(o, 'front', t);
  };

  // =================================================================================================================================
  // GYM
  // =================================================================================================================================
  const GS = { hw: 4.2, ceil: 3.3, zb: -3.4, zf: 7.6, lampY: 3.0, tm: i => -2.6 + i * 1.1, tmZ: [-1.25, 0.35], lk: { x: 3.76, z0: 1.2, w: 0.62, n: 8, y0: 0.12, y1: 1.86 },
    win: [-3.9, 1.3, 0.9, 2.75], door: [2.0, 3.0, 2.2], machine: [1.3, -1.2], desk: [-3.3, -1.9, 1.2, 1.8] };
  const lkZ = i => GS.lk.z0 + GS.lk.w / 2 + i * GS.lk.w;
  (() => { const a = GYM.at, zb = GS.zb;
    a.wide = at3([0, 0, 0], cam3([0.5, 1.65, 6.8], [-0.2, 1.05, -1.5], 46, { range: 4, haze: 0.12 })); a.floor = a.wide;
    a.treadmill = i => at3([GS.tm(i), 0.18, -0.55], cam3([GS.tm(i) + 0.5, 1.45, 2.6], [GS.tm(i), 1.2, -0.55], 36, { range: 1.3 }));
    a.desk = at3([-2.6, 0, 0.75], cam3([-1.6, 1.5, 4.4], [-2.6, 1.15, 1.2], 38, { range: 1.6 }));
    a.cabinet = at3([-2.7, 1.32, 1.5], cam3([-2.45, 1.45, 3.0], [-2.7, 1.33, 1.5], 34, { range: 0.8 }));
    a.door = at3([2.5, 0, zb + 0.8], cam3([1.6, 1.5, zb + 4.6], [2.5, 1.1, zb], 40, { range: 2 }));
    a.doorWall = at3([3.58, 1.65, zb], cam3([3.0, 1.6, zb + 2.6], [3.58, 1.65, zb], 38, { range: 1.2 }));
    a.machine = at3([1.3, 0, GS.machine[1] + 0.75], cam3([0.6, 1.5, 2.6], [1.3, 1.1, GS.machine[1]], 38, { range: 1.6 }));
    a.lockers = at3([GS.lk.x, 0, 3.7], cam3([-0.25, 1.4, 3.7], [GS.lk.x, 1.05, 3.7], 44, { range: 2.8 }));
    a.locker = i => at3([GS.lk.x, 1.0, lkZ(i)], cam3([GS.lk.x - 1.9, 1.3, lkZ(i) - 0.15], [GS.lk.x, 1.15, lkZ(i)], 36, { range: 1.0 }));
    a.bench = x => at3([3.1, 0.46, lerp(1.5, 5.7, clamp(x))], a.lockers.cam); })();
  GYM.write = (name, fn) => S3D.write(GYM.S, name, fn);
  getters(GYM.surf, () => GYM.S, ['doorWall']);
  GYM.surf.locker = i => S3D.surf(GYM.S, 'locker' + i); GYM.locker = GYM.surf.locker;

  S3D.set('gym', {
    clear: '#08080A', haze: '#0A0A0C', amb: [0.15, 0.15, 0.16],
    key: { p: [-1.5, GS.lampY - 0.1, -0.45], c: CC(1.7), r: 4.2, spot: true },        // the strip over the treadmills
    L2: { p: [1.7, 2.6, -0.8], c: CC(1.3), r: 3.8 },                                  // over the machine (dimmer)
    L3: { p: [2.6, 2.5, 3.7], c: CC(1.0), r: 4.0 },                                  // over the lockers' bench (full in 'lockers')
    G: { p: [-1.3, 1.9, GS.zb + 0.7], c: [0.3, 0.32, 0.38], r: 3.2 },                 // the night windows' faint cold
    G2: { p: [-2.5, 1.9, 2.4], c: WW(0.55), r: 1.9 },                                 // a faint desk light on the cabinet
    cam: GYM.at.wide.cam,
    build(S) { const R = S.R = {}, { hw, ceil, zb, zf } = GS, FX = [-hw, hw], FZ = [zb, 9.5], fw = FX[1] - FX[0], fd = FZ[1] - FZ[0];
      const floorTex = canvasTex('gym-floor', 1024, 1024, (q, w, h) => { const px = x => (x - FX[0]) / fw * w, pz = z => (z - FZ[0]) / fd * h, ppm = w / fw;
        q.fillStyle = '#28292D'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 26000, 0.05, 31);
        q.strokeStyle = 'rgba(12,12,15,0.35)'; q.lineWidth = 1.2; for (let x = -hw; x < hw; x += 0.14) { q.beginPath(); q.moveTo(px(x), 0); q.lineTo(px(x), h); q.stroke(); }
        q.strokeStyle = 'rgba(150,148,142,0.16)'; q.lineWidth = 0.05 * ppm; q.strokeRect(px(-3.4), pz(-2.2), 4.0 * ppm, 3.2 * ppm); });   // a painted zone round the treadmills
      const wallTex = grainWall('gym-wall', 1024, 512, CN.wall, 6, 33), sideTex = grainWall('gym-side', 2048, 512, CN.wall, 8, 35);
      shell3(S, { hw, ceil, zb, zf, floorX: FX, floorZ: FZ, floorTex, wallTex, sideTex });
      // the night windows (dark glass with a few far lights), mullions, the sill
      { const [x0, x1, y0, y1] = GS.win, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0;
        S3D.plane(w, h, '#ffffff', [cx, cy, zb + 0.006], { emit: true, idg: 'glass', map: canvasTex('gym-night', 1024, 368, (q, W, H) => { q.fillStyle = '#0C0D10'; q.fillRect(0, 0, W, H);
          q.fillStyle = '#121317'; for (let i = 0; i < 9; i++) { const bx = rnd(i * 3) * W, bw = 60 + rnd(i * 5) * 140, bh = H * (0.25 + rnd(i * 7) * 0.35); q.fillRect(bx, H - bh, bw, bh); }
          for (let i = 0; i < 16; i++) { q.fillStyle = `rgba(190,180,160,${0.12 + 0.14 * rnd(i * 4)})`; q.fillRect(rnd(i) * W, H * (0.45 + rnd(i * 2) * 0.5), 4, 4); } }) });
        for (let i = 0; i <= 5; i++) S3D.box(0.06, h + 0.06, 0.06, '#2E2F34', [x0 + i * w / 5, cy, zb + 0.03], { idg: 'mullion' });
        for (const y of [y0, y1]) S3D.box(w + 0.06, 0.06, 0.06, '#2E2F34', [cx, y, zb + 0.03], { idg: 'mullion' });
        S3D.box(w + 0.2, 0.05, 0.16, '#3A3B41', [cx, y0 - 0.03, zb + 0.08], { idg: 'sill' }); }
      // the door (right of the windows): an opening behind a leaf that swings in; a small dark wired-glass pane
      { const [x0, x1, h] = GS.door, w = x1 - x0, cx = (x0 + x1) / 2;
        S3D.plane(w, h, '#050506', [cx, h / 2, zb + 0.004], { emit: true, idg: 'gdgap' });
        for (const [bw, bh, bx, by] of [[0.08, h + 0.08, x0 - 0.04, h / 2], [0.08, h + 0.08, x1 + 0.04, h / 2], [w + 0.16, 0.08, cx, h + 0.04]]) S3D.box(bw, bh, 0.06, '#4A4B51', [bx, by, zb + 0.03], { idg: 'gcasing' });
        R.door = S3D.group([x0, 0, zb + 0.03]); S3D.box(w - 0.02, h - 0.02, 0.045, '#45464C', [w / 2, h / 2, 0], { parent: R.door, idg: 'gleaf' });
        S3D.plane(w * 0.5, 0.36, '#ffffff', [w / 2, 1.65, 0.0235], { parent: R.door, emit: true, map: canvasTex('gym-doorwin', 64, 64, q => { q.fillStyle = '#17181B'; q.fillRect(0, 0, 64, 64); }), idg: 'gdwin' });
        S3D.box(0.03, 0.14, 0.05, '#8A8780', [w - 0.1, 1.0, 0.04], { parent: R.door, idg: 'gknob' }); }
      S3D.surface(S, 'doorWall', { c: [3.58, 1.65, zb + 0.005], n: [0, 0, 1], w: 0.95, h: 1.5 });
      // three treadmills facing us (a runner faces the camera over the console)
      R.slats = []; R.tmScreen = [];
      for (let i = 0; i < 3; i++) { const x = GS.tm(i), [z0, z1] = GS.tmZ, L = z1 - z0, cz = (z0 + z1) / 2, id = 'tm' + i;
        S3D.contactShadow(x, 0, cz, 1.2, 2.2, 0.75);
        S3D.box(0.8, 0.14, L, '#26272B', [x, 0.07, cz], { idg: id });
        S3D.box(0.62, 0.02, L - 0.1, '#16171A', [x, 0.15, cz], { idg: id + 'belt' });
        for (const sx of [-0.36, 0.36]) S3D.box(0.08, 0.035, L - 0.06, '#3A3B40', [x + sx, 0.16, cz], { idg: id + 'rail' });
        const sl = []; for (let k = 0; k < 6; k++) sl.push(S3D.box(0.6, 0.004, 0.012, '#24252A', [x, 0.162, z0], { idg: id + 'slat' })); R.slats.push(sl);
        for (const sx of [-0.37, 0.37]) { rod(null, [x + sx, 0.16, z1 - 0.08], [x + sx * 0.95, 1.06, z1 - 0.2], 0.02, '#4E4F55', { idg: id + 'post' });
          rod(null, [x + sx * 0.95, 0.98, z1 - 0.18], [x + sx * 0.95, 0.98, z1 - 0.62], 0.015, '#55565C', { idg: id + 'hand' }); }
        S3D.box(0.6, 0.14, 0.08, '#33343A', [x, 1.1, z1 - 0.2], { rot: [-0.5, 0, 0], idg: id + 'con' });
        R.tmScreen.push(S3D.plane(0.24, 0.07, '#ffffff', [x, 1.12, z1 - 0.155], { rot: [-0.5, 0, 0], emit: true, noInk: true })); }
      // the weight-stack machine (frame, plates, the pin cable) and its seat; a flat weight bench
      { const [x, z] = GS.machine, f = '#3A3B40';
        S3D.contactShadow(x, 0, z + 0.2, 1.5, 1.4, 0.75);
        for (const sx of [-0.46, 0.46]) S3D.box(0.08, 2.1, 0.08, f, [x + sx, 1.05, z], { idg: 'mframe' });
        S3D.box(1.0, 0.08, 0.08, f, [x, 2.06, z], { idg: 'mframe' }); S3D.box(1.0, 0.1, 0.5, f, [x, 0.05, z], { idg: 'mfoot' });
        for (let i = 0; i < 11; i++) S3D.box(0.5, 0.055, 0.16, i === 4 ? '#6A6B70' : '#55565C', [x, 0.13 + i * 0.066, z], { idg: 'plate' + i });
        rod(null, [x, 2.02, z], [x, 0.85, z], 0.006, '#8A8780');
        for (const sx of [-0.24, 0.24]) rod(null, [x + sx, 0.1, z], [x + sx, 2.02, z], 0.012, '#6A6B70', { idg: 'guide' });
        S3D.box(0.42, 0.08, 0.4, '#2A2B2F', [x, 0.5, z + 0.55], { idg: 'mseat' }); S3D.box(0.06, 0.45, 0.06, '#1E1F23', [x, 0.23, z + 0.55]);
        S3D.box(0.42, 0.55, 0.08, '#2A2B2F', [x, 0.95, z + 0.33], { idg: 'mback' }); }
      { S3D.contactShadow(2.5, 0, 1.0, 1.6, 0.7, 0.7); S3D.box(1.2, 0.08, 0.32, '#3A3B41', [2.5, 0.44, 1.0], { idg: 'wbench' });
        for (const lx of [2.0, 3.0]) S3D.box(0.06, 0.4, 0.26, '#1E1F23', [lx, 0.2, 1.0], { idg: 'wbleg' }); }
      // the lockers on the RIGHT wall: eight doors (vents, a handle, a number plate), a top cap, the bench in front
      { const k = GS.lk, H = k.y1 - k.y0, zc = k.z0 + k.n * k.w / 2;
        S3D.box(4.2 - k.x, H + 0.3, k.n * k.w + 0.04, '#26272B', [(k.x + 4.2) / 2, (k.y1 + 0.18) / 2, zc], { idg: 'lkBody' });
        R.lk = [];
        for (let i = 0; i < k.n; i++) { const z0 = k.z0 + i * k.w, id = 'lk' + i, g = S3D.group([k.x - 0.013, (k.y0 + k.y1) / 2, z0 + 0.02]);
          S3D.plane(k.w - 0.06, H - 0.04, '#050506', [k.x - 0.004, (k.y0 + k.y1) / 2, z0 + k.w / 2], { rot: [0, -PI2, 0], emit: true, idg: id + 'in' });
          S3D.box(0.022, H - 0.02, k.w - 0.04, '#45464C', [0, 0, (k.w - 0.04) / 2], { parent: g, idg: id });
          for (let v = 0; v < 4; v++) S3D.box(0.006, 0.012, k.w * 0.5, '#26272B', [-0.012, H / 2 - 0.16 - v * 0.04, (k.w - 0.04) / 2], { parent: g, idg: id + 'v' });
          S3D.box(0.02, 0.16, 0.03, '#8A8780', [-0.016, 0, k.w - 0.1], { parent: g, idg: id + 'h' });
          S3D.box(0.006, 0.05, 0.09, '#6A6B70', [-0.013, H / 2 - 0.08, (k.w - 0.04) / 2], { parent: g, idg: id + 'n' });
          S3D.surface(S, 'locker' + i, { c: [k.x - 0.026, (k.y0 + k.y1) / 2 - 0.12, z0 + k.w / 2], n: [-1, 0, 0], w: k.w - 0.12, h: H - 0.5 }); R.lk.push(g); }
        S3D.contactShadow(3.1, 0, zc, 1.0, k.n * k.w, 0.65);
        S3D.box(0.36, 0.05, 4.2, '#4A4B51', [3.1, 0.43, zc], { idg: 'lbench' });
        for (const lz of [zc - 1.8, zc, zc + 1.8]) S3D.box(0.3, 0.4, 0.06, '#1E1F23', [3.1, 0.2, lz], { idg: 'lbleg' }); }
      // the front desk, left foreground, with the locked glass cabinet on it (three headphones inside)
      { const [x0, x1, z0, z1] = GS.desk, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
        S3D.contactShadow(cx, 0, cz, 1.9, 1.0, 0.8);
        S3D.box(x1 - x0, 1.02, z1 - z0, '#34353A', [cx, 0.51, cz], { idg: 'fdesk' }); S3D.box(x1 - x0 + 0.06, 0.04, z1 - z0 + 0.06, '#4E4F55', [cx, 1.04, cz], { idg: 'fdtop' });
        const g = S3D.group([-2.7, 1.06, 1.5]), cw = 0.7, ch = 0.52, cd = 0.3;
        S3D.box(cw, ch, cd, '#2A2B30', [0, ch / 2, 0], { parent: g, idg: 'cab' });
        S3D.plane(cw - 0.08, ch - 0.08, '#121316', [0, ch / 2, cd / 2 + 0.002], { parent: g, idg: 'cabIn' });
        for (let i = 0; i < 3; i++) { const hx = -0.2 + i * 0.2, hy = ch / 2 + 0.02;
          S3D.torus(0.065, 0.011, '#6A6B70', [hx, hy, cd / 2 + 0.03], { parent: g, arc: Math.PI, seg: 20, idg: 'hp' + i });
          for (const sx of [-0.065, 0.065]) S3D.box(0.035, 0.06, 0.03, '#55565C', [hx + sx, hy - 0.02, cd / 2 + 0.03], { parent: g, idg: 'hp' + i }); }
        R.cab = S3D.group([-cw / 2, 0, cd / 2 + 0.05], { parent: g }); const fw = cw, fh = ch, fc = '#5A5B61';
        for (const [bw, bh, bx, by] of [[0.025, fh, 0.0125, fh / 2], [0.025, fh, fw - 0.0125, fh / 2], [fw, 0.025, fw / 2, 0.0125], [fw, 0.025, fw / 2, fh - 0.0125]]) S3D.box(bw, bh, 0.02, fc, [bx, by, 0], { parent: R.cab, idg: 'cabFrame' });
        R.lock = S3D.group([fw - 0.05, fh / 2, 0.03], { parent: R.cab }); S3D.box(0.045, 0.045, 0.02, '#8A8780', [0, -0.012, 0], { parent: R.lock, idg: 'lock' });
        S3D.torus(0.014, 0.004, '#8A8780', [0, 0.012, 0], { parent: R.lock, arc: Math.PI, seg: 10, idg: 'lock' }); }
      // the strip fixtures: over the treadmills, over the machine, over the lockers' bench
      R.diff = [strip(S, -1.5, GS.lampY, -0.45, 2.6, ceil), strip(S, 1.6, GS.lampY, -0.8, 1.4, ceil), strip(S, 2.8, GS.lampY, 3.7, 1.8, ceil)];
    },
  });

  PLACES.gym = function (t, o = {}) { CN.t = t; const area = o.area || 'floor', S = S3D.begin('gym', t), R = S.R; GYM.S = S;
    const on = clamp(o.strips ?? 1), k1 = on * buzz(t, 9), lk = area === 'lockers' ? 1.9 : 1.0;
    S3D.light(S, 'key', { c: CC(2.0 * k1) }); S3D.light(S, 'L2', { c: CC(1.5 * on) }); S3D.light(S, 'L3', { c: CC(lk * on * buzz(t, 10)) });
    setDiff(R.diff[0], k1); setDiff(R.diff[1], 0.7 * on); setDiff(R.diff[2], Math.min(1, lk / 1.9) * on);
    R.tmScreen.forEach(m => m.material.uniforms.uBase.value.setRGB(...RGB('#58646A', 0.3 + 0.7 * on)));
    R.door.rotation.y = -clamp(o.door ?? 0) * 1.25;
    const cab = clamp(o.cabinet ?? 0); R.cab.rotation.y = -cab * 1.6; R.lock.visible = cab < 0.5;
    const oi = typeof o.open === 'object' && o.open ? o.open.i : o.open, ou = typeof o.open === 'object' && o.open ? clamp(o.open.u ?? 1) : 1;
    R.lk.forEach((g, i) => { g.rotation.y = i === oi ? -1.75 * ou : 0; });
    const belt = o.belt ?? 0, [z0, z1] = GS.tmZ; R.slats.forEach((sl, i) => sl.forEach((m, k) => { m.position.z = z0 + 0.05 + (((k / 6) * (z1 - z0 - 0.1) + t * 1.4 * belt + i * 0.07) % (z1 - z0 - 0.1)); }));
    hook(o, 'props', t); hook(o, 'behind', t); hook(o, 'cast', t);
    S3D.draw3D(S, o.cam, t, (area === 'lockers' ? GYM.at.lockers : GYM.at.wide).cam);
    const main = area === 'lockers' ? (oi === 3 ? 'locker4' : 'locker3') : 'doorWall';
    if (o.back) S3D.write(S, o.backOn || main, () => hook(o, 'back', t));
    hook(o, 'front', t);
  };

  // =================================================================================================================================
  // DESKS (two builders under one lamp)
  // =================================================================================================================================
  const DS = { hw: 3.6, ceil: 2.9, zb: -4.2, zf: 5.5, lampY: 2.15, deskZ: 0, D: 0.7, sides: [[0.4, 2.3], [-2.3, -0.4]], back: -2.5, board: [-1.15, 1.15, 1.5, 2.3] };
  (() => { const a = DESKS.at, zb = DS.zb, pz = DS.deskZ - 0.74;
    a.wide = at3([0, 0, 0], cam3([0.25, 1.55, 4.6], [0, 0.95, -0.8], 42, { range: 3 }));
    a.d1 = at3([1.35, 0, pz], cam3([0.75, 1.3, 2.1], [1.35, 0.95, pz + 0.3], 36, { range: 1.2 }));
    a.d2 = at3([-1.35, 0, pz], cam3([-0.75, 1.3, 2.1], [-1.35, 0.95, pz + 0.3], 36, { range: 1.2 }));
    a.top1 = u => [lerp(0.55, 2.15, u), 0.76, DS.deskZ + 0.14]; a.top2 = u => [lerp(-2.15, -0.55, u), 0.76, DS.deskZ + 0.14];
    a.board = at3([0, (DS.board[2] + DS.board[3]) / 2, zb], cam3([0, 1.75, zb + 3.4], [0, 1.85, zb], 40, { range: 1.5 }));
    a.lamp = at3([0, DS.lampY, DS.deskZ], cam3([0.5, 1.4, 2.4], [0, 1.9, 0], 40)); })();
  DESKS.write = (name, fn) => S3D.write(DESKS.S, name, fn);
  getters(DESKS.surf, () => DESKS.S, ['board']);

  S3D.set('desk', {
    clear: '#08080A', haze: '#0A0A0C', amb: [0.14, 0.14, 0.15],
    key: { p: [0, DS.lampY - 0.1, DS.deskZ - 0.1], c: WW(1.6), r: 3.8, spot: true },
    L2: { p: [0, 2.3, DS.zb + 1.3], c: WW(0.75), r: 3.4 },                            // the faint spill on the board and the back row
    L3: { p: [0, 0, 0], c: [0, 0, 0], r: 1 }, G: { p: [0, 0, 0], c: [0, 0, 0], r: 1 }, G2: { p: [0, 0, 0], c: [0, 0, 0], r: 1 },
    cam: DESKS.at.wide.cam,
    build(S) { const R = S.R = {}, { hw, ceil, zb, zf } = DS, FX = [-hw, hw], FZ = [zb, 8], fw = FX[1] - FX[0], fd = FZ[1] - FZ[0];
      const floorTex = canvasTex('desk-floor', 1024, 1024, (q, w, h) => { const px = x => (x - FX[0]) / fw * w;
        q.fillStyle = '#2B2C30'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 24000, 0.05, 41);
        q.strokeStyle = 'rgba(12,12,15,0.35)'; q.lineWidth = 1.3; for (let x = -hw; x < hw; x += 0.2) { q.beginPath(); q.moveTo(px(x), 0); q.lineTo(px(x), h); q.stroke(); } void fd; });
      shell3(S, { hw, ceil, zb, zf, floorX: FX, floorZ: FZ, floorTex, wallTex: grainWall('desk-wall', 1024, 512, CN.wall, 5, 43), sideTex: grainWall('desk-side', 1024, 512, CN.wall, 4, 45) });
      const desk = (x0, x1, z, top, id) => { const w = x1 - x0, cx = (x0 + x1) / 2;
        S3D.contactShadow(cx, 0, z, w + 0.4, DS.D + 0.5, 0.75);
        S3D.box(w, 0.04, DS.D, top, [cx, 0.74, z], { idg: id }); S3D.box(w - 0.08, 0.42, 0.02, '#26272B', [cx, 0.51, z + DS.D / 2 - 0.04], { idg: id + 'p' });
        for (const lx of [x0 + 0.04, x1 - 0.04]) S3D.box(0.04, 0.72, DS.D - 0.04, '#1E1F23', [lx, 0.36, z], { idg: id + 's' }); };
      R.chair = [];
      DS.sides.forEach(([x0, x1], i) => { desk(x0, x1, DS.deskZ, '#56575D', 'desk' + i); R.chair.push(chair(S, (x0 + x1) / 2, DS.deskZ - 0.9, '#2A2B2F', null));
        // a parts tray at the desk's far end, a small task block
        S3D.box(0.34, 0.04, 0.22, '#3A3B40', [i ? x0 + 0.3 : x1 - 0.3, 0.78, DS.deskZ - 0.14], { idg: 'tray' + i }); });
      for (const [x0, x1] of DS.sides) { desk(x0, x1, DS.back, '#45464C', 'bdesk' + x0); chair(S, (x0 + x1) / 2, DS.back - 0.9, '#232428', null); }
      // the board on the back wall
      { const [x0, x1, y0, y1] = DS.board, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        S3D.box(x1 - x0 + 0.12, y1 - y0 + 0.12, 0.04, '#5C5D63', [cx, cy, zb + 0.02], { idg: 'dbframe' });
        S3D.box(x1 - x0, y1 - y0, 0.02, '#ffffff', [cx, cy, zb + 0.035], { idg: 'dboard', map: canvasTex('desk-slate', 512, 192, (q, w, h) => { q.fillStyle = '#2B2C30'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 5000, 0.06, 47); }) });
        S3D.box(x1 - x0, 0.03, 0.08, '#55565C', [cx, y0 - 0.07, zb + 0.06], { idg: 'dtray' });
        S3D.surface(S, 'board', { c: [cx, cy, zb + 0.046], n: [0, 0, 1], w: x1 - x0 - 0.06, h: y1 - y0 - 0.06 }); }
      // the one pendant lamp between the desks: cord, a dark shade, a dim warm diffuser, a faint cone and dust
      const ly = DS.lampY, lz = DS.deskZ - 0.1;
      S3D.cyl(0.007, 0.007, ceil - ly - 0.15, '#141518', [0, (ceil + ly + 0.15) / 2, lz], { seg: 6 });
      S3D.lathe([[0.04, 0.14], [0.07, 0.12], [0.24, -0.02], [0.26, -0.05]], '#2E2F34', [0, ly, lz], { idg: 'shade' });
      R.diff = S3D.cyl(0.235, 0.235, 0.01, '#9C968A', [0, ly - 0.04, lz], { emit: true, seg: 40, noInk: true });
      R.cone = S3D.lightCone([0, ly - 0.05, lz], 0.22, 1.25, ly - 0.8, [1.0, 0.95, 0.86], 0.03);
      R.dust = S3D.dust([0, ly - 0.08, lz], 1.0, 1.4, 50, [0.95, 0.92, 0.86], 0.3);
    },
  });
  function figure(S, key, done) { return S3D.pool(S, key, () => { const g = S3D.group([0, 0, 0]), c = done ? '#B8B4AC' : '#66645F', id = 'fig' + key;
    S3D.cyl(0.032, 0.036, 0.012, '#3A3B40', [0, 0.006, 0], { parent: g, seg: 16, idg: id + 'b' });
    S3D.lathe([[0.001, 0.012], [0.026, 0.012], [0.022, 0.07], [0.014, 0.09], [0.001, 0.092]], c, [0, 0, 0], { parent: g, seg: 16, idg: id });
    S3D.sphere(0.017, c, [0, 0.108, 0], { parent: g, seg: 12, seg2: 8, idg: id });
    if (done) for (const sx of [-1, 1]) rod(g, [sx * 0.018, 0.078, 0], [sx * 0.034, 0.045, 0.006], 0.005, c, { idg: id });
    S3D.contactShadow(0, 0, 0, 0.09, 0.07, 0.7, { parent: g }); return g; }); }

  PLACES.desk = function (t, o = {}) { CN.t = t; const S = S3D.begin('desk', t), R = S.R; DESKS.S = S;
    const on = clamp(o.lamp ?? 1) * buzz(t, 11);
    S3D.light(S, 'key', { c: WW(1.6 * on) }); S3D.light(S, 'L2', { c: WW(1.3 * (0.3 + 0.7 * on)), r: 3.9 });
    R.diff.material.uniforms.uBase.value.setRGB(...RGB('#9C968A', (0.22 + 0.78 * on) * 0.66));
    R.cone.material.uniforms.uA.value = R.cone.userData.a0 * on; R.dust.material.uniforms.uA.value = R.dust.userData.a0 * on;
    const c2 = R.chair[1]; c2.visible = o.chair2Empty !== 'gone';
    if (o.chair2Empty === true) { c2.position.set(-1.6, 0, DS.deskZ - 1.25); c2.rotation.y = 0.5; } else { c2.position.set(-1.35, 0, DS.deskZ - 0.9); c2.rotation.y = 0; }
    for (let i = 0; i < (o.figures1 ?? 0); i++) figure(S, 'f1_' + i, true).position.set(...DESKS.at.top1(0.06 + i * 0.085));
    for (let i = 0; i < (o.figures2 ?? 0); i++) figure(S, 'f2_' + i, true).position.set(...DESKS.at.top2(0.06 + i * 0.085));
    for (let i = 0; i < (o.parts2 ?? 0); i++) { const p = DESKS.at.top2(0.15 + rnd(i) * 0.6);
      const m = S3D.pool(S, 'part' + i, () => i % 3 === 2 ? S3D.sphere(0.017, '#6A6864', [0, 0, 0], { seg: 10, seg2: 8 }) : S3D.box(0.05, 0.018, 0.026, '#6A6864', [0, 0, 0]));
      m.position.set(p[0], 0.769, p[2] - 0.05 + rnd(i * 5) * 0.12); m.rotation.y = rnd(i * 3) * 3; }
    hook(o, 'props', t); hook(o, 'behind', t); hook(o, 'cast', t);
    S3D.draw3D(S, o.cam, t, DESKS.at.wide.cam);
    if (o.back) S3D.write(S, 'board', () => hook(o, 'back', t));
    hook(o, 'front', t);
  };
})();
