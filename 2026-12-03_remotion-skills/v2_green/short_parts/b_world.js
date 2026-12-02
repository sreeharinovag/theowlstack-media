
// ---------- the real ad (frames of out/ad.mp4, rendered by Claude with the Remotion skills; see real_run/) ----------
const AD_N = 300;
const adSrc = at => `shots/ad/${String(clamp(Math.floor(at * 30), 0, AD_N - 1) + 1).padStart(3, '0')}.jpg`;
const mixR = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const HOOK = [160, 30, 1600, 996], FULL = [160, 30, 1600, 996], SIDE = [1000, 250, 860, 560];
const PROMPT = '/remotion-create Make a 10-second cinematic launch ad for the Noctis Ø1 electric hypercar.';
const CMD1 = 'npx create-video@latest --skills', CMD2 = 'npx remotion skills add';
const SKILLS = ['remotion-best-practices', 'remotion-captions', 'remotion-create', 'remotion-docs', 'remotion-elements', 'remotion-interactivity', 'remotion-license', 'remotion-maps', 'remotion-markup', 'remotion-multimedia', 'remotion-render', 'remotion-saas', 'remotion-studio', 'remotion-upgrade'];
// what Claude did in the real run (its own report): skill → files → render
const WORK = [
  ['Skill', 'remotion-create'], ['Read', 'remotion-markup/compositions.md'], ['Write', 'src/scenes/Ignition.tsx'], ['Write', 'src/scenes/Silhouette.tsx'],
  ['Write', 'src/scenes/Velocity.tsx'], ['Write', 'src/scenes/Reveal.tsx'], ['Write', 'src/components/Car.tsx'], ['Write', 'src/NoctisAd.tsx'], ['Bash', 'npx remotion render NoctisLaunchAd out/ad.mp4'],
];

// ---------- events for the mixer ----------
const EV = [];
const typeTimes = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / Math.max(1, n - 1));
for (const id of ORDER) EV.push({ t: S[id], type: 'vo', id });
EV.push({ t: .02, type: 'drums' }, { t: .02, type: 'impact' }, { t: .12, type: 'slam' });
EV.push({ t: B.s1 - .03, type: 'hit' }, { t: B.s2 - .03, type: 'hit' }, { t: B.code - .03, type: 'hit' });
EV.push({ t: B.nleIn, type: 'window' }, { t: B.ae, type: 'pop' }, { t: B.kf, type: 'glitch' }, { t: B.hrs, type: 'tick' }, { t: B.hrs + .3, type: 'tick' }, { t: B.hrs + .6, type: 'tick' });
EV.push({ t: B.codeIn, type: 'swish' }, { t: B.rem, type: 'pop' }, { t: B.vid, type: 'pop' }, { t: B.react, type: 'pop' });
EV.push({ t: B.skIn, type: 'window' }, { t: B.free - .02, type: 'stamp' });
SKILLS.forEach((s, i) => EV.push({ t: B.skRem + i * .07, type: 'tick' }));
EV.push({ t: B.termIn, type: 'window' });
typeTimes(B.c1a, B.c1b, 14).forEach((t, i) => EV.push({ t: t + (hash(i) - .5) * .02, type: 'key' }));
typeTimes(B.c2a, B.c2b, 12).forEach((t, i) => EV.push({ t: t + (hash(i + 40) - .5) * .02, type: 'key' }));
EV.push({ t: B.ent1, type: 'enter' }, { t: B.ent2, type: 'enter' }, { t: B.out1 + 1.1, type: 'done' });
EV.push({ t: B.ccIn, type: 'window' });
typeTimes(B.pA, B.pB, 26).forEach((t, i) => EV.push({ t: t + (hash(i + 90) - .5) * .02, type: 'key' }));
EV.push({ t: B.ent3, type: 'enter' });
WORK.forEach((w, i) => EV.push({ t: B.work + i * .2, type: 'pop' }));
EV.push({ t: B.renderB, type: 'chime' }, { t: B.full, type: 'swish' }, { t: B.head, type: 'hit' }, { t: B.car, type: 'hit' }, { t: B.specs, type: 'hit' });
EV.push({ t: B.zero - .02, type: 'stamp' }, { t: B.mp4, type: 'ding' });
EV.push({ t: B.next, type: 'swish' }, { t: B.nextIn, type: 'pop' });
EV.push({ t: O0 + OU(.25), type: 'leap' }, { t: O0 + OU(.9), type: 'thud' }, { t: O0 + OU(1.0), type: 'resolve' }, { t: O0 + OU(1.75), type: 'logo' }, { t: O0 + OU(2.55), type: 'btn' }, { t: O0 + OU(2.7), type: 'btn' }, { t: O0 + OU(2.85), type: 'btn' }, { t: O0 + OU(3.55), type: 'click' }, { t: O0 + OU(3.6), type: 'like' }, { t: O0 + OU(4.25), type: 'click' }, { t: O0 + OU(4.3), type: 'subscribe' });
const CHAP = [{ a: B.nleIn - .1, b: B.termIn, no: '01', nm: L('Video = code', 'Video = code') }, { a: B.termIn, b: B.ccIn, no: '02', nm: L('Skills add ചെയ്യാം', 'Add the skills') }, { a: B.ccIn, b: B.next, no: '03', nm: L('ഒരൊറ്റ sentence', 'One sentence') }];
CHAP.forEach(c => EV.push({ t: c.a, type: 'chapter' }));

