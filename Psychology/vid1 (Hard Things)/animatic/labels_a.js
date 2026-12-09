// labels_a.js: label batch A (Gate 1 round 1, 8 Dec 2026), rows registered with lblAdd (labels.js). Plan: labels/plan.txt.
// Film 0-125 s. The WALL row ("what does the math?", 122.5 s) is chalk on the window glass in scenes/p09.js, not here.

// batch-a helpers (named lblA_ so they never clash with the other batch files)
const lblA_scr = p => { const s = S3D.toScreen(p); return s[2] > 0.05 ? [s[0], s[1]] : null; };   // a world point on screen (this frame's camera)
const lblA_in = (p, m = 110) => [clamp(p[0], SAFE_X + m, 1920 - SAFE_X - m), clamp(p[1], SAFE_Y + m, 1080 - SAFE_Y - m)];
// TAG with several arrows (each a polyline ending on its thing), drawn one after another once the words are written
function lblA_tagN(t, L, text, col, at, arrows, size, o = {}) {
  const lay = lblLineLayout(text, size, o), pts = arrows.flat(), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const box = { x0: Math.min(at[0], ...xs) - 10, x1: Math.max(at[0] + lay.W, ...xs) + 10, y0: Math.min(at[1] - size * 0.82, ...ys) - 10, y1: Math.max(at[1] + size * 0.3, ...ys) + 10 };
  const ta = L.t0 + (o.dur || lblWriteDur(text));
  lblWiped(L, t, box, () => { lblLine(t, L.id, text, at[0], at[1], size, col, L.t0, ta - L.t0, {});
    arrows.forEach((ar, i) => { const t1 = ta + i * 0.18; chalkLine(ar, 4, col, { t, t0: t1, dur: 0.24 }); if (t > t1 + 0.22) lblArrowHead(ar[ar.length - 2], ar[ar.length - 1], 20, col, t1 + 0.22, t); }); });
  return box;
}

