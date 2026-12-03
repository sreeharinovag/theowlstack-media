import { clamp, lerp, seg, eio, eo, ei, back, hash, track } from '/core/lib.js';
// TheOwlStack · Claude Unlocked #2 · FULL-LENGTH (3:00) · Remotion Agent Skills — a step-by-step mini documentary
// 180.000 s exactly (5400 frames). 34 voice lines (two AI Studio blocks, Nyla · Promote), cut at the takes' own pauses.

const Q = new URLSearchParams(location.search);
const W = document.getElementById('world'), SP = document.getElementById('spr'), HUD = document.getElementById('hud');
const J = async (u, d) => { try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) {} return d; };
const LANG = Q.get('lang') === 'en' ? 'en' : 'ml', EN = LANG === 'en';
const L = (ml, en) => EN ? en : ml;

// ---------- timing ----------
const ORDER = Array.from({ length: 34 }, (_, i) => 'f' + String(i + 1).padStart(2, '0'));
const DURS = await J('voices/dur.json', {});
// gaps after each line: chapter turns get room to breathe, the rest keep her natural pace
const GAPD = { f01: .5, f02: .45, f03: 1.0, f04: .45, f05: .4, f06: .5, f07: .4, f08: .4, f09: .5, f10: .9, f11: .6, f12: .45, f13: .4, f14: .45, f15: .9,
  f16: .4, f17: .4, f18: .9, f19: .45, f20: .4, f21: .45, f22: .45, f23: .45, f24: .9, f25: .35, f26: .45, f27: .9, f28: .35, f29: .4, f30: .9, f31: .45, f32: .9, f33: .6 };
const S = {}, E = {}; { let t = .12; for (const id of ORDER) { S[id] = t; E[id] = t + DURS[id]; t = E[id] + (GAPD[id] || 0); } }
const DUR = 180;   // exported length, exactly 5400 frames at 30 fps
window.DUR = DUR;
// a word's time inside a line, by its share of the line's Malayalam text (good to ~0.2 s)
const ML_TXT = {};
const at = (id, frac) => S[id] + DURS[id] * frac;

