// TREATMENT 1: BLACK-FIGURE VASE. The film as an Attic black-figure pot: the picture is the orange clay itself, every person and
// object a black-glaze silhouette, inner detail scratched through to the clay (incision), and only two added colours: a dark red
// (Kratos's tattoo, crests, blood, fire) and a cream white (women's skin, eye whites, teeth), as the real painters did.
// The far world (sky, clouds, hills) is left as bare clay with a few thin lines of thinned glaze; the ground is one painted line
// under each figure. Name tags become painted inscriptions beside the figure. The frame is a panel on a pot: a tongue frieze above,
// a meander band below, and the pot's round body turning into shadow at both sides, with the glaze's sheen.
// Film-wide cost: this file only. It re-points shape/stroke/strokeNow/fl/cel/glowAt/flatShadow/skyBox/groundPlane/cueTag/finish
// and sets one colour map; scenes and the cast keep drawing exactly as now. (Only places with their own big raw-painted areas
// would need a line here each, like home_dusk needs none.)
const VZ = { terra: '#cc6d30', terra2: '#d8844a', dilute: '#8a3f1d', glaze: '#1c1410', white: '#efe3c6', red: '#9a2a2e' };
TREAT[1] = function () {
  const T = parseCol(VZ.terra), G = parseCol(VZ.glaze), Wt = parseCol(VZ.white), R = parseCol(VZ.red), D = parseCol(VZ.dilute);
  const isRed = c => { const [h, s, l] = rgb2hsl(c); return s > 0.42 && (h < 15 || h > 335) && l > 0.24 && l < 0.72; };
  const isHot = c => { const [h, s, l] = rgb2hsl(c); return s > 0.75 && h >= 10 && h < 52 && l > 0.45; };   // fire: added red outside, added white at the core
  const hot = c => rgb2hsl(c)[0] < 30 ? VZ.red : VZ.white;
  const PALS = new Set(Object.values(VZ).map(v => toHex(parseCol(v))));   // the pot's own colours pass through untouched
  // the fallback map for everything not drawn through the pipeline (raw fills, gradients, cached canvases)
  setColourMap(c => { if (PALS.has(toHex(c))) return c; const a = c[3], L = luma(c), o = isRed(c) ? R : L > 0.7 ? Wt : L < 0.27 ? G : L < 0.42 ? D : T; return [o[0], o[1], o[2], a]; });
  const special = { '#0c0a08': VZ.terra };            // the engine's clear colour = bare clay
  const _mc = mapCol; mapCol = v => (!RAW && special[v]) || _mc(v);

  // what is under a point (current transform): dark = black glaze there, so a dark detail is scratched through to the clay
  const under = (x, y) => { const m = X.getTransform(), sx = Math.round(m.a * x + m.c * y + m.e), sy = Math.round(m.b * x + m.d * y + m.f);
    if (sx < 0 || sy < 0 || sx >= 1920 || sy >= 1080) return 0; const d = X.getImageData(sx, sy, 1, 1).data; return luma([d[0], d[1], d[2]]); };
  const centroid = pts => { let x = 0, y = 0; for (const q of pts) { x += q[0]; y += q[1]; } return [x / pts.length, y / pts.length]; };
  const female = () => ST && ST.c && (ST.c.skin === SK.wife || ST.c.skin === SK.girl);
  // a figure part's role: [fill, line colour or null, line width factor]
  function role(fill, o, pts) {
    const c = parseCol(fill), L = luma(c);
    if ((ST && ST.c && fill === ST.c.skin) || fill === SK.girl) return female() ? [VZ.white, VZ.glaze, 0.5] : [VZ.glaze, VZ.terra, 0.5];
    if (isRed(c)) return [VZ.red, o.detail ? null : VZ.terra, 0.42];
    if (isHot(c)) return [hot(c), null, 0];
    if (L > 0.78) return [VZ.white, VZ.glaze, 0.45];
    if (L < 0.2 && o.detail) { const [x, y] = centroid(pts); return [under(x, y) < 0.3 ? VZ.terra : VZ.glaze, null, 0]; }
    return [VZ.glaze, VZ.terra, 0.5];
  }
  shape = function (pts, fill, o = {}) {
    SEED++; const P2 = jit(pts), mk = () => (o.sharp ? pSharp : pSmooth)(P2, true);
    if (PASS === 'edge') return P2;
    const [f, line, k] = fill ? role(fill, o, P2) : [null, VZ.glaze, 0.5];
    if (f) { mk(); X.fillStyle = f; X.fill(); }
    if (line && !o.noLine) { mk(); X.save(); X.lineJoin = 'round'; X.lineWidth = (o.lw || ST.lw) * k * (o.detail ? 0.8 : 1); X.strokeStyle = line; X.stroke(); X.restore(); }
    return P2;
  };
  stroke = function (pts, o = {}) {
    SEED++; const P2 = jit(pts), mk = () => (o.smooth ? pSmooth : pSharp)(P2, false); if (PASS === 'edge') return;
    const c = parseCol(o.col || ST.ink), L = luma(c); let col, lw = o.lw || ST.lw;
    if (isRed(c)) col = VZ.red;
    else if (L > 0.84) col = VZ.white;
    else if (o.detail || L < 0.25) { const i = (P2.length - 1) * 0.3, a = P2[Math.floor(i)], b = P2[Math.ceil(i)], u = i - Math.floor(i), m = [lerp(a[0], b[0], u + (a === b ? 0 : 0)), lerp(a[1], b[1], u)]; col = o.detail && under(m[0], m[1]) < 0.3 ? VZ.terra : VZ.glaze; if (o.detail) lw *= 0.62; }
    else col = VZ.glaze;
    mk(); X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = lw; X.strokeStyle = col; X.globalAlpha = 1; X.stroke(); X.restore();
  };
  // direct outline calls (head, torso): a scratched line on a black figure, a black line on a white one
  strokeNow = function (mk, col, lw, a = 1) { mk(); X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = lw * 0.5; X.strokeStyle = female() ? VZ.glaze : VZ.terra; X.stroke(); X.restore(); };

  // places: near things are black glaze with scratched edges; the far world is bare clay with a thin line of thinned glaze
  const placeRole = (fill) => { const c = parseCol(fill), L = luma(c);
    if (DEPTH < 0.6) return [null, VZ.dilute];
    if (isRed(c)) return [VZ.red, VZ.terra]; if (isHot(c)) return [hot(c), VZ.glaze]; if (L > 0.68) return [VZ.terra2, VZ.glaze]; return [VZ.glaze, VZ.terra]; };   // big pale walls stay clay, outlined in glaze
  fl = function (fill, lw = 4, k = 0.45) { const [f, line] = placeRole(fill);
    if (f) { X.fillStyle = f; X.fill(); }
    if (DEPTH < 0.6) { if (lw) { X.save(); X.lineJoin = 'round'; X.lineWidth = Math.max(2.2, lw * 0.6); X.strokeStyle = line; X.globalAlpha = 0.7; X.stroke(); X.restore(); } return; }
    if (lw) { X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = line === VZ.glaze ? Math.max(3, lw * 0.95) : Math.max(1.8, lw * 0.55); X.strokeStyle = line; X.stroke(); X.restore(); } };
  // a full-frame darkening (close-up haze, fades) sinks into bare clay, not into black
  const _fr = CanvasRenderingContext2D.prototype.fillRect;
  X.fillRect = function (x, y, w, h) { if (this === X && w >= 1900 && h >= 1000 && X.globalCompositeOperation === 'source-over' && X.fillStyle === VZ.glaze && X.globalAlpha < 1) { const f = X.fillStyle; X.fillStyle = VZ.terra; _fr.call(X, x, y, w, h); X.fillStyle = f; return; } return _fr.call(X, x, y, w, h); };
  cel = function (path, fill, d = 10, k = 0.78, lw = 4) { path(); fl(fill, lw); };
  glowAt = function () {};
  // standing on a short painted ground line instead of a cast shadow
  flatShadow = function (x, y, w, a = 0.3) { X.save(); X.fillStyle = VZ.glaze; rr(x - w * 0.62, y - 1, w * 1.24, Math.max(4, w * 0.055), 3); X.fill(); X.restore(); };
  skyBox = function () {};
  groundPlane = function (t, pal, y = GROUND, seed = 1) {
    layer(1, () => { X.beginPath(); X.moveTo(-900, y); for (let x = -900; x <= 2900; x += 80) X.lineTo(x, y - 10 + Math.sin(x * 0.01 + seed) * 8 + rnd(x + seed) * 6);
      X.save(); X.lineWidth = 3; X.strokeStyle = VZ.dilute; X.globalAlpha = 0.75; X.stroke(); X.restore(); });
  };
  // name tag -> a painted inscription beside the figure (the vase painters wrote names next to their people)
  cueTag = function (F, hx, hy, R, s) {
    const size = 64; setFont('800 Garamond', size); X.save(); try { X.letterSpacing = '7px'; } catch (e) {}
    const w = X.measureText(s).width, x = clamp(hx + R * 0.35 - w, SAFE_X + 12, 1920 - SAFE_X - w - 30), y = Math.max(140, hy - R * 1.3);   // written up beside the head it names, ending over it
    X.restore(); X.save(); try { X.letterSpacing = '7px'; } catch (e) {}
    const col = under(x + w / 2, y - size * 0.35) < 0.3 ? VZ.white : VZ.glaze;   // painted in glaze on clay, in added white on black
    txt(s, x, y, '800 Garamond', size, col); X.restore();
  };

  // ---------- the pot: frieze bands, the round body, the glaze's sheen, the clay's speckle ----------
  const pot = frameCanvas('vase', (x, w, h) => {
    // the round body turning away: darker toward both sides
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(40,14,4,.62)'); g.addColorStop(0.14, 'rgba(40,14,4,.16)'); g.addColorStop(0.3, 'rgba(40,14,4,0)');
    g.addColorStop(0.7, 'rgba(40,14,4,0)'); g.addColorStop(0.86, 'rgba(40,14,4,.16)'); g.addColorStop(1, 'rgba(40,14,4,.62)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    // clay speckle and the faint rings of the potter's wheel
    for (let i = 0; i < 14000; i++) { x.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,220,180' : '60,20,5'},${0.04 + rnd(i * 3) * 0.07})`; x.fillRect(rnd(i * 7) * w, rnd(i * 13) * h, 1.6, 1.6); }
    for (let i = 0; i < 18; i++) { const yy = 80 + rnd(i * 4.4) * 920; x.fillStyle = `rgba(90,30,8,${0.025 + rnd(i) * 0.03})`; x.fillRect(0, yy, w, 1 + rnd(i * 2) * 3); }
  });
  const bands = frameCanvas('vasebands', (x, w, h) => {
    const top = 62, bot = 74;
    // tongues above
    x.fillStyle = VZ.glaze; x.fillRect(0, 0, w, 14); x.fillStyle = VZ.terra; x.fillRect(0, 14, w, top - 14);
    for (let i = 0, xx = -10; xx < w + 40; i++, xx += 38) { x.fillStyle = i % 2 ? VZ.red : VZ.glaze; x.beginPath(); x.moveTo(xx + 3, 14); x.lineTo(xx + 3, top - 22); x.quadraticCurveTo(xx + 3, top - 6, xx + 17, top - 6); x.quadraticCurveTo(xx + 31, top - 6, xx + 31, top - 22); x.lineTo(xx + 31, 14); x.fill(); }
    x.fillStyle = VZ.glaze; x.fillRect(0, top - 2, w, 5);
    // the meander below
    const y0 = h - bot; x.fillStyle = VZ.glaze; x.fillRect(0, y0, w, 5); x.fillStyle = VZ.terra; x.fillRect(0, y0 + 5, w, bot - 17); x.fillStyle = VZ.glaze; x.fillRect(0, h - 12, w, 12);
    x.strokeStyle = VZ.glaze; x.lineWidth = 6; x.lineCap = 'square'; const s = 46, my = y0 + 11;
    x.beginPath(); for (let xx = -20; xx < w + s; xx += s) { const a = xx, b = my, k = s - 10;
      x.moveTo(a, b + k * 0.9); x.lineTo(a, b); x.lineTo(a + k, b); x.lineTo(a + k, b + k * 0.72); x.lineTo(a + k * 0.32, b + k * 0.72); x.lineTo(a + k * 0.32, b + k * 0.34); x.lineTo(a + k * 0.62, b + k * 0.34);
      x.moveTo(a, b + k * 0.9); x.lineTo(a + s, b + k * 0.9); } x.stroke();
  });
  const sheen = frameCanvas('vasesheen', (x, w, h) => { const g = x.createLinearGradient(1180, 0, 1460, 0); g.addColorStop(0, 'rgba(255,240,220,0)'); g.addColorStop(0.5, 'rgba(255,240,220,.13)'); g.addColorStop(1, 'rgba(255,240,220,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const g2 = x.createLinearGradient(330, 0, 400, 0); g2.addColorStop(0, 'rgba(255,240,220,0)'); g2.addColorStop(0.5, 'rgba(255,240,220,.06)'); g2.addColorStop(1, 'rgba(255,240,220,0)'); x.fillStyle = g2; x.fillRect(0, 0, w, h); });
  finish = function (t) { raw(() => { X.setTransform(1, 0, 0, 1, 0, 0); X.drawImage(pot, 0, 0); X.save(); X.globalCompositeOperation = 'screen'; X.drawImage(sheen, 0, 0); X.restore(); X.drawImage(bands, 0, 0); }); };
};
