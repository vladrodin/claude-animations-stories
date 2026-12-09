// Background life for the Chambers mansion on Cramer Mountain (25 Nov rollout).
// Drawn by lf_mansion() itself, so every angle that calls the set gets the same life at the same world spots:
// trailer_to_mansion (mansion_wide, the wipe, gate_cu, tag_cu), luxury_spree (drive_mid, car_cu, cut1, tape_mansion, drive_wide),
// mexico_calls:split_calls (right panel), nc_raids (mansion_wide, steps_cu, cut1, sprinkler_cu), closing_van:mansion_flash.
//  - the unnamed neighbour's yard is beyond ONE hedge on the right (his only home spot). He rakes on a normal day (quiet: no
//    mower sound in the library); in luxury_spree he stops and stares at the new toys; in the raid he just stands and watches.
//  - a dog trots along the back hedge on the left, sniffs, trots back out of frame; in the raid it sits and watches.
//  - a white mail van drives the road on the hill behind the house (normal days only; hidden behind the house mid-pass).
// Off: night shots (cold_math, mexico_calls:chambers_cold) and seizure_sweep (the house is seized and empty).
// Sound: lf_sfx('car_pass') as the mail van comes into view on the left.

const LF_MANSION_LIFE = {
  hedge: { x0: 1020, step: 68, n: 5, y: 535, r: 54, col: '#2d6b38', night: '#173020' },   // the neighbour's property hedge (right)
  nb: { x: 1095, y: 562, s: 0.82, face: -1, period: 1.8, pause: 12 },                      // neighbour behind it (feet hidden)
  dog: { y: 494, s: 0.95, x0: -70, x1: 226, sit: 150, period: 24, phase: 7 },                // along the back-left hedge
  hill: { base: 362 },                                                                        // distant hill behind the house
  van: { s: 0.17, x0: -110, x1: 1440, speed: 150, period: 30.5, phase: 22 },                  // mail van on the hill road
  off: ['seizure_sweep'],
};
function lf_mansionRoadY(x) { return 404 + 4 * Math.sin(x / 300); }

// --- back layer: hill, road and mail van (called before the lawn, so the house and hedges hide the van mid-pass)
function lf_mansionBack(t, o = {}) {
  const L = LF_MANSION_LIFE;
  const pts = [];
  for (let x = -220; x <= W + 220; x += 30) pts.push([x, L.hill.base + 14 * Math.sin(x / 190) + 8 * Math.sin(x / 77 + 1)]);
  pts.push([W + 220, 440], [-220, 440]);
  poly(pts); fs(o.night ? '#1a2a2e' : '#8fc993', 2.5);
  // the road along the hill
  X.save(); X.lineCap = 'round';
  X.beginPath(); for (let x = -220; x <= W + 220; x += 20) { const y = lf_mansionRoadY(x); x === -220 ? X.moveTo(x, y) : X.lineTo(x, y); }
  X.strokeStyle = INK; X.lineWidth = 10; X.stroke();
  X.strokeStyle = o.night ? '#3a3a40' : '#d9cda8'; X.lineWidth = 6.5; X.stroke();
  X.restore();
  if (o.night || o.police || !lf_lifeOn(L.off)) return;
  // mail van, left to right, normal days only
  const V = L.van, u = lf_loop(t, V.period, V.phase), x = V.x0 + u * V.period * V.speed;
  if (x > V.x1) return;
  if (x > -60 && x < 0 && (window.CUR || {}).angle !== 'split_calls') lf_sfx('car_pass');   // as it comes into view on the left
  const y = lf_mansionRoadY(x) + 8 * V.s - 1;
  van(x, y, V.s, 1, { col: '#eef0f2', spin: -t * 8 });
  X.save(); X.translate(x, y); X.scale(V.s, V.s);
  rr(-148, -92, 216, 12, 0); fs('#2f5a9e', 0); rr(-148, -80, 216, 6, 0); fs('#b83a32', 0);   // postal stripes
  X.restore();
}

