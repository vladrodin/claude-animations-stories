// labels_c.js: label batch c (Gate 1 round 1, 8 Dec 2026), rows registered with lblAdd (labels.js). Rows: labels/batch_c.txt.
// (The PILE row "the effort itself" is in-world chalk on the room's board: places.js roomPile, not here.)
// Two local helpers: seq() writes a label in pieces, each piece on its own words (a SUM that waits for its payoff word), with
// optional arrows; tagN() is lblTagX with several arrows (one label pointing at two things).
lblAdd('c', H => { const R = [], { sh, w, life } = H;
  const cut = e => ({ w0: e + 1, w1: e + 2, end: e, noWipe: true });            // the cut takes it
  function seq(t, L, segs, col, at, size, align = 'center', o = {}) {           // segs: [[text, t0, t1]] written one after another
    const ws = segs.map(s => lblLineLayout(s[0], size, {}).W), W = ws.reduce((a, b) => a + b, 0), x0 = align === 'center' ? at[0] - W / 2 : at[0];
    const box = { x0: x0 - 8, x1: x0 + W + 8, y0: at[1] - size * 0.85, y1: at[1] + size * 0.35 };
    lblWiped(L, t, box, () => { let x = x0; segs.forEach(([s, a, b], i) => { lblLine(t, L.id + ' ' + i, s, x, at[1], size, col, a, Math.max(0.3, b - a), { symCol: o.symCol }); x += ws[i]; }); });
    return box;
  }
  function tagN(t, L, text, col, at, arrows, size) {
    const lay = lblLineLayout(text, size, {}), xs = arrows.flat().map(p => p[0]), ys = arrows.flat().map(p => p[1]);
    const box = { x0: Math.min(at[0], ...xs) - 10, x1: Math.max(at[0] + lay.W, ...xs) + 10, y0: Math.min(at[1] - size * 0.82, ...ys) - 10, y1: Math.max(at[1] + size * 0.3, ...ys) + 10 };
    const ta = L.t0 + lblWriteDur(text);
    lblWiped(L, t, box, () => { lblLine(t, L.id, text, at[0], at[1], size, col, L.t0, ta - L.t0, {});
      arrows.forEach((ar, i) => { const a0 = ta + i * 0.18; chalkLine(ar, 4, col, { t, t0: a0, dur: 0.24 }); if (t > a0 + 0.22) lblArrowHead(ar[ar.length - 2], ar[ar.length - 1], 20, col, a0 + 0.22, t); }); });
    return box;
  }
  function think(t, L, text, tx, tdur, hd, c) {      // lblThink with a given head box and bubble centre (his split-screen view has no person box)
    const size = 40, lay = chalkLayout(text, size, {}), bw = lay.W0 + 90, bh = lay.lines.length * lay.lh + 64, [cx, cy] = c, hx = hd.x1 - 30, pts = [];
    const box = { x0: cx - bw / 2, x1: cx + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2 };
    for (let i = 0; i <= 64; i++) { const a = -Math.PI * 0.62 + i / 64 * Math.PI * 2.06, sc = 1 + 0.07 * Math.abs(Math.sin(a * 4.5)); pts.push([cx + Math.cos(a) * bw / 2 * sc, cy + Math.sin(a) * bh / 2 * sc]); }
    const tail = [[hx + 14, hd.y0 + 10, 10], [(hx + box.x0) / 2 + 6, (hd.y0 + 10 + cy + bh * 0.3) / 2, 16]];
    lblWiped(L, t, { x0: Math.min(box.x0, hx), x1: box.x1, y0: box.y0, y1: Math.max(box.y1, hd.y0 + 20) }, () => {
      tail.forEach(([x, y, r], i) => chalkMark('ring', x, y, r, CN.chalkW, { t, t0: L.t0 + i * 0.1, dur: 0.12, w: r * 2, h: r * 1.6, lw: 3, check: false }));
      chalkLine(pts, 4, CN.chalkW, { t, t0: L.t0 + 0.18, dur: 0.32 });
      chalkText(null, text, cx, cy - (lay.lines.length - 1) * lay.lh / 2 + size * 0.32, size, { t, t0: tx, dur: tdur, align: 'center', col: CN.chalkW, name: L.id }); });
    return box;
  }
  const tag = (id, t0, lf, text, col, at, arrow, size = 56) => R.push({ id, style: 'TAG', t0, ...lf, draw: (t, L) => lblTagX(t, L, text, col, at, arrow, size) });

  // 301.0 TAG "paid for trying" on "trying", left of the table, arrow to the table top (the tray sits behind the lamp pole, so the arrow stops on the table)
  { const t0 = w('p21', 'trying') - 0.25; tag('tag paid trying', t0, life('p21', t0), 'paid for trying', GREEN, [230, 880], [[610, 875], [720, 900], [830, 935]]); }
  // 303.9 TAG "paid at random" on "Others got money", upper right, arrow round the lamp to the other tray
  { const t0 = w('p21', 'money') - 0.25; tag('tag paid random', t0, life('p21', t0), 'paid at random', CN.chalkW, [1150, 330], [[1520, 350], [1700, 480], [1720, 760], [1600, 930]]); }
  // 319.7 TAG "+ small weight" on "small weight", upper left, arrow to the small weight forming beside 'strain'
  { const t0 = w('p22', 'small weight') - 0.25; tag('tag small weight', t0, life('p22', t0), '+ small weight', GREEN, [380, 300], [[740, 300], [840, 330], [880, 370]]); }
  // 329.2 BIG "5 WAYS" on "five ways", above the rack's numbered pegs; the cut takes it
  { const t0 = w('p23', 'five ways') - 0.25; R.push({ id: 'big 5 ways', style: 'BIG', t0, ...life('p23', t0, 3, t0 + 0.6), draw: (t, L) => lblBigX(t, L, ['5 WAYS'], AMBER, [t0], { cx: 960, y: 300 }) }); }
  // 339.0 TAG "weeks away" on "weeks", right of the calendar, arrow to the far-corner ring (the end)
  { const t0 = w('p25', 'weeks') - 0.25; tag('tag weeks away', t0, life('p25', t0), 'weeks away', AMBER, [1500, 870], [[1490, 890], [1350, 940], [1200, 985]]); }
  // 343.7 TAG "tonight" on "tonight's strain", beside his strained face (no arrow: it would cross his face)
  { const t0 = w('p25', "tonight's") - 0.25; tag('tag tonight', t0, life('p25', t0), 'tonight', RED, [1320, 460], null); }
  // 346.0 BIG "PURE COST" on "pure cost" over the tipped scale; the cut takes it
  { const t0 = w('p25', 'pure cost') - 0.25; R.push({ id: 'big pure cost', style: 'BIG', t0, ...life('p25', t0, 3, t0 + 0.7), draw: (t, L) => lblBigX(t, L, ['PURE COST'], RED, [t0]) }); }
  // 349.4 SUM "reward → effort" on "Move the reward to the effort itself", upper left (his head is centre top)
  { const t0 = w('p26', 'reward to') - 0.25, tEnd = w('p26', 'effort itself') + 0.3;
    R.push({ id: 'sum reward effort', style: 'SUM', t0, ...life('p26', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'reward → effort', GREEN, { tEnd, at: [560, 230] }) }); }
  // 354.0 TAG "coffee · walk · episode": the inserts whip from the coffee to the shoes to the remote (each thing on screen < 1 s, and
  //   moving), so the plan's one line is written word by word as each is said, upper right, no arrows; the cut takes it
  { const a = w('p26', 'coffee') - 0.25, b = w('p26', 'walk outside') - 0.25, c = w('p26', 'episode') - 0.25, e = lblVEnd('p26', c + 0.25);
    R.push({ id: 'tag coffee walk episode', style: 'TAG', t0: a, ...cut(e), draw: (t, L) => seq(t, L, [['coffee', a, a + 0.4], [' · walk', b, b + 0.35], [' · episode', c, c + 0.45]], GREEN, [1300, 300], 56) }); }
  // 361.0 TAG "lab: money" on "lab version", over the tray of coins (gone before the glide to the cup on "everyday")
  { const t0 = w('p26', 'lab version') - 0.25; tag('tag lab money', t0, life('p26', t0, 2.0), 'lab: money', CN.chalkW, [560, 330], [[700, 360], [760, 440], [780, 500]]); }
  // 368.5 SUM "strain + good = different": "strain + good" on "Pair the strain with something good", "= different" on "feels different"
  //   (next view, same scene; said 0.17 s before the cut), so it carries over the cut into p27's dark first view and is rubbed out there
  { const a = w('p26', 'strain with') - 0.2, a1 = w('p26', 'good, often') + 0.3, b = w('p26', 'feels different') - 0.2, b1 = w('p26', 'different') + 0.15, w0 = sh('p27').t0 + 0.95;
    R.push({ id: 'sum strain good', style: 'SUM', t0: a, w0, w1: w0 + 0.36, draw: (t, L) => seq(t, L, [['strain + good', a, a1], [' = different', b, b1]], GREEN, [960, 180], 64) }); }
  // 373.0 SUM "effort ✓  avoidance ✗" (the honesty rule): "effort ✓" on "goes to the effort", "avoidance ✗" on "avoidance"
  //   (spoken in p27, not p26: the line falls after the cut); it stays over the kitchen ("cleaning the kitchen doesn't count")
  { const a = w('p27', 'the effort,') - 0.1, a1 = w('p27', 'effort,') + 0.35, b = w('p27', 'avoidance') - 0.25, b1 = w('p27', 'avoidance') + 0.55, w0 = w('p27', 'count') + 0.1;
    R.push({ id: 'sum honest', style: 'SUM', t0: a, w0, w1: w0 + 0.36, draw: (t, L) => seq(t, L, [['effort ✓', a, a1], ['  avoidance ✗', b, b1]], AMBER, [380, 214], 52, 'center', { symCol: true }) }); }   // 16th chat: left of him (centred it sat on his face at 379 s)
  // 383.1 TAG "show · podcast · audiobook": the camera glides along the bench past the phone, the earbud case and the book (each one
  //   passes in < 1 s), so the plan's line is written word by word as each is said, upper third, no arrows; the cut takes it
  { const a = w('p29', 'show') - 0.25, b = w('p29', 'podcast') - 0.25, c = w('p29', 'audiobook') - 0.25, e = lblVEnd('p29', c + 0.25);
    R.push({ id: 'tag show podcast audiobook', style: 'TAG', t0: a, ...cut(e), draw: (t, L) => seq(t, L, [['show', a, a + 0.35], [' · podcast', b, b + 0.45], [' · audiobook', c, c + 0.5]], GREEN, [960, 214], 56) }); }
  // 389.6 TAG "both sides" on "both sides", above the beam, one arrow to each pan
  { const t0 = w('p29', 'both sides') - 0.25;
    R.push({ id: 'tag both sides', style: 'TAG', t0, ...life('p29', t0), draw: (t, L) => tagN(t, L, 'both sides', AMBER, [560, 300], [[[580, 330], [470, 450], [430, 580]], [[800, 330], [950, 400], [1060, 480]]], 56) }); }
  // 392.2 TAG "right here" on "weight that's right here", arrow to the earbud weight landing on the reward pan (to its ball, clear of the scene's ✓); the cut takes it
  { const t0 = w('p29', "weight that's") - 0.25; tag('tag right here', t0, life('p29', t0), 'right here', GREEN, [1180, 480], [[1215, 505], [1190, 550], [1160, 596]]); }
  // 394.8 CROSS "not far off": written on "not far off", struck out after "off" (it isn't far off); the cut takes it
  { const t0 = w('p29', 'not far') - 0.25, ts = w('p29', 'in the dark') + 0.05;
    R.push({ id: 'cross not far', style: 'CROSS', t0, ...life('p29', t0, 3, ts + 0.5), draw: (t, L) => lblCross(t, L, 'not far off', [260, 700], ts) }); }
  // 397.2 SUM "strain + story" on "pairs the strain with something you look forward to", left of the treadmills
  { const t0 = w('p29', 'strain with') - 0.25, tEnd = w('p29', 'look forward') + 0.3;
    R.push({ id: 'sum strain story', style: 'SUM', t0, ...life('p29', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'strain + story', GREEN, { tEnd, at: [430, 420] }) }); }
  // 400.2 TAG "university gym" on "university gym": no gym sign in the frame, so upper left on the dark wall, no arrow
  { const t0 = w('p30', 'university gym') - 0.25; tag('tag gym', t0, life('p30', t0), 'university gym', CN.chalkW, [140, 330], null); }
  // 407.3 SUM "showed up more ↑ … faded": the first part on "showed up more often", "… faded" on "faded"; upper third over the door
  { const a = w('p30', 'showed up') - 0.25, a1 = w('p30', 'more often') + 0.3, b = w('p30', 'faded') - 0.25, b1 = w('p30', 'faded') + 0.35;
    R.push({ id: 'sum showed faded', style: 'SUM', t0: a, ...life('p30', a, 3.5, b1), draw: (t, L) => seq(t, L, [['showed up more ↑', a, a1], [' … faded', b, b1]], AMBER, [1000, 214], 64) }); }
  // 411.2 TAG "bigger test" on "much bigger test", right of the lit block, arrow to its windows
  { const t0 = w('p30', 'bigger test') - 0.25; tag('tag bigger test', t0, life('p30', t0), 'bigger test', CN.chalkW, [1460, 470], [[1450, 490], [1390, 520], [1350, 550]]); }
  // 417.4 TAG "held for months" on "held for months", right of the steady line's end
  { const t0 = w('p30', 'held for') - 0.25; tag('tag held months', t0, life('p30', t0), 'held for months', GREEN, [1300, 560], [[1290, 580], [1260, 620]]); }
  // 420.3 BIG "NUDGES ADD UP" on "nudges add up" (two lines: "NUDGES", then "ADD UP" on "add up"); the cut takes it
  { const t0 = w('p30', 'nudges add') - 0.25, t2 = w('p30', 'add up') - 0.1;
    R.push({ id: 'big nudges', style: 'BIG', t0, ...life('p30', t0, 3, t2 + 0.6), draw: (t, L) => lblBigX(t, L, ['NUDGES', 'ADD UP'], GREEN, [t0, t2]) }); }
  // 427.0 TAG "the start" on "at the start", left of him, arrow to his hands hovering on the chair back
  { const t0 = w('p32', 'start.') - 0.25; tag('tag the start', t0, life('p32', t0), 'the start', RED, [420, 700], [[670, 690], [780, 720], [850, 745]]); }
  // 430.6 THINK "start now… or in a minute?" on his line; the split screen keeps no person box, so his head box is given (from the stills) and
  //   the bubble rises to the right of his head (left of the split, toward the couch)
  { const t0 = w('p32', 'start now') - 0.15, tx = w('p32', 'start now'), tEnd = w('p32', 'minute?') + 0.3;
    R.push({ id: 'think start now', style: 'THINK', t0, ...life('p32', t0, 3, tEnd), draw: (t, L) => think(t, L, 'start now…\nor in a minute?', tx, tEnd - tx, { x0: 450, x1: 620, y0: 200, y1: 400 }, [830, 210]) }); }
  // 435.9 TAG "couch" on "leans toward the couch", arrow to the couch in the lit window; the cut takes it
  { const t0 = w('p32', 'leans') - 0.25; tag('tag couch', t0, life('p32', t0), 'couch', RED, [200, 280], [[260, 300], [310, 380], [370, 470]]); }
  // 438.8 CROSS "decision": written on "Take the decision", struck out on "away"; right of the clock
  { const t0 = w('p33', 'decision away') - 0.25, ts = w('p33', 'away') + 0.05;
    R.push({ id: 'cross decision', style: 'CROSS', t0, ...life('p33', t0, 3, ts + 0.5), draw: (t, L) => lblCross(t, L, 'decision', [1450, 580], ts) }); }
  // 450.0 SUM "choice → cue" on "turning a choice into a cue" (p34's first view: the rack with the bell), under the empty pegs
  { const t0 = w('p34', 'choice') - 0.25, tEnd = w('p34', 'cue') + 0.3;
    R.push({ id: 'sum choice cue', style: 'SUM', t0, ...life('p34', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'choice → cue', AMBER, { tEnd, at: [1400, 910] }) }); }
  // 456.1 TAG "already attached" on "already attached", arrow to the lid under his hand
  { const t0 = w('p34', 'already') - 0.25; tag('tag attached', t0, life('p34', t0), 'already attached', GREEN, [620, 250], [[760, 280], [790, 370], [780, 430]]); }
  // 458.7 SUM "plan ✓ goal ↑" on "People with these plans reached their goals", upper third right of the group
  { const t0 = w('p34', 'plans reached') - 0.25, tEnd = w('p34', 'goals more') + 0.3;
    R.push({ id: 'sum plan goal', style: 'SUM', t0, ...life('p34', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'plan ✓ goal ↑', GREEN, { tEnd, at: [1300, 214] }) }); }
  // 466.3 TAG "start ✓  stay on track ✓" along the path: "start ✓" on "getting started", "stay on track ✓" on "staying on track"
  { const a = w('p34', 'getting started') - 0.25, a1 = w('p34', 'started,') + 0.4, b = w('p34', 'staying') - 0.25, b1 = w('p34', 'track.') + 0.3;
    R.push({ id: 'tag start track', style: 'TAG', t0: a, ...life('p34', a, 3, b1), draw: (t, L) => seq(t, L, [['start ✓', a, a1], ['  stay on track ✓', b, b1]], GREEN, [700, 620], 56, 'left') }); }
  return R; });
