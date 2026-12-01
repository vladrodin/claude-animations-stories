// c3_blood (earth_dawn), script v2.1: "The Sky's blood did not go to waste. The Earth soaked up every drop that fell. As the seasons
// turned, new beings grew from it. From it rose the Furies, the spirits of revenge. It also made a race of Giants in gleaming armour,
// and the nymphs of the ash trees. The father who hated his children had made even more of them."
// Round 2 (27 Nov), rebuilt on the v2.1 block. Starts after c3_ambush's cut to black on the strike: a grey dawn, the sky pulled back
// high and far, his scarred face small at the top (far 1, scar 1, never afraid). Lore: the blood is only dark drops on grass.
// Views: after (Wide: the face of stars recedes up; the last dark drops fall slowly onto the wet hills and stain the grass, crows
// circle over the ridge, mist in the hollows; Gaia looks up at the drops, sad, then down at them on "did not go to waste") |
// drink (Insert on her hill: tall grass beside her cheek and her huge eye; drops hit the blades, the blades bow and rise again, the
// drops run down into the soil and sink; her eye closes on "soaked up" with a deep earth breath) | seasons (Wide time-lapse: clouds
// race, the land goes gold with blowing leaves, white with snow, green with flowers; on "new beings" the stains swell into mounds that
// beat like hearts and crack open on "grew"; Gaia, asleep through it, opens her eyes on "grew") | furies (Medium: three Furies burst up
// out of their mounds, fists at their chests, hair whipping, shriek with their heads thrown back on "Furies"; tag; the middle one
// points at the sky on "spirits of revenge", the others shake their fists; dark wisps rise; Gaia's huge eyes behind them go wide, then
// follow the finger up; on "It also made" they turn their glare to the right) | giants (LowAngle Wide, crane up: spear tips break
// the ground one after another, four armoured Giants rise with soil sliding off their shoulders; tag; they heft their spears on
// "gleaming" (armour rattles) and thump the butts down on "armour" (three hits), the bronze gleams; + beat nymphs: across to three
// slim ash nymphs growing up like saplings beside their young trees, leaves unfolding in hair and at the fingertips, arms unfolding
// like branches on "ash trees"; they turn to the first light, look at each other in wonder and the first takes the second's hand) |
// all (Wide, settling: all three groups on the hills in the first sun, looking up; Fury 2 turns her glare on the nearest Giant, who
// turns his helmet toward her and shifts half a step away; on "hated" the far face frowns and clouds gather round it; the thunder
// rolls in them, the nymphs flinch, the Furies shake their fists up, the Giants brace, crows and small birds scatter; one slow blink
// on "made even more"; the sun breaks fully on "more of them").
// Layout (as the pilot c4_first): 1 word times read once, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c3b_t = null;
function c3b_T() {
  if (c3b_t) return c3b_t;
  const sh = TL.shots.find(s => s.id === 'c3_blood'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, sky: w("Sky's blood"), not: w('did not'), waste: w('waste'),
    earth: w('The Earth soaked'), soaked: w('soaked up'), up: w('up every'), every: w('every drop'), drop: w('drop that'), fell: w('fell'),
    seasons: w('seasons turned'), turned: w('turned'), newb: w('new beings'), grew: w('grew from'),
    rose: w('rose the'), furies: w('Furies'), spirits: w('spirits of'), revenge: w('revenge'), also: w('It also'),
    giants: w('Giants'), gleaming: w('gleaming'), armour: w('armour'), nymphs: w('nymphs of'), ash: w('ash trees'), trees: w('trees'),
    father: w('The father'), hated: w('hated his'), children: w('children'), made2: w('made even'), more: w('more of') };
  for (const n of ['after', 'drink', 'seasons', 'furies', 'giants', 'all']) T['v_' + n] = view(n).t;
  T.b_nym = view('giants').beats.find(b => b.v === 'nymphs').t;
  // after: the face recedes; the drops land on the stains-to-be (the near ones on "did not go to waste")
  T.spotLand = { e0: T.sky - 0.05, e1: T.sky + 0.2, e2: T.sky + 0.4, e3: T.sky + 0.6, e4: T.sky + 0.72,
    f1: T.not + 0.05, g1: T.not + 0.19, n1: T.not + 0.32, f0: T.not + 0.43, g3: T.not + 0.54, n0: T.not + 0.65, g0: T.not + 0.75, f2: T.not + 0.85, g2: T.not + 0.95, n2: T.not + 1.05 };
  T.lookDown = T.not + 0.05;                                       // Gaia lowers her eyes to the drops landing
  // drink: four drops land on the grass by her cheek; her eye closes on "soaked up" with a deep breath
  T.ins = [T.soaked + 0.04, T.up + 0.06, T.drop + 0.03, T.fell + 0.04];
  T.close0 = T.soaked - 0.04; T.close1 = T.close0 + 0.32; T.breath = T.soaked - 0.1;
  // seasons: autumn, winter, spring race past; the stains swell into mounds, beat, crack open on "grew"
  T.L0 = T.v_seasons + 0.08; T.L1 = T.newb;
  T.au0 = T.seasons - 0.02; T.au1 = T.turned + 0.08; T.sn0 = T.turned; T.sn1 = T.turned + 0.48; T.sp0 = T.turned + 0.5;
  T.swell = T.newb + 0.04; T.beat = [T.grew + 0.02, T.grew + 0.6]; T.wake = T.grew;
  // furies: the burst on "rose", heads back and the shriek on "Furies", the point on "spirits", the glare right on "It also"
  T.fr = [T.rose + 0.0, T.rose + 0.12, T.rose + 0.05];
  T.shriek = T.rose - 0.15; T.yell0 = T.shriek + 0.68; T.yell1 = T.shriek + 2.15; T.hiss0 = T.shriek + 0.38;
  T.back = [T.furies + 0.0, T.furies + 0.06, T.furies + 0.03];
  T.point = T.spirits + 0.02; T.shake0 = T.spirits + 0.06; T.glareR = [T.also + 0.2, T.also + 0.1, T.also];
  T.tagF0 = T.furies + 0.06; T.tagF1 = T.v_giants - 0.27;
  // giants: rise in a ripple, heft on "gleaming", thump on "armour" (g0+g1, g2, g3: three hits), the bronze gleams
  T.gr = [0, 1, 2, 3].map(i => T.v_giants + 0.04 + i * 0.13);
  T.heft = T.gleaming + 0.03; T.thump = [T.armour, T.armour, T.armour + 0.08, T.armour + 0.16];
  T.glint = [0, 1, 2, 3].map(i => T.armour + 0.08 + i * 0.06);
  T.tagG0 = T.giants + 0.05; T.tagG1 = T.armour + 0.38;
  T.camN0 = T.armour + 0.4; T.camN1 = T.nymphs - 0.02;              // the camera crosses to the nymphs between "armour" and "nymphs"
  // nymphs: grow like saplings on "nymphs", unfold on "ash trees", turn to the light on "trees", look at each other, hands
  T.nr = [0, 1, 2].map(i => T.nymphs + 0.04 + i * 0.12);
  T.unf = [0, 1, 2].map(i => T.ash - 0.05 + i * 0.05); T.wonder = T.ash; T.turnL = T.trees - 0.05;
  T.each = T.trees + 0.2; T.hand0 = T.each + 0.08; T.hand1 = T.hand0 + 0.24;      // the clasp is made by ~273.37 and held to the cut
  T.tagN0 = T.nymphs + 0.2; T.tagN1 = T.v_all - 0.05;
  // all: settle; Fury 2 glares at the nearest Giant, he turns and steps away; frown on "hated"; thunder; blink on "made even"
  T.f2glare0 = T.v_all + 0.18; T.f2glare1 = T.hated + 0.05; T.g0turn0 = T.v_all + 0.3; T.g0step0 = T.v_all + 0.5; T.g0step1 = T.g0step0 + 0.26; T.g0turn1 = T.hated + 0.12;
  T.point2 = T.hated + 0.08; T.thunderS = T.father - 0.2; T.flash = T.children + 0.02; T.flash2 = T.flash + 0.34;
  T.blink = T.made2 + 0.06; T.sunUp = T.more;
  return (c3b_t = T);
}

// ---------- 2. the world ----------
const C3B_FURY = [{ x: 150, y: 992, s: 0.5 }, { x: 282, y: 960, s: 0.48 }, { x: 412, y: 994, s: 0.5 }];
const C3B_GIANT = [{ x: 720, y: 970, s: 0.8 }, { x: 880, y: 955, s: 0.78 }, { x: 1040, y: 970, s: 0.8 }, { x: 1200, y: 955, s: 0.78 }];   // great Giants: 1.6x the Furies, 1.8x the nymphs
const C3B_NYMPH = [{ x: 1455, y: 958, s: 0.44 }, { x: 1592, y: 948, s: 0.44 }, { x: 1742, y: 962, s: 0.44 }];
const C3B_SAP = [{ x: 1394, y: 955, s: 0.82 }, { x: 1668, y: 946, s: 0.78 }, { x: 1806, y: 960, s: 0.82 }];
const C3B_G0STEP = 26;                                             // the nearest Giant's half step away from the Furies (all)
const C3B_SKIN_G = '#c49a7a', C3B_SKIN_F = '#9a8a8a', C3B_SKIN_N = '#d8c8a0';
// the stains where the drops fell: the beings rise from the ones with an id (f furies, g giants, n nymphs; e = a stain nothing rises from)
const C3B_SPOTS = [
  ...C3B_FURY.map((p, i) => ({ x: p.x, y: p.y + 3, r: 15, id: 'f' + i })), ...C3B_GIANT.map((p, i) => ({ x: p.x, y: p.y + 3, r: 20, id: 'g' + i })),
  ...C3B_NYMPH.map((p, i) => ({ x: p.x, y: p.y + 3, r: 12, id: 'n' + i })),
  { x: 598, y: 1006, r: 10, id: 'e0' }, { x: 1290, y: 986, r: 10, id: 'e1' }, { x: 1884, y: 992, r: 9, id: 'e2' }, { x: 56, y: 1014, r: 10, id: 'e3' }, { x: 1080, y: 1018, r: 9, id: 'e4' }];
// grass tufts on Gaia's hill beside her cheek (layer 0.6; the insert): [x, y, height]; the insert's drops land on tufts 1, 3, 4, 0
const C3B_TUFT = [[748, 752, 34], [790, 776, 38], [832, 748, 30], [870, 782, 40], [910, 758, 36], [952, 790, 33], [772, 804, 30], [896, 812, 34], [996, 768, 31], [714, 790, 28], [1030, 800, 30]];
const C3B_INS = [1, 3, 4, 0];

// the place's own life runs fast through the seasons (a time-lapse): clouds, birds, grass, mist
function c3b_tp(t) { const T = c3b_T(); return t + 7 * clamp(t - T.L0, 0, T.L1 - T.L0); }
// the beings' state: how far each has risen (0 in the ground .. 1 standing)
function c3b_rise(t, id) {
  const T = c3b_T(), i = +id.slice(1);
  if (id[0] === 'f') return easeOut((t - T.fr[i]) / 0.42);
  if (id[0] === 'g') return easeOut((t - T.gr[i]) / 0.9);
  if (id[0] === 'n') return ease((t - T.nr[i]) / 0.75);
  return 0;
}
// the ground torn open as it rises; after, the pit settles to 0.62 and stays (the place flings clods while open is 0.05..0.6, so a
// closing pit would fling them again over the risen figure); c3b_torn fills the pit with turned soil
function c3b_openT0(id) { const T = c3b_T(), i = +id.slice(1); return id[0] === 'f' ? T.fr[i] - 0.03 : id[0] === 'g' ? T.gr[i] - 0.02 : id[0] === 'n' ? T.nr[i] - 0.02 : 1e9; }
const c3b_hold = id => id[0] === 'n' ? 0.9 : 1.3;
function c3b_open(t, id) { const t0 = c3b_openT0(id); return clamp((t - t0) / 0.18) * (1 - 0.38 * ease((t - t0 - c3b_hold(id)) / 0.6)); }
// light: a grey dawn that lifts; the first sun from the right (over the sea) from the nymphs on
function c3b_wash(t) { const T = c3b_T(); return t < T.v_furies ? 0.34 - 0.06 * ease((t - T.v_drink) / 2) : lerp(0.24, 0.05, ease((t - T.v_furies) / (T.v_all - T.v_furies + 0.6))); }
function c3b_sunA(t) { const T = c3b_T(); return 0.6 * ease((t - T.b_nym - 0.3) / 1.4) + 0.4 * ease((t - T.sunUp) / 0.7); }
function c3b_snow(t) { const T = c3b_T(); return ease((t - T.sn0) / 0.2) * (1 - ease((t - T.sn1) / 0.26)); }
function c3b_autumn(t) { const T = c3b_T(); return ease((t - T.au0) / 0.22) * (1 - ease((t - T.au1) / 0.2)); }
function c3b_spring(t) { const T = c3b_T(); return ease((t - T.sp0) / 0.35); }

