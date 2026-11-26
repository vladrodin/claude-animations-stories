// SKETCH ANIMATIC ENGINE: "The Oath to Ares" (25 Nov 2026). Loads after kit/kr.js, styles/chibi.js, styles/chibi2.js,
// look-test-2/cues.js, build/timeline.js (window.TL), build/timing.js (WORDS, MOUTH), places.js and cast.js.
// Every frame is a pure function of t: draw(t). The timeline comes from the script (@angle/@cut) placed on the voice's word
// times by build_timeline.py; a cut closer than 1.85 s to the one before plays as a BEAT inside the view (V.beat('name')).
//
// SCENE FILES register their views and their sound plan:
//   VIEW('kr_lead', (t, V) => { ... })        (a name used in two scenes, like gaia_close, registers as VIEW('end_count.gaia_close', ...))
//          V = { v, t, t1, d (= t - V.t), u (0..1 through the view), shot, beat(name) -> time,
//                                               w(phrase, n) -> time of a phrase inside this shot }
//   SHOT('a1_fifty', { plan(S) { sfx(S.w('fifty'), 'stamp-thud', 0.6); ... }, amb: [{ name: 'wind-blowing', gain: 0.15 }] })
// Inside a view: cam(z, fx, fy) (or camPath(t, keys) with keys [[time, z, fx, fy], ...]) BEFORE drawing the world; then the place
// (PLACES.*) and the cast (cast.js); then screen() and the cues (placeCue, tagCue, counterCue, bubbleCue, titleCue, nextCue).
// The engine itself draws: the push between places (0.24 s), the chapter banner (2.15 s over the dimmed first view), the grain
// and vignette, and a red "NOT DRAWN" card for any view without a function (render.py fails on those).
const PUSH = 0.24, CHAPTER_HOLD = 2.15;
let OFFX = 0;                                         // the push transition slides whole views sideways
const STONE = () => FAM.find(f => f.id === 'stone');  // owner picked Carved Stone cues (24 Nov)
const VIEWS = {}, SHOTS = {}, UNDRAWN = new Set();
function VIEW(name, fn) { VIEWS[name] = fn; }
function SHOT(id, o) { SHOTS[id] = o; }

// ---------- timeline ----------
const ALLV = [];
function buildTimeline() {
  ALLV.length = 0;
  TL.shots.forEach((s, si) => s.views.forEach((v, vi) => ALLV.push({ ...v, shot: s, si, vi,
    beat(name) { const b = v.beats.find(b => b.v === name); if (!b) { console.error(`no beat ${name} in ${v.v}`); return v.t; } return b.t; },
    w(phrase, n = 1) { return wordAt(phrase, n, s.t0); } })));
}
// time of the n-th occurrence of a phrase at or after tmin (cut lands 0.08 s before the word); errors if missing
function wordAt(phrase, n = 1, tmin = 0) {
  const q = phrase.toLowerCase().split(/\s+/).map(w => w.replace(/[^a-z0-9']/g, '')), ws = WORDS.map(w => w.w.toLowerCase().replace(/[^a-z0-9']/g, ''));
  let k = 0;
  for (let i = 0; i + q.length <= ws.length; i++) if (WORDS[i].t0 >= tmin - 0.01 && q.every((w, j) => ws[i + j] === w) && ++k === n) return WORDS[i].t0 - 0.08;
  console.error('missing phrase: ' + phrase); return tmin;
}
function viewAt(t) { let cur = ALLV[0]; for (const v of ALLV) { if (v.t <= t + 1e-6) cur = v; else break; } return cur; }

// ---------- camera ----------
// cam(): kr.js camera plus the push offset and an optional handheld drift (2D base: hand 1.5-4 on suspense beats)
function cam(z, fx, fy, sx = 0, sy = 0) { camera(z, fx, fy, sx + OFFX, sy); }
function camPath(t, keys, sx = 0, sy = 0) { const [z, fx, fy] = camKeys(t, keys); cam(z, fx, fy, sx, sy); return [z, fx, fy]; }
function handheld(t, a = 2.5, seed = 0) { return [a * (Math.sin(t * 1.7 + seed) + 0.6 * Math.sin(t * 2.9 + seed * 2)), a * 0.8 * Math.sin(t * 2.3 + seed * 3)]; }
// world point -> screen point after the camera (p = the layer's parallax depth)
function w2s(x, y, p = 1) { const lx = x + (CAM.cx - 960) * (1 - p), ly = y + (CAM.cy - 540) * (1 - p) * 0.6; return [960 + (lx - CAM.cx) * CAM.z + OFFX, 540 + (ly - CAM.cy) * CAM.z]; }
function screen() { X.setTransform(1, 0, 0, 1, OFFX, 0); }

