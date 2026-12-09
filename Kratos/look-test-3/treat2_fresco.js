// TREATMENT 2: FRESCO / CARVED STONE. The film painted on an old plaster wall: chalky earth pigments (red and yellow ochre,
// green earth, Egyptian blue, lamp black lifted to a soft umber), a hand-inked brush outline in dark sinopia brown whose width
// swells and thins, and over the whole frame the wall itself: grain, mottled damp, hairline cracks and a few patches where the
// paint has flaked off to bare plaster, inside a red-ochre panel border like a Pompeian wall. Faces get a carved-mask design:
// almond eyes with an iris and a heavy upper lid, a carved brow ridge, a simple archaic nose; mouths stay as now.
// Film-wide cost: this file only (colour map + shape/stroke/strokeNow/fl/face + finish). Scene files that draw their own close-up
// eyes or brows (like a2_oath's a2o_eyesCU / a2o_brow) still draw theirs, through the same brush; giving them the mask design
// too would be a small edit per such scene.
const FR = { ink: '#3e2418', plaster: '#e6dac3', ochre: '#a4482c', border: '#9a4430', iris: '#3a2a20', white: '#efe6d2' };
TREAT[2] = function () {
  // ---------- pigments: every colour pulled toward the earth pigments, desaturated and chalked ----------
  const ANCH = [8, 26, 42, 92, 150, 208, 350];        // red ochre, sienna, yellow ochre, green earth, verdigris, Egyptian blue, cinnabar
  const PL = parseCol(FR.plaster);
  setColourMap(c => { const [h, s, l] = rgb2hsl(c); let best = ANCH[0], bd = 999; for (const a of ANCH) { const d = Math.min(Math.abs(h - a), 360 - Math.abs(h - a)); if (d < bd) { bd = d; best = a; } }
    let dh = best - h; if (dh > 180) dh -= 360; if (dh < -180) dh += 360;
    const rgbv = hsl2rgb(h + dh * 0.55, Math.min(0.52, s * 0.72), 0.09 + l * 0.85);
    const o = mixC([...rgbv, c[3]], PL, 0.06); o[3] = c[3]; return o; });

  // ---------- the pipeline: flat pigment, a soft second tone, a brush outline ----------
  const lineSeed = () => SEED * 1.37 + DRAWING * 7.1;
  shape = function (pts, fill, o = {}) {
    SEED++; const P2 = jit(pts), mk = () => (o.sharp ? _pSharp : _pSmooth)(P2, true);
    if (PASS === 'edge') return P2;
    if (fill) { X.save(); mk(); X.fillStyle = fill; X.fill();
      if (ST.cel && !o.detail && !o.noCel) { X.clip(); X.fillStyle = shade(fill.startsWith('#') ? fill : toHex(parseCol(fill)), 0.84); X.fillRect(-3000, -3000, 6000, 6000);
        X.translate(-(ST.celD || 5), -(ST.celD || 5) * 0.8); mk(); X.fillStyle = fill; X.fill(); }
      X.restore(); }
    if ((!ST.lineless || (o.detail && o.col)) && !o.noLine) brushLine(P2, { closed: true, smooth: !o.sharp, lw: (o.lw || ST.lw) * (o.detail ? 1.0 : 1.25), col: FR.ink, seed: lineSeed(), var: 0.62 });
    return P2;
  };
  stroke = function (pts, o = {}) {
    SEED++; const P2 = jit(pts); if (PASS === 'edge') return;
    const col = o.col && luma(parseCol(o.col)) > 0.3 ? o.col : FR.ink;          // coloured lines (veins, chains) keep their pigment
    brushLine(P2, { closed: false, smooth: !!o.smooth, lw: (o.lw || ST.lw) * 1.2, col, seed: lineSeed(), var: 0.5, taper: true, a: o.a || 1 });
  };
  strokeNow = function (mk, col, lw, a = 1) { mk(); const pts = LASTPTS; if (!pts) return; brushLine(pts, { closed: LASTCLOSED, smooth: LASTSMOOTH, lw: lw * 1.25, col: FR.ink, seed: lineSeed() + 3, var: 0.62, a }); };
  // places: the same brush along the recorded outline (hand-built paths fall back to a plain thin line)
  fl = function (fill, lw = 4, k = 0.45) { const pts = LASTPTS, cl = LASTCLOSED, sm = LASTSMOOTH; X.fillStyle = fill; X.fill(); if (!lw) return;
    if (pts) brushLine(pts, { closed: cl, smooth: sm, lw: lw * 1.05, col: FR.ink, seed: pts.length * 1.3 + pts[0][0] * 0.01, var: 0.6, a: DEPTH < 0.6 ? 0.55 : 1 });
    else { X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = lw * 0.8; X.strokeStyle = FR.ink; X.globalAlpha *= DEPTH < 0.6 ? 0.5 : 0.9; X.stroke(); X.restore(); } };
  cel = function (path, fill, d = 10, k = 0.78, lw = 4) { X.save(); path(); X.clip(); X.fillStyle = shade(fill, 0.86); X.fillRect(-4000, -4000, 8000, 8000); X.translate(-d, -d * 0.8); path(); X.fillStyle = fill; X.fill(); X.restore(); path(); fl(fill, lw); X.beginPath(); };

  // ---------- the carved-mask face ----------
  const face0 = face;
  face = function (S, r) {
    const ink = FR.ink, fx = (S.look || 0) * r * 0.26, dl = ST.lw * (ST.faceW || 1), skin = ST.c.skin, my = r * 0.52 + (S.mouth === 'yell' ? r * 0.06 : 0);
    const ridge = shade(skin, 0.8);
    for (const k of [-1, 1]) {
      const x = fx + k * r * 0.34, y = r * 0.04, w = r * (S.eyes === 'big' ? 0.22 : 0.2), h = r * (S.eyes === 'big' ? 0.12 : 0.095);
      // the carved brow ridge: a shaded band whose inner end follows the expression
      const bi = S.brow === 'angry' ? r * 0.06 : S.brow === 'up' ? -r * 0.1 : 0, bo = S.brow === 'angry' ? -r * 0.06 : S.brow === 'up' ? r * 0.02 : 0;
      const lift = S.brow === 'flat' ? -r * 0.045 : 0, yI = y - r * 0.2 + bi + lift, yO = y - r * 0.24 + bo + lift, xi = x - k * w * 1.15, xo = x + k * w * 1.35;
      if (S.brow !== 'none') { shape([[xi, yI], [x, (yI + yO) / 2 - r * 0.05], [xo, yO], [xo, yO + r * 0.06], [x, (yI + yO) / 2 + r * 0.02], [xi, yI + r * 0.07]], ridge, { detail: true, noLine: true });
        stroke([[xi, yI + r * 0.065], [x, (yI + yO) / 2 + r * 0.015], [xo, yO + r * 0.055]], { lw: dl * 1.15, smooth: true, detail: true }); }
      if (S.eyes === 'swirl') { const sp = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 4 * k, rr2 = r * 0.15 * i / 24; sp.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2]); } stroke(sp, { lw: dl * 0.7, smooth: true, detail: true }); continue; }
      // almond: pointed at both corners, the inner corner a little lower
      const al = [[x - k * w, y + r * 0.015], [x - k * w * 0.45, y - h], [x + k * w * 0.4, y - h * 1.05], [x + k * w, y - r * 0.01], [x + k * w * 0.45, y + h * 0.8], [x - k * w * 0.4, y + h * 0.85]];
      if (S.blink) { stroke([[x - k * w, y + r * 0.01], [x, y + h * 0.45], [x + k * w, y]], { lw: dl * 1.2, smooth: true, detail: true }); continue; }
      const lid = S.eyes === 'half' ? 0.55 : 0;
      X.save(); _pSmooth(al, true); X.fillStyle = FR.white; X.fill(); X.clip();
      if (S.eyes !== 'blank') { const ix = x + (S.look || 0) * r * 0.06, ir = S.eyes === 'big' ? h * 0.6 : h * 0.95;
        X.beginPath(); X.arc(ix, y + h * 0.05, ir, 0, 7); X.fillStyle = FR.iris; X.fill(); X.beginPath(); X.arc(ix, y + h * 0.05, ir * 0.42, 0, 7); X.fillStyle = '#1e140e'; X.fill();
        X.beginPath(); X.arc(ix - k * ir * 0.3, y - h * 0.25, ir * 0.22, 0, 7); X.fillStyle = FR.white; X.fill(); }
      if (lid) { X.fillStyle = skin; X.fillRect(x - w * 1.5, y - h * 1.6, w * 3, h * (1.6 + lid * 1.4)); }
      X.restore();
      // heavy upper lid line (the carved edge), a thin lower one
      const ly = lid ? y - h + h * lid * 1.4 : null;
      if (lid) stroke([[x - k * w, y + r * 0.012], [x - k * w * 0.3, ly], [x + k * w * 0.4, ly], [x + k * w, y - r * 0.005]], { lw: dl * 1.25, smooth: true, detail: true });
      else stroke([[x - k * w * 1.05, y + r * 0.02], al[1], al[2], [x + k * w * 1.05, y - r * 0.012]], { lw: dl * 1.7, smooth: true, detail: true });
      // the painted liner: the upper lid runs past the outer corner in a short flick (the fresco / mask eye)
      stroke([[x + k * w * 0.9, y - r * 0.005], [x + k * w * 1.25, y - r * 0.025], [x + k * w * 1.45, y - r * 0.06]], { lw: dl * 1.3, smooth: true, detail: true });
      stroke([[x - k * w * 0.85, y + h * 0.5], al[5], al[4], [x + k * w * 0.85, y + h * 0.35]], { lw: dl * 0.55, smooth: true, detail: true });
      if (ST.blush) shape(ptsEll(x + k * r * 0.1, y + r * 0.3, r * 0.11, r * 0.06, 14), ST.blush, { noLine: true, detail: true });
    }
    // the archaic nose: a straight bridge from the brows, a small hooked tip, a soft shadow side
    const nx = fx + r * 0.02;
    shape([[nx - r * 0.02, -r * 0.08], [nx + r * 0.05, r * 0.28], [nx - r * 0.02, r * 0.33], [nx - r * 0.035, r * 0.08]], shade(skin, 0.86), { detail: true, noLine: true });
    stroke([[nx + r * 0.0, -r * 0.1], [nx + r * 0.055, r * 0.26], [nx + r * 0.02, r * 0.33], [nx - r * 0.07, r * 0.315]], { lw: dl * 0.85, smooth: true, detail: true });
    // mouth and goatee as now (copied from the rig so expressions keep working), lowered a touch under the nose
    const mk = ST.c.mouth || '#5a1a16';
    if (S.mouth === 'talk') shape(ptsEll(fx, my, r * 0.12, r * 0.11 * Math.max(0.25, S.open ?? 1), 16), mk, { lw: dl * 0.8, col: ink, detail: true });
    else if (S.mouth === 'yell') { shape([[fx - r * 0.22, my - r * 0.1], [fx + r * 0.22, my - r * 0.1], [fx + r * 0.12, my + r * 0.16], [fx - r * 0.12, my + r * 0.16]], mk, { lw: dl * 0.8, col: ink, detail: true });
      shape([[fx - r * 0.18, my - r * 0.09], [fx + r * 0.18, my - r * 0.09], [fx + r * 0.16, my - r * 0.03], [fx - r * 0.16, my - r * 0.03]], '#ffffff', { sharp: true, noLine: true, detail: true }); }
    else if (S.mouth === 'O') shape(ptsEll(fx, my, r * 0.07, r * 0.09, 14), mk, { lw: dl * 0.8, col: ink, detail: true });
    else if (S.mouth === 'smirk') stroke([[fx - r * 0.13, my + r * 0.02], [fx, my + r * 0.02], [fx + r * 0.14, my - r * 0.06]], { lw: dl, detail: true, smooth: true });
    else if (S.mouth === 'wavy') { const w = []; for (let i = 0; i <= 8; i++) w.push([fx - r * 0.16 + r * 0.32 * i / 8, my + Math.sin(i * 1.6) * r * 0.035]); stroke(w, { lw: dl * 0.9, detail: true, smooth: true }); }
    else stroke([[fx - r * 0.12, my + r * 0.005], [fx, my - r * 0.012], [fx + r * 0.12, my + r * 0.01]], { lw: dl * 0.9, detail: true, smooth: true });   // a set mouth: always drawn on a mask
    const gy = S.mouth === 'yell' ? my + r * 0.18 : my + r * 0.11;
    if (ST.c.beard && ST.c.beard !== skin) shape([[fx - r * 0.13, gy], [fx + r * 0.13, gy], [fx, gy + r * 0.24]], ST.c.beard, { sharp: true, noLine: true, detail: true });
  };

  // ---------- the wall ----------
  const W2 = 1920, H2 = 1080;
  const dark = frameCanvas('frescoDark', (x, w, h) => {                       // multiplied: damp mottling, grain, crack shadows, the border
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const cx = rnd(i * 3.3) * w, cy = rnd(i * 5.9) * h, r = 60 + rnd(i * 1.7) * 260, a = 0.02 + rnd(i * 8.1) * 0.05;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(150,120,90,${a})`); g.addColorStop(1, 'rgba(150,120,90,0)'); x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
    for (let i = 0; i < 90000; i++) { const v = rnd(i * 1.13); x.fillStyle = `rgba(${v > 0.5 ? '110,90,70' : '170,150,120'},${0.05 + rnd(i * 2.7) * 0.14})`; x.fillRect(rnd(i * 7.31) * w, rnd(i * 3.77) * h, 1 + rnd(i) * 1.6, 1 + rnd(i * 9) * 1.6); }
    // hairline cracks: wandering lines that branch
    const crack = (sx, sy, ang, len, wd, seed, depth) => { let px = sx, py = sy; x.lineCap = 'round';
      for (let i = 0; i < len; i++) { ang += (rnd(seed + i * 1.9) - 0.5) * 0.9; const nx = px + Math.cos(ang) * 7, ny = py + Math.sin(ang) * 7;
        x.strokeStyle = `rgba(70,48,34,${0.36 * wd})`; x.lineWidth = 1.1 + wd * 0.9; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
        if (depth < 2 && rnd(seed + i * 5.3) < 0.05) crack(nx, ny, ang + (rnd(seed + i) > 0.5 ? 0.9 : -0.9), len * 0.45, wd * 0.7, seed + i * 13, depth + 1);
        px = nx; py = ny; wd *= 0.995; } };
    const C0 = [[0, 210, 0.2], [1920, 150, 2.9], [300, 0, 1.3], [1920, 860, 3.4], [0, 900, -0.4], [1500, 0, 1.9], [760, 1080, -1.4], [0, 560, 0.05], [1220, 1080, -1.9]];
    C0.forEach(([sx, sy, a], i) => crack(sx, sy, a, 70 + rnd(i * 4.1) * 90, 1, i * 101 + 7, 0));
  });
  const light = frameCanvas('frescoLight', (x, w, h) => {                     // painted over: crack edges catching light, flaked patches of bare plaster
    const crackHi = (sx, sy, ang, len, seed) => { let px = sx, py = sy; for (let i = 0; i < len; i++) { ang += (rnd(seed + i * 1.9) - 0.5) * 0.9; const nx = px + Math.cos(ang) * 7, ny = py + Math.sin(ang) * 7;
      x.strokeStyle = 'rgba(250,240,222,.32)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px + 1.2, py + 1.2); x.lineTo(nx + 1.2, ny + 1.2); x.stroke(); px = nx; py = ny; } };
    [[0, 210, 0.2], [1920, 150, 2.9], [300, 0, 1.3], [1920, 860, 3.4], [0, 900, -0.4], [1500, 0, 1.9], [760, 1080, -1.4], [0, 560, 0.05], [1220, 1080, -1.9]].forEach(([sx, sy, a], i) => crackHi(sx, sy, a, 70 + rnd(i * 4.1) * 90, i * 101 + 7));
    // flaked patches near the edges (never over the middle of the frame where faces sit): soft, irregular, a little lighter than the wall
    for (const [cx, cy, R, sd] of [[90, 1000, 64, 1], [1830, 110, 52, 2], [1800, 990, 40, 3], [980, 1050, 30, 5]]) {
      x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, rr2 = R * (0.75 + 0.18 * Math.sin(a * 3 + sd) + 0.1 * Math.sin(a * 7 + sd * 2) + 0.06 * rnd(sd * 31 + i)); i ? x.lineTo(cx + Math.cos(a) * rr2 * 1.3, cy + Math.sin(a) * rr2 * 0.75) : x.moveTo(cx + Math.cos(a) * rr2 * 1.3, cy + Math.sin(a) * rr2 * 0.75); } x.closePath();
      x.fillStyle = 'rgba(224,210,184,.8)'; x.fill(); x.strokeStyle = 'rgba(110,86,64,.35)'; x.lineWidth = 1.2; x.stroke();
      for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(150,130,100,${rnd(sd + i) * 0.22})`; x.fillRect(cx + (rnd(i * 2 + sd) - 0.5) * R * 2, cy + (rnd(i * 3 + sd) - 0.5) * R, 2, 2); } }
    // the panel border: a red-ochre band, painted by hand (uneven inner edge), and a thin dark rule inside it
    x.fillStyle = FR.border; x.beginPath(); x.rect(0, 0, w, h);
    const e = (i, n) => 22 + 4 * Math.sin(i * 0.05) + 2 * rnd(i * 3.1 + n); x.moveTo(e(0, 1), e(0, 2));
    for (let i = 0; i <= 96; i++) x.lineTo(i / 96 * (w - 2 * e(i, 3)) + e(i, 3), e(i, 4)); for (let i = 0; i <= 54; i++) x.lineTo(w - e(i, 5), i / 54 * (h - 44) + 22);
    for (let i = 96; i >= 0; i--) x.lineTo(i / 96 * (w - 44) + 22, h - e(i, 6)); for (let i = 54; i >= 0; i--) x.lineTo(e(i, 7), i / 54 * (h - 44) + 22); x.closePath(); x.fill('evenodd');
    x.strokeStyle = 'rgba(62,36,24,.75)'; x.lineWidth = 2.5; x.strokeRect(34, 34, w - 68, h - 68);
  });
  finish = function (t) { raw(() => { X.setTransform(1, 0, 0, 1, 0, 0);
    X.save(); X.globalCompositeOperation = 'screen'; X.globalAlpha = 0.05; X.fillStyle = FR.plaster; X.fillRect(0, 0, W2, H2); X.restore();   // chalk
    X.save(); X.globalCompositeOperation = 'multiply'; X.drawImage(dark, 0, 0); X.restore(); X.drawImage(light, 0, 0); }); };
};