// --- the neighbour's dog: trots right along the back hedge, sniffs it, trots back out of frame (global time)
function lf_mansionDog(t, raid) {
  const D = LF_MANSION_LIFE.dog;
  let x, f = 1, mode = 'trot', sniff = 0;
  if (raid) { x = D.sit; mode = 'sit'; }
  else {
    const p = lf_loop(t, D.period, D.phase);
    if (p < 0.32) x = lerp(D.x0, D.x1, p / 0.32);
    else if (p < 0.46) { x = D.x1; mode = 'stand'; sniff = Math.max(0, Math.sin((p - 0.32) / 0.14 * Math.PI)); }
    else if (p < 0.47) { x = D.x1; mode = 'stand'; f = -1; }
    else if (p < 0.79) { x = lerp(D.x1, D.x0, (p - 0.47) / 0.32); f = -1; }
    else return;   // out of frame on the left
  }
  const s = D.s, y = D.y, body = '#c9a26a', dark = '#8a6a44';
  X.save(); X.fillStyle = 'rgba(0,0,0,.22)'; ell(x, y + 1, 20 * s, 3 * s); X.fill(); X.restore();
  X.save(); X.translate(x, y); X.scale(f * s, s);
  const ph = t * 13, wag = Math.sin(t * (mode === 'sit' ? 4 : 14)) * (mode === 'sit' ? 0.25 : 0.45);
  if (mode === 'sit') {
    // sitting, facing the house, ears up
    X.beginPath(); X.moveTo(-12, -14); X.quadraticCurveTo(-28, -10 + wag * 10, -30, -2); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.lineWidth = 3; X.strokeStyle = body; X.stroke();
    for (const lx of [6, 11]) line(lx, -14, lx, 0, 3.5, INK);
    X.save(); X.translate(-2, -14); X.rotate(-0.6); ell(0, 0, 16, 9); fs(body, 2); X.restore();
    ell(-10, -6, 9, 6); fs(body, 2);
    circ(12, -32, 8); fs(body, 2); ell(20, -30, 6, 4); fs(body, 2); circ(25, -31, 1.8); fs(INK, 0);
    poly([[6, -36], [5, -46], [12, -38]]); fs(dark, 1.5); circ(14, -34, 1.6); fs(INK, 0);
  } else {
    const leg = (lx, k) => { const sw = mode === 'trot' ? Math.sin(ph + k) * 5 : 0; line(lx, -12, lx + sw, 0, 3.5, INK); };
    leg(-13, 0); leg(-9, Math.PI); leg(10, Math.PI); leg(14, 0);
    const bob = mode === 'trot' ? Math.abs(Math.sin(ph)) * 1.2 : 0;
    X.save(); X.translate(0, -bob);
    X.beginPath(); X.moveTo(-18, -20); X.quadraticCurveTo(-28, -30, -30 + wag * 6, -36); X.lineWidth = 5; X.strokeStyle = INK; X.stroke(); X.lineWidth = 3; X.strokeStyle = body; X.stroke();
    ell(0, -19, 20, 8); fs(body, 2);
    const hd = sniff * 12;   // head dips to the hedge to sniff
    X.save(); X.translate(18, -26 + hd); X.rotate(sniff * 0.5);
    circ(0, 0, 7.5); fs(body, 2); ell(8, 2, 6, 3.8); fs(body, 2); circ(13, 1.5, 1.8); fs(INK, 0);
    poly([[-5, -4], [-7, -13], [0, -6]]); fs(dark, 1.5); circ(2, -2, 1.5); fs(INK, 0);
    X.restore(); X.restore();
  }
  X.restore();
}

// --- the neighbour at his one home spot, behind his hedge. mode: 'rake' | 'gawk' (luxury_spree) | 'watch' (raid)
function lf_mansionNeighbour(t, mode, o) {
  const N = LF_MANSION_LIFE.nb, c = window.CUR || {}, f = N.face;
  // rake stroke 0..1 (reach), with a short breather every N.pause seconds
  let k = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / N.period);
  const rest = lf_loop(t, N.pause, 3) > 0.78 ? 1 : 0;
  let still = mode === 'rake' ? rest : 1;
  if (mode === 'gawk' && c.angle === 'drive_mid') still = ease(clamp(((c.tc || 0) - 0.8) / 0.4));   // stops raking as the BMW rolls up
  k *= 1 - still;
  const upright = mode === 'watch' ? 1 : 0;
  const eyes = o.nbReact > 0 ? 'wide' : mode === 'watch' ? 'wide' : mode === 'gawk' && still > 0.5 ? (c.angle === 'drive_wide' ? 'dot' : 'wide') : 'dot';
  lf_neighbour({ x: N.x + f * 5 * k, y: N.y, s: N.s, face: f, pose: 'carry', eyes, mouth: o.nbReact > 0 ? 'o' : '', t,
    hold: (hx, hy) => {
      const a = upright ? 0.08 : lerp(0.32, 0.62, k), dx = Math.sin(a) * f, dy = Math.cos(a);
      const reach = -hy / dy;   // rake head rests on the ground (feet line), hidden by the hedge
      const tx = hx - dx * 95, ty = hy - dy * 95, bx = hx + dx * reach, by = hy + dy * reach;
      line(tx, ty, bx, by, 4.5, INK); line(tx, ty, bx, by, 2.5, '#a8865a');
      line(bx - 16, by, bx + 16, by, 4, '#5a5e66');
    } });
}

// --- front layer: dog, neighbour, his hedge (called after the house, before the sprinkler)
function lf_mansionLife(t, o = {}) {
  const L = LF_MANSION_LIFE, H = L.hedge;
  const people = !o.night && lf_lifeOn(L.off);
  const c = window.CUR || {};
  const mode = o.police ? 'watch' : c.shot === 'luxury_spree' ? 'gawk' : 'rake';
  if (people) { lf_mansionDog(t, !!o.police); lf_mansionNeighbour(t, mode, o); }
  for (let i = 0; i < H.n; i++) { circ(H.x0 + i * H.step, H.y, H.r); fs(o.night ? H.night : H.col, 3); }
}
