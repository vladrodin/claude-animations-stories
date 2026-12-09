// TREATMENT 3: INK AND HALFTONE. The film as a printed graphic-novel page: warm newsprint, a bold black brush outline that
// "boils" (redrawn a little differently every second drawing, on twos), every tone printed as a screen of black dots, and ONE
// spot colour, blood red (Kratos's tattoo, blood, fire, the crest, the red underline on the cards), as a second printing plate.
// Film-wide cost: this file only. A colour map turns every colour into a grey (or the spot red), shape/stroke/strokeNow/fl draw
// the boiling brush line, and finish() screens the finished frame (one pass over the pixels, ~25 ms a frame) and lays the paper
// and the panel border over it. Places and scenes need no edits.
const IK = { paper: [242, 233, 214], ink: [26, 22, 20], spot: [196, 30, 32], spotDark: [138, 18, 20], inkCss: '#1a1614', cell: 9 };
TREAT[3] = function () {
  // ---------- colour: everything to a grey, except the blood red ----------
  const spotOf = c => { const [h, s, l] = rgb2hsl(c);
    if (s > 0.38 && (h < 16 || h > 335) && l > 0.14 && l < 0.78) return l < 0.33 ? IK.spotDark : l < 0.62 ? IK.spot : [232, 150, 136];   // blood, tattoo, crests
    if (s > 0.7 && h >= 16 && h < 27 && l > 0.42) return l < 0.7 ? IK.spot : [236, 160, 140];                                          // flames (lamplight stays paper)
    return null; };
  setColourMap(c => { const sp = spotOf(c); if (sp) return [...sp, c[3]];
    const L = luma(c), g = 255 * Math.pow(clamp((L - 0.05) / 0.85), 0.72); return [g, g, g, c[3]]; });
  // the cards become caption boxes: paper box, ink border, the red underline stays as the spot colour
  const F = FAM.find(f => f.id === 'stone'); Object.assign(F, { box: '#f6efe0', edge: '#1a1614', line: '#1a1614', ink: '#1a1614', carved: false, lw: 6 });

  // ---------- the boiling brush line ----------
  const BOIL = 1.5, lineSeed = () => SEED * 1.37 + DRAWING * 7.1;
  const inkLine = (pts, closed, smooth, lw, sd, o = {}) => brushLine(pts, { closed, smooth, lw, col: IK.inkCss, seed: sd, var: o.var ?? 0.55, taper: !closed, jitter: BOIL, jseed: frameIx() * 3.7 + sd * 0.1, a: o.a });
  shape = function (pts, fill, o = {}) {
    SEED++; const P2 = jit(pts), mk = () => (o.sharp ? _pSharp : _pSmooth)(P2, true);
    if (PASS === 'edge') return P2;
    // comic "spotted blacks": a character's dark costume parts (dress, boots, bracers, hair) print as solid ink, so figures stand off the toned ground
    if (fill && !spotOf(parseCol(fill)) && luma(parseCol(fill)) < 0.42) fill = IK.inkCss;
    if (fill) { X.save(); mk(); X.fillStyle = fill; X.fill();
      if (ST.cel && !o.detail && !o.noCel && fill !== IK.inkCss) { X.clip(); X.fillStyle = shade(fill.startsWith('#') ? fill : toHex(parseCol(fill)), 0.7); X.fillRect(-3000, -3000, 6000, 6000);
        X.translate(-(ST.celD || 5) * 1.2, -(ST.celD || 5)); mk(); X.fillStyle = fill; X.fill(); }
      X.restore(); }
    if ((!ST.lineless || (o.detail && o.col)) && !o.noLine) inkLine(P2, true, !o.sharp, (o.lw || ST.lw) * (o.detail ? 0.9 : 1.55), lineSeed());
    return P2;
  };
  stroke = function (pts, o = {}) { SEED++; const P2 = jit(pts); if (PASS === 'edge') return;
    const sp = o.col && spotOf(parseCol(o.col));
    if (sp) brushLine(P2, { closed: false, smooth: !!o.smooth, lw: (o.lw || ST.lw) * 1.2, col: toCss(sp.concat(1)), seed: lineSeed(), var: 0.4, taper: true, jitter: BOIL, jseed: frameIx() * 3.7 });
    else inkLine(P2, false, !!o.smooth, (o.lw || ST.lw) * 1.45, lineSeed(), { a: o.a }); };
  strokeNow = function (mk, col, lw, a = 1) { mk(); const pts = LASTPTS; if (pts) inkLine(pts, LASTCLOSED, LASTSMOOTH, lw * 1.75, lineSeed() + 3, { a }); };
  // places print a step lighter than the people in front of them (backgrounds in light tone, figures with solid blacks)
  const bgTone = fill => { const c = parseCol(fill); return spotOf(c) ? fill : toCss(mixC(c, [255, 255, 255], 0.32)); };
  const inkEdge = (pts, cl, sm, lw) => { const far = DEPTH < 0.6, w = lw * (far ? 0.9 : 1.45);
    if (pts) inkLine(pts, cl, sm, w, pts.length * 1.3 + pts[0][0] * 0.01, { a: far ? 0.8 : 1 });
    else { X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = w; X.strokeStyle = IK.inkCss; X.stroke(); X.restore(); } };
  fl = function (fill, lw = 4, k = 0.45) { const pts = LASTPTS, cl = LASTCLOSED, sm = LASTSMOOTH; X.fillStyle = bgTone(fill); X.fill(); if (lw) inkEdge(pts, cl, sm, lw); };
  cel = function (path, fill, d = 10, k = 0.78, lw = 4) {
    const sh = shade(fill, 0.72).replace(/rgb\((\d+),(\d+),(\d+)\)/, (m, a, b, c) => toHex([+a, +b, +c]));
    X.save(); path(); X.clip(); X.fillStyle = bgTone(sh); X.fillRect(-4000, -4000, 8000, 8000); X.translate(-d * 1.3, -d); path(); X.fillStyle = bgTone(fill); X.fill(); X.restore();
    path(); const pts = LASTPTS, cl = LASTCLOSED, sm = LASTSMOOTH; if (lw) inkEdge(pts, cl, sm, lw); X.beginPath(); };

  // ---------- the print: screen every grey into dots, keep solid ink and the spot plate, then paper and the panel ----------
  const cell = IK.cell, ca = Math.cos(Math.PI / 4), sa = Math.sin(Math.PI / 4), P0 = IK.paper, I0 = IK.ink;
  const scr = (x, y, k) => { const u = (x * ca - y * sa) / cell, v = (x * sa + y * ca) / cell, fu = u - Math.floor(u) - 0.5, fv = v - Math.floor(v) - 0.5, d = Math.sqrt(fu * fu + fv * fv);
    return clamp((0.72 * Math.sqrt(k) - d) * cell + 0.5); };
  const paper = frameCanvas('inkPaper', (x, w, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 60000; i++) { x.fillStyle = `rgba(120,100,70,${0.03 + rnd(i * 2.7) * 0.07})`; x.fillRect(rnd(i * 7.31) * w, rnd(i * 3.77) * h, 1 + rnd(i) * 1.4, 1); }
    for (let i = 0; i < 900; i++) { const a = rnd(i * 4.1) * 6.28, L = 4 + rnd(i) * 14, px = rnd(i * 5.3) * w, py = rnd(i * 2.9) * h; x.strokeStyle = `rgba(110,90,60,${0.05 + rnd(i * 9) * 0.06})`; x.lineWidth = 0.8; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
    const g = x.createRadialGradient(w / 2, h / 2, h * 0.5, w / 2, h / 2, h * 1.05); g.addColorStop(0, 'rgba(160,130,90,0)'); g.addColorStop(1, 'rgba(160,130,90,.16)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  const panel = frameCanvas('inkPanel', (x, w, h) => {      // the page gutter and a hand-ruled panel border
    x.fillStyle = `rgb(${P0})`; x.beginPath(); x.rect(0, 0, w, h); x.rect(30, 26, w - 60, h - 52); x.fill('evenodd');
    x.strokeStyle = IK.inkCss; x.lineWidth = 7; x.lineJoin = 'miter'; x.beginPath(); x.moveTo(31, 28); x.lineTo(w - 30, 27); x.lineTo(w - 31, h - 27); x.lineTo(30, h - 26); x.closePath(); x.stroke();
  });
  finish = function (t) { raw(() => {
    X.setTransform(1, 0, 0, 1, 0, 0); const im = X.getImageData(0, 0, 1920, 1080), d = im.data;
    for (let y = 0, i = 0; y < 1080; y++) for (let x = 0; x < 1920; x++, i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2], red = r - Math.max(g, b);
      if (red > 40) {                                           // the spot plate: solid red, or red dots where it is a light tint
        if (g > 115) { const k = clamp((235 - g) / 120), c = scr(x + 3, y, k); d[i] = lerp(P0[0], IK.spot[0], c); d[i + 1] = lerp(P0[1], IK.spot[1], c); d[i + 2] = lerp(P0[2], IK.spot[2], c); }
        continue; }
      const L = (r + g + b) / 765;
      if (L < 0.17) { const u = clamp(L / 0.17); d[i] = lerp(I0[0], 60, u * 0.3); d[i + 1] = lerp(I0[1], 52, u * 0.3); d[i + 2] = lerp(I0[2], 48, u * 0.3); continue; }   // solid ink
      const k = clamp((0.9 - L) / 0.7), c = k <= 0 ? 0 : scr(x, y, k);
      d[i] = lerp(P0[0], I0[0], c); d[i + 1] = lerp(P0[1], I0[1], c); d[i + 2] = lerp(P0[2], I0[2], c);
    }
    X.putImageData(im, 0, 0);
    X.save(); X.globalCompositeOperation = 'multiply'; X.drawImage(paper, 0, 0); X.restore(); X.drawImage(panel, 0, 0); }); };
};
