// labels_d.js: label batch d (Gate 1 round 1, 8 Dec 2026), rows registered with lblAdd (labels.js). Rows: labels/batch_d.txt.
lblAdd('d', H => { const R = [], { sh, w, life } = H;
  // 472.3 TAG "far away" (amber) on "far away", beside the far weights in the dark, arrow to the report weight
  { const t0 = w('p36', 'far away') - 0.25;
    R.push({ id: 'tag far away', style: 'TAG', t0, ...life('p36', t0), draw: (t, L) => lblTagX(t, L, 'far away', AMBER, [600, 600], [[790, 620], [900, 690], [975, 760]], 54) }); }
  // 474.4 TAG "pull closer" (green) on "pulls", under the string, arrow along it to the reel
  { const t0 = w('p36', 'pulls part') - 0.25;
    R.push({ id: 'tag pull closer', style: 'TAG', t0, ...life('p36', t0), draw: (t, L) => lblTagX(t, L, 'pull closer', GREEN, [560, 720], [[900, 660], [660, 625], [420, 600]], 54) }); }
  // 477.0 TAG "no signal" (red) on "gives no signal": p37's first view is the bare, unlit reward pan (no desk in frame), arrow to the pan
  { const t0 = w('p37', 'no signal') - 0.25;
    R.push({ id: 'tag no signal', style: 'TAG', t0, ...life('p37', t0), draw: (t, L) => lblTagX(t, L, 'no signal', RED, [1160, 830], [[1240, 770], [1150, 690], [1060, 620]], 56) }); }
  // 479.9 SUM "finished / not" (white) on "either finished or it isn't", over the split (blank page | bound report)
  { const t0 = w('p37', 'finished or') - 0.25, tEnd = w('p37', "isn't.") + 0.3;
    R.push({ id: 'sum finished not', style: 'SUM', t0, ...life('p37', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'finished / not', CN.chalkW, { tEnd }) }); }
  // 482.3 SUM "silence = expensive" (red) on "that silence is expensive", upper third, left of the clock
  { const t0 = w('p37', 'that silence') - 0.2, tEnd = w('p37', 'expensive:') + 0.25;
    R.push({ id: 'sum silence', style: 'SUM', t0, ...life('p37', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'silence = expensive', RED, { tEnd, at: [800, SAFE_Y + 160] }) }); }
  // 484.4 TAG "cost: every minute" (red) on "cost shows up", on the cost pan (the plan's one tag per pan: this is the cost pan's)
  { const t0 = w('p37', 'cost shows') - 0.25;
    R.push({ id: 'tag cost every minute', style: 'TAG', t0, ...life('p37', t0, 2.2), draw: (t, L) => lblTagX(t, L, 'cost: every minute', RED, [150, 480], [[490, 500], [520, 550], [540, 600]], 48) }); }
  // 486.5 TAG "reward: almost never" (red) on "the reward almost never", on the reward pan after the pan across
  { const t0 = w('p37', 'reward almost') - 0.25;
    R.push({ id: 'tag reward almost never', style: 'TAG', t0, ...life('p37', t0), draw: (t, L) => lblTagX(t, L, 'reward: almost never', RED, [1180, 800], [[1310, 745], [1320, 670], [1300, 605]], 52) }); }
  // 492.6 TAG "small payoff, today" (green) on "small payoff", under the tally row, arrow up to the newest (glowing) mark
  { const t0 = w('p37', 'small payoff') - 0.25;
    R.push({ id: 'tag small payoff', style: 'TAG', t0, ...life('p37', t0), draw: (t, L) => lblTagX(t, L, 'small payoff, today', GREEN, [400, 650], [[860, 595], [835, 530], [812, 470]], 54) }); }
  // 495.0 TAG "proof ✓" (green) on "proof", between the ropes over the reward pan, arrow down to the tally weight on it
  { const t0 = w('p37', 'proof') - 0.25;
    R.push({ id: 'tag proof', style: 'TAG', t0, ...life('p37', t0), draw: (t, L) => lblTagX(t, L, 'proof ✓', GREEN, [760, 250], [[860, 280], [880, 320], [900, 360]], 56) }); }
  // 498.1 TAG "kept track" (white) on "kept track", over the three trackers, arrow down to the middle board's marks
  { const t0 = w('p38', 'kept track') - 0.25;
    R.push({ id: 'tag kept track', style: 'TAG', t0, ...life('p38', t0), draw: (t, L) => lblTagX(t, L, 'kept track', CN.chalkW, [700, 240], [[990, 235], [1000, 290], [1000, 345]], 54) }); }
  // 500.7 TAG "goals ↑" (green) on "goals", on the floor's finish line
  { const t0 = w('p38', 'goals more') - 0.25;
    R.push({ id: 'tag goals up', style: 'TAG', t0, ...life('p38', t0), draw: (t, L) => lblTagX(t, L, 'goals ↑', GREEN, [1180, 990], null, 54) }); }
  // 503.6 TAG "written ✓ shared ✓" (green) on "written down, or shared": each tick lands with its word; top right (clear of her bun)
  { const t0 = w('p38', 'written down') - 0.25, dur = w('p38', 'shared.') + 0.35 - t0;
    R.push({ id: 'tag written shared', style: 'TAG', t0, ...life('p38', t0, 3, t0 + dur), draw: (t, L) => lblTagX(t, L, 'written ✓ shared ✓', GREEN, [1220, 170], null, 54, { dur }) }); }
  // 506.1 TAG "diaries" (white) on "kept diaries", arrow to the front worker's diary
  { const t0 = w('p38', 'diaries,') - 0.25;
    R.push({ id: 'tag diaries', style: 'TAG', t0, ...life('p38', t0), draw: (t, L) => lblTagX(t, L, 'diaries', CN.chalkW, [1060, 960], [[1150, 912], [1160, 872], [1165, 835]], 54) }); }
  // 513.1 TAG "tally" (green) on "Tally marks", left of the calendar, arrow to the day's tallies
  { const t0 = w('p39', 'Tally marks') - 0.25;
    R.push({ id: 'tag tally', style: 'TAG', t0, ...life('p39', t0), draw: (t, L) => lblTagX(t, L, 'tally', GREEN, [140, 560], [[300, 545], [420, 540], [540, 538]], 56) }); }
  // 515.4 TAG "page count" (green) on "A page count", under the sticky note (the plan's "page count · pebble jar": one tag on each)
  // CUT (main chat, 15th chat, 8 Dec): the sticky note itself reads "page count" just above, so the tag only repeated it
  if (false) { const t0 = w('p39', 'page count') - 0.25;
    R.push({ id: 'tag page count', style: 'TAG', t0, ...life('p39', t0, 1.4), draw: (t, L) => lblTagX(t, L, 'page count', GREEN, [640, 920], [[800, 870], [810, 830], [820, 790]], 54) }); }
  // 517.1 TAG "pebble jar" (green) on "A jar ... pebble", left of the jar
  { const t0 = w('p39', 'jar you') - 0.25;
    R.push({ id: 'tag pebble jar', style: 'TAG', t0, ...life('p39', t0), draw: (t, L) => lblTagX(t, L, 'pebble jar', GREEN, [200, 640], [[500, 660], [640, 690], [780, 720]], 54) }); }
  // 525.5 TAG "pointless" (red) on "feel pointless", beside the wiped smear on the board
  { const t0 = w('p41', 'pointless.') - 0.25;
    R.push({ id: 'tag pointless', style: 'TAG', t0, ...life('p41', t0), draw: (t, L) => lblTagX(t, L, 'pointless', RED, [1040, 810], null, 56) }); }
  // 529.5 SUM "each pays less ↓" (white) on "each one paid a little less", beside the coins (left of him)
  { const t0 = w('p41', 'each one paid') - 0.25, tEnd = w('p41', 'less than') + 0.35;
    R.push({ id: 'sum pays less', style: 'SUM', t0, ...life('p41', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'each pays less ↓', CN.chalkW, { tEnd, at: [140, 630], align: 'left', size: 54 }) }); }
  // 533.6 TAG "stays ✓" (green) on "stayed on the desk", over the row of figures that stays
  { const t0 = w('p41', 'stayed on') - 0.25;
    R.push({ id: 'tag stays', style: 'TAG', t0, ...life('p41', t0), draw: (t, L) => lblTagX(t, L, 'stays ✓', GREEN, [1180, 560], [[1260, 590], [1235, 645], [1205, 700]], 56) }); }
  // 536.3 TAG "taken apart ✗" (red) on "taken apart", under the parts pile
  { const t0 = w('p41', 'taken apart') - 0.25;
    R.push({ id: 'tag taken apart', style: 'TAG', t0, ...life('p41', t0), draw: (t, L) => lblTagX(t, L, 'taken apart ✗', RED, [260, 910], [[420, 860], [440, 825], [460, 790]], 54) }); }
  // 542.4 TAG "purpose" (green) on "Purpose works", arrow to the reward pan
  { const t0 = w('p42', 'Purpose works') - 0.25;
    R.push({ id: 'tag purpose', style: 'TAG', t0, ...life('p42', t0), draw: (t, L) => lblTagX(t, L, 'purpose', GREEN, [700, 935], [[730, 885], [690, 858], [638, 842]], 56) }); }
  // 551.8 TAG "kept going longer" (green) on "kept going longer", above the students (no arrow: the camera moves along the row)
  { const t0 = w('p42', 'kept going') - 0.25;
    R.push({ id: 'tag kept going', style: 'TAG', t0, ...life('p42', t0), draw: (t, L) => lblTagX(t, L, 'kept going longer', GREEN, [700, 190], null, 54) }); }
  // 559.8 TAG "right now" (green) on "right now", left of the reason weight on the pan
  { const t0 = w('p42', 'right now,') - 0.25;
    R.push({ id: 'tag right now', style: 'TAG', t0, ...life('p42', t0), draw: (t, L) => lblTagX(t, L, 'right now', GREEN, [260, 300], [[530, 310], [650, 340], [760, 375]], 56) }); }
  // 564.3 TAG "drafts" (green) on "the stack of drafts", on the stack (the plan's "drafts · workout log": one tag each)
  { const t0 = w('p43', 'stack of') - 0.25;
    R.push({ id: 'tag drafts', style: 'TAG', t0, ...life('p43', t0, 1.25), draw: (t, L) => lblTagX(t, L, 'drafts', GREEN, [1250, 480], [[1340, 505], [1360, 550], [1380, 590]], 56) }); }
  // 565.9 TAG "workout log" (green) on "the log of every workout", right of the log on the hall wall
  { const t0 = w('p43', 'every workout') - 0.25;
    R.push({ id: 'tag workout log', style: 'TAG', t0, ...life('p43', t0), draw: (t, L) => lblTagX(t, L, 'workout log', GREEN, [1390, 600], [[1450, 560], [1400, 520], [1345, 500]], 54) }); }
  // 571.1 STAMP "Sunday night, again" (amber, top left) on "Same Sunday night": p45's street crane mirrors p01, where the first stamp sat
  { const t0 = w('p45', 'Same Sunday') - 0.25;
    R.push({ id: 'stamp sunday again', style: 'STAMP', t0, ...life('p45', t0, 3, t0 + 1.0), draw: (t, L) => lblStamp(t, L, 'sunday night, again') }); }
  // 574.3 RING "if-then ✓" (green) on "an if-then plan", round the plan's three if/then lines on the fridge. The view pushes in hard
  // (x1.3 in 2 s) and an oval round three wide lines cut 'then open the document' / 'implementation' (crops 8 Dec), so the ring is a
  // rounded chalk box that follows the push: [s after the view's start, x0, x1, y0, y1] measured on crops at +0.14, +0.84, +2.14 s
  { const t0 = w('p45', 'if-then plan') - 0.25, vt = sh('p45').views.find(v => v.t <= t0 + 0.25 && t0 + 0.25 < v.t1).t,
      K = [[0.14, 763, 1170, 614, 816], [0.84, 745, 1185, 615, 832], [2.14, 703, 1233, 617, 873]];
    R.push({ id: 'ring if-then', style: 'RING', t0, ...life('p45', t0), draw: (t, L) => {
      const u = t - vt, i = u < K[1][0] ? 0 : 1, f = clamp((u - K[i][0]) / (K[i + 1][0] - K[i][0]), -0.3, 1.3), b = [1, 2, 3, 4].map(j => K[i][j] + (K[i + 1][j] - K[i][j]) * f);
      const [x0, x1, y0, y1] = b, r = 42, pts = [];
      [[x1 - r, y0 + r, -0.5], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 0.5], [x0 + r, y0 + r, 1]].forEach(([cx, cy, a0]) => { for (let k = 0; k <= 6; k++) { const a = (a0 + k / 12) * Math.PI; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } });
      pts.push([x1 - r, y0 - 2]);
      const at = [1330, 560], wd = lblLineLayout('if-then ✓', 64, {}).W, box = { x0: x0 - 8, x1: at[0] + wd + 6, y0: Math.min(y0, at[1] - 64 * 0.82) - 8, y1: y1 + 8 };
      lblWiped(L, t, box, () => { chalkLine(pts, 5, GREEN, { t, t0: L.t0, dur: 0.45 });
        lblLine(t, L.id, 'if-then ✓', at[0], at[1], 64, GREEN, L.t0 + 0.4, Math.max(0.45, lblWriteDur('if-then ✓') * 0.8), {}); });
      return box; } }); }
  // 579.6 TAG "1 paragraph" (green) on "one paragraph", left of the screen, arrow to the written lines
  { const t0 = w('p45', 'one paragraph') - 0.25;
    R.push({ id: 'tag 1 paragraph', style: 'TAG', t0, ...life('p45', t0), draw: (t, L) => lblTagX(t, L, '1 paragraph', GREEN, [140, 310], [[300, 330], [480, 360], [660, 380]], 54) }); }
  // 581.2 TAG "saved podcast" (green) on "podcast saved", right of the earbuds' case
  { const t0 = w('p45', 'podcast saved') - 0.25;
    R.push({ id: 'tag saved podcast', style: 'TAG', t0, ...life('p45', t0), draw: (t, L) => lblTagX(t, L, 'saved podcast', GREEN, [1100, 580], [[1090, 540], [1040, 515], [985, 500]], 54) }); }
  // 584.5 RING "next mark" (green) on "its next mark", round the empty place right of the tally where the next mark goes
  { const t0 = w('p45', 'next mark') - 0.25;
    R.push({ id: 'ring next mark', style: 'RING', t0, ...life('p45', t0), draw: (t, L) => lblRing(t, L, 'next mark', GREEN, [540, 430], 150, 300, [660, 450]) }); }
  // 589.6 TAG "dishes: later" (amber) on "stay in the sink": starts after the whip to the sink (589.4-589.6); the sink is at the
  // bottom edge (its dishes below frame), so the arrow points down into it
  { const t0 = w('p45', 'stay in the sink') - 0.08;
    R.push({ id: 'tag dishes later', style: 'TAG', t0, ...life('p45', t0), draw: (t, L) => lblTagX(t, L, 'dishes: later', AMBER, [1150, 800], [[1180, 840], [1080, 900], [990, 960]], 54) }); }
  // 593.2 TAG "easy thing" (red) on "toward the easy thing", arrow onto the beam (tipped to the cost side)
  { const t0 = w('p46', 'easy thing') - 0.25;
    R.push({ id: 'tag easy thing', style: 'TAG', t0, ...life('p46', t0), draw: (t, L) => lblTagX(t, L, 'easy thing', RED, [560, 250], [[760, 275], [735, 340], [700, 410]], 56) }); }
  // 598.7 SUM checklist (green): "reward ✓ bundle ✓ plan ✓ track ✓ pile up ✓", each item and its tick written on its own word
  { const items = [['reward ✓', 'Reward the'], ['bundle ✓', 'bundle it,'], ['plan ✓', 'plan it,'], ['track ✓', 'track it,'], ['pile up ✓', 'pile up.']],
      tw = items.map(([, p]) => w('p46', p)), t0 = tw[0] - 0.2, tEnd = tw[4] + 0.6, size = 58, y = SAFE_Y + 160;
    R.push({ id: 'sum checklist', style: 'SUM', t0, ...life('p46', t0, 5, tEnd), draw: (t, L) => {
      const lays = items.map(([s]) => lblLineLayout(s, size, {}).W), gap = size * 0.6, W = lays.reduce((a, b) => a + b, 0) + gap * 4;
      let x = 960 - W / 2; const xs = lays.map(wd => { const x0 = x; x += wd + gap; return x0; });
      const box = { x0: xs[0] - 8, x1: xs[0] + W + 8, y0: y - size * 0.85, y1: y + size * 0.35 };
      lblWiped(L, t, box, () => items.forEach(([s], i) => lblLine(t, L.id + i, s, xs[i], y, size, GREEN, Math.max(L.t0, tw[i] - 0.15), i === 4 ? 0.6 : 0.45, {})));
      return box; } }); }
  // 608.6 TAG "being built" (green) on "being built", left of the stack on the reward pan
  { const t0 = w('p46', 'being built') - 0.25;
    R.push({ id: 'tag being built', style: 'TAG', t0, ...life('p46', t0), draw: (t, L) => lblTagX(t, L, 'being built', GREEN, [130, 400], [[470, 395], [700, 390], [900, 385]], 56) }); }
  // 611.6 BIG "YOU / CHOOSE" (green) on "You just get to choose", over the dim, on the side away from his face
  { const t0 = w('p47', 'You just') - 0.25, t2 = w('p47', 'choose') - 0.2;
    R.push({ id: 'big you choose', style: 'BIG', t0, ...life('p47', t0, 3.2), draw: (t, L) => lblBigX(t, L, ['YOU', 'CHOOSE'], GREEN, [t0, t2]) }); }
  return R; });
