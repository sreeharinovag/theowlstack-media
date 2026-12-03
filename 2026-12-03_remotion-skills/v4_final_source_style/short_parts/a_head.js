import { clamp, lerp, seg, eio, eo, ei, back, hash, track } from '/core/lib.js';
// TheOwlStack · Claude Unlocked #2 · Remotion Agent Skills — "Claude animated this ad from one sentence"
// 59.000 s exactly. 12 voice lines (one AI Studio take, Nyla · Promote), cut at the take's own pauses.

const Q = new URLSearchParams(location.search);
const W = document.getElementById('world'), SP = document.getElementById('spr'), HUD = document.getElementById('hud');
const J = async (u, d) => { try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) {} return d; };
const LANG = Q.get('lang') === 'en' ? 'en' : 'ml', EN = LANG === 'en';
const L = (ml, en) => EN ? en : ml;

// ---------- timing ----------
const ORDER = ['l01', 'l02', 'l03', 'l04', 'l05', 'l06', 'l07', 'l08', 'l09', 'l10', 'l11', 'l12'];
const DURS = await J('voices/dur.json', {"l01": 2.13, "l02": 4.16, "l03": 0.79, "l04": 4.08, "l05": 3.31, "l06": 3.1, "l07": 3.29, "l08": 3.09, "l09": 4.34, "l10": 5.08, "l11": 3.64, "l12": 3.97});
// designed gaps: the whole real ad plays under the hook (l01–l03 + the gap after l03); Claude works in the gap after l09
const GAPD = { l01: .3, l02: .25, l03: 2.4, l04: .9, l05: 1.3, l06: 1.1, l07: 1.5, l08: 1.0, l09: 2.6, l10: 1.9, l11: 1.5 };
const S = {}, E = {}; { let t = .12; for (const id of ORDER) { S[id] = t; E[id] = t + DURS[id]; t = E[id] + (GAPD[id] || 0); } }
const DUR = 59;   // exported length, exactly 1770 frames at 30 fps
window.DUR = DUR;
// where words fall inside each Malayalam line (s from line start; measured on the take's word gaps)
const WML = {
  l01: { s1: .05, s2: 1.1 }, l02: { code: 1.75 }, l04: { ae: 1.04, kf: 2.0, hrs: 2.81 },
  l05: { rem: .34, video: 1.29, react: 2.75 }, l06: { rem: .7, free: 1.81 }, l07: { cmd: 1.2, sk: 2.54 },
  l08: { cmd: 1.02 }, l09: { cc: .39, rc: 1.36, sent: 2.95 }, l10: { head: .62, car: 1.98, specs: 2.84 },
  l11: { render: 1.52, mp4: 2.51 }, l12: { full: 2.0 },
};
const w8 = (id, k, d) => S[id] + ((WML[id] && WML[id][k] != null) ? WML[id][k] : d);