// ---------- captions (ML / EN), split by text share ----------
const CAPS = {
  f01: [['ഒരു <em>sentence</em>. ഒരു <em>Claude</em>.', 'One <em>sentence</em>. One <em>Claude</em>.'], ['ഒരു <em>full car ad!</em>', 'One <em>full car ad</em>.']],
  f02: [['After Effects ഇല്ല, keyframes ഇല്ല.', 'No After Effects, no keyframes.'], ['ഇത് മുഴുവൻ <em>code</em> ആണ്.', 'All of it is <em>code</em>.']],
  f03: [['ഇത് എങ്ങനെ സാധിച്ചു?', 'How did it happen?'], ['നമുക്ക് <em>step by step</em> നോക്കാം!', "Let's go <em>step by step</em>!"]],
  f04: [['ആദ്യം <em>Remotion</em>.', 'First, <em>Remotion</em>.'], ['<em>React</em> ഉപയോഗിച്ച് video ഉണ്ടാക്കാനുള്ള framework.', 'A framework for making videos with <em>React</em>.']],
  f05: [['ഓരോ video-യും ഒരു <em>composition</em> ആണ്:', 'Every video is a <em>composition</em>:'], ['width, height, fps, പിന്നെ duration.', 'width, height, fps and duration.']],
  f06: [['നമ്മുടെ ad: 1920×1080, 30 fps, <em>300 frames</em>.', 'Our ad: 1920×1080, 30 fps, <em>300 frames</em>.'], ['അതായത് കൃത്യം <em>10 seconds</em>.', 'Exactly <em>10 seconds</em>.']],
  f07: [['ഓരോ frame-ഉം, ഒരു <em>web page</em> പോലെ', 'React renders every frame'], ['React render ചെയ്യും.', 'like a <em>web page</em>.']],
  f08: [['<em>useCurrentFrame</em>, ഇപ്പോൾ ഏത് frame ആണെന്ന്', '<em>useCurrentFrame</em> tells the code'], ['code-നോട് പറയും.', 'which frame it is on.']],
  f09: [['<em>interpolate</em> ആ number-നെ movement ആക്കും:', '<em>interpolate</em> turns that number into motion:'], ['frame 0-ൽ ഇടത്ത്, frame 90-ൽ വലത്ത്.', 'left at frame 0, right at frame 90.']],
  f10: [['എന്നിട്ട് Remotion എല്ലാ frames-ഉം ചേർത്ത്', 'Then Remotion renders every frame'], ['ഒരു <em>real MP4</em> ആയി render ചെയ്യും.', 'into a <em>real MP4</em>.']],
  f11: [['പക്ഷേ Claude-ന് Remotion-ന്റെ എല്ലാ <em>rules</em>-ഉം', "But Claude doesn't know every"], ['അറിയണമെന്നില്ല.', 'Remotion <em>rule</em> by heart.']],
  f12: [['അവിടെയാണ് <em>Agent Skills</em> വരുന്നത്.', "That's where <em>Agent Skills</em> come in:"], ['Claude വായിക്കുന്ന <em>instruction files</em>.', '<em>instruction files</em> Claude reads.']],
  f13: [['Remotion team തന്നെ ഉണ്ടാക്കിയ', 'Fourteen skills from'], ['<em>പതിനാല് skills</em>, free ആയി!', 'the Remotion team, <em>free</em>!']],
  f14: [['<em>remotion-create</em> video തുടങ്ങും, <em>markup</em> animation rules,', '<em>remotion-create</em> starts a video, <em>markup</em> teaches animation,'], ['<em>render</em> export ചെയ്യും.', '<em>render</em> exports it.']],
  f15: [['Captions, maps, Studio preview.', 'Captions, maps, Studio preview:'], ['ഓരോ ജോലിക്കും <em>ഓരോ skill</em>.', '<em>one skill</em> for each job.']],
  f16: [['പുതിയ project-ന്:', 'New project:'], ['<em>npx create-video --skills</em>', '<em>npx create-video --skills</em>']],
  f17: [['ഇത് project ഉണ്ടാക്കും,', 'It scaffolds the project'], ['<em>14 skills</em>-ഉം copy ചെയ്യും.', 'and copies all <em>14 skills</em>.']],
  f18: [['ഉള്ള project ആണെങ്കിൽ,', 'Existing project?'], ['<em>npx remotion skills add</em> മതി.', 'Just <em>npx remotion skills add</em>.']],
  f19: [['ഇനി Claude Code-ൽ, <em>remotion-create</em>,', 'Now in Claude Code: <em>remotion-create</em>,'], ['ഒപ്പം ഈ <em>ഒരു sentence</em>.', 'plus this <em>one sentence</em>.']],
  f20: [['Claude ആദ്യം <em>skill</em> വായിക്കുന്നു:', 'Claude reads the <em>skill</em> first:'], ['layout rules, text size, safe area.', 'layout rules, text sizes, safe areas.']],
  f21: [['എന്നിട്ട് <em>നാല് scenes</em> എഴുതുന്നു:', 'Then it writes <em>four scenes</em>:'], ['Ignition, Silhouette, Velocity, Reveal.', 'Ignition, Silhouette, Velocity, Reveal.']],
  f22: [['Car ഒരു <em>SVG component</em> ആണ്.', 'The car is an <em>SVG component</em>,'], ['വീണ്ടും ഉപയോഗിക്കാവുന്ന ഒരു <em>element</em>.', 'a reusable <em>element</em>.']],
  f23: [['Scenes തമ്മിൽ <em>15 frame</em> fade. 90, 90, 90, 75.', '<em>15-frame</em> fades between scenes. 90, 90, 90, 75.'], ['Fade-കൾ കുറച്ചാൽ, കൃത്യം <em>300!</em>', 'Minus the fades: exactly <em>300</em>!']],
  f24: [['അവസാനം, Claude തന്നെ', 'Finally, Claude runs'], ['<em>render command</em> run ചെയ്യുന്നു.', 'the <em>render command</em> itself.']],
  f25: [['ഇനി ഒരു <em>frame</em> തുറന്നു നോക്കാം.', "Let's open up a single <em>frame</em>."]],
  f26: [['ഏറ്റവും പിന്നിൽ <em>background</em>. പിന്നെ <em>speed streaks</em>,', 'At the back, the <em>background</em>. Then <em>speed streaks</em>,'], ['നടുവിൽ <em>car</em>, മുകളിൽ <em>specs</em>.', 'the <em>car</em> in the middle, <em>specs</em> on top.']],
  f27: [['അതിനും മുകളിൽ film grain-ഉം letterbox-ഉം.', 'Above that, film grain and letterbox bars.'], ['എല്ലാം ഓരോ <em>React layer!</em>', 'Every one a <em>React layer</em>!']],
  f28: [['മാറ്റം വേണോ? <em>ഒരു follow-up</em> മതി.', 'Want a change? <em>One follow-up</em>.']],
  f29: [['<em>Ø1 crimson red</em> ആക്കാനും,', 'I asked for a <em>crimson Ø1</em>'], ['closing line മാറ്റാനും പറഞ്ഞു.', 'and a new closing line.']],
  f30: [['Claude ഒരു file-ൽ <em>രണ്ട് lines</em> മാത്രം മാറ്റി,', 'Claude changed just <em>two lines</em> in one file'], ['re-render ചെയ്തു. ഏകദേശം <em>ഒരു മിനിറ്റ്!</em>', 'and re-rendered in about <em>a minute</em>.']],
  f31: [['ഒരു കാര്യം ശ്രദ്ധിക്കണം:', 'One thing to note:'], ['ad-ലെ <em>specs</em> Claude ഉണ്ടാക്കിയതാണ്, <em>real അല്ല</em>.', 'the <em>specs</em> in the ad were <em>invented by Claude</em>.']],
  f32: [['Remotion, individuals-നും 3 പേര് വരെയുള്ള companies-നും <em>free</em>.', 'Remotion is <em>free</em> for individuals and companies of up to 3.'], ['അതിൽ കൂടുതലാണെങ്കിൽ <em>company license</em> വേണം.', 'Bigger teams need a <em>company licence</em>.']],
  f33: [['അപ്പോ ചുരുക്കത്തിൽ: Remotion, skills, ഒരു sentence.', 'So: Remotion, the skills, one sentence.'], ['Video <em>റെഡി!</em>', 'Video <em>done</em>!']],
  f34: [['അടുത്തത്, Claude ഒരു <em>3D scene</em> build ചെയ്യുന്നത് കാണാം.', 'Next up: Claude builds a <em>3D scene</em>.'], ['<em>Follow</em> ചെയ്തോളൂ!', "<em>Follow</em> so you don't miss it."]],
};
const strip = s => s.replace(/<[^>]+>/g, '');
const CDUR = EN ? await J('dub_en48/dur.json', DURS) : DURS;
const SPLIT_EN = EN ? await J('dub_en48/split.json', {}) : {};
const SUBS = [];
for (const id of ORDER) {
  const parts = CAPS[id].map(p => EN ? p[1] : p[0]), n = parts.length, t0 = S[id], t1 = t0 + Math.min(CDUR[id], DURS[id] + .2);
  const lens = CAPS[id].map(p => strip(p[0]).length), tot = lens.reduce((a, b) => a + b, 0);
  let a = t0, acc = 0;
  parts.forEach((p, i) => {
    acc += lens[i];
    const sp = EN && SPLIT_EN[id] != null ? [].concat(SPLIT_EN[id]) : null;
    const b = i === n - 1 ? t1 : t0 + (sp && sp[i] != null ? sp[i] : DURS[id] * acc / tot);
    const nx = S[ORDER[ORDER.indexOf(id) + 1]];
    SUBS.push({ t0: a - .05, t1: i === n - 1 ? Math.min(b + .3, (nx || DUR) - .06) : b, text: p }); a = b;
  });
}
window.SUBS = SUBS.map(s => ({ t0: Math.max(0, s.t0), t1: s.t1, text: strip(s.text) }));

// ---------- beats ----------
const B = {};
B.adEnd = S.f03 + .4;
const O0 = at('f34', .66) - .5, OUT = DUR - O0;   // outro opens as she says "Follow"
const OU = x => x <= 1 ? x : 1 + (x - 1) * (OUT - 1) / 4.6;
const AD_HOOK = t => clamp(1.0 + t * ((9.99 - 1.0) / (B.adEnd - .2)), 0, 9.99);
B.next = S.f34 - .1; B.nextIn = B.next + .2;