// ---------- cues (Carved Stone, look-test-2/cues.js), popped in from their anchor and typed (2D base: 28 letters/s, 34 for tags) ----------
function cueIn(t, t0, tEnd, ax, ay, fn) {
  const d = t - t0; if (d <= 0) return; const s = Math.min(pop(d), 1.2) * (t > tEnd ? 1 - easeIn((t - tEnd) / 0.25) : 1); if (s <= 0) return;
  X.save(); X.translate(ax, ay); X.scale(s, s); X.translate(-ax, -ay); fn(); X.restore();
}
function placeCue(t, t0, tEnd, label, text) { screen(); TYPE = { t, t0: t0 + 0.32, cps: 28 }; cueIn(t, t0, tEnd, SAFE_X + 14, SAFE_Y + 12, () => cuePlace(STONE(), label, text)); TYPE = null; }
// name tag for a head at screen point (hx, hy) with on-screen head radius R: the line stops at the head's edge
function tagCue(t, t0, tEnd, hx, hy, R, text) { screen(); TYPE = { t, t0: t0 + 0.2, cps: 34 }; cueIn(t, t0, tEnd, hx - R * 0.74, hy - R * 0.72, () => cueTag(STONE(), hx, hy, R, text)); TYPE = null; }
// counter top-right; value may be a number rolled from `from` over [r0, r1] (eased), plus an optional small asterisk
function counterCue(t, t0, tEnd, label, value, o = {}) {
  screen(); let val = value;
  if (o.roll) { const [from, to, r0, r1] = o.roll, u = ease((t - r0) / (r1 - r0)), n = Math.round(lerp(from, to, u)); val = o.fmt ? o.fmt(n) : n.toLocaleString('en-US'); }
  const F = STONE(); X.save(); X.font = '30px Anton'; const w = Math.max(X.measureText(label).width + 60, 280); X.restore();
  const kk = o.kickAt != null ? kick(t - o.kickAt) : 1;
  cueIn(t, t0, tEnd, 1920 - SAFE_X - 24 - w / 2, SAFE_Y + 92, () => { X.save(); const cx = 1920 - SAFE_X - 24 - w / 2, cy = SAFE_Y + 92; X.translate(cx, cy); X.scale(kk, kk); X.translate(-cx, -cy);
    cueCounter(F, label, String(val));
    if (o.star && t > o.star) { const s = Math.min(pop(t - o.star), 1.2); X.save(); X.translate(1920 - SAFE_X - 24 - w / 2 + 52, SAFE_Y + 92); X.scale(s, s); X.font = '64px Anton'; X.fillStyle = F.accText; X.fillText('*', 0, 10); X.restore(); }
    X.restore(); });
}
// speech bubble whose tail stops at the speaker's mouth (screen mx, my)
function bubbleCue(t, t0, tEnd, mx, my, text) { screen(); TYPE = { t, t0: t0 + 0.17, cps: 28 }; cueIn(t, t0, tEnd, mx, my, () => cueBubble(STONE(), mx, my, text)); TYPE = null; }
// the title / next-story banner: a big stone tablet, centre or lower third
function titleCue(t, t0, tEnd, text, sub = null, cy = 540) {
  screen(); const F = STONE(), d = t - t0; if (d <= 0) return;
  cueIn(t, t0, tEnd, 960, cy, () => { X.save(); X.font = '120px Anton'; const tw = Math.max(X.measureText(text).width, 300) + 150, th = sub ? 230 : 190, x = 960 - tw / 2, y = cy - th / 2; X.restore();
    plate(F, x, y, tw, th, { seal: false }); rr(960 - 70, y + th - 46, 140, 7, 3); X.fillStyle = F.acc; X.fill();
    if (sub) txt(sub, 960, y + 58, F.font, 36, F.accText, 'center', true);
    TYPE = { t, t0: t0 + 0.2, cps: 22 }; txt(text, 960, y + (sub ? 168 : 136), F.font, 120, F.ink, 'center'); TYPE = null; });
}
function nextCue(t, t0, text) { titleCue(t, t0, 999, text, 'NEXT', 860); }
function emphCue(t, t0, tEnd, word) { screen(); cueIn(t, t0, tEnd, 1260, 900, () => cueEmph(STONE(), word)); }

