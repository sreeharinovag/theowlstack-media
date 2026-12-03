
// ---------- cursor (this episode is keyboard-only: no pointer on screen) ----------
const CUR = [[0, { x: 1500, y: 900 }], [DUR, { x: 1520, y: 900 }]];
const CURV = [];
const CLICKS = [];

// ---------- highlights (lime) + labels that name what she names ----------
const HL = [
  { key: 'clock', a: B.hrs - .05, b: E.l04 + .4, lab: L('മണിക്കൂറുകൾ', 'Hours'), code: L('keyframe by keyframe', 'keyframe by keyframe') },
  { key: 'codebody', a: B.react - .05, b: E.l05 + .4 },
  { key: 'cmd1', a: B.c1a + .2, b: B.out1 + .3, lab: L('ഒരു command', 'One command'), code: '--skills' },
  { key: 'free3', a: B.out1 + 1.25, b: B.c2a - .2 },
  { key: 'cmd2', a: B.c2a + .2, b: E.l08 + .4 },
  { key: 'slash', a: B.pA + .2, b: B.ent3 },
  { key: 'render', a: B.renderA + .1, b: B.full + .1 },
];
const KEYHUD = [B.ent1, B.ent2, B.ent3];
// ---------- kinetic type (screen space) ----------
const KT = [
  { a: B.s1 - .06, b: B.s2 - .06, txt: L('ഒരു <em>sentence</em>.', 'ONE <em>SENTENCE</em>.'), y: 120 },
  { a: B.s2 - .06, b: E.l01 + .2, txt: L('ഒരു <em>Claude</em>.', 'ONE <em>CLAUDE</em>.'), y: 120 },
  { a: B.code - .1, b: E.l02 + .15, txt: L('100% <em>code</em>', '100% <em>CODE</em>'), y: 120, sz: 110 },
  { a: S.l03 - .04, b: E.l03 + .35, txt: '🤯', y: 120, sz: 120 },
  { a: B.head - .06, b: B.car - .06, txt: L('<em>Headlight</em>', '<em>HEADLIGHTS</em>'), y: 820, sz: 76 },
  { a: B.car - .06, b: B.specs - .06, txt: L('<em>Car</em> വരയ്ക്കുന്നു', 'THE <em>CAR</em> DRAWS'), y: 820, sz: 76 },
  { a: B.specs - .06, b: E.l10 + .3, txt: L('<em>Specs</em> പറക്കുന്നു', 'THE <em>SPECS</em> FLY'), y: 820, sz: 76 },
  { a: B.zero - .06, b: B.render - .06, txt: L('<em>0</em> follow-ups', '<em>0</em> FOLLOW-UPS'), y: 170, sz: 110 },
];