// ---------- captions ----------
const CAP_ML = {
  l01: ['ഒരു <em>sentence</em>. ഒരു <em>Claude</em>.'],
  l02: ['ഈ car ad മുഴുവൻ,', 'Claude <em>code കൊണ്ട്</em> animate ചെയ്തതാണ്!'],
  l03: ['വിശ്വസിക്കാമോ?'],
  l04: ['സാധാരണ ഇതിന് <em>After Effects</em>, <em>keyframes</em>,', 'പിന്നെ <em>മണിക്കൂറുകൾ</em> വേണം.'],
  l05: ['പക്ഷേ <em>Remotion</em>-ൽ,', 'video വെറും <em>React code</em> ആണ്.'],
  l06: ['രഹസ്യം?', 'Remotion-ന്റെ <em>free Agent Skills!</em>'],
  l07: ['പുതിയ project ആണെങ്കിൽ, ഈ <em>ഒരു command</em> മതി,', '<em>skills</em> ഉൾപ്പെടെ.'],
  l08: ['Project ഉണ്ടെങ്കിൽ,', '<em>remotion skills add</em> മതി.'],
  l09: ['പിന്നെ Claude Code-ൽ, <em>remotion-create</em>,', 'ഒപ്പം <em>ഒരൊറ്റ sentence</em>.'],
  l10: ['Result? <em>Headlight</em> തെളിയുന്നു,', '<em>car</em> വരച്ചുവരുന്നു,', '<em>specs</em> പറന്നുവരുന്നു!'],
  l11: ['ഒരു <em>follow-up</em> പോലുമില്ല.', 'Render ചെയ്താൽ, <em>real MP4!</em>'],
  l12: ['Step by step മുഴുവനായി അറിയണോ?', '<em>Full video</em>, നമ്മുടെ channel-ൽ ഉണ്ട്!'],
};
const CAP_EN = {
  l01: ['One <em>sentence</em>. One <em>Claude</em>.'],
  l02: ['This whole car ad,', 'Claude animated it <em>in code</em>!'],
  l03: ['Can you believe it?'],
  l04: ['Normally that takes <em>After Effects</em>, <em>keyframes</em>,', 'and <em>hours</em>.'],
  l05: ['But in <em>Remotion</em>,', 'a video is just <em>React code</em>.'],
  l06: ['The secret?', "Remotion's <em>free Agent Skills</em>!"],
  l07: ['New project? <em>One command</em>,', '<em>skills</em> included.'],
  l08: ['Already have a project?', 'Just <em>remotion skills add</em>.'],
  l09: ['Then in Claude Code: <em>remotion-create</em>,', 'plus <em>one sentence</em>.'],
  l10: ['The result? <em>Headlights</em> flicker on,', 'the <em>car</em> draws itself,', 'the <em>specs</em> fly in!'],
  l11: ['Zero <em>follow-ups</em>.', "Render it, and it's a <em>real MP4</em>!"],
  l12: ['Want the full step-by-step?', 'Watch the <em>full video</em> on our channel!'],
};
const CAP = EN ? CAP_EN : CAP_ML;
const CDUR = EN ? await J('dub_en48/dur.json', DURS) : DURS;
// caption split points (s from line start) for multi-part lines
const SPLIT_ML = { l02: 1.74, l04: 2.36, l05: 1.29, l06: .7, l07: 2.54, l08: 1.02, l09: 2.57, l10: [1.98, 2.84], l11: 1.52, l12: 2.0 };
const SPLIT = EN ? await J('dub_en48/split.json', {}) : SPLIT_ML;
const SUBS = [];
for (const id of ORDER) {
  const parts = CAP[id], n = parts.length, t0 = S[id], t1 = t0 + Math.min(CDUR[id], DURS[id] + .2);
  let a = t0;
  parts.forEach((p, i) => {
    const sp = SPLIT[id] == null ? null : [].concat(SPLIT[id]);
    const b = i === n - 1 ? t1 : t0 + (sp && sp[i] != null ? sp[i] : (t1 - t0) * (i + 1) / n);
    const nx = S[ORDER[ORDER.indexOf(id) + 1]];
    SUBS.push({ t0: a - .05, t1: i === n - 1 ? Math.min(b + .3, (nx || DUR) - .06) : b, text: p }); a = b;
  });
}
window.SUBS = SUBS.map(s => ({ t0: Math.max(0, s.t0), t1: s.t1, text: s.text.replace(/<[^>]+>/g, '') }));

// ---------- beats ----------
const B = {};
B.s1 = w8('l01', 's1'); B.s2 = w8('l01', 's2'); B.code = w8('l02', 'code');
B.nleIn = E.l03 + 2.15;                                     // the ad has played through; cut to the old way
B.ae = w8('l04', 'ae'); B.kf = w8('l04', 'kf'); B.hrs = w8('l04', 'hrs');
B.codeIn = S.l05 - .35; B.rem = w8('l05', 'rem'); B.vid = w8('l05', 'video'); B.react = w8('l05', 'react');
B.skIn = S.l06 - .2; B.skRem = w8('l06', 'rem'); B.free = w8('l06', 'free');
B.termIn = S.l07 - .35; B.c1a = w8('l07', 'cmd') - .15; B.c1b = B.c1a + .9; B.ent1 = B.c1b + .08; B.out1 = B.ent1 + .15;
B.c2a = w8('l08', 'cmd') - .1; B.c2b = B.c2a + .8; B.ent2 = B.c2b + .08;
B.ccIn = S.l09 - .35; B.pA = w8('l09', 'rc') - .05; B.pB = E.l09 - .15; B.ent3 = B.pB + .12; B.work = B.ent3 + .15; B.renderA = S.l10 - 1.0; B.renderB = S.l10 - .2;
B.full = S.l10 - .2; B.head = w8('l10', 'head'); B.car = w8('l10', 'car'); B.specs = w8('l10', 'specs');
B.zero = S.l11; B.render = w8('l11', 'render'); B.mp4 = w8('l11', 'mp4');
B.next = S.l12 - .1; B.nextIn = B.next + .2;
const O0 = E.l12 - .35, OUT = DUR - O0;   // outro: brand screen opens as she says "Follow"
const OU = x => x <= 1 ? x : 1 + (x - 1) * (OUT - 1) / 4.6;   // outro beat times are written on a 5.6 s grid
// the real ad's own clock: plays straight through under the hook, then is re-timed to the words in l10
const AD_HOOK = t => clamp(1.2 + t * .874, 0, 9.99);
const AD_RES = track([[B.full, [0]], [B.head, [.7]], [B.car, [3.0]], [B.specs, [5.6]], [E.l10 + .2, [7.7]], [S.l11 + .6, [9.99]], [DUR, [9.99]]]);
