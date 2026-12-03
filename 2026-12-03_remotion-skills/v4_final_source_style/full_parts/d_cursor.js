
// ---------- no pointer in this film (keyboard + camera only) ----------
const CUR = [[0, { x: 1500, y: 900 }], [DUR, { x: 1520, y: 900 }]];
const CURV = [];
const CLICKS = [];
// ---------- highlights (lime) ----------
const HL = [
  { key: 'cmd1', a: at('f16', .3) + .3, b: E.f17 },
  { key: 'cmd2', a: at('f18', .35) + .3, b: E.f18 + .5 },
  { key: 'prompt', a: at('f19', .3) + .3, b: E.f19 },
  { key: 'render', a: at('f24', .3), b: E.f24 + .8 },
  { key: 'fup', a: S.f28 + .4, b: S.f30 - .3 },
  { key: 'sk_remotion-create', a: S.f14, b: S.f15 - .3, also: ['sk_remotion-markup', 'sk_remotion-render'] },
  { key: 'sk_remotion-captions', a: S.f15, b: E.f15 + .4, also: ['sk_remotion-maps', 'sk_remotion-studio'] },
];
const KEYHUD = [at('f16', .3) + 1.5, E.f19 + .05];
// ---------- kinetic type (screen space) ----------
const KT = [
  { a: S.f01 - .05, b: at('f01', .36), txt: L('ഒരു <em>sentence</em>.', 'ONE <em>SENTENCE</em>.'), y: 120 },
  { a: at('f01', .36), b: at('f01', .66), txt: L('ഒരു <em>Claude</em>.', 'ONE <em>CLAUDE</em>.'), y: 120 },
  { a: at('f01', .66), b: E.f01 + .2, txt: L('ഒരു <em>full ad</em>.', 'ONE <em>FULL AD</em>.'), y: 120 },
  { a: at('f02', .55), b: E.f02 + .2, txt: L('100% <em>code</em>', '100% <em>CODE</em>'), y: 120, sz: 110 },
];