// ---------- the frame ----------
function drawView(v, t) {
  X.setTransform(1, 0, 0, 1, OFFX, 0); X.fillStyle = '#0c0a08'; X.fillRect(-10, -10, W + 20, H + 20);
  const fn = VIEWS[v.shot.id + '.' + v.v] || VIEWS[v.v], V = { ...v, d: t - v.t, u: clamp((t - v.t) / Math.max(0.01, v.t1 - v.t)) };
  if (!fn) { UNDRAWN.add(v.v); cam(1, 0.5, 0.5); (PLACES[v.shot.place] || PLACES.blank)(t, {}); screen(); rr(560, 420, 800, 240, 20); X.fillStyle = '#7a1010'; X.fill();
    X.font = '56px Anton'; X.fillStyle = '#fff'; X.textAlign = 'center'; X.fillText('NOT DRAWN: ' + v.v, 960, 520); X.font = '30px Anton'; X.fillText(v.desc.slice(0, 60), 960, 590); X.textAlign = 'left'; return; }
  X.save(); fn(t, V); X.restore();
}
function finish(t) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.drawImage(cachedC('anim_vig', 1920, 1080, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, h * 0.45, w / 2, h / 2, h * 1.02); g.addColorStop(0, 'rgba(20,10,4,0)'); g.addColorStop(1, 'rgba(20,10,4,.32)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), 0, 0);
  X.save(); X.globalAlpha = 0.5; X.globalCompositeOperation = 'multiply'; X.fillStyle = X.createPattern(cachedC('anim_grain', 256, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); grainOn(x, w, h, 4200, 0.09); }), 'repeat'); X.fillRect(0, 0, 1920, 1080); X.restore();
}
function draw(t) {
  t = clamp(t, 0, END - 1 / 60); const v = viewAt(t); OFFX = 0;
  // push between places: the old view slides out left while the new one comes in from the right (2D base: 0.24 s)
  const s = v.shot, prev = s.vi === 0 ? null : null, pv = v.vi === 0 && v.si > 0 ? ALLV[ALLV.indexOf(v) - 1] : null;
  if (pv && pv.shot.place !== s.place && t < s.t0 + PUSH) {
    const u = ease((t - s.t0) / PUSH); OFFX = -W * u; drawView(pv, t); OFFX = W * (1 - u); drawView(v, t); OFFX = 0;
  } else drawView(v, t);
  // chapter banner over the dimmed first view of a chapter (CHANNEL.md: never a black title card)
  for (const sh of TL.shots) if (sh.card && t >= sh.t0 + PUSH * 0.5 && t < sh.t0 + CHAPTER_HOLD + 0.25) {
    const d = t - sh.t0 - PUSH * 0.5, out = t > sh.t0 + CHAPTER_HOLD ? 1 - easeIn((t - sh.t0 - CHAPTER_HOLD) / 0.25) : 1, [num, title] = sh.card.split(' · ');
    X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalAlpha = clamp(d / 0.2) * out; X.fillStyle = 'rgba(10,8,12,.5)'; X.fillRect(0, 0, 1920, 1080); X.restore();
    cueIn(t, sh.t0 + PUSH * 0.5, sh.t0 + CHAPTER_HOLD, 960, 540, () => { const F = STONE(); X.save(); X.font = '110px Anton'; const tw = Math.max(X.measureText(title).width, 300) + 160, th = 250, x = 960 - tw / 2, y = 540 - th / 2; X.restore();
      plate(F, x, y, tw, th, { noTab: true }); rr(960 - 60, y + 92, 120, 6, 3); X.fillStyle = F.acc; X.fill();
      txt(num, 960, y + 72, F.font, 40, F.accText, 'center', true); TYPE = { t, t0: sh.t0 + PUSH * 0.5 + 0.2, cps: 28 }; txt(title, 960, y + 212, F.font, 110, F.ink, 'center'); TYPE = null; });
  }
  finish(t);
}

// ---------- sound plan (2D base SOUND.md: a sound for what is seen, landing on its frame) ----------
const AMB = [];
function plan() {
  buildTimeline(); EV.length = 0; AMB.length = 0;
  TL.shots.forEach((s, si) => {
    // no sound on a change of place (owner, 26 Nov: the transition swish sounded weird); the new place's ambience carries the cut
    if (s.card) { sfx(s.t0 + PUSH * 0.5, 'stamp-thud', 0.55); typeTicks(s.card.split(' · ')[1], s.t0 + PUSH * 0.5 + 0.2, 28, 0.3); }
    const o = SHOTS[s.id]; if (!o) return;
    const S = { ...s, w: (phrase, n = 1) => wordAt(phrase, n, s.t0), beat: name => { for (const v of s.views) { const b = v.beats.find(b => b.v === name); if (b) return b.t; } const v = s.views.find(v => v.v === name); return v ? v.t : (console.error('no view/beat ' + name), s.t0); }, view: name => s.views.find(v => v.v === name) };
    if (o.plan) o.plan(S);
    for (const a of o.amb || []) AMB.push({ name: a.name, gain: a.gain, t0: a.t0 ?? s.t0, t1: a.t1 ?? s.t1 });
  });
  EV.sort((a, b) => a.t - b.t);
}
function mouthOf(sp, t) { const m = MOUTH[sp]; if (!m) return 0; const i = Math.floor(t * m.rate); return i >= 0 && i < m.a.length ? m.a[i] : 0; }
const END = TL.end;