lblAdd('a', H => { const R = [], { sh, w, vEnd, life } = H;
  // 13.2 RING "1 min" round the plate (after the crash-in onto it), on "take a minute"; the cut takes it. Plan said p01 / "ring round the
  // dishes": the dishes and "minute" are in p02 c_sink; the wide shot of the sink crashes into the plate before "minute", so it rings the plate
  { const t0 = w('p02', 'take a minute') - 0.25;
    R.push({ id: 'ring 1 min', style: 'RING', t0, ...life('p02', t0, 3, t0 + 0.85), draw: (t, L) => lblRing(t, L, '1 min', AMBER, [995, 476], 590, 560, [1420, 330]) }); }
  // 15.0 TAG "sticky" on "counter's sticky", arrow to the sticky spots on the island top (tracks the island as the camera glides right);
  // rubbed out just before "sort" starts
  { const t0 = w('p02', "counter's") - 0.25, tf = w('p02', 'fridge needs');
    R.push({ id: 'tag sticky', style: 'TAG', t0, w0: tf - 0.5, w1: tf - 0.14, draw: (t, L) => { const p = lblA_scr([-6.25, 0.951, -1.2]); if (!p) return null;
      return lblTagX(t, L, 'sticky', CN.chalkW, [clamp(p[0] + 120, SAFE_X + 26, 1920 - SAFE_X - lblLineLayout('sticky', 54).W - 26), clamp(p[1] - 125, SAFE_Y + 72, 1080 - SAFE_Y - 40)], [[p[0] + 150, p[1] - 100], [p[0] + 95, p[1] - 52], [p[0] + 35, p[1] - 14]], 54); } }); }
  // 16.3 TAG "sort" on "fridge needs sorting", arrow to the jar shelf (tracks it as the camera arrives at the fridge); the cut takes it
  { const t0 = w('p02', 'fridge needs') - 0.25;
    R.push({ id: 'tag sort', style: 'TAG', t0, ...life('p02', t0), draw: (t, L) => { const p = lblA_scr([-3.8, 1.34, -1.95]); if (!p) return null;
      return lblTagX(t, L, 'sort', CN.chalkW, [clamp(p[0] + 300, SAFE_X + 26, 1920 - SAFE_X - lblLineLayout('sort', 54).W - 26), clamp(p[1] - 150, SAFE_Y + 72, 1080 - SAFE_Y - 40)], [[p[0] + 310, p[1] - 125], [p[0] + 210, p[1] - 70], [p[0] + 85, p[1] - 22]], 54); } }); }
  // 17.9 STAMP "1 hour later" top left, on "An hour later" (the view starts on the word: the engine starts it with the view)
  { const t0 = w('p02', 'An hour') - 0.25;
    R.push({ id: 'stamp hour', style: 'STAMP', t0, ...life('p02', t0), draw: (t, L) => lblStamp(t, L, '1 hour later') }); }
  // 26.7 TAG "gym bag" on "gym bag", arrow to the bag by the door; rubbed out before the swoop onto the textbook
  { const t0 = w('p03', 'gym bag') - 0.25, te = w('p03', 'The exam you');
    R.push({ id: 'tag gym bag', style: 'TAG', t0, w0: te - 0.45, w1: te - 0.1, draw: (t, L) => lblTagX(t, L, 'gym bag', CN.chalkW, [150, 580], [[300, 606], [362, 652], [396, 692]], 54) }); }
  // 28.8 TAG "exam" once the swoop has landed on the textbook ("The exam you need to study for"), arrow to the book; the cut takes it
  { const t0 = w('p03', 'The exam you') + 0.45;
    R.push({ id: 'tag exam', style: 'TAG', t0, ...life('p03', t0), draw: (t, L) => lblTagX(t, L, 'exam', CN.chalkW, [1460, 600], [[1500, 626], [1445, 715], [1345, 790]], 56) }); }
  // 30.8 TAG "dreaded" (red) on "dreading", arrow to the unopened envelope on the phone; the cut takes it
  { const t0 = w('p03', 'dreading') - 0.25;
    R.push({ id: 'tag dreaded', style: 'TAG', t0, ...life('p03', t0), draw: (t, L) => lblTagX(t, L, 'dreaded', RED, [1250, 385], [[1300, 410], [1225, 470], [1135, 522]], 56) }); }
  // 36.5 TAG "everything else ↑" on "everything else", top centre, two arrows to the things glowing at the edges (the fridge left,
  // the couch right; they track the glowing spots through the push)
  { const t0 = w('p03', 'everything else') - 0.25, txt = 'everything else ↑';
    R.push({ id: 'tag everything else', style: 'TAG', t0, ...life('p03', t0, 2.6), draw: (t, L) => { const W = lblLineLayout(txt, 56).W, x0 = 200, y = 260;   // main chat 8 Dec: top left, no arrows (they crossed his face)
      const f = lblA_scr([-3.55, 1.05, -1.95]), c = lblA_scr([5.8, 0.84, -0.72]), ar = [];
      if (f) { const e = lblA_in(f); ar.push([[x0 + 30, y + 30], [(x0 + 30 + e[0]) / 2 - 40, (y + 30 + e[1]) / 2 - 10], e]); }
      if (c) { const e = lblA_in(c); ar.push([[x0 + W - 30, y + 30], [(x0 + W - 30 + e[0]) / 2 + 40, (y + 30 + e[1]) / 2 - 10], e]); }
      return lblA_tagN(t, L, txt, AMBER, [x0, y], [], 56); } }); }
  // 43.8 TAG "the hard kind" (red) on "was the hard kind of work", arrow to the dark desk; the cut takes it
  { const t0 = w('p04', 'was the hard') - 0.25;
    R.push({ id: 'tag hard kind', style: 'TAG', t0, ...life('p04', t0, 3, t0 + 0.9), draw: (t, L) => lblTagX(t, L, 'the hard kind', RED, [150, 300], [[300, 330], [470, 545], [760, 640]], 56) }); }
  // 46.0 TAG "payoff: days… months" on "payoff days or months away", written along with the voice, a line out to the far lit point; the cut takes it
  { const t0 = w('p04', 'payoff') - 0.25, dur = w('p04', 'months away') + 0.25 - t0, txt = 'payoff: days… months';
    R.push({ id: 'tag payoff', style: 'TAG', t0, ...life('p04', t0, 3, t0 + dur + 0.3), draw: (t, L) => { const W = lblLineLayout(txt, 54).W, x = 230, y = 430;
      return lblTagX(t, L, txt, AMBER, [x, y], [[x + W + 25, y - 14], [1050, 520], [1205, 640]], 54, { dur }); } }); }
  // 54.0 RING "calculation" on "ran a calculation": the view is from behind his head (no face), pushing into the crown; the ring goes
  // round the crown curl, the word to its left, both kept just above the head (tracked to it through the push); the cut takes it
  { const t0 = w('p04', 'calculation') - 0.25;
    R.push({ id: 'ring calculation', style: 'RING', t0, ...life('p04', t0, 3, t0 + 0.85), draw: (t, L) => { const hd = lblHead(); if (!hd) return null;
      const cx = (hd.x0 + hd.x1) / 2 + 110, cy = hd.y0 - 95; return lblRing(t, L, 'calculation', AMBER, [cx, cy], 280, 160, [cx - 590, cy + 28]); } }); }
  // 60.9 SUM "how · why · tip" (upper third) written along with "how it works, why it fights you, and how to tip it"; it runs over the
  // cut into the next view (the desk insert, its upper third empty) and is rubbed out before p06
  { const t0 = w('p05', 'how it works') - 0.25, tEnd = w('p05', 'tip it') + 0.3, w0 = 0;   // main chat 8 Dec: over his face in the next view, so the cut takes it
    R.push({ id: 'sum how why tip', style: 'SUM', t0, ...life('p05', t0, 3.7, tEnd), draw: (t, L) => lblSum(t, L, 'how · why · tip', CN.chalkW, { tEnd, at: [560, SAFE_Y + 160] }) }); }
  // 70.3 TAG "focus" (amber) at the start of k_juggle, arrow to the shelf of slots. "focus" is said 0.26 s before k_shelf ends (a tag there
  // would last 0.5 s), so it is written as the shelf view opens, on the end of the word
  { const t0 = vEnd('p06', w('p06', 'focus')) + 0.03;
    R.push({ id: 'tag focus', style: 'TAG', t0, ...life('p06', t0, 2.4), draw: (t, L) => lblTagX(t, L, 'focus', AMBER, [150, 470], [[260, 494], [345, 545], [432, 608]], 58) }); }
  // 82.1 TAG "the best thing instead" (amber) on "the best thing it could be doing instead", arrow off to the side: down to the phone
  // lighting up at the left edge (his eyes drift that way). The plan's "→" is that arrow (a → inside the words would point at him)
  { const t0 = w('p06', 'best thing') - 0.25;
    R.push({ id: 'tag best thing', style: 'TAG', t0, ...life('p06', t0), draw: (t, L) => lblTagX(t, L, 'the best thing instead', AMBER, [170, 300], [[250, 332], [212, 560], [232, 790]], 54) }); }
  // 89.0 TAG "easier" on "take the easier one", arrow to the flat lane ahead of the rat; rubbed out before the whip to the doors
  { const t0 = w('p07', 'easier') - 0.25, tp = w('p07', 'People do');
    R.push({ id: 'tag easier', style: 'TAG', t0, w0: tp - 0.6, w1: tp - 0.24, draw: (t, L) => lblTagX(t, L, 'easier', CN.chalkW, [200, 430], [[300, 456], [380, 512], [440, 566]], 56) }); }
  // 93.8 TAG "same place" on "lead to the same place", between the two people on the board, over the rail between the two handles; the cut takes it
  { const t0 = w('p07', 'same place') - 0.45;
    R.push({ id: 'tag same place', style: 'TAG', t0, ...life('p07', t0), draw: (t, L) => { const W = lblLineLayout('same place', 50).W;
      return lblTagX(t, L, 'same place', CN.chalkW, [981 - W / 2, 470], null, 50); } }); }
  // 96.1 TAG "less thought" on "needs less thought", the arrow is the drift: from the scribbled door over to the open single-line door; the cut takes it
  { const t0 = w('p07', 'needs less') - 0.25;
    R.push({ id: 'tag less thought', style: 'TAG', t0, ...life('p07', t0), draw: (t, L) => lblTagX(t, L, 'less thought', CN.chalkW, [300, 240], [[1200, 300], [1010, 250], [845, 278], [772, 352]], 54) }); }
  // 97.8 TAG "unaware" (small) beside the person walking past on his phone, on "don't notice"; the cut takes it
  { const t0 = Math.max(w('p07', "don't notice") - 0.25, vEnd('p07', w('p07', 'Many') - 0.2) + 0.03);
    R.push({ id: 'tag unaware', style: 'TAG', t0, ...life('p07', t0), draw: (t, L) => lblTagX(t, L, 'unaware', CN.chalkW, [500, 640], null, 46) }); }
  // 104.9 BIG "IT FEELS / BAD" (red) on "It feels bad" (p08 k_temple; the plan row's time 102.1 is this view's start), right of his face;
  // two lines at 124 px so the pair fits between his head and the right title-safe edge; the cut takes it
  { const t0 = w('p08', 'feels bad') - 0.25, tb = w('p08', 'bad') - 0.1;
    R.push({ id: 'big feels bad', style: 'BIG', t0, ...life('p08', t0, 3, tb + 0.5), draw: (t, L) => lblBigX(t, L, ['IT FEELS', 'BAD'], RED, [t0, tb], { size: 112, cx: 1540 }) }); }
  // 106.7 TAG "many studies" on "Across many studies", across the top row of drawers (the view starts on the word)
  { const t0 = Math.max(w('p08', 'many studies') - 0.25, vEnd('p08', w('p08', 'feels bad')) + 0.03);
    R.push({ id: 'tag many studies', style: 'TAG', t0, ...life('p08', t0, 2.0), draw: (t, L) => lblTagX(t, L, 'many studies', CN.chalkW, [1150, 215], null, 56) }); }
  // 120.5 CROSS "why you avoid": written on "why you avoid", struck out on "things" (with the board's own strike); the cut takes it
  { const t0 = w('p09', 'why you') - 0.25, ts = w('p09', 'things') + 0.05;
    R.push({ id: 'cross why avoid', style: 'CROSS', t0, ...life('p09', t0, 3, ts + 0.5), draw: (t, L) => lblCross(t, L, 'why you avoid', [200, 330], ts) }); }
  // 32.2 SUM "thing ≠ pattern =" on "the hard thing changes, but the pattern doesn't" (upper third, over the three objects)
  { const t0 = w('p03', 'hard thing changes') + 0.3, tEnd = w('p03', "pattern doesn't") + 0.45;
    R.push({ id: 'sum thing pattern', style: 'SUM', t0, ...life('p03', t0, 3.4, tEnd), draw: (t, L) => lblSum(t, L, 'thing ≠ · pattern =', AMBER, { tEnd }) }); }
  // 48.3 TAG "paid off now ✓" on "the dishes paid off straight away", over the plate rack, arrow down to the plates
  { const t0 = w('p04', 'paid off straight') - 0.25;
    R.push({ id: 'tag paid off', style: 'TAG', t0, ...life('p04', t0), draw: (t, L) => lblTagX(t, L, 'paid off now ✓', GREEN, [720, 330], [[1125, 318], [1135, 372], [1105, 420]], 56) }); }
  // 109.3 SUM "harder → worse" on "the harder people have to think, the worse they tend to..." (upper third, over the row)
  { const t0 = w('p08', 'the harder people') - 0.1, tEnd = w('p08', 'the worse they') + 0.4;
    R.push({ id: 'sum harder worse', style: 'SUM', t0, ...life('p08', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'harder → worse', RED, { tEnd }) }); }
  return R; });