// ---------- mascot stations (top edges of UI only) ----------
const ST = [
  { t: .75, key: 'player', fx: .9, px: 1.4, from: { x: 1700, y: -60 } },
  { t: B.nleIn + .45, key: 'nle', fx: .88, px: 1.2 },
  { t: B.codeIn + .5, key: 'code', fx: .86, px: 1.1 },
  { t: B.skIn + .45, key: 'skills', fx: .88, px: 1.1 },
  { t: B.termIn + .45, key: 'term', fx: .9, px: 1.0 },
  { t: B.ccIn + .45, key: 'cc', fx: .9, px: 1.0 },
  { t: B.full + .7, key: 'player', fx: .92, px: 1.2 },
  { t: B.mp4 + .05, key: 'card', fx: .86, px: 1.1 },
  { t: B.nextIn + .45, key: 'teaser', fx: .88, px: 1.3 },
];
const CHEER = new Set([7, ST.length - 1]);
const JT = .45;
EV.push(...ST.map(s => ({ t: s.t - JT, type: 'hop' })), ...ST.map(s => ({ t: s.t, type: 'land' })));
for (const c of window.SUBS) EV.push({ t: c.t0, type: 'sub', t1: c.t1, text: c.text });
window.EV = EV.sort((a, b) => a.t - b.t);

// ---------- camera ----------
const CAM = track([
  [0, [960, 520, 1.12]], [.6, [960, 530, 1.0]], [E.l02, [960, 530, 1.05]], [B.nleIn - .2, [960, 530, 1.08]],
  [B.nleIn + .3, [960, 540, 1.0]], [B.kf, [960, 560, 1.12]], [B.hrs + .3, [1250, 470, 1.35]], [E.l04 + .3, [1250, 470, 1.38]],
  [B.codeIn + .35, [960, 540, 1.0]], [B.react, [800, 560, 1.12]], [E.l05 + .4, [800, 560, 1.14]],
  [B.skIn + .3, [960, 540, 1.0]], [B.free + .2, [960, 520, 1.12]], [E.l06 + .3, [960, 520, 1.14]],
  [B.termIn + .3, [960, 540, 1.0]], [B.ent1, [820, 420, 1.3]], [B.out1 + 1.3, [960, 560, 1.1]], [B.c2a, [960, 640, 1.22]], [E.l08 + .3, [960, 640, 1.25]],
  [B.ccIn + .3, [960, 540, 1.0]], [B.pB, [960, 470, 1.18]], [B.work + 1.0, [960, 600, 1.1]], [B.renderB, [960, 650, 1.18]],
  [B.full + .5, [960, 530, 1.0]], [B.specs + .4, [960, 530, 1.04]], [S.l11, [960, 530, 1.0]], [E.l11 + .3, [960, 530, 1.06]],
  [B.next + .45, [960, 540, 1.0]], [O0, [960, 520, 1.08]], [DUR, [960, 520, 1.1]],
]);
function camAt(t) {
  let [cx, cy, z] = CAM(clamp(t, 0, DUR)); z = Math.max(1.25, z);   // vertical: tighter framing on the action
  const hw = 960 / z, hh = 540 / z;
  return [clamp(cx, hw, 1920 - hw), clamp(cy, hh, 1080 - hh), z];
}
function blurAt(t) { const a = camAt(t - 1 / 60), b = camAt(t + 1 / 60); const v = Math.hypot((b[0] - a[0]) * b[2], (b[1] - a[1]) * b[2]) * 30; return clamp((v - 900) / 260, 0, 9); }