// Gaia: sad; she takes in all that fell, sleeps through the seasons, then watches her new children
function c3b_gaia(t) {
  const T = c3b_T();
  if (t < T.v_drink) return t < T.lookDown ? { eyes: 'open', up: 0.9, look: 0.35, brow: 0.75, mouth: 'frown' } : { eyes: 'open', up: -0.9, look: 0.15, brow: 0.8, mouth: 'frown' };
  if (t < T.v_seasons) return { eyes: t < T.close0 ? 'open' : t < T.close0 + 0.16 ? 'half' : 'closed', up: -0.9, look: 0.45, brow: t < T.close0 ? 0.8 : 0.5, mouth: t < T.drop ? 'frown' : 'flat',
    lean: t > T.breath ? 0.06 * Math.sin(clamp((t - T.breath) / 1.4) * Math.PI) : 0 };
  if (t < T.wake) return { eyes: 'closed', brow: 0.3, mouth: 'flat' };
  if (t < T.v_furies) return { eyes: t < T.wake + 0.5 ? 'big' : 'open', up: -1, look: 0.1, brow: 0.9, mouth: 'flat' };
  if (t < T.v_giants) {
    if (t < T.fr[0] + 0.05) return { eyes: 'open', up: -1, look: -0.4, brow: 0.8, mouth: 'flat' };
    if (t < T.revenge) return { eyes: 'big', up: -0.6, look: -0.7, brow: 1, mouth: t < T.yell0 ? 'O' : 'frown' };
    if (t < T.also) return { eyes: 'open', up: 0.8, look: -0.5, brow: 1, mouth: 'frown' };
    return { eyes: 'open', up: -0.5, look: 0.8, brow: 0.9, mouth: 'frown' };
  }
  if (t < T.v_all) return { eyes: 'open', up: -0.6, look: 0.9, brow: 0.6, mouth: 'flat' };
  const sweep = ease((t - T.flash - 0.35) / 1.0);
  if (t < T.hated) return { eyes: 'open', up: -0.8, look: 0.25, brow: 0.85, mouth: 'frown' };   // watching the Fury's glare meet the Giant
  if (t < T.flash) return { eyes: 'open', up: 1, look: 0.55, brow: 1, mouth: 'frown' };
  if (t < T.flash + 0.3) return { eyes: 'half', up: 0, look: 0.5, brow: 1.1, mouth: 'frown' };
  return { eyes: 'open', up: -0.6, look: lerp(-0.6, 0.7, sweep), brow: 0.75, mouth: 'flat' };
}
// Ouranos: high, far, scarred; cold, then a frown on "hated", one slow blink on "made even more"; never afraid
function c3b_skyState(t) {
  const T = c3b_T(), u = ease((t - T.t0) / 1.8);
  let brow = -0.55, mouth = 'flat', eyes = 'half';
  if (t > T.hated) { brow = lerp(-0.55, -1.5, ease((t - T.hated) / 0.25)); mouth = 'frown'; }
  if (t > T.blink && t < T.blink + 0.34) eyes = 'closed';
  return { x: 1120, y: lerp(250, 125, u), s: lerp(1.0, 0.72, u), brow, mouth, eyes };   // recedes up and away to the top of the sky (beard tip ends at y 260, above the Giants' low wide)
}
function c3b_skyDraw(t) {
  const p = c3b_skyState(t); let tf = t; for (let k = 0; k < 4 && blinkAt(tf, 9); k++) tf -= 0.15;   // no random blinks: his one blink is acted
  OURANOS_FACE(tf, p.x, p.y, p.s, { far: 1, scar: 1, brow: p.brow, eyes: p.eyes, mouth: p.mouth, look: 0, lookDown: 1 });
  // a second, partial pass of his features only (same strokes and colours as cast.js), so the frown and the slow blink read while
  // the far face itself stays faint
  const sc = p.s * 0.55; X.save(); X.globalAlpha = 0.42; X.translate(p.x, p.y); X.scale(sc, sc); X.strokeStyle = 'rgba(230,236,255,.9)'; X.lineWidth = 7; X.lineCap = 'round';
  for (const k of [-1, 1]) { const ex = k * 75, ey = -40;
    X.beginPath(); X.moveTo(ex + k * 50, ey - 50); X.lineTo(ex - k * 40, ey - 50 - p.brow * 18); X.stroke();
    if (p.eyes === 'closed') { X.beginPath(); X.moveTo(ex - 36, ey); X.lineTo(ex + 36, ey); X.stroke(); }
    else { ell(ex, ey, 36, 9); X.fillStyle = 'rgba(240,244,255,.95)'; X.fill(); circ(ex, ey + 6, 9); X.fillStyle = '#141c3a'; X.fill(); } }
  X.beginPath(); const c = p.mouth === 'frown' ? -18 : 0; X.moveTo(-62, 88); X.quadraticCurveTo(0, 88 + c, 62, 88); X.stroke(); X.restore();
  return p;
}
// clouds gathering round the far face on "hated"; the thunder rolls in them (a flicker of light)
function c3b_flashA(t) { const T = c3b_T(); let a = 0; for (const [f0, k] of [[T.flash, 0.75], [T.flash2, 0.45]]) { const d = t - f0; if (d > 0 && d < 0.45) a = Math.max(a, k * (d < 0.05 ? d / 0.05 : Math.exp(-(d - 0.05) * 7))); } return a; }
function c3b_stormClouds(t) {
  const T = c3b_T(), g = ease((t - T.hated + 0.1) / 0.8); if (g <= 0) return; const p = c3b_skyState(t), fa = c3b_flashA(t), tt = twos(t);
  if (fa > 0) { const gl = X.createRadialGradient(p.x, p.y + 60, 20, p.x, p.y + 60, 420); gl.addColorStop(0, `rgba(235,240,255,${0.55 * fa})`); gl.addColorStop(1, 'rgba(235,240,255,0)'); X.fillStyle = gl; X.fillRect(p.x - 430, p.y - 360, 860, 860); }
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1, x = p.x + side * lerp(560, 140 + 42 * i, g) + Math.sin(tt * 0.6 + i) * 8, y = p.y + 100 + (i % 3) * 30, w = 110 - i * 7;
    const top = fa > 0 ? mixHex('#8a8ca4', '#f0f2ff', fa * 0.85) : '#8a8ca4', bot = fa > 0 ? mixHex('#4e5068', '#c8cce8', fa * 0.7) : '#4e5068';
    X.save(); X.globalAlpha = 0.8 * g;                                                  // a storm cloud: puffs with a dark flat underside, lit from inside by the thunder
    X.fillStyle = bot; ell(x, y + 6, w, 16); X.fill();
    X.fillStyle = top; for (const [ox, oy, r] of [[-0.55, -2, 0.3], [-0.15, -14, 0.38], [0.3, -8, 0.32], [0.62, 0, 0.22]]) { circ(x + ox * w, y + oy, r * w); X.fill(); }
    X.fillStyle = bot; ell(x + 0.04 * w, y + 8, 0.82 * w, 8); X.fill(); X.restore(); }
}
// the sun: a half disc on the sea horizon (layer 0.45) and its warm glow and rays
function c3b_sunBack(t) {
  const a = c3b_sunA(t); if (a <= 0) return; const tt = twos(t);
  layer(0.45, () => { const sx = 1770, hz = EARTH_SEA.hz, sy = lerp(hz + 40, hz - 6, a);
    const g = X.createRadialGradient(sx, hz, 20, sx, hz, 760); g.addColorStop(0, `rgba(255,214,140,${0.55 * a})`); g.addColorStop(0.4, `rgba(255,200,130,${0.2 * a})`); g.addColorStop(1, 'rgba(255,200,130,0)');
    X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g; X.fillRect(sx - 780, hz - 780, 1560, 1100);
    for (let k = 0; k < 6; k++) { const an = Math.PI + 0.22 + k * 0.17 + Math.sin(tt * 0.4 + k) * 0.015; X.fillStyle = `rgba(255,226,170,${0.06 * a})`;
      P([[sx, hz - 10], [sx + Math.cos(an - 0.035) * 1700, hz - 10 + Math.sin(an - 0.035) * 1700], [sx + Math.cos(an + 0.035) * 1700, hz - 10 + Math.sin(an + 0.035) * 1700]]); X.fill(); }
    X.restore();
    X.save(); X.beginPath(); X.rect(sx - 200, hz - 300, 400, 300); X.clip(); circ(sx, sy, 46); X.fillStyle = '#ffe2a2'; X.fill(); circ(sx, sy, 34); X.fillStyle = '#fff1c8'; X.fill(); X.restore();
    X.strokeStyle = `rgba(255,236,190,${0.8 * a})`; X.lineWidth = 3; X.lineCap = 'round';                    // its path glittering on the sea
    for (let k = 0; k < 9; k++) { const y = hz + 8 + k * 9, w = 14 + k * 7, x = sx + Math.sin(tt * 2 + k * 1.3) * 6; if (Math.sin(tt * 4 + k) < -0.4) continue; X.beginPath(); X.moveTo(x - w, y); X.lineTo(x + w, y); X.stroke(); } });
}
function c3b_sunFront(t) {                                          // the first sun lights everyone from the right
  const a = c3b_sunA(t); if (a <= 0) return;
  X.save(); screen(); X.globalCompositeOperation = 'soft-light'; const g = X.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, 'rgba(255,200,120,0)'); g.addColorStop(1, `rgba(255,190,110,${0.55 * a})`); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20); X.restore();
}
// the grey dawn wash (lighter in the sky, so the far face still shows)
function c3b_washDraw(t, o) {
  const wa = o.wash ?? c3b_wash(t); if (wa <= 0) return;
  X.save(); screen(); const wg = X.createLinearGradient(0, 0, 0, 1080); wg.addColorStop(0, `rgba(150,152,164,${wa * 0.5})`); wg.addColorStop(0.5, `rgba(150,152,164,${wa})`); wg.addColorStop(1, `rgba(140,144,152,${wa})`);
  X.fillStyle = wg; X.fillRect(-10, -10, W + 20, H + 20); X.restore();
}
// the time-lapse sky: clouds racing over and days flickering past (soft, never a strobe)
function c3b_lapseSky(t) {
  const T = c3b_T(); if (t < T.L0 - 0.1 || t > T.L1 + 0.3) return; const k = ease((t - T.L0 + 0.1) / 0.2) * (1 - ease((t - T.L1) / 0.3)), d = t - T.L0;
  X.save(); X.globalAlpha = k;
  for (let i = 0; i < 7; i++) { const x = ((rnd(i * 3.7) * 2400 + d * (900 + 300 * rnd(i))) % 2800) - 400, y = 60 + rnd(i * 5.1) * 300;
    X.fillStyle = `rgba(236,232,236,${0.65 - i * 0.04})`; ell(x, y, 170, 28); X.fill(); ell(x + 70, y - 20, 90, 24); X.fill(); ell(x - 80, y - 8, 80, 18); X.fill(); }
  X.restore();
  X.save(); screen(); X.fillStyle = `rgba(24,26,52,${0.16 * k * (0.5 + 0.5 * Math.cos(d / 0.55 * Math.PI * 2))})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore();
}
// paths of the land (to tint for the seasons): the near ground (world) and the ridge with the shoulder hills (layer 0.6)
function c3b_groundPath(dy = 0) { X.beginPath(); X.moveTo(-600, 1600); for (let x = -600; x <= 2600; x += 20) X.lineTo(x, GROUND_Y(x) - 8 + dy); X.lineTo(2600, 1600); X.closePath(); }
function c3b_ridgePath(dy = 0) { X.beginPath(); X.moveTo(-800, 1400); for (let x = -800; x <= 2800; x += 16) X.lineTo(x, Math.min(RIDGE_Y(x), earthLandY(x)) - 2 + dy); X.lineTo(2800, 1400); X.closePath(); }
function c3b_seasonTint(t) {
  const au = c3b_autumn(t), sp = c3b_spring(t) * (1 - ease((t - c3b_T().v_furies) / 1)), tt = twos(t);
  for (const [a, col] of [[au * 0.75, '#c8962c'], [sp * 0.35, '#5aa83a']]) { if (a <= 0) continue;
    X.save(); X.globalCompositeOperation = 'color'; X.globalAlpha = a; X.fillStyle = col; layer(0.6, () => { c3b_ridgePath(); X.fill(); }); c3b_groundPath(); X.fill(); X.restore(); }
  if (au > 0.05) { const T = c3b_T(), d = t - T.au0;                                                           // golden leaves blowing across
    for (let i = 0; i < 26; i++) { const x = ((rnd(i * 2.3) * 2200 + d * (700 + 300 * rnd(i))) % 2300) - 200, y = 520 + rnd(i * 4.7) * 480 + Math.sin(d * 9 + i) * 30, a = d * 12 + i;
      X.save(); X.globalAlpha = au; X.translate(x, y); X.rotate(a); ell(0, 0, 9, 4); X.fillStyle = ['#d8a030', '#c86a28', '#e0b848'][i % 3]; X.fill(); X.restore(); } }
}
function c3b_snowCover(t) {
  const s = c3b_snow(t); if (s <= 0) return; const tt = twos(t);
  X.save(); X.globalAlpha = s; layer(0.6, () => {                                                                  // thinner over Gaia's face, so her sleeping face shows through the snow
    const G = GAIA_HILL; c3b_ridgePath(2); X.strokeStyle = 'rgba(150,160,180,.7)'; X.lineWidth = 3; X.stroke();
    X.save(); X.translate(G.x, G.y - 12); X.scale(1, 0.5);                                                    // the path is set: this only squashes the gradient into an ellipse over her face
    const g = X.createRadialGradient(0, 0, 70, 0, 0, 250); g.addColorStop(0, 'rgba(238,240,246,.28)'); g.addColorStop(0.5, 'rgba(238,240,246,.36)'); g.addColorStop(1, 'rgba(238,240,246,.78)');
    X.fillStyle = g; X.fill(); X.restore(); });
  X.fillStyle = 'rgba(238,240,246,.78)'; c3b_groundPath(4); X.fill(); X.restore();
  layer(0.6, () => { X.save(); X.globalAlpha = s; X.lineWidth = 3; X.strokeStyle = 'rgba(160,170,190,.55)';                  // snow drifts: soft curves on the slopes
    for (let i = 0; i < 9; i++) { const x = 100 + i * 230, y = Math.min(RIDGE_Y(x), earthLandY(x)) + 40 + (i % 3) * 30; if (Math.abs(x - GAIA_HILL.x) < 220) continue; X.beginPath(); X.moveTo(x - 70, y + 6); X.quadraticCurveTo(x, y - 10, x + 70, y + 6); X.stroke(); }
    X.restore(); });
  X.save(); screen(); const sg = X.createLinearGradient(0, 380, 0, 760); sg.addColorStop(0, 'rgba(238,240,246,0)'); sg.addColorStop(1, `rgba(238,240,246,${0.5 * s})`); X.fillStyle = sg; X.fillRect(-10, 380, W + 20, 380); X.restore();
  X.save(); screen(); X.fillStyle = `rgba(250,252,255,${0.9 * s})`;                                              // flakes, fast (time-lapse)
  for (let k = 0; k < 110; k++) { const x = (rnd(k * 2.1) * 2000 + Math.sin(tt * 2 + k) * 30) % 1920, y = (rnd(k * 5.3) * 1080 + tt * 900 * (0.6 + rnd(k))) % 1080; circ(x, y, 2 + 2.4 * rnd(k * 7)); X.fill(); }
  X.restore();
}
function c3b_flowers(t) {                                            // spring: small flowers pop open on the near ground and stay
  const T = c3b_T(); if (t < T.sp0) return;
  for (let i = 0; i < 46; i++) { const x = -80 + rnd(i * 6.1) * 2100, y = GROUND_Y(x) + 20 + rnd(i * 3.3) * 130, d = t - T.sp0 - rnd(i * 1.9) * 0.4, p = Math.min(pop(d), 1.15); if (p <= 0) continue;
    if (C3B_SPOTS.some(sp => Math.abs(sp.x - x) < 46 && Math.abs(sp.y - y) < 30)) continue;
    const r = (4 + 2 * rnd(i)) * p, col = ['#f4f0e0', '#f0d860', '#e8a8c0'][i % 3];
    line(x, y, x, y - 10 * p, 2, '#3e6a26'); for (let k = 0; k < 5; k++) { const a = k * 1.2566; circ(x + Math.cos(a) * r * 0.8, y - 10 * p + Math.sin(a) * r * 0.8, r * 0.55); X.fillStyle = col; X.fill(); }
    circ(x, y - 10 * p, r * 0.4); X.fillStyle = '#d8a020'; X.fill(); }
}
// a falling drop: a dark teardrop (tip up) with a short streak above it
function c3b_dropShape(x, y, r, streak = 0) {
  if (streak > 0) { const g = X.createLinearGradient(x, y - streak, x, y); g.addColorStop(0, 'rgba(58,10,16,0)'); g.addColorStop(1, 'rgba(58,10,16,.45)'); X.strokeStyle = g; X.lineWidth = r * 0.8; X.beginPath(); X.moveTo(x - streak * 0.08, y - streak); X.lineTo(x, y - r * 2); X.stroke(); }
  X.beginPath(); X.moveTo(x, y - r * 3.2); X.quadraticCurveTo(x + r * 1.1, y - r * 0.6, x + r, y); X.arc(x, y, r, 0, Math.PI); X.quadraticCurveTo(x - r * 1.1, y - r * 0.6, x, y - r * 3.2);
  X.fillStyle = '#3a0a10'; X.fill(); X.lineWidth = Math.max(1, r * 0.25); X.strokeStyle = '#1a0406'; X.stroke();
  circ(x - r * 0.35, y - r * 0.2, r * 0.25); X.fillStyle = 'rgba(255,200,200,.35)'; X.fill();
}
function c3b_splash(t, x, y, t0, s = 1) {                          // a small dark crown where a drop lands, and a ring on the wet grass
  const d = t - t0; if (d < 0 || d > 0.42) return; const u = d / 0.42;
  for (let k = 0; k < 6; k++) { const a = -Math.PI * (0.12 + 0.76 * k / 5), r = (6 + 18 * u) * s; circ(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8 + 30 * u * u * s, 2.4 * s * (1 - u) + 0.3); X.fillStyle = '#3a0a10'; X.fill(); }
  X.save(); X.globalAlpha = 1 - u; X.strokeStyle = '#2a0608'; X.lineWidth = 1.5 * s; X.beginPath(); X.ellipse(x, y, (4 + 16 * u) * s, (1.5 + 5 * u) * s, 0, 0, Math.PI * 2); X.stroke(); X.restore();
}
// the slow last rain of drops in the wides (after): the stains-to-be, then scattered drops over the hills and the ridge
function c3b_dropsWide(t) {
  const T = c3b_T(); if (t > T.v_drink + 0.4) return; const dur = 1.05;
  for (const sp of C3B_SPOTS) { const tl = T.spotLand[sp.id], d = t - (tl - dur); if (d < 0 || d > dur) continue; const u = d / dur; c3b_dropShape(lerp(sp.x - 70, sp.x, u), lerp(sp.y - 760, sp.y - 4, u), 6, 40); }
  for (let i = 0; i < 26; i++) { const tl = T.t0 + 0.1 + (i / 26) * 2.75 + rnd(i * 3.1) * 0.12, d = t - (tl - dur); let ridge = i % 3 === 0;
    let x = -60 + rnd(i * 7.7) * 2040; const y = ridge ? 0 : 905 + rnd(i * 2.9) * 150;
    if (ridge && Math.abs(x - GAIA_HILL.x) < 240) x += 520;                 // never onto Gaia's face (a drop by her eye reads as a bloody tear)
    const draw = (yy, r) => { if (d > 0 && d < dur) { const u = d / dur; c3b_dropShape(lerp(x - 60, x, u), lerp(yy - 720, yy - 3, u), r, 30); } c3b_splash(t, x, yy, tl, r / 7); };
    if (ridge) layer(0.6, () => draw(RIDGE_Y(x) + 18 + rnd(i) * 60, 3.6)); else draw(y, 4.6);
    if (!ridge && d > dur) { const sz = 5 * easeOut((d - dur) / 0.4); X.save(); X.globalAlpha = 0.55; X.fillStyle = '#3a0c10'; ell(x, y, sz * 1.5, sz * 0.5); X.fill(); X.restore(); } }
}
// the stains, and from "new beings" the mounds swelling over them, beating, cracking on "grew", bursting when their being rises
function c3b_spots(t) {
  const T = c3b_T(), tt = twos(t);
  for (const sp of C3B_SPOTS) { const tl = T.spotLand[sp.id], d = t - tl; if (d < 0) continue; const being = sp.id[0] !== 'e';
    if (being && c3b_open(t, sp.id) > 0) continue;
    if (being && c3b_rise(t, sp.id) >= 1) continue;
    const r = sp.r, sz = r * (0.35 + 0.65 * easeOut(d / 0.5)), sw = being ? ease((t - T.swell - (sp.x / 1920) * 0.25) / 0.45) : 0;
    const beat = being ? T.beat.reduce((a, b) => a + (t > b ? Math.exp(-(t - b) * 6) : 0), 0) : 0, pl = sw * (1 + 0.22 * beat);
    const trem = being && t > T.v_furies ? Math.sin(tt * 40 + sp.x) * 1.6 : 0, x = sp.x + trem, y = sp.y;
    if (sw > 0) {                                                       // a mound of dark earth, breathing, its cracks glowing
      X.fillStyle = '#4a3020'; X.beginPath(); X.ellipse(x, y, r * 2.4 * (0.6 + 0.4 * sw), r * 1.3 * pl + 1, 0, Math.PI, 0); X.fill(); X.lineWidth = 2; X.strokeStyle = '#2a180e'; X.stroke();
      const cr = ease((t - T.grew) / 0.3);
      if (cr > 0) { X.strokeStyle = '#1a0806'; X.lineWidth = 2.6; X.beginPath(); for (let c = 0; c < 3; c++) { const cx = x + (c - 1) * r * 0.85; X.moveTo(cx, y - r * 1.25 * pl * (0.7 + 0.25 * (c % 2))); X.lineTo(cx + 4, y - r * 0.6 * pl); X.lineTo(cx - 3, y - r * 0.1); } X.stroke();
        const g = X.createRadialGradient(x, y - r * 0.6, 1, x, y - r * 0.6, r * 2.6); g.addColorStop(0, `rgba(150,26,24,${cr * (0.3 + 0.5 * beat)})`); g.addColorStop(1, 'rgba(150,26,24,0)'); X.fillStyle = g; circ(x, y - r * 0.6, r * 2.6); X.fill(); }
    }
    X.save(); X.globalAlpha = (0.85 - 0.25 * ease((d - 0.4) / 1.2)) * (1 - sw * 0.6); X.fillStyle = '#3a0c10'; ell(x, y, sz * 1.5, sz * 0.5); X.fill();
    ell(x - sz * 1.5, y + 2, sz * 0.3, sz * 0.14); X.fill(); ell(x + sz * 1.7, y - 1, sz * 0.22, sz * 0.1); X.fill(); X.restore();
    c3b_splash(t, sp.x, sp.y, tl, r / 12);
  }
}
// torn earth left where each being came up: as its pit settles, the pit fills with turned soil and loose clods (drawn over the place's
// dark hole, under the being and the place's front lip of turf)
const C3B_RIFTW = { f: 58, g: 84, n: 34 };
function c3b_torn(t) {
  for (const sp of C3B_SPOTS) { if (sp.id[0] === 'e') continue; const t0 = c3b_openT0(sp.id), k = ease((t - t0 - c3b_hold(sp.id) + 0.1) / 0.5); if (k <= 0) continue;
    const op = c3b_open(t, sp.id), w = C3B_RIFTW[sp.id[0]] * Math.min(1, op * 1.6) + 2, h = 34 * op + 8, y = sp.y - 1;
    X.save(); X.globalAlpha = k; X.fillStyle = '#4a3422'; ell(sp.x, y, w, h); X.fill(); X.fillStyle = '#5e4430';
    for (let c = 0; c < 9; c++) { const a = Math.PI * 2 * rnd(c * 1.7 + sp.x), r = 0.75 * rnd(c * 2.9 + sp.x); circ(sp.x + Math.cos(a) * w * r, y + Math.sin(a) * h * r * 0.8, 4 + 3 * rnd(c + sp.x)); X.fill(); }
    X.restore(); }
}
// puddles on the wet near ground (the sky in them) and dew glinting
function c3b_wet(t) {
  const tt = twos(t), sa = c3b_sunA(t);
  for (const [x, y, w] of [[520, 1040, 70], [960, 1052, 56], [1330, 1030, 64], [240, 1060, 48], [1620, 1060, 52]]) {
    ell(x, y, w, w * 0.16); X.fillStyle = mixHex('#a8acb8', '#f2d8b0', sa); X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(40,50,30,.5)'; X.stroke();
    line(x - w * 0.5 + Math.sin(tt * 1.3 + x) * 8, y - 2, x + w * 0.1 + Math.sin(tt * 1.3 + x) * 8, y - 2, 2, 'rgba(255,255,255,.55)'); }
  for (let i = 0; i < 34; i++) { const x = rnd(i * 4.3) * 1920, y = 915 + rnd(i * 8.1) * 150, a = Math.max(0, Math.sin(tt * 2.2 + i * 1.9)); if (a < 0.3) continue;
    X.save(); X.globalAlpha = a * (0.5 + 0.5 * sa); X.strokeStyle = '#fffbe8'; X.lineWidth = 2; X.beginPath(); X.moveTo(x - 4, y); X.lineTo(x + 4, y); X.moveTo(x, y - 4); X.lineTo(x, y + 4); X.stroke(); X.restore(); }
}
// mist lying in the hollows: under the ridge and over the near ground, drifting; it thins as the sun comes
function c3b_mist(t) {
  const a0 = 0.42 * (1 - 0.6 * c3b_sunA(t));
  layer(0.6, () => { for (let i = 0; i < 6; i++) { const x = ((i * 430 + t * 12) % 2600) - 340, y = 786 + Math.sin(i * 1.9) * 12; X.save(); X.translate(x, y); X.scale(1, 0.11);
    const g = X.createRadialGradient(0, 0, 0, 0, 0, 300); g.addColorStop(0, `rgba(246,240,236,${a0})`); g.addColorStop(1, 'rgba(246,240,236,0)'); X.fillStyle = g; circ(0, 0, 300); X.fill(); X.restore(); } });
  for (let i = 0; i < 4; i++) { const x = ((i * 640 + t * 18) % 2800) - 440, y = 912 + i * 9; X.save(); X.translate(x, y); X.scale(1, 0.08);
    const g = X.createRadialGradient(0, 0, 0, 0, 0, 360); g.addColorStop(0, `rgba(246,240,236,${a0 * 0.8})`); g.addColorStop(1, 'rgba(246,240,236,0)'); X.fillStyle = g; circ(0, 0, 360); X.fill(); X.restore(); }
}
// crows circling over the ridge (layer 0.6); at the thunder they scatter up and away
// a crow seen gliding from below/side: long fingered wings spread wide (flap -1..1 lifts and drops them), wedge tail, beak
function c3b_crow(x, y, s, flap, dir) {
  X.save(); X.translate(x, y); X.scale(s * dir, s); X.fillStyle = '#16141a'; X.strokeStyle = '#16141a'; X.lineJoin = 'round';
  const wy = -14 * flap;
  for (const sd of [-1, 1]) { const tipY = wy * (sd < 0 ? 1 : 0.85), d = sd < 0 ? 1 : 0.8;               // near wing and far wing
    P([[-3, -1], [-10 * d, tipY * 0.6 - 4], [-6 * d, tipY - 12 * d], [2 * d, tipY - 13 * d], [5, -2]]); X.fill();
    for (let f = 0; f < 3; f++) { X.lineWidth = 1.6; X.beginPath(); X.moveTo(-4 * d + f * 2.5 * d, tipY - 11 * d); X.lineTo(-6 * d + f * 3 * d, tipY - 16 * d); X.stroke(); } }   // primaries spread like fingers
  ell(0, 0, 10, 3.6); X.fill(); circ(9, -1.5, 3.2); X.fill(); P([[11.5, -2.2], [16, -0.8], [11.5, 0.4]]); X.fill();
  P([[-8, -1], [-17, -4], [-17, 3], [-8, 1.5]]); X.fill(); X.restore();
}
function c3b_crows(t, tp) {
  const T = c3b_T(), sc = ease((t - T.flash + 0.05) / 0.5), tt = twos(tp);
  layer(0.6, () => { for (let k = 0; k < 5; k++) { const c = k < 3 ? [1330, 462] : [760, 430], ph = tt * 0.95 + k * 2.1, x0 = c[0] + Math.cos(ph) * 160, y0 = c[1] + Math.sin(ph) * 44;
    const dir = -Math.sin(ph) > 0 ? 1 : -1, x = x0 + sc * (300 + 160 * k) * (k % 2 ? 1 : -1) * 0.6, y = y0 - sc * (260 + 60 * k);
    if (y < -200) continue; c3b_crow(x, y, 1.15, Math.sin(tt * (sc > 0 ? 22 : 10) + k), sc > 0 ? (k % 2 ? 1 : -1) : dir); } });
}
// small birds fluttering up out of the grass by the saplings at the thunder (all)
function c3b_birdsUp(t) {
  const T = c3b_T(), d = t - T.flash + 0.08; if (d < 0) return; const tt = twos(t);
  for (let k = 0; k < 7; k++) { const x0 = 1300 + k * 70 + rnd(k) * 40, y0 = 960, dd = d - k * 0.05; if (dd < 0) continue;
    const x = x0 + dd * (160 + 40 * k) * (k % 2 ? 1 : 0.6), y = y0 - dd * (420 + 50 * rnd(k * 3)) + dd * dd * 60, f = Math.sin(tt * 26 + k) * 6;
    if (y < 200) continue; X.strokeStyle = '#3a3030'; X.lineWidth = 3; X.lineCap = 'round'; X.beginPath(); X.moveTo(x - 9, y - f); X.quadraticCurveTo(x - 4, y - 4, x, y); X.quadraticCurveTo(x + 4, y - 4, x + 9, y - f); X.stroke(); }
}

// ---------- the drink insert: tall grass on Gaia's hill beside her cheek; drops land, the blades bow and rise, the drops sink ----------
function c3b_tuftBend(t, k) { const T = c3b_T(); let b = 0; C3B_INS.forEach((tk, j) => { if (tk !== k) return; const d = t - T.ins[j]; if (d > 0 && d < 2) b += 0.85 * Math.exp(-3.2 * d) * Math.cos(8 * d); }); return b; }
function c3b_tufts(t) {
  const T = c3b_T(), tt = twos(t);
  layer(0.6, () => {
    C3B_TUFT.forEach(([x, y, h], k) => {                                   // no bare soil: only a soft shadow at the root, the tuft grows out of the turf
      X.save(); X.translate(x, y + 1); X.scale(1, 0.3); const sh = X.createRadialGradient(0, 0, 2, 0, 0, 24); sh.addColorStop(0, 'rgba(36,60,22,.34)'); sh.addColorStop(1, 'rgba(36,60,22,0)'); X.fillStyle = sh; circ(0, 0, 24); X.fill(); X.restore();
      const j = C3B_INS.indexOf(k); if (j >= 0) { const d = t - T.ins[j] - 0.3; if (d > 0) { const sp = ease(d / 0.22), sink = ease((d - 0.2) / 0.9);   // the drop soaks in: a soft, uneven stain that spreads and fades into the grass
        for (let q = 0; q < 5; q++) { const bx = x + (rnd(k * 7 + q) - 0.45) * 22, by = y + (rnd(k * 5 + q * 3) - 0.4) * 9, r = (7 + 9 * rnd(k + q * 2.3)) * sp * (1 + 0.35 * sink), al = (0.62 - 0.1 * q) * (1 - 0.65 * sink);
          X.save(); X.translate(bx, by); X.scale(1, 0.36); const g = X.createRadialGradient(0, 0, 0, 0, 0, r + 0.5); g.addColorStop(0, `rgba(52,10,14,${al})`); g.addColorStop(0.55, `rgba(52,10,14,${al * 0.55})`); g.addColorStop(1, 'rgba(52,10,14,0)'); X.fillStyle = g; circ(0, 0, r + 0.5); X.fill(); X.restore(); } } }
    });
    C3B_TUFT.forEach(([x, y, h], k) => {                                   // the blades: sway in the wind, bow under a drop, rise again
      const b = c3b_tuftBend(t, k);
      const gust = 0.16 * Math.max(0, Math.sin(tt * 1.3 - x / 110)) ** 3;                    // a gust running across the slope from left to right
      for (let i = 0; i < 9; i++) { const bx = x + (i - 4) * 3.6 + (rnd(k * 3 + i) - 0.5) * 3, hh = h * (i % 3 === 0 ? 0.42 + 0.2 * rnd(k + i) : 0.72 + 0.4 * rnd(k * 9 + i)), base = (i - 4) * 0.12 + Math.sin(tt * 1.7 + k + i * 0.4) * 0.07 + gust;   // short blades round the edge: the tuft grows out of the grass
        const a = base + b * (0.8 + 0.3 * rnd(i + k)), ex = bx + Math.sin(a) * hh, ey = y - Math.cos(a) * hh, mx = bx + Math.sin(a * 0.5) * hh * 0.55, my = y - Math.cos(a * 0.5) * hh * 0.55;
        X.strokeStyle = shade(i % 2 ? '#4e7a32' : '#5e8c3c', 0.62); X.lineWidth = 3.6; X.lineCap = 'round'; X.beginPath(); X.moveTo(bx, y); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
        X.strokeStyle = i % 2 ? '#4e7a32' : '#5e8c3c'; X.lineWidth = 2.4; X.beginPath(); X.moveTo(bx, y); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
        if ((i + k) % 3 === 0) { circ(ex - 0.5, ey + 2, 0.9); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); } }   // dew on the tips
    });
    C3B_INS.forEach((k, j) => {                                            // each drop: falls, hits the tips, runs down a blade to the soil
      const [x, y, h] = C3B_TUFT[k], d = t - T.ins[j], top = y - h * 0.8;
      if (d < 0 && d > -0.32) { const u = 1 + d / 0.32; c3b_dropShape(x - 14 * (1 - u), lerp(top - 170, top, u * u), 3.4, 22); }
      else if (d >= 0 && d < 0.3) { const u = d / 0.3, b = c3b_tuftBend(t, k); c3b_dropShape(x + Math.sin(b) * h * 0.5 * (1 - u) + 3, lerp(top + 3, y - 2, ease(u)), 3.0 * (1 - 0.15 * u), 0); }
      if (d >= 0) { const u = d / 0.3; if (u < 1) for (let q = 0; q < 4; q++) { const a = -Math.PI * (0.2 + 0.2 * q); circ(x + Math.cos(a) * 10 * u, top + Math.sin(a) * 8 * u + 14 * u * u, 1.2 * (1 - u) + 0.2); X.fillStyle = '#3a0a10'; X.fill(); } }
    });
    for (let i = 0; i < 4; i++) { const tl = T.v_drink + 0.35 + i * 0.6 + rnd(i) * 0.2, d = t - (tl - 0.4), x = 640 + i * 110 + rnd(i * 3) * 60, y = 708 + rnd(i * 5) * 30;   // smaller drops landing farther up her hill
      if (d > 0 && d < 0.4) c3b_dropShape(x, lerp(y - 160, y, d / 0.4), 2.2, 14); c3b_splash(t, x, y, tl, 0.28); }
    for (let i = 0; i < 3; i++) { const x = 340 + ((i * 270 + 200 + (t - T.v_drink) * 34) % 800), y = 712 + i * 34;        // mist wisps drifting past her cheek (wrap off frame)
      X.save(); X.translate(x, y); X.scale(1, 0.16); const g = X.createRadialGradient(0, 0, 0, 0, 0, 120); g.addColorStop(0, 'rgba(246,242,238,.42)'); g.addColorStop(1, 'rgba(246,242,238,0)'); X.fillStyle = g; circ(0, 0, 120); X.fill(); X.restore(); }
  });
}

// ---------- the beings ----------
// rising out of the ground: clip everything below gy + 5 while 0 < r < 1 (the place's front lip hides the cut)
function c3b_risen(r, gy, fn) { if (r <= 0) return null; X.save(); if (r < 1) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + gy + 5); X.clip(); } const g = fn(); X.restore(); return g; }
// god()'s head centre for a figure at (x, y, s) with tilt and facing (to draw things behind the head before the figure)
function c3b_headAt(x, y, s, tilt, flip, look = 0) { const f = flip ? -1 : 1, shY = y - 290 * s, hx = x + look * 6 * s, hy = shY - 72 * s, npx = x, npy = shY - 20 * s, tl = tilt * f;
  return [npx + (hx - npx) * Math.cos(tl) - (hy - npy) * Math.sin(tl), npy + (hx - npx) * Math.sin(tl) + (hy - npy) * Math.cos(tl)]; }
// a Fury's long black hair whipping out behind her head (wb 1 = blown back and up by the gust, 0 = hanging)
// Each lock is a tapered ribbon with a wave running down it (the wind from the sea, screen right, blows it out to the left and up).
function c3b_hair(t, hx, hy, R, s, wb, seed) {
  const tt = twos(t); X.fillStyle = '#1a1014'; X.strokeStyle = '#0c0608'; X.lineWidth = 1.5 * s;
  for (let k = 0; k < 6; k++) { const u = k / 5, a0 = -Math.PI / 2 - 0.2 + (u - 0.5) * 2.2, bx = hx + Math.cos(a0) * R * 0.72, by = hy + Math.sin(a0) * R * 0.72 + R * 0.15;
    const hang = Math.PI / 2 + (u - 0.5) * 0.9, blown = Math.PI + 0.25 + u * 0.75, a = lerp(hang, blown, wb), len = R * (1.1 + 0.85 * wb + 0.08 * Math.sin(tt * 3 + k));
    const n = 9, pts = [];
    for (let q = 0; q <= n; q++) { const v = q / n, wav = Math.sin(v * 5 - tt * (6 + 6 * wb) + k * 1.3 + seed) * R * 0.22 * v * (0.25 + wb);
      const cx = bx + Math.cos(a) * len * v - Math.sin(a) * wav, cy = by + Math.sin(a) * len * v + Math.cos(a) * wav + R * 0.35 * v * v * (1 - wb); pts.push([cx, cy]); }
    const side = [[], []];
    for (let q = 0; q <= n; q++) { const [x0, y0] = pts[Math.max(0, q - 1)], [x1, y1] = pts[Math.min(n, q + 1)], dl = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / dl, ny = (x1 - x0) / dl, hw = R * 0.2 * (1 - q / n) + 1.2 * s;
      side[0].push([pts[q][0] + nx * hw, pts[q][1] + ny * hw]); side[1].push([pts[q][0] - nx * hw, pts[q][1] - ny * hw]); }
    P([...side[0], ...side[1].reverse()]); X.fill(); X.stroke(); }
}
// dark wisps of red-black smoke curling up from where a Fury rose
function c3b_wisps(t, x, y, s, a) {
  if (a <= 0) return; const tt = twos(t);
  for (let k = 0; k < 3; k++) { const ph = (tt * 0.45 + k / 3) % 1; X.save(); X.globalAlpha = a * 0.42 * Math.sin(ph * Math.PI); X.strokeStyle = '#3a0c14'; X.lineWidth = (16 - 8 * ph) * s; X.lineCap = 'round'; X.beginPath();
    for (let q = 0; q <= 8; q++) { const u = q / 8, yy = y - 20 * s - (ph * 300 + u * 160) * s, xx = x + (k - 1) * 40 * s + Math.sin(u * 5 + tt * 2 + k) * 26 * s; q ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); X.restore(); }
}
// the arm god() draws for a hand at (tx, ty): its elbow (same two-bone arc), so an arm drawn over it lands exactly on it
function c3b_ik(sx, sy, tx, ty, L, side) { const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1); return [(sx + tx) / 2 + side * nx * h * 0.9, (sy + ty) / 2 + side * ny * h * 0.9 + 4, tx, ty]; }
// an outlined arm: upper arm S-E, forearm E-H (both outlines first, so the elbow has no seam)
function c3b_arm2(S, E, H, w1, w2, c1, c2, ink, s) { line(S[0], S[1], E[0], E[1], w1 + 7 * s, ink); line(E[0], E[1], H[0], H[1], w2 + 7 * s, ink); line(S[0], S[1], E[0], E[1], w1, c1); line(E[0], E[1], H[0], H[1], w2, c2); }
// a closed fist at (x, y): skin ball, a row of knuckles on top and a thumb across
function c3b_fist(x, y, s, skin) { const ink = shade(skin, 0.5); circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();
  for (let q = 0; q < 4; q++) { circ(x - 10.5 * s + q * 7 * s, y - 10 * s, 5.2 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 2.4 * s; X.strokeStyle = ink; X.stroke(); }
  line(x - 9 * s, y + 4 * s, x + 7 * s, y, 3.2 * s, ink); }

// a Fury at t: { rise, face, arms }. Each arm: u 0 = fist at the chest (forearm bent up from the elbow) .. 1 = raised to vr; amp = shaking
function c3b_furyState(t, i) {
  const T = c3b_T(), r = c3b_rise(t, 'f' + i), POINT = [0.3, -1.05], UP = [0.32, -0.98];
  const AL = { u: 0, vr: UP, amp: 0 }, AR = { u: 0, vr: UP, amp: 0 };
  let look = 0.3, eyes = r < 0.7 ? 'closed' : 'half', mouth = 'frown', finger = 0, flip = false;
  const back = ease((t - T.back[i]) / 0.2); let tilt = lerp(0.18, -0.36, back), lookUp = lerp(-0.4, 0.9, back);
  if (t > T.hiss0 && t < T.yell0) mouth = 'O'; else if (t >= T.yell0 && t < T.yell1) mouth = 'yell';
  if (t > T.shake0 && t < T.v_giants && i !== 1) AL.amp = AR.amp = 0.05;                 // the other two shake their fists
  if (i === 1 && t < T.v_all) { const pu = ease((t - T.point) / 0.3) * (1 - ease((t - T.glareR[1]) / 0.4)); AR.u = pu; AR.vr = POINT; finger = pu; }   // points at the sky on "spirits", lowers it as she turns to glare
  if (t > T.glareR[i] && t < T.v_all) { const g = ease((t - T.glareR[i]) / 0.22); tilt = lerp(tilt, -0.04, g); lookUp = lerp(lookUp, 0.1, g); look = lerp(look, 1, g); }
  if (t >= T.v_all) {                                                       // the last view: glaring up; Fury 2 glares at the nearest Giant; fists up at the thunder
    tilt = -0.26; lookUp = 0.8; look = 0.3; eyes = 'half'; mouth = 'frown'; AL.amp = AR.amp = 0.03;
    if (i === 2) { const g = ease((t - T.f2glare0) / 0.22) * (1 - ease((t - T.f2glare1) / 0.25)); tilt = lerp(-0.26, 0.0, g); lookUp = lerp(0.8, 0.05, g); look = lerp(0.3, 1, g); }
    if (i === 1) { const pu = ease((t - T.point2) / 0.3); AR.u = pu; AR.vr = POINT; AR.amp = 0; finger = pu; }
    else { const up = ease((t - T.flash - 0.04) / 0.25); AR.u = up; AR.vr = UP; AR.amp = 0.03 + 0.03 * up; }
  }
  return { r, AL, AR, tilt, lookUp, look, eyes, mouth, finger, flip, whip: r < 1 ? 0 : Math.max(Math.exp(-(t - T.fr[i] - 0.42) * 1.4), 1.1 * Math.exp(-Math.max(0, t - T.back[i]) * 1.2) * (t > T.back[i] ? 1 : 0)) };
}
// where each Fury arm goes: shoulder S, elbow E, hand H, and the vector god() needs for that hand
function c3b_furyArms(t, i, x, y, s, st) {
  const tt = twos(t), shY = y - 290 * s + Math.sin(tt * 2.4 + 90 + i) * 1.5 * s, L = 150 * s, out = [];   // god()'s shoulder line, breathing included (FURY seed 90 + i)
  for (const [side, A] of [[-1, st.AL], [1, st.AR]]) {
    const sx = x + side * 58 * s, sy = shY + 12 * s, jx = Math.sin(tt * 31 + i * 2 + side) * A.amp * L, jy = Math.cos(tt * 27 + i + side) * A.amp * L;
    const C = [x + side * 26 * s, shY + 64 * s], Rh = [sx + side * A.vr[0] * L, sy + A.vr[1] * L];   // C: the fist held at the chest
    const [ex, ey, hx, hy] = c3b_ik(sx, sy, lerp(C[0], Rh[0], A.u) + jx, lerp(C[1], Rh[1], A.u) + jy, L, side);
    out.push({ S: [sx, sy], E: [lerp(x + side * 74 * s, ex, A.u), lerp(shY + 114 * s, ey, A.u)], H: [hx, hy], vec: [side * (hx - sx) / L, (hy - sy) / L] });   // at the chest the elbow hangs down at her side
  }
  return out;
}
function c3b_fury(t, i) {
  const st = c3b_furyState(t, i), p = C3B_FURY[i], s = p.s, gy = p.y, sink = (1 - st.r) * 470 * s;
  return c3b_risen(st.r, gy, () => {
    const [hx, hy] = c3b_headAt(p.x, gy + sink, s, st.tilt, st.flip, st.look);
    c3b_hair(t, hx, hy, 58 * s, s, Math.min(1, st.whip + 0.12) * (st.r > 0.4 ? 1 : 0.3), i * 2.3);
    const arms = c3b_furyArms(t, i, p.x, gy + sink, s, st);
    const g = FURY(i, { t, x: p.x, y: gy + sink, s, flip: st.flip, L: arms[0].vec, R: arms[1].vec, eyes: st.eyes, mouth: st.mouth, tilt: st.tilt, lookUp: st.lookUp, look: st.look, blink: false });
    const SLV = '#5c2a37', INK = '#120508';                                   // her sleeves, a shade lighter than the robe and outlined, so the bent arms read on it
    arms.forEach((a, k) => {
      c3b_arm2(a.S, a.E, a.H, 28 * s, 24 * s, SLV, SLV, INK, s); line(a.S[0], a.S[1] + 4 * s, a.E[0], a.E[1], 6 * s, '#6e3644');   // a light edge along the upper arm
      if (k === 1 && st.finger > 0.3) { const [fx, fy] = a.H, Lf = 26 * s * st.finger, ink = shade(C3B_SKIN_F, 0.5);   // the pointing hand: index finger up
        line(fx, fy - 10 * s, fx + 3 * s, fy - 10 * s - Lf, 10 * s, ink); line(fx, fy - 10 * s, fx + 3 * s, fy - 10 * s - Lf, 6.5 * s, C3B_SKIN_F);
        circ(fx, fy, 15 * s); X.fillStyle = C3B_SKIN_F; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = ink; X.stroke(); }
      else c3b_fist(a.H[0], a.H[1], s, C3B_SKIN_F); });
    g.hands = arms.map(a => a.H);
    return g;
  });
}
// a long spear held upright: butt at (x, yb), tip at yt; a bronze head; glint 0..1
function c3b_spear(x, yb, yt, s, glint = 0) {
  line(x, yb, x, yt + 30 * s, 10 * s, '#3e2a16'); line(x, yb, x, yt + 30 * s, 7 * s, '#6a4a28'); line(x + 1.5 * s, yb, x + 1.5 * s, yt + 30 * s, 2.4 * s, '#8a6a40');
  P([[x, yt - 38 * s], [x + 13 * s, yt + 6 * s], [x, yt + 36 * s], [x - 13 * s, yt + 6 * s]]); X.fillStyle = c3b_bronze(x - 13 * s, x + 13 * s); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#4a2c10'; X.stroke();
  line(x + 4 * s, yt - 24 * s, x + 4 * s, yt + 22 * s, 2.4 * s, 'rgba(255,240,200,.8)');
  if (glint > 0) c3b_star(x, yt - 4 * s, 28 * s * glint, glint);
}
// a four-point star of light (the bronze catching the sun)
function c3b_star(x, y, r, a) { X.save(); X.globalAlpha = a; for (let q = 0; q < 4; q++) { const an = q * Math.PI / 4; line(x - Math.cos(an) * r, y - Math.sin(an) * r, x + Math.cos(an) * r, y + Math.sin(an) * r, (q % 2 ? 2 : 3.6) * r / 28, '#fffbe8'); } X.restore(); }
// bronze, lit from screen right (the dawn over the sea): dark - warm gold - bright
function c3b_bronze(x0, x1) { const g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#7a4a1a'); g.addColorStop(0.5, '#c98b34'); g.addColorStop(0.85, '#eab45a'); g.addColorStop(1, '#f6d184'); return g; }
const C3B_BINK = '#3e2408';
function c3b_cuirassPath(x, shY, s) { P([[x - 62 * s, shY - 8 * s], [x - 22 * s, shY - 12 * s], [x, shY - 2 * s], [x + 22 * s, shY - 12 * s], [x + 62 * s, shY - 8 * s], [x + 58 * s, shY + 70 * s], [x + 50 * s, shY + 124 * s], [x, shY + 132 * s], [x - 50 * s, shY + 124 * s], [x - 58 * s, shY + 70 * s]]); }
// a Giant at t
function c3b_giantState(t, i) {
  const T = c3b_T(), r = c3b_rise(t, 'g' + i), p = C3B_GIANT[i];
  const heft = ease((t - T.heft) / 0.14) * (1 - easeIn((t - T.thump[i] + 0.08) / 0.08)), bounce = t > T.thump[i] ? (kick(t - T.thump[i]) - 1) * 40 : 0;
  let flip = i >= 2, look = 0, tilt = -0.06, lookUp = 0, eyes = r < 0.85 ? 'closed' : 'open', brow = flip ? 0.35 : -0.35, x = p.x, walk = 0, mouth = 'flat';
  if (t > T.heft - 0.05 && t < T.v_all) { brow = flip ? -0.2 : 0.2; }                                       // brows lift as they heft the spears
  if (t > T.thump[i] + 0.08 && t < T.v_all) { const pr = ease((t - T.thump[i] - 0.08) / 0.25); tilt = lerp(-0.06, -0.16, pr); eyes = 'half'; mouth = 'smile'; lookUp = 0.15; }   // proud: chin up, eyes hooded, a small smile
  if (t >= T.v_all) {
    lookUp = 0.6; tilt = -0.14; if (t > T.flash) { eyes = t < T.flash + 0.5 ? 'half' : 'open'; brow = flip ? 0.9 : -0.9; }
    if (i === 0) { const tw = ease((t - T.g0turn0) / 0.2) * (1 - ease((t - T.g0turn1) / 0.2)), st = ease((t - T.g0step0) / (T.g0step1 - T.g0step0));
      x = p.x + C3B_G0STEP * st; walk = st > 0 && st < 1 ? 2.6 : 0; if (tw > 0.5) { flip = true; look = 0.6; lookUp = 0.05; tilt = 0; brow = 0.55; eyes = 'open'; } }
  }
  return { r, x, heft: heft * 18 * p.s, bounce, flip, look, tilt, lookUp, eyes, brow, walk, mouth };
}
// a Giant: GIANT() with a crimson tunic and no flat plate, then over it real bronze: greaves, leather pteruges, a muscled cuirass lit
// by the dawn, pauldrons, bronze bracers, a highlight on the helmet; the gleam runs across it all on "gleaming"
function c3b_giant(t, i) {
  const T = c3b_T(), st = c3b_giantState(t, i), p = C3B_GIANT[i], s = p.s, gy = p.y, sink = (1 - st.r) * 640 * s;
  const tt = twos(t), x = (t >= T.v_all ? st.x : p.x), sun = c3b_sunA(t);
  return c3b_risen(st.r, gy, () => {
    const y = gy + sink, L = 150 * s, shY = y - 290 * s + Math.sin(tt * 2.4 + 94 + i) * 1.5 * s, hipY = y - 150 * s;   // god()'s body lines (GIANT seed 94 + i)
    const ph = tt * st.walk * Math.PI, bob = st.walk ? Math.abs(Math.sin(ph)) * 9 * s : 0;
    const SR = [x + 58 * s, shY + 12 * s], SL = [x - 58 * s, shY + 12 * s];
    const [eRx, eRy, hRx, hRy] = c3b_ik(SR[0], SR[1], x + 88 * s, SR[1] + 138 * s - st.heft, L, 1), [eLx, eLy, hLx, hLy] = c3b_ik(SL[0], SL[1], x - 82 * s, SL[1] + 136 * s, L, -1);
    const g = GIANT(i, { t, x, y, s, flip: st.flip, L: [-(hLx - SL[0]) / L, (hLy - SL[1]) / L], R: [(hRx - SR[0]) / L, (hRy - SR[1]) / L], tunic: '#7a2e24', armour: '', helmet: '#c8913a',
      eyes: st.eyes, mouth: st.mouth, look: st.look, tilt: st.tilt, lookUp: st.lookUp, brow: st.brow, walk: st.walk, blink: true });
    X.save(); X.translate(0, -bob);
    for (const k of [-1, 1]) {                                               // bronze greaves on the shins (the legs as god() walks them)
      const sw = st.walk ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * 34 * s : 0, lift = st.walk ? Math.max(0, Math.cos(ph + (k > 0 ? 0 : Math.PI))) * 14 * s : 0;
      const lx = x + k * 24 * s, fx = x + k * 26 * s + sw, fy = y - lift, kx = (lx + fx) / 2, ky = (hipY + fy) / 2, a = [lerp(kx, fx, 0.1), lerp(ky, fy, 0.1)], b = [lerp(kx, fx, 0.8), lerp(ky, fy, 0.8)];
      line(a[0], a[1], b[0], b[1], 40 * s, C3B_BINK); X.lineCap = 'round'; X.lineWidth = 33 * s; X.strokeStyle = c3b_bronze(fx - 18 * s, fx + 18 * s); X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke();
      line(a[0] + 8 * s, a[1] + 4 * s, b[0] + 8 * s, b[1] - 4 * s, 4 * s, `rgba(255,236,190,${0.45 + 0.4 * sun})`); }
    for (let q = 0; q < 7; q++) { const px = x - 56 * s + q * 16 * s; rr(px, shY + 112 * s, 14 * s, 74 * s, 4 * s); X.fillStyle = '#6a3e1c'; X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = '#2e1a0a'; X.stroke();   // pteruges: leather strips over the tunic
      circ(px + 7 * s, shY + 176 * s, 3.6 * s); X.fillStyle = '#e0a84a'; X.fill(); }
    c3b_cuirassPath(x, shY, s); X.fillStyle = c3b_bronze(x - 62 * s, x + 62 * s); X.fill(); X.lineWidth = 4.5 * s; X.strokeStyle = C3B_BINK; X.stroke();   // the muscled bronze cuirass
    X.save(); c3b_cuirassPath(x, shY, s); X.clip();
    X.lineWidth = 3.2 * s; X.strokeStyle = 'rgba(70,38,8,.75)'; X.beginPath();                                   // chest and belly modelled in the bronze
    X.moveTo(x - 50 * s, shY + 34 * s); X.quadraticCurveTo(x - 26 * s, shY + 66 * s, x - 3 * s, shY + 48 * s); X.moveTo(x + 50 * s, shY + 34 * s); X.quadraticCurveTo(x + 26 * s, shY + 66 * s, x + 3 * s, shY + 48 * s);
    X.moveTo(x, shY + 6 * s); X.lineTo(x, shY + 120 * s); X.moveTo(x - 30 * s, shY + 92 * s); X.quadraticCurveTo(x, shY + 102 * s, x + 30 * s, shY + 92 * s); X.stroke();
    X.fillStyle = `rgba(255,242,205,${0.3 + 0.45 * sun})`; P([[x + 26 * s, shY - 14 * s], [x + 40 * s, shY - 14 * s], [x + 34 * s, shY + 134 * s], [x + 20 * s, shY + 134 * s]]); X.fill();   // the band of dawn light on the bronze
    const d = t - T.glint[i];                                                 // "gleaming": a flash runs across the bronze
    if (d > 0 && d < 0.55) { const bx = x - 100 * s + 260 * s * (d / 0.42); X.fillStyle = 'rgba(255,252,235,.9)'; P([[bx, shY - 14 * s], [bx + 28 * s, shY - 14 * s], [bx - 34 * s, shY + 136 * s], [bx - 62 * s, shY + 136 * s]]); X.fill(); }
    X.restore();
    line(x - 50 * s, shY + 124 * s, x + 50 * s, shY + 124 * s, 7 * s, '#8a5a22');                                                       // the cuirass's rolled lower rim
    c3b_arm2(SL, [eLx, eLy], [hLx, hLy], 30 * s, 25 * s, '#7a2e24', c3b_bronze(hLx - 16 * s, hLx + 16 * s), C3B_BINK, s);              // arms over the armour: crimson sleeve, bronze bracer
    c3b_arm2(SR, [eRx, eRy], [hRx, hRy], 30 * s, 25 * s, '#7a2e24', c3b_bronze(hRx - 16 * s, hRx + 16 * s), C3B_BINK, s);
    for (const S of [SL, SR]) { X.beginPath(); X.ellipse(S[0], S[1] - 2 * s, 33 * s, 27 * s, 0, Math.PI, Math.PI * 2); X.closePath(); X.fillStyle = c3b_bronze(S[0] - 33 * s, S[0] + 33 * s); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = C3B_BINK; X.stroke();   // pauldrons
      X.beginPath(); X.ellipse(S[0], S[1] - 2 * s, 33 * s, 14 * s, 0, Math.PI, Math.PI * 2); X.lineWidth = 2.5 * s; X.strokeStyle = 'rgba(62,36,8,.7)'; X.stroke(); }
    circ(hLx, hLy, 17 * s); X.fillStyle = C3B_SKIN_G; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(C3B_SKIN_G, 0.55); X.stroke();    // the empty hand, relaxed
    { const [hx, hy] = g.head, R = g.R; X.save(); circ(hx, hy, R * 1.05); X.clip();                          // the helmet: shading and a highlight band toward the sun
      const hg = X.createLinearGradient(hx - R, 0, hx + R, 0); hg.addColorStop(0, 'rgba(90,50,10,.45)'); hg.addColorStop(0.6, 'rgba(255,220,150,0)'); hg.addColorStop(1, 'rgba(255,236,190,.35)'); X.fillStyle = hg; X.fillRect(hx - R * 1.1, hy - R * 1.1, R * 2.2, R * 0.62);
      X.beginPath(); X.arc(hx, hy, R * 0.8, -1.35, -0.45); X.lineWidth = R * 0.14; X.lineCap = 'round'; X.strokeStyle = `rgba(255,244,210,${0.5 + 0.4 * sun})`; X.stroke(); X.restore();
      const gl = clamp(1 - Math.abs(d - 0.2) / 0.22); if (gl > 0) c3b_star(hx + R * 0.55, hy - R * 0.72, 30 * s * gl, gl); }
    X.restore();
    const yb = y + 4 - st.heft + st.bounce * 0.2 - bob, gl = clamp(1 - Math.abs(t - T.glint[i] - 0.12) / 0.2);
    c3b_spear(hRx, yb, yb - 600 * s, s, gl);
    c3b_fist(hRx, hRy - bob, s, C3B_SKIN_G);                                                                                             // the fist round the shaft
    const sl = ease((st.r - 0.55) / 0.45) * (1 - ease((t - T.gr[i] - 0.95) / 0.6));   // soil on his shoulders and helmet, sliding off as he stands
    if (sl > 0 && t < T.v_all) { const fall = ease((t - T.gr[i] - 0.95) / 0.6); X.fillStyle = '#5a4230';
      for (let c = 0; c < 7; c++) { const side = c % 2 ? 1 : -1, cx = x + side * (30 + 12 * (c % 3)) * s + side * fall * 30 * s, cy = shY - 6 * s - (c < 2 ? 70 * s : 0) + fall * fall * 160 * s; circ(cx, cy, (6 + 3 * rnd(c + i)) * s); X.fill(); } }
    if (t > T.thump[i] && t < T.thump[i] + 0.5) { const u = (t - T.thump[i]) / 0.5; X.save(); X.globalAlpha = 0.6 * (1 - u); X.fillStyle = '#b8a888';   // a puff of dust at the spear butt
      for (const k of [-1, 1]) { ell(hRx + k * (14 + 50 * u) * s, gy - 6 * s, (16 + 30 * u) * s, (8 + 6 * u) * s); X.fill(); } X.restore(); }
    g.hands = [[hLx, hLy - bob], [hRx, hRy - bob]];
    return g;
  });
}
// an ash frond: a stem with pairs of narrow leaflets
function c3b_frond(x, y, a, len, s = 1, col = '#6a9a3e') {
  if (len < 1) return; const ux = Math.cos(a), uy = Math.sin(a); line(x, y, x + ux * len, y + uy * len, 2 * s, '#4a5a2a');
  for (let k = 1; k <= 4; k++) { const px = x + ux * len * k / 4.4, py = y + uy * len * k / 4.4; for (const sd of [-1, 1]) { X.save(); X.translate(px, py); X.rotate(a + sd * 0.9); ell(len * 0.13, 0, len * 0.14, len * 0.045 + 0.5); X.fillStyle = col; X.fill(); X.restore(); } }
  X.save(); X.translate(x + ux * len, y + uy * len); X.rotate(a); ell(len * 0.08, 0, len * 0.12, len * 0.045 + 0.5); X.fillStyle = col; X.fill(); X.restore();
}
function c3b_sapling(t, i, grow) {                                  // a young ash tree beside each nymph
  if (grow <= 0) return; const tt = twos(t), sp = C3B_SAP[i], s = sp.s, x = sp.x, y = sp.y - 4, h = 250 * s * grow, sw = Math.sin(tt * 1.4 + i) * 4 * grow + (c3b_flashA(t) > 0 ? 6 * c3b_flashA(t) : 0);
  X.fillStyle = '#4a3020'; X.beginPath(); X.ellipse(x, y + 4, 24 * s, 8 * s, 0, Math.PI, 0); X.fill();                     // the heap of earth it pushed up
  line(x, y, x + sw, y - h, 8 * s * grow + 1, '#6a5a44');
  if (grow > 0.35) { const g = (grow - 0.35) / 0.65; line(x + sw * 0.5, y - h * 0.55, x + sw * 0.5 - 44 * s * g, y - h * 0.82, 4 * s, '#6a5a44'); line(x + sw * 0.7, y - h * 0.7, x + sw * 0.7 + 42 * s * g, y - h * 0.95, 4 * s, '#6a5a44');
    c3b_frond(x + sw * 0.5 - 44 * s * g, y - h * 0.82, -2.3, 66 * s * g, s); c3b_frond(x + sw * 0.7 + 42 * s * g, y - h * 0.95, -0.8, 66 * s * g, s); }
  c3b_frond(x + sw, y - h, -1.57 + sw * 0.02, 76 * s * grow, s); c3b_frond(x + sw, y - h * 0.9, -2.4, 60 * s * grow, s); c3b_frond(x + sw, y - h * 0.9, -0.7, 60 * s * grow, s);
}
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c3b_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const c3b_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// a nymph at t
function c3b_nymphState(t, i) {
  const T = c3b_T(), r = c3b_rise(t, 'n' + i), p = C3B_NYMPH[i], tt = twos(t);
  const BUD = [-0.38, -0.92], BRANCH = [0.95, -0.55], OPEN = [0.62, -0.3], REST = [0.3, 0.55];
  const un = ease((t - T.unf[i]) / 0.45), tl = ease((t - T.turnL - i * 0.05) / 0.3), ea = ease((t - T.each) / 0.3);
  let L = c3b_mix(c3b_mix(BUD, BRANCH, un), OPEN, tl), R = L;
  L = c3b_mix(L, REST, ea); R = c3b_mix(R, REST, ea);
  const mid = [(C3B_NYMPH[0].x + C3B_NYMPH[1].x) / 2, 0];
  const hk = ease((t - T.hand0) / (T.hand1 - T.hand0));
  if (i === 0 || i === 1) { const yy = (C3B_NYMPH[0].y + C3B_NYMPH[1].y) / 2 - 290 * p.s + 12 * p.s + 0.55 * 150 * p.s;
    const tgt = c3b_arm(p.x, p.y, p.s, i === 0 ? 1 : -1, mid[0], yy); if (i === 0) R = c3b_mix(R, tgt, hk); else L = c3b_mix(L, tgt, hk); }
  if (i === 2) { const sp = C3B_SAP[2]; R = c3b_mix(R, c3b_arm(p.x, p.y, p.s, 1, sp.x - 5, sp.y - 150 * sp.s), ea); }   // her hand on her young tree's trunk
  let flip = t > T.each ? i !== 0 : false, look = t < T.turnL ? 0 : t < T.each ? 0.8 : 0.9, lookUp = t < T.turnL ? 0 : t < T.each ? 0.35 : 0, tilt = t < T.turnL ? 0 : t < T.each ? -0.12 : 0.04;
  let eyes = r < 0.9 || t < T.wonder ? 'closed' : t < T.each + 0.4 ? 'big' : 'open', mouth = t > T.wonder && t < T.wonder + 0.5 ? 'O' : t > T.each && t < T.each + 0.55 ? (Math.floor(tt * 6) % 2 ? 'O' : 'smile') : 'flat';
  let dx = 0;
  if (t >= T.v_all) {                                                       // the last wide: looking up at the sky; a flinch at the thunder
    flip = i === 1; look = 0.4; lookUp = 0.8; tilt = -0.14; eyes = 'open'; mouth = 'flat';
    if (t > T.flash) { const fl = Math.exp(-(t - T.flash) * 3); eyes = t < T.flash + 0.6 ? 'big' : 'open'; mouth = t < T.flash + 0.6 ? 'O' : 'frown'; dx = Math.sin(tt * 40 + i) * 4 * fl + (i === 1 ? -8 : i === 2 ? -4 : 6) * ease((t - T.flash) / 0.25); tilt = lerp(-0.14, 0.08, ease((t - T.flash) / 0.2)); lookUp = lerp(0.8, 0.5, ease((t - T.flash) / 0.2)); }
  }
  return { r, L, R, flip, look, lookUp, tilt, eyes, mouth, dx };
}
function c3b_nymph(t, i) {
  const T = c3b_T(), st = c3b_nymphState(t, i), p = C3B_NYMPH[i], s = p.s, gy = p.y, sink = (1 - st.r) * 440 * s;
  return c3b_risen(st.r, gy, () => {
    const g = ASHNYMPH(i, { t, x: p.x + st.dx, y: gy + sink, s, flip: st.flip, L: st.L, R: st.R, eyes: st.eyes, mouth: st.mouth, look: st.look, lookUp: st.lookUp, tilt: st.tilt, blink: st.eyes === 'open' });
    const leaf = clamp((t - T.nr[i] - 0.35) / 0.55);                    // ash leaves in her hair and at her fingertips (like young branches)
    if (leaf > 0) { const [hx, hy] = g.head, L2 = 44 * s * leaf * 1.6; c3b_frond(hx - g.R * 0.5, hy - g.R * 0.75, -2.2, L2, s * 1.4); c3b_frond(hx + g.R * 0.3, hy - g.R * 0.85, -1.2, L2, s * 1.4); c3b_frond(hx, hy - g.R * 0.9, -1.65, 50 * s * leaf * 1.6, s * 1.4);
      const hl = 1 - ease((t - T.each) / 0.5) * 0.55; g.hands.forEach(([ax, ay], k) => c3b_frond(ax, ay, k ? -0.9 : -2.2, 40 * s * leaf * hl * 1.6, s * 1.3)); }
    return g;
  });
}
// the rifts the beings tear open (the place draws the hole and its torn front lip)
function c3b_rifts(t) {
  const out = [];
  C3B_FURY.forEach((p, i) => out.push({ x: p.x, y: p.y + 2, w: C3B_RIFTW.f, open: c3b_open(t, 'f' + i) }));
  C3B_GIANT.forEach((p, i) => out.push({ x: p.x, y: p.y + 2, w: C3B_RIFTW.g, open: c3b_open(t, 'g' + i) }));
  C3B_NYMPH.forEach((p, i) => out.push({ x: p.x, y: p.y + 2, w: C3B_RIFTW.n, open: c3b_open(t, 'n' + i) }));
  return out;
}
// the whole world at time t (every view draws this same world); o.tufts: the insert's grass; o.wash: override
function c3b_place(t, o = {}) {
  const T = c3b_T(), g = { f: [], g: [], n: [], sky: null }, tp = c3b_tp(t);
  PLACES.earth_dawn(tp, { sky: 'far', skyFace: false, gaia: c3b_gaia(t), rifts: c3b_rifts(t), stars: 0.35,
    back: () => {
      c3b_lapseSky(t);
      c3b_washDraw(t, o);
      g.sky = c3b_skyDraw(t); c3b_stormClouds(t);
      c3b_sunBack(t);
      c3b_crows(t, tp);
      c3b_seasonTint(t);
      c3b_mist(tp);
      c3b_wet(t); c3b_spots(t); c3b_torn(t); c3b_snowCover(t); c3b_flowers(t);
      if (o.tufts) c3b_tufts(t);
      C3B_FURY.forEach((p, i) => c3b_wisps(t, p.x, p.y, p.s, ease((c3b_rise(t, 'f' + i) - 0.3) / 0.7) * (t < T.v_all ? 1 : 0.5)));
      for (let i = 0; i < 3; i++) c3b_sapling(t, i, easeOut((t - T.nr[i] + 0.05) / 0.7));
    },
    cast: () => {
      for (const i of [1, 0, 2]) g.f[i] = c3b_fury(t, i);
      for (const i of [1, 3, 0, 2]) g.g[i] = c3b_giant(t, i);
      for (const i of [1, 0, 2]) g.n[i] = c3b_nymph(t, i);
      if (g.n[0] && g.n[1] && t > c3b_T().hand0 + 0.2) { const h = g.n[0].hands[1]; circ(h[0], h[1], 17 * C3B_NYMPH[0].s); X.fillStyle = C3B_SKIN_N; X.fill(); X.lineWidth = 4 * C3B_NYMPH[0].s; X.strokeStyle = shade(C3B_SKIN_N, 0.55); X.stroke(); }   // her hand over the other's: a clasp
    },
    front: () => { c3b_dropsWide(t); c3b_birdsUp(t); c3b_sunFront(t); } });
  return g;
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) and the low angle ----------
const c3b_f = (z, x, y) => [z, x / 1920, y / 1080];
// aim the camera so the point (x, y) of parallax layer p lands at screen (sx, sy) at zoom z
function c3b_aim(z, x, y, p, sx = 960, sy = 540) { const q = (1 - p) * 0.6; return c3b_f(z, (x - 960 * (1 - p) - (sx - 960) / z) / p, (y - 540 * q - (sy - 540) / z) / (1 - q)); }
const C3B_F = {
  after: [c3b_f(1.0, 960, 492), c3b_f(1.035, 962, 552)],              // wide: tilt down from the far face to the hills as the drops fall
  drink: [c3b_aim(3.7, 590, 676, 0.6, 390, 410), c3b_aim(3.86, 590, 676, 0.6, 384, 404)],   // insert: her eye at the left, the grass of her cheek's slope
  seasons: [c3b_f(1.0, 960, 560), c3b_f(1.4, 770, 776)],              // wide (time-lapse), then on "new beings" a push down onto the swelling mounds (the far face leaves by the top)
  furies: [c3b_f(2.25, 286, 834), c3b_f(2.38, 290, 828)],             // medium on the three Furies, Gaia's face behind them
  giantsLow: [c3b_f(1.2, 790, 714), c3b_f(1.24, 790, 714)],          // low-angle wide: the great Giants rise centre-right, the Furies whole at the left glaring at them, Gaia's eyes between
  nymphs: [c3b_f(2.5, 1670, 820), c3b_f(2.6, 1676, 814)],           // medium on the nymphs and their saplings (the frame's left edge clears the last Giant)
  all: [c3b_f(1.45, 690, 785), c3b_f(1.42, 700, 783), c3b_f(1.0, 960, 548), c3b_f(1.012, 960, 544)],   // Furies + Giants (the glare, the half step), then back to the wide and the sky on "hated", settling
};
function c3b_kick(t, times, A = 8) { let sx = 0, sy = 0; for (const h of times) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
// the low angle's perspective (as c1_kronos): the finished frame drawn back strip by strip, widened more toward the bottom
let C3B_OFF = null, C3B_KS = 0;
function c3b_keystone(k) {
  if (k <= 0.002) return; if (!C3B_OFF) { C3B_OFF = document.createElement('canvas'); C3B_OFF.width = W; C3B_OFF.height = H; }
  const o = C3B_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); for (let y = 0; y < H; y += 3) { const w = W * (1 + k * y / H); X.drawImage(C3B_OFF, 0, y, W, 3, (W - w) / 2, y, w, 3); } X.restore();
}
const c3b_ks = (x, y) => [960 + (x - 960) * (1 + C3B_KS * y / H), y];
// a name tag whose box sits in empty space (dx, dy from the head on screen) and whose line leaves the box's nearest edge and stops at the head
function c3b_tag(t, g, t0, t1, text, dx, dy, anchor) {                // anchor: the world point the box sits by (where a rising figure's head will stand), so the box never slides
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = c3b_ks(...w2s(g.head[0], g.head[1])), [ax, ay] = anchor ? c3b_ks(...w2s(anchor[0], anchor[1])) : [hx, hy], R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(ax + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(ay + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 4. views ----------
VIEW('c3_blood.after', (t, V) => {
  viewCam(t, V, { after: C3B_F.after });
  c3b_place(t);
});
VIEW('c3_blood.drink', (t, V) => {
  viewCam(t, V, { drink: C3B_F.drink });
  c3b_place(t, { tufts: true });
});
VIEW('c3_blood.seasons', (t, V) => {
  const T = c3b_T(), hh = handheld(t, 2.4 * ease((t - T.grew) / 0.3), 4);
  camPath(t, [[V.t, ...C3B_F.seasons[0]], [T.newb, ...C3B_F.seasons[0]], [V.t1, ...C3B_F.seasons[1]]], hh[0], hh[1]);
  c3b_place(t);
});
VIEW('c3_blood.furies', (t, V) => {
  const T = c3b_T(), [kx, ky] = c3b_kick(t, T.fr.map(f => f + 0.02), 10), hh = handheld(t, 1.4, 2);
  camPath(t, [[V.t, ...C3B_F.furies[0]], [V.t1, ...C3B_F.furies[1]]], kx + hh[0], ky + hh[1]);
  const g = c3b_place(t);
  c3b_tag(t, g.f[0], T.tagF0, T.tagF1, 'THE FURIES', -120, -250);
});
VIEW('c3_blood.giants', (t, V) => {                                 // + beat nymphs ("armour, and the nymphs"): across to the nymphs
  const T = c3b_T(), F = C3B_F, [kx, ky] = c3b_kick(t, [T.thump[0], T.thump[2], T.thump[3]], 7);
  camPath(t, [[V.t, ...F.giantsLow[0]], [T.gr[3] + 0.85, ...F.giantsLow[1]], [T.camN0, ...F.giantsLow[1]], [T.camN1, ...F.nymphs[0]], [V.t1, ...F.nymphs[1]]], kx, ky);
  C3B_KS = lerp(0.08, 0.04, ease((t - V.t) / (T.gr[3] + 0.85 - V.t))) * (1 - ease((t - T.camN0) / (T.camN1 - T.camN0)));   // the crane: the low angle flattens as they stand
  const g = c3b_place(t);
  c3b_keystone(C3B_KS);
  const G3 = C3B_GIANT[3], N0 = C3B_NYMPH[0];
  c3b_tag(t, g.g[3], T.tagG0, T.tagG1, 'THE GIANTS', 250, -330, [G3.x, G3.y - 362 * G3.s]);
  c3b_tag(t, g.n[0], T.tagN0, T.tagN1, 'ASH NYMPHS', 260, -250, [N0.x, N0.y - 362 * N0.s]);
  C3B_KS = 0;
});
VIEW('c3_blood.all', (t, V) => {
  const T = c3b_T(), F = C3B_F.all, hh = handheld(t, 0.8, 5);
  camPath(t, [[V.t, ...F[0]], [T.hated - 0.3, ...F[1]], [T.hated + 0.45, ...F[2]], [V.t1, ...F[3]]], hh[0], hh[1]);
  c3b_place(t);
});

SHOT('c3_blood', {
  plan(S) {
    const T = c3b_T();
    sfx(T.t0 + 0.12, 'crow-caw', 0.5); sfx(T.t0 + 1.55, 'crow-caw', 0.32);                            // the crows circling over the ridge
    for (const id of ['f1', 'g1', 'n1', 'f0', 'g3', 'n0', 'g0', 'f2', 'g2', 'n2']) sfx(T.spotLand[id] - 0.1, 'water-splash-small', 0.16);   // the near drops land on "did not go to waste"
    sfx(T.breath - 0.35, 'stone-whisper', 1.1); sfx(T.close0 - 0.05, 'vox-sigh', 0.45);              // Gaia's deep earth breath as her eye closes on "soaked up"
    T.ins.forEach(tl => sfx(tl - 0.03, 'splash-small', 0.3));                                          // each drop hits the grass by her cheek
    sfx(T.L0 - 0.12, 'whoosh-air', 0.5); sfx(T.au0, 'short-wind-swoosh', 0.3); sfx(T.sn0, 'short-wind-swoosh', 0.38); sfx(T.sn1, 'short-wind-swoosh', 0.22);   // the seasons rush past
    sfx(T.swell, 'stone-holds', 0.6); T.beat.forEach((b, k) => sfx(b, 'drum-impact-subtle', 0.5 - 0.1 * k));   // the mounds swell, beat, crack
    sfx(T.fr[0] - 0.04, 'rock-crack', 0.75); sfx(T.fr[0] + 0.06, 'debris-fall', 0.4);                  // the Furies burst out of the ground
    sfx(T.shriek, 'furies-shriek', 0.9);                                                               // their three-voice hiss-shriek (mouths: hiss, then heads back)
    sfx(T.back[0] - 0.02, 'whoosh-fast', 0.25);                                                        // heads thrown back, hair whipping
    sfx(T.tagF0, 'pop-explainer', 0.28); typeTicks('THE FURIES', T.tagF0 + 0.2, 34, 0.2);
    sfx(T.point, 'short-wind-swoosh', 0.2);                                                            // the finger points up at the sky
    T.gr.forEach((g, i) => 0 /*cut debris-fall*/);                             // the Giants rise, soil sliding off them
    sfx(T.tagG0, 'pop-explainer', 0.28); typeTicks('THE GIANTS', T.tagG0 + 0.2, 34, 0.2);
    sfx(T.heft - 0.08, 'shields-raise', 0.8);                                                          // armour rattles as they heft their spears on "gleaming"
    for (const k of [0, 2, 3]) sfx(T.thump[k], 'stamp-thud', 0.9 - 0.1 * k);                         // spear butts thump the ground on "armour" (three hits)
    // the bronze gleams
    sfx(T.nymphs - 0.95, 'leaves-rustle', 0.9); sfx(T.nymphs + 0.04, 'lore-plants-grow-a', 0.3);           // the nymphs grow up like saplings, leaves unfolding
    sfx(T.tagN0, 'pop-explainer', 0.26); typeTicks('ASH NYMPHS', T.tagN0 + 0.2, 34, 0.2);
    sfx(T.wonder - 0.04, 'gasp-female-astonished', 0.3);                                               // their eyes open in wonder ('O' mouths) on "ash"
    sfx(T.each - 0.03, 'girls-whisper', 1.2);                                                          // they look at each other in wonder (mouths whispering)
    sfx(T.g0step0 + 0.12, 'step-warrior', 0.55);                                                       // the nearest Giant shifts half a step from the Fury's glare
    sfx(T.thunderS, 'thunder-far', 1.0);                                                               // the far thunder rolls in the clouds round his face (flash on "children")
    sfx(T.flash - 0.12, 'crow-takeoff', 0.5); sfx(T.flash - 0.55, 'birds-flutter-up', 0.7);           // crows and small birds scatter at it
    sfx(T.flash - 0.06, 'gasp-female-surprised', 0.4);                                                  // the nymphs flinch and gasp ('O' mouths) at the flash
  },
  get amb() { const T = c3b_T(); return [{ name: 'wind-hills', gain: 0.3 }, { name: 'birds-morning', gain: 0.22, t0: T.v_all }]; },   // birds wake under the last wide (first sun)
});