// ---------- UI ----------
const appIco = (s = 44) => `<img src="brand/official/claude-icon-256.png" style="width:${s}px;height:${s}px;display:block">`;
const fmt = s => `00:${String(Math.floor(s)).padStart(2, '0')}`;
function player(o) {   // a plain media player showing the rendered MP4
  const [x, y, w, h] = o.rect, vh = h - 40 - 56, vw = vh * 16 / 9, vx = (w - vw) / 2;
  return `<div class="pl" data-a="player" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${o.op == null ? 1 : o.op};${o.style || ''}">
    <div class="pt"><span>▶</span><b>ad.mp4</b><span class="pm">NoctisLaunchAd · 1920×1080 · 30 fps</span><span class="pc">–&nbsp;&nbsp;&nbsp;▢&nbsp;&nbsp;&nbsp;✕</span></div>
    <div class="pv" style="left:${vx}px;width:${vw}px;height:${vh}px"><img src="${adSrc(o.at)}" style="width:${vw}px;height:${vh}px"></div>
    <div class="pb"><span>${fmt(o.at)} / 00:10</span><div class="pbar"><i style="width:${o.at / 10 * 100}%"></i></div></div></div>`;
}
function nle(t, o) {   // the old way, drawn generically: a keyframe timeline that keeps filling up
  const kfK = seg(t, B.kf - .1, B.kf + 1.0), hrK = seg(t, B.hrs, E.l04 + .6);
  let rows = '';
  const names = [L('Car', 'Car'), L('Headlight', 'Headlight'), L('Title', 'Title'), L('Specs', 'Specs'), L('Camera', 'Camera'), L('Grain', 'Grain')];
  names.forEach((n, r) => {
    let d = ''; const cnt = 22;
    for (let i = 0; i < cnt; i++) { const at = (i + hash(r * 50 + i) * .6) / cnt; const show = seg(kfK, at * .9, at * .9 + .1); if (show <= 0) continue;
      d += `<i style="left:${at * 100}%;transform:translate(-50%,-50%) rotate(45deg) scale(${back(show, 2.4)})"></i>`; }
    rows += `<div class="nr"><span>${n}</span><div class="nk">${d}</div></div>`;
  });
  const secs = Math.floor(lerp(0, 3 * 3600 + 12 * 60, eio(hrK))), hh = Math.floor(secs / 3600), mm = Math.floor(secs / 60) % 60, ss = secs % 60;
  const aeK = back(seg(t, B.ae - .05, B.ae + .3), 2);
  return `<div class="nle" data-a="nle" style="opacity:${o};transform:scale(${.94 + .06 * back(o, 1.2)})">
    <div class="nh"><span class="nb" style="transform:scale(${.5 + .5 * aeK});opacity:${seg(t, B.ae - .05, B.ae + .1)}">After Effects</span><span>${L('Timeline · keyframes', 'Timeline · keyframes')}</span>
      <span class="nclock" data-a="clock" style="opacity:${seg(t, B.hrs - .1, B.hrs + .1)}">⏱ ${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}</span></div>
    <div class="nbody">${rows}<div class="nph" style="left:${180 + 1180 * ((t * .35) % 1)}px"></div></div></div>`;
}
const CODE = [
  ['k', "import"], ['p', " {Interactive, interpolate, useCurrentFrame} "], ['k', "from"], ['s', " 'remotion'"], ['n', ';\n'],
  ['n', '\n'], ['k', 'const'], ['f', ' VelocityInner'], ['n', ' = () => {\n  '], ['k', 'const'], ['n', ' frame = '], ['f', 'useCurrentFrame'], ['n', '();\n  '], ['k', 'return'], ['n', ' (\n    <'],
  ['t', 'Car'], ['a', '\n      name'], ['n', '='], ['s', '"Noctis Ø1 at speed"'], ['a', '\n      wheelSpeed'], ['n', '={'], ['c', '38'], ['n', '}'], ['a', '\n      lineColor'], ['n', '='], ['s', '"#8fe3ff"'],
  ['a', '\n      style'], ['n', '={{ translate: '], ['f', 'interpolate'], ['n', '(frame, ['], ['c', '0'], ['n', ', '], ['c', '90'], ['n', '], '], ['s', "['-60px 0px', '60px 0px']"], ['n', ') }}\n    />\n  );\n};'],
];
const CODE_HTML = CODE.map(([k, s]) => `<span class="x${k}">${s.replace(/</g, '&lt;').replace(/\n/g, '<br>').replace(/ {2}/g, '&nbsp;&nbsp;')}</span>`).join('');
function codePanel(t, o) {
  const remK = back(seg(t, B.rem - .05, B.rem + .3), 2), vidK = eo(seg(t, B.vid - .1, B.vid + .35)), rK = seg(t, B.react - .05, B.react + .3);
  const at = 5.2 + ((t - B.vid) * 1.0 + 30) % 2.6;
  return `<div class="ed" data-a="code" style="opacity:${o};transform:translateX(${(1 - o) * -60}px)">
    <div class="et"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span class="ef">src/scenes/Velocity.tsx</span><span class="ex" style="opacity:${rK};transform:scale(${.6 + .4 * back(rK, 2)})">React</span></div>
    <div class="eb" data-a="codebody" style="${rK > 0 ? `box-shadow:inset 0 0 0 ${3 * rK}px rgba(155,245,59,.8)` : ''}">${CODE_HTML}</div></div>
    <div class="rchip" style="opacity:${seg(t, B.rem - .05, B.rem + .1)};transform:translate(-50%,0) scale(${.5 + .5 * remK})">Remotion</div>
    <svg class="arrow" width="140" height="60" style="opacity:${vidK}"><path d="M10 30 H120 M100 12 L124 30 L100 48" stroke="#9BF53B" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
    ${vidK > 0 ? player({ rect: SIDE, at, op: vidK, style: `transform:scale(${.9 + .1 * vidK})` }).replace('data-a="player"', 'data-a="mini"') : ''}`;
}
function skillsPanel(t, o) {
  const fK = back(seg(t, B.free - .02, B.free + .3), 2.2);
  const rows = SKILLS.map((s, i) => { const k = seg(t, B.skRem + i * .07, B.skRem + i * .07 + .2); return `<div class="sr" style="opacity:${k};transform:translateX(${(1 - eo(k)) * 30}px)"><i>◳</i>${s}</div>`; }).join('');
  return `<div class="skp" data-a="skills" style="opacity:${o};transform:scale(${.94 + .06 * back(o, 1.2)})">
    <div class="skh"><span class="dir">📁 .claude/skills/</span><span>${L('Remotion Agent Skills', 'Remotion Agent Skills')}</span><span class="cnt">${SKILLS.length}</span></div>
    <div class="skg">${rows}</div>
    <div class="free" style="opacity:${seg(t, B.free - .02, B.free + .08)};transform:translate(-50%,-50%) rotate(-8deg) scale(${lerp(2.2, 1, eo(seg(t, B.free - .02, B.free + .25)))})">FREE</div></div>`;
}
function terminal(t, o) {
  const typ = (s, a, b) => s.slice(0, Math.round(seg(t, a, b) * s.length));
  const car = Math.floor(t * 3) % 2 === 0 ? '<span class="caret" style="height:26px;background:#e6e6e6"></span>' : '';
  const outN = Math.floor(seg(t, B.out1, B.out1 + 1.0) * SKILLS.length);
  let out = '';
  if (t > B.out1) {
    out += `<div class="dim">◇ ${L('Installing Remotion agent skills', 'Installing Remotion agent skills')}…</div>`;
    const shown = SKILLS.slice(Math.max(0, outN - 4), outN);
    out += shown.map(s => `<div class="ok">✓ ${s} <span class="dim">(copied)</span></div>`).join('');
    if (t > B.out1 + 1.1) out += `<div class="ok" style="opacity:${seg(t, B.out1 + 1.1, B.out1 + 1.3)}">— Done!</div><div class="dim" data-a="free3">Remotion is free for teams of up to 3.</div>`;
  }
  return `<div class="term" data-a="term" style="left:260px;top:120px;width:1400px;height:820px;opacity:${o};transform:scale(${.94 + .06 * back(o, 1.2)})">
    <div class="tb"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span style="margin-left:12px">Terminal</span></div>
    <div class="bd"><div><span class="ps">$</span> <span data-a="cmd1">${typ(CMD1, B.c1a, B.c1b)}</span>${t < B.ent1 ? car : ''}</div>${out}
      ${t > B.c2a - .3 ? `<div style="margin-top:18px;opacity:${seg(t, B.c2a - .3, B.c2a)}"><span class="dim"># ${L('existing project?', 'existing project?')}</span></div><div><span class="ps">$</span> <span data-a="cmd2">${typ(CMD2, B.c2a, B.c2b)}</span>${t < B.ent2 + .5 && t > B.c2a - .1 ? car : ''}</div>` : ''}</div></div>`;
}
function claudeCode(t, o) {
  const n = Math.round(seg(t, B.pA, B.pB) * PROMPT.length), sent = t > B.ent3;
  const car = Math.floor(t * 2.5) % 2 === 0 ? '<span class="caret" style="height:26px;background:#e6e6e6"></span>' : '';
  const shown = PROMPT.slice(0, n).replace('/remotion-create', '<span class="slash" data-a="slash">/remotion-create</span>');
  let log = '';
  if (sent) {
    log += `<div class="ub"><span class="ps">&gt;</span> <span class="slash">/remotion-create</span>${PROMPT.slice(16)}</div>`;
    WORK.forEach((w, i) => { const a = B.work + i * .2; if (t > a) log += `<div class="wl" style="opacity:${seg(t, a, a + .12)}"><i style="color:${i === WORK.length - 1 && t < B.renderB ? '#d97757' : '#3fb950'}">●</i> <b>${w[0]}</b>(<span>${w[1]}</span>)</div>`; });
    if (t > B.renderA) { const p = seg(t, B.renderA, B.renderB), fr = Math.round(p * 300);
      log += `<div class="rb" data-a="render">${L('Rendering', 'Rendering')} <span class="bar"><i style="width:${p * 100}%"></i></span> ${fr}/300 ${p >= 1 ? '<b class="okb">✓ out/ad.mp4</b>' : ''}</div>`; }
  }
  return `<div class="term cc" data-a="cc" style="left:200px;top:90px;width:1520px;height:880px;opacity:${o};transform:scale(${.94 + .06 * back(o, 1.2)})">
    <div class="tb"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span style="margin-left:12px">Terminal — claude · ~/noctis-ad</span></div>
    <div class="bd"><div class="cch">${appIco(30)}<b>Claude Code</b><span class="dim">· Remotion skills loaded (${SKILLS.length})</span></div>
      ${!sent ? `<div class="box" data-a="prompt"><span class="ps">&gt;</span> ${shown}${car}</div>` : log}</div></div>`;
}
function fileCard(t) {   // l11: what came out
  const k = back(seg(t, B.render - .1, B.render + .35), 1.8), o = seg(t, B.render - .1, B.render + .05) * (1 - seg(t, B.next - .1, B.next + .2));
  if (o <= 0) return '';
  const ok = seg(t, B.mp4 - .05, B.mp4 + .2);
  return `<div class="fcard" data-a="card" style="opacity:${o};transform:translate(-50%,0) translateY(${(1 - k) * 60}px) scale(${.9 + .1 * k})">
    <div class="fi">MP4</div><div><b>out/ad.mp4</b><span>1920×1080 · 30 fps · 10.0 s · H.264</span></div><div class="fok" style="opacity:${ok};transform:scale(${.5 + .5 * back(ok, 2)})">✓</div></div>`;
}
function teaser(t) {   // l12 (Short): call to action → the full-length film
  const k = back(seg(t, B.nextIn, B.nextIn + .5), 1.6), o = seg(t, B.nextIn, B.nextIn + .15);
  if (o <= 0) return '';
  const ch = ['Remotion', 'Agent Skills', 'Setup', L('ഒരൊറ്റ sentence', 'One sentence'), L('ഒരു frame-നുള്ളിൽ', 'Inside a frame'), 'Edit', L('അറിയേണ്ടത്', 'Good to know')];
  const pl = .5 + .5 * Math.sin((t - B.nextIn) * 6);
  return `<div class="teaser" data-a="teaser" style="opacity:${o};transform:translateY(${(1 - k) * 80}px) scale(${.92 + .08 * k})">
    <div class="th"><span class="tk">FULL VIDEO</span><span>Claude Unlocked · #2</span><span class="tr">3:00 · step by step</span></div>
    <div class="tt">${L('മുഴുവൻ <em>step-by-step</em> video', 'The full <em>step-by-step</em> video')}</div>
    <div class="fvp"><img src="shots/ad/280.jpg"><div class="fplay" style="transform:scale(${1 + .06 * pl})">▶</div><div class="fdur">3:00</div></div>
    <div class="fch">${ch.map((c, i) => `<span style="opacity:${seg(t, B.nextIn + .4 + i * .12, B.nextIn + .55 + i * .12)}"><b>0${i + 1}</b>${c}</span>`).join('')}</div>
    <div class="fcta" style="opacity:${seg(t, w8('l12', 'full') - .1, w8('l12', 'full') + .1)}">${L('Channel-ൽ കാണൂ', 'Watch on our channel')} →</div></div>`;
}
function world(t) {
  let h = `<div class="desk"></div>`;
  // hook: the whole real ad plays in a player window
  if (t < B.nleIn + .3) {
    const k = eo(seg(t, -.2, .35)), lv = eio(seg(t, B.nleIn - .1, B.nleIn + .3));
    h += player({ rect: HOOK, at: AD_HOOK(t), op: 1 - lv, style: `transform:translateY(${(1 - k) * 80 - lv * 120}px) scale(${(.92 + .08 * k) * (1 - .1 * lv)});${k < 1 ? `filter:blur(${(1 - k) * 8}px)` : ''}` });
  }
  if (t > B.nleIn && t < B.codeIn + .3) h += nle(t, t < B.codeIn ? eo(seg(t, B.nleIn, B.nleIn + .35)) : 1 - seg(t, B.codeIn, B.codeIn + .3));
  if (t > B.codeIn && t < B.skIn + .3) h += codePanel(t, t < B.skIn ? eo(seg(t, B.codeIn, B.codeIn + .35)) : 1 - seg(t, B.skIn, B.skIn + .3));
  if (t > B.skIn && t < B.termIn + .3) h += skillsPanel(t, t < B.termIn ? eo(seg(t, B.skIn, B.skIn + .35)) : 1 - seg(t, B.termIn, B.termIn + .3));
  if (t > B.termIn && t < B.ccIn + .3) h += terminal(t, t < B.ccIn ? eo(seg(t, B.termIn, B.termIn + .35)) : 1 - seg(t, B.ccIn, B.ccIn + .3));
  if (t > B.ccIn && t < B.full + .4) h += claudeCode(t, t < B.full ? eo(seg(t, B.ccIn, B.ccIn + .35)) : 1 - seg(t, B.full, B.full + .4));
  // result: the real ad again, re-timed to her words
  if (t > B.full && t < B.next + .5) {
    const k = eio(seg(t, B.full, B.full + .5)), lv = eio(seg(t, B.next, B.next + .45));
    h += player({ rect: FULL, at: AD_RES(t)[0], op: k * (1 - lv), style: `transform:translateY(${-lv * 160}px) scale(${(.86 + .14 * k) * (1 - .12 * lv)});${t > S.l11 + .3 ? `filter:brightness(${1 - .45 * seg(t, S.l11 + .3, B.render)})` : ''}` });
    h += fileCard(t);
  }
  if (t > B.nextIn) h += teaser(t);
  return h;
}
