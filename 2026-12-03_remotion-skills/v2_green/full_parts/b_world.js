
// ---------- real material: the ad Claude rendered (v1), its edited re-render (v2), element stills from the same project ----------
const AD_N = 300;
const adSrc = (at, v2) => `shots/${v2 ? 'v2' : 'ad'}/${String(clamp(Math.floor(at * 30), 0, AD_N - 1) + 1).padStart(3, '0')}.jpg`;
const EL = n => `shots/el/${n}.png`;
const PROMPT = '/remotion-create Make a 10-second cinematic launch ad for the Noctis Ø1 electric hypercar.';
const FUP = 'Make the Ø1 crimson red and change the closing line to "Midnight, electrified."';
const CMD1 = 'npx create-video@latest --skills', CMD2 = 'npx remotion skills add';
const SKILLS = [['remotion-best-practices', 'Router for all Remotion skills'], ['remotion-captions', 'Transcribing, displaying and animating captions'], ['remotion-create', 'Create a new Remotion video'], ['remotion-docs', 'Search Remotion documentation'], ['remotion-elements', 'Reusable video components'], ['remotion-interactivity', 'Editable layers in Studio'], ['remotion-license', 'License information and FAQs'], ['remotion-maps', 'Map animation knowledge'], ['remotion-markup', 'Content, animation and effects best practices'], ['remotion-multimedia', 'Interacting with Mediabunny'], ['remotion-render', 'Export a video, still or timeline'], ['remotion-saas', 'Build an app with Remotion'], ['remotion-studio', 'Preview a Remotion video'], ['remotion-upgrade', 'Upgrade Remotion']];
const WORK = [['Skill', 'remotion-create'], ['Read', 'remotion-create/video-layout.md'], ['Read', 'remotion-markup/compositions.md'], ['Write', 'src/scenes/Ignition.tsx'], ['Write', 'src/scenes/Silhouette.tsx'], ['Write', 'src/scenes/Velocity.tsx'], ['Write', 'src/scenes/Reveal.tsx'], ['Write', 'src/components/Car.tsx'], ['Write', 'src/NoctisAd.tsx'], ['Bash', 'npx remotion render NoctisLaunchAd out/ad.mp4']];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const code = (lines) => lines.map(l => `<div>${l}</div>`).join('');
const K = (s, c) => `<span class="x${c}">${esc(s)}</span>`;
const appIco = (s = 44) => `<img src="brand/official/claude-icon-256.png" style="width:${s}px;height:${s}px;display:block">`;
const fmt = s => `00:${String(Math.floor(s)).padStart(2, '0')}`;
const pop = (t, a, d = .35, s = 2) => back(seg(t, a, a + d), s);
const fin = (t, a, d = .25) => seg(t, a, a + d);

function player(o) {   // a plain media player showing the rendered MP4
  const [x, y, w, h] = o.rect, vh = h - 40 - 56, vw = vh * 16 / 9, vx = (w - vw) / 2;
  return `<div class="pl" data-a="${o.id || 'player'}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${o.op == null ? 1 : o.op};${o.style || ''}">
    <div class="pt"><span>▶</span><b>${o.name || 'ad.mp4'}</b><span class="pm">NoctisLaunchAd · 1920×1080 · 30 fps</span><span class="pc">–&nbsp;&nbsp;&nbsp;▢&nbsp;&nbsp;&nbsp;✕</span></div>
    <div class="pv" style="left:${vx}px;width:${vw}px;height:${vh}px"><img src="${adSrc(o.at, o.v2)}" style="width:${vw}px;height:${vh}px"></div>
    <div class="pb"><span>${fmt(o.at)} / 00:10</span><div class="pbar"><i style="width:${o.at / 10 * 100}%"></i></div></div></div>`;
}
const card = (cls, x, y, w, h, o, inner, extra = '') => `<div class="${cls}" style="left:${x}px;top:${y}px;width:${w}px;${h ? `height:${h}px;` : ''}opacity:${o};transform:translateY(${(1 - o) * 40}px) scale(${.96 + .04 * o});${extra}">${inner}</div>`;
const winHead = (title, dark = true) => `<div class="et"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span class="ef">${title}</span></div>`;

// ===================== scenes =====================
// S1 hook — the whole real ad plays; then the roadmap of the film
function sHook(t, o) {
  let h = '';
  const k = eo(seg(t, -.2, .35)), sh = eio(seg(t, B.adEnd - .3, B.adEnd + .5));
  const r = [lerp(160, 1060, sh), lerp(30, 250, sh), lerp(1600, 760, sh), lerp(996, 474, sh)];
  h += player({ rect: r, at: AD_HOOK(t), op: o, style: `transform:translateY(${(1 - k) * 80}px) scale(${.92 + .08 * k});${k < 1 ? `filter:blur(${(1 - k) * 8}px)` : ''}` });
  if (t > S.f03 - .1) {
    const items = [['01', 'Remotion'], ['02', 'Agent Skills'], ['03', 'Setup'], ['04', L('ഒരൊറ്റ sentence', 'One sentence')], ['05', L('ഒരു frame-നുള്ളിൽ', 'Inside a frame')], ['06', L('Edit', 'Edit')], ['07', L('അറിയേണ്ടത്', 'Good to know')]];
    h += `<div class="road" data-a="road" style="opacity:${o * fin(t, S.f03 + .2)}">${items.map((it, i) => { const kk = pop(t, S.f03 + .4 + i * .18, .3, 1.6); return `<div class="ri" style="opacity:${fin(t, S.f03 + .4 + i * .18, .15)};transform:translateX(${(1 - kk) * -40}px)"><b>${it[0]}</b>${it[1]}</div>`; }).join('')}</div>`;
  }
  return h;
}
// S2 what Remotion is: React components → frames → MP4
function sRemotion(t, o) {
  const a = S.f04, k1 = pop(t, a + .1), k2 = fin(t, at('f04', .35)), k3 = fin(t, at('f04', .6));
  const strip = Array.from({ length: 7 }, (_, i) => `<div class="fs" style="opacity:${fin(t, at('f04', .62) + i * .07, .2)}"><img src="${adSrc(1 + i * 1.3)}"></div>`).join('');
  return card('scn', 0, 0, 1920, 1080, o, `
    <div class="bigt" style="transform:scale(${.6 + .4 * k1});opacity:${fin(t, a)}">Remotion</div>
    <div class="flow" style="opacity:${k2}"><div class="fbox react" data-a="reactbox">&lt;Video /&gt;<span>React components</span></div>
      <svg width="120" height="40"><path d="M5 20 H100 M84 6 L104 20 L84 34" stroke="#9BF53B" stroke-width="6" fill="none" stroke-linecap="round"/></svg>
      <div class="fstrip" style="opacity:${k3}">${strip}</div>
      <svg width="120" height="40" style="opacity:${k3}"><path d="M5 20 H100 M84 6 L104 20 L84 34" stroke="#9BF53B" stroke-width="6" fill="none" stroke-linecap="round"/></svg>
      <div class="fbox mp4" style="opacity:${fin(t, at('f04', .85))}">MP4</div></div>`);
}
// S3 composition (real Root.tsx) + the 300-frame strip in 3D
function sComp(t, o) {
  const hl = (w, f) => t > at('f05', f) - .05 && t < E.f06 + .2 ? ' class="hlw"' : '';
  const src = code([
    `${K('<', 'n')}${K('Composition', 't')}`,
    `&nbsp;&nbsp;${K('id', 'a')}=${K('"NoctisLaunchAd"', 's')}`,
    `&nbsp;&nbsp;${K('component', 'a')}={${K('NoctisAd', 'f')}}`,
    `&nbsp;&nbsp;<span${hl('w', .55)}>${K('width', 'a')}={${K('1920', 'c')}}</span>`,
    `&nbsp;&nbsp;<span${hl('h', .66)}>${K('height', 'a')}={${K('1080', 'c')}}</span>`,
    `&nbsp;&nbsp;<span${hl('f', .78)}>${K('fps', 'a')}={${K('30', 'c')}}</span>`,
    `&nbsp;&nbsp;<span${hl('d', .9)}>${K('durationInFrames', 'a')}={${K('300', 'c')}}</span>`,
    `${K('/>', 'n')}`]);
  const ko = fin(t, S.f05 - .2, .3);
  // the strip: every 10th real frame on a curved 3D rail; a counter runs to 300
  const n = 30, p = eio(seg(t, S.f06, E.f06 - .4)), rot = lerp(-12, 0, eio(seg(t, S.f06 - .4, E.f06)));
  const cnt = Math.round(300 * p), secs = (cnt / 30).toFixed(1);
  const cards = Array.from({ length: n }, (_, i) => { const on = i / n <= p + .001; const x = (i - n / 2) * 150;
    return `<i style="transform:translate3d(${x}px,0,${-Math.abs(i - n / 2) * 18}px) rotateY(${rot}deg);opacity:${on ? 1 : .18}"><img src="${adSrc(i / 3)}"></i>`; }).join('');
  return `<div class="cc2" style="opacity:${o * ko}">${card('ed2', 120, 120, 820, 0, 1, winHead('src/Root.tsx') + `<div class="eb2" data-a="rootcode">${src}</div>`)}
    <div class="spec" style="opacity:${fin(t, at('f05', .5))}"><div><b>1920</b>×<b>1080</b></div><div><b>30</b> fps</div><div><b>${cnt}</b> frames</div><div class="eq" style="opacity:${fin(t, at('f06', .62))}">= <b>${secs}</b> s</div></div>
    <div class="rail" style="opacity:${fin(t, S.f06 - .3, .4)}"><div class="rail3">${cards}</div></div></div>`;
}
// S4 one frame is a web page
function sFrame(t, o) {
  const k = eio(seg(t, S.f07, S.f07 + .8)), tg = fin(t, at('f07', .45), .3);
  const tags = [['&lt;Car/&gt;', 350, 470, 1220, 390], ['&lt;Stat/&gt; ×3', 120, 100, 1680, 190], ['&lt;Streaks/&gt;', 60, 330, 520, 110], ['&lt;Road/&gt;', 0, 890, 1920, 40]];
  return card('scn', 0, 0, 1920, 1080, o, `<div class="bwin" style="transform:perspective(1400px) rotateY(${lerp(-35, 0, k)}deg) scale(${lerp(.55, 1, k)})">
      <div class="tabs"><div class="tab">Velocity · frame 60</div></div><div class="tool"><span>←</span><span>→</span><span>⟳</span><div class="addr">localhost:3000/Velocity?frame=60</div></div>
      <div class="bview"><img src="${EL('Velocity')}" style="width:100%">${tags.map(([l, x, y, w, h]) => `<div class="dom" style="left:${x * .698}px;top:${y * .698}px;width:${w * .698}px;height:${h * .698}px;opacity:${tg}"><span>${l}</span></div>`).join('')}</div></div>`);
}
// S5 useCurrentFrame: a live counter driving the frame
function sUCF(t, o) {
  const fr = Math.floor(clamp((t - S.f08) / DURS.f08, 0, 1) * 89);
  return card('scn', 0, 0, 1920, 1080, o, `<div class="codebig" data-a="ucf">${K('const', 'k')} frame = ${K('useCurrentFrame', 'f')}();</div>
    <div class="ctr" style="transform:scale(${1 + .04 * Math.sin(t * 20)})">frame <b>${fr}</b></div>
    <div class="mini"><img src="${adSrc(5 + fr / 30)}"></div>`);
}
// S6 interpolate: the real line, the real values, the car moving on a ruler
function sInterp(t, o) {
  const p = clamp((t - at('f09', .45)) / (E.f09 - at('f09', .45)), 0, 1), fr = Math.round(p * 90), px = lerp(-60, 60, p);
  const sc = 4;   // magnified ×4 so the 120 px of travel reads on screen
  return card('scn', 0, 0, 1920, 1080, o, `<div class="codebig sm">${K('translate', 'a')}: ${K('interpolate', 'f')}(frame, [${K('0', 'c')}, ${K('90', 'c')}], [${K("'-60px 0px'", 's')}, ${K("'60px 0px'", 's')}])</div>
    <div class="ruler"><div class="rt">${Array.from({ length: 13 }, (_, i) => `<i style="left:${i / 12 * 100}%"><span>${-60 + i * 10}</span></i>`).join('')}</div>
      <div class="rcar" style="left:${50 + px * sc / 1440 * 100}%"><img src="${EL('Car')}"></div><div class="rmark" style="left:${50 + px * sc / 1440 * 100}%"></div></div>
    <div class="rlab">frame <b>${fr}</b> → <b>${px.toFixed(0)} px</b> <span>${L('(×4 zoom)', '(shown ×4)')}</span></div>`);
}
// S7 render: the frames fly into one file
function sRender(t, o) {
  const p = eio(seg(t, S.f10 + .3, E.f10 - .3));
  const fr = Array.from({ length: 16 }, (_, i) => { const q = clamp(p * 1.6 - i * .04, 0, 1);
    return `<i style="transform:translate3d(${lerp(-640 + (i % 8) * 70, 560, q)}px,${lerp(-200 + Math.floor(i / 8) * 260, 0, q)}px,${lerp(-i * 10, 0, q)}px) scale(${lerp(1, .15, q)});opacity:${1 - seg(q, .85, 1)}"><img src="${adSrc(i * .6)}"></i>`; }).join('');
  const f = fin(t, at('f10', .7));
  return card('scn', 0, 0, 1920, 1080, o, `<div class="fly">${fr}</div><div class="mp4f" style="opacity:${f};transform:scale(${.6 + .4 * back(f, 1.8)})"><div class="fi">MP4</div><b>out/ad.mp4</b><span>300 frames · H.264 · 6.9 MB</span></div>`);
}
// S8 rules Claude would have to know (from the skills' own guidance)
function sRules(t, o) {
  const R = [[L('CSS animation വേണ്ട; useCurrentFrame', 'No CSS animations: useCurrentFrame'), 0], [L('interpolate + Easing.bezier', 'interpolate + Easing.bezier'), 1], ['TransitionSeries timing', 2], [L('Safe areas, text sizes', 'Safe areas, text sizes'), 3], [L('Compositions register ചെയ്യുക', 'Register compositions'), 4]];
  return card('scn', 0, 0, 1920, 1080, o, `<div class="claudeq">${appIco(150)}<b style="opacity:${fin(t, at('f11', .5))}">?</b></div>
    ${R.map(([s, i]) => { const k = pop(t, S.f11 + .3 + i * .35, .4, 1.8); return `<div class="rule" style="left:${[1040, 1080, 1000, 1110, 1030][i]}px;top:${200 + i * 140}px;opacity:${fin(t, S.f11 + .3 + i * .35, .2)};transform:scale(${.6 + .4 * k}) rotate(${(hash(i) - .5) * 6}deg)">${s}</div>`; }).join('')}`);
}
// S9 a skill is an instruction file (real SKILL.md head of remotion-create)
function sSkillMd(t, o) {
  const k = fin(t, S.f12 + .3, .4), arrow = fin(t, at('f12', .6));
  const md = code([`<span class="xn">---</span>`, `${K('name', 'a')}: remotion-create`, `${K('description', 'a')}: Create a new Remotion video`, `<span class="xn">---</span>`, ``, `${K('## Scaffold a project', 't')}`, `npx create-video@latest --yes --blank`, ``, `${K('## Designing a video', 't')}`, `Follow Remotion React Markup Best Practices`, `(remotion-markup skill) and Video Layout Rules…`]);
  return card('scn', 0, 0, 1920, 1080, o, card('ed2', 180, 150, 900, 0, k, winHead('.claude/skills/remotion-create/SKILL.md') + `<div class="eb2 md">${md}</div>`) +
    `<svg class="arr2" style="opacity:${arrow}" width="200" height="60"><path d="M10 30 H170 M150 12 L174 30 L150 48" stroke="#9BF53B" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="claudeR" style="opacity:${arrow};transform:scale(${.7 + .3 * pop(t, at('f12', .6))})">${appIco(130)}<span>${L('Claude വായിക്കുന്നു', 'Claude reads it')}</span></div>`);
}
// S10 the 14 skills (real names + descriptions)
function sSkills(t, o) {
  const fK = fin(t, at('f13', .55), .12);
  const on = new Set(); let focus = [];
  if (t > S.f14 - .1 && t < S.f15 - .2) focus = ['remotion-create', 'remotion-markup', 'remotion-render'];
  if (t > S.f15 - .2) focus = ['remotion-captions', 'remotion-maps', 'remotion-studio'];
  focus.forEach(f => on.add(f));
  const rows = SKILLS.map(([s, d], i) => { const k = fin(t, S.f13 + i * .07, .2), f = on.has(s);
    return `<div class="sr2${f ? ' on' : ''}" ${f ? `data-a="sk_${s}"` : ''} style="opacity:${k * (focus.length && !f ? .35 : 1)};transform:translateX(${(1 - eo(k)) * 30}px)"><i>◳</i><div><b>${s}</b><span>${d}</span></div></div>`; }).join('');
  return `<div class="skp2" data-a="skills" style="opacity:${o};transform:scale(${.95 + .05 * o})">
    <div class="skh"><span class="dir">📁 .claude/skills/</span><span>Remotion Agent Skills</span><span class="cnt">14</span></div><div class="skg2">${rows}</div>
    <div class="free" style="opacity:${fK * (1 - seg(t, S.f14 - .3, S.f14))};transform:translate(-50%,-50%) rotate(-8deg) scale(${lerp(2.2, 1, eo(seg(t, at('f13', .55), at('f13', .55) + .25)))})">FREE</div></div>`;
}
// S11 setup terminal (real output lines)
function sTerm(t, o) {
  const typ = (s, a, b) => s.slice(0, Math.round(seg(t, a, b) * s.length));
  const c1a = at('f16', .3), c1b = c1a + 1.4, ent1 = c1b + .1, out1 = ent1 + .2, c2a = at('f18', .35), c2b = c2a + 1.1;
  const car = Math.floor(t * 3) % 2 === 0 ? '<span class="caret" style="height:26px;background:#e6e6e6"></span>' : '';
  const outN = Math.floor(seg(t, out1, out1 + 2.2) * 14);
  let out = '';
  if (t > out1) { out += `<div class="dim">◇ Installing Remotion agent skills…</div>` + SKILLS.slice(Math.max(0, outN - 6), outN).map(([s]) => `<div class="ok">✓ ${s} <span class="dim">(copied) → ./.agents/skills/${s}</span></div>`).join('');
    if (t > out1 + 2.3) out += `<div class="ok" style="opacity:${fin(t, out1 + 2.3, .2)}">— Done!  Review skills before use; they run with full agent permissions.</div><div class="dim">Copied to noctis-ad.</div>`; }
  return `<div class="term" data-a="term" style="left:200px;top:110px;width:1520px;height:840px;opacity:${o};transform:scale(${.95 + .05 * o})">
    <div class="tb"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span style="margin-left:12px">Terminal</span></div>
    <div class="bd"><div><span class="ps">$</span> <span data-a="cmd1">${typ(CMD1, c1a, c1b)}</span>${t < ent1 ? car : ''}</div>${out}
    ${t > c2a - .3 ? `<div style="margin-top:16px"><span class="dim"># existing project</span></div><div><span class="ps">$</span> <span data-a="cmd2">${typ(CMD2, c2a, c2b)}</span>${t > c2a - .1 ? car : ''}</div>` : ''}</div></div>`;
}
// S12 the real run in Claude Code: prompt → reads skill → scenes → element → timing math → render
function sClaude(t, o) {
  const pA = at('f19', .3), pB = E.f19 - .1, sent = t > pB + .15;
  const n = Math.round(seg(t, pA, pB) * PROMPT.length), car = Math.floor(t * 2.5) % 2 === 0 ? '<span class="caret" style="height:26px;background:#e6e6e6"></span>' : '';
  const shown = PROMPT.slice(0, n).replace('/remotion-create', '<span class="slash">/remotion-create</span>');
  let body = !sent ? `<div class="box" data-a="prompt"><span class="ps">&gt;</span> ${shown}${car}</div>` : `<div class="ub"><span class="ps">&gt;</span> <span class="slash">/remotion-create</span>${PROMPT.slice(16)}</div>`;
  if (sent) { const steps = [[S.f20, 0], [S.f20 + .5, 1], [at('f20', .6), 2], [S.f21 + .3, 3], [at('f21', .45), 4], [at('f21', .6), 5], [at('f21', .78), 6], [S.f22, 7], [S.f23, 8], [S.f24 + .2, 9]];
    body += steps.filter(([a]) => t > a).map(([a, i]) => `<div class="wl" style="opacity:${fin(t, a, .12)}"><i style="color:${i === 9 && t < E.f24 ? '#d97757' : '#3fb950'}">●</i> <b>${WORK[i][0]}</b>(<span>${WORK[i][1]}</span>)</div>`).join(''); }
  let side = '';
  // f20: the layout rules it read (from its report: headlines ≥84 px, wordmark 150 px, safe areas)
  if (t > S.f20 && t < S.f21) side = card('side', 1110, 150, 700, 0, fin(t, S.f20 + .2) * (1 - seg(t, S.f21 - .3, S.f21)), `<div class="sh">video-layout.md</div><div class="sl">✓ ${L('Safe area-ക്കുള്ളിൽ', 'Inside the safe area')}</div><div class="sl">✓ Headlines ≥ <b>84 px</b></div><div class="sl">✓ Wordmark <b>150 px</b></div><div class="sl">✓ Labels ≥ <b>44 px</b></div>`);
  // f21: the four real scenes
  if (t > S.f21 && t < S.f22) { const sc = ['Ignition', 'Silhouette', 'Velocity', 'Reveal'], w = [.0, .45, .6, .78];
    side = `<div class="scg" style="opacity:${1 - seg(t, S.f22 - .3, S.f22)}">${sc.map((s, i) => { const k = pop(t, at('f21', w[i]) + (i ? 0 : .3), .35, 1.8); return `<div class="sct" style="opacity:${fin(t, at('f21', w[i]) + (i ? 0 : .3), .15)};transform:scale(${.6 + .4 * k})"><img src="${EL(s)}"><b>${s}.tsx</b></div>`; }).join('')}</div>`; }
  // f22: the Car element and its props
  if (t > S.f22 && t < S.f23) side = card('side el', 1050, 130, 780, 0, fin(t, S.f22) * (1 - seg(t, S.f23 - .3, S.f23)), `<div class="sh">&lt;Car /&gt; · SVG element</div><div class="elimg"><img src="${EL('Car')}"></div>
    <div class="props">${['drawIn', 'wheelSpeed', 'bodyColor', 'lineColor', 'tailColor'].map((p, i) => `<span style="opacity:${fin(t, at('f22', .45) + i * .15, .15)}">${p}</span>`).join('')}</div>`);
  // f23: the timeline math in 3D
  if (t > S.f23 - .1 && t < S.f24) { const segs = [90, 90, 90, 75], col = ['#5fd0ff', '#9BF53B', '#ffb347', '#ff6b8b'], fold = eio(seg(t, at('f23', .62), at('f23', .9)));
    let x = 0; const bars = segs.map((d, i) => { const w = d * 2.4, left = x; x += (d - 15 * fold * (i < 3 ? 1 : 0)) * 2.4; const k = fin(t, at('f23', .2 + i * .1), .15);
      return `<div class="tbar" style="left:${left}px;width:${w}px;background:${col[i]};opacity:${k};transform:translateY(${i * 6}px)"><b>${d}</b></div>`; }).join('');
    const tot = Math.round(lerp(345, 300, fold));
    side = `<div class="tl3" style="opacity:${fin(t, S.f23 - .1) * (1 - seg(t, S.f24 - .3, S.f24))}"><div class="tl3i">${bars}${fold > 0 ? Array.from({ length: 3 }, (_, i) => `<div class="fade" style="left:${(90 * (i + 1) - 15 * (i + 1) * fold) * 2.4}px;opacity:${fold}">15</div>`).join('') : ''}</div>
      <div class="tsum"><b>${tot}</b> frames${fold > .98 ? ' = <em>10.0 s</em> ✓' : ''}</div></div>`; }
  // f24: render log (its real final lines)
  let rl = '';
  if (t > at('f24', .3)) { const p = seg(t, at('f24', .3), E.f24 + .6), fr = Math.round(p * 300);
    rl = `<div class="rb" data-a="render">Encoded <b>${fr}/300</b> <span class="bar"><i style="width:${p * 100}%"></i></span>${p >= 1 ? ' <b class="okb">○ out/ad.mp4 6.9 MB</b>' : ''}</div>`; }
  return `<div class="term cc" data-a="cc" style="left:${side ? 80 : 200}px;top:90px;width:${side ? 960 : 1520}px;height:880px;opacity:${o};transform:scale(${.95 + .05 * o})">
    <div class="tb"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span style="margin-left:12px">Terminal — claude · ~/noctis-ad</span></div>
    <div class="bd"><div class="cch">${appIco(30)}<b>Claude Code</b><span class="dim">· 14 Remotion skills</span></div>${body}${rl}</div></div>${side}`;
}
// S13 one frame, exploded into its real layers (code-rendered 3D)
function sLayers(t, o) {
  const ex = eio(seg(t, S.f25 + .2, at('f26', .15))), cam = t - S.f25;
  const ry = lerp(0, -38, ex) + Math.sin(cam * .35) * 6, rx = lerp(0, 18, ex);
  const lay = [
    ['bg', `<div class="lbg"></div>`, L('Background', 'Background'), at('f26', .05)],
    ['streaks', `<div class="lst">${Array.from({ length: 24 }, (_, i) => `<i style="left:${hash(i) * 90}%;top:${15 + hash(i + 9) * 70}%;width:${12 + hash(i + 3) * 25}%"></i>`).join('')}</div>`, 'Speed streaks', at('f26', .32)],
    ['car', `<img src="${EL('Car')}" style="position:absolute;left:0;top:0;width:100%">`, 'Car (SVG)', at('f26', .6)],
    ['specs', `<div class="lsp"><span>1.9<small>s</small></span><span>1,500<small>kW</small></span><span>640<small>km</small></span></div>`, 'Specs', at('f26', .8)],
    ['grain', `<div class="lgr"></div>`, 'Film grain', at('f27', .2)],
    ['bars', `<div class="llb"></div>`, 'Letterbox', at('f27', .35)],
  ];
  const n = lay.length;
  const planes = lay.map(([k, html, lab, la], i) => { const z = (i - (n - 1) / 2) * 150 * ex; const hi = t > la && t < la + 1.4;
    return `<div class="pln${hi ? ' hi' : ''}" style="transform:translateZ(${z}px)">${html}<span class="plab" style="opacity:${fin(t, la, .2)}">${lab}</span></div>`; }).join('');
  const reactK = fin(t, at('f27', .6), .3);
  return `<div class="l3d" style="opacity:${o}"><div class="l3s" style="transform:rotateX(${rx}deg) rotateY(${ry}deg)">${planes}</div>
    <div class="rtag" style="opacity:${reactK};transform:translate(-50%,0) scale(${.7 + .3 * pop(t, at('f27', .6))})">${L('6 layers · എല്ലാം React', '6 layers · all React')}</div></div>`;
}
// S14 the edit: one follow-up → a two-line diff → re-render (real)
function sEdit(t, o) {
  const pA = S.f28 + .3, pB = E.f28 + .15, n = Math.round(seg(t, pA, pB + .6) * FUP.length);
  const diff = t > S.f30 - .2;
  const k = fin(t, S.f29 + .4, .4), wipe = eio(seg(t, at('f30', .55), at('f30', .85)));
  const left = card('term cc', 80, 110, 900, 820, 1, `<div class="tb"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span style="margin-left:12px">Terminal — claude · ~/noctis-ad</span></div>
    <div class="bd"><div class="box" data-a="fup"><span class="ps">&gt;</span> ${esc(FUP.slice(0, n))}</div>
    ${diff ? `<div class="diff" style="opacity:${fin(t, S.f30 - .2)}"><div class="dh">src/scenes/Reveal.tsx <span>2 lines</span></div>
      <div class="dm">- NOCTIS &lt;span style={{color: '#8fe3ff'}}&gt;Ø1&lt;/span&gt;</div><div class="dp">+ NOCTIS &lt;span style={{color: '#dc143c'}}&gt;Ø1&lt;/span&gt;</div>
      <div class="dm">- Silence, accelerated.</div><div class="dp">+ Midnight, electrified.</div></div>
      <div class="rb" style="opacity:${fin(t, at('f30', .5))}">⏱ re-render <b>1 m 2 s</b> · Encoded 300/300</div>` : ''}</div>`);
  const pr = `<div class="ba" data-a="ba" style="opacity:${k}"><div class="bai"><img src="${adSrc(9.5)}"><div class="baw" style="clip-path:inset(0 ${(1 - wipe) * 100}% 0 0)"><img src="${adSrc(9.5, true)}"></div>${wipe > 0 && wipe < 1 ? `<div class="wline" style="left:${wipe * 100}%"></div>` : ''}</div>
    <div class="bal"><span>v1</span><span style="opacity:${wipe}">v2 · follow-up</span></div></div>`;
  return `<div style="opacity:${o}">${left}${pr}</div>`;
}
// S15 good to know: invented specs + licence
function sNotes(t, o) {
  const sp = t < S.f32 - .1;
  if (sp) { const st = fin(t, at('f31', .5), .1);
    return card('scn', 0, 0, 1920, 1080, o, `<div class="inv"><img src="${adSrc(6.4)}"><div class="stamp2" style="opacity:${st};transform:translate(-50%,-50%) rotate(-8deg) scale(${lerp(2.2, 1, eo(seg(t, at('f31', .5), at('f31', .5) + .25)))})">${L('Claude ഉണ്ടാക്കിയ specs', 'INVENTED SPECS')}</div></div>`); }
  const k = fin(t, S.f32, .35);
  return card('scn', 0, 0, 1920, 1080, o, `<div class="lic" style="opacity:${k}"><div class="lh">Remotion · License</div>
    <div class="lr ok"><b>Free</b><span>${L('Individuals + 3 പേര് വരെയുള്ള companies', 'Individuals + companies of up to 3 people')}</span></div>
    <div class="lr co" style="opacity:${fin(t, at('f32', .62), .3)}"><b>Company license</b><span>${L('അതിൽ കൂടുതൽ ആളുകളുണ്ടെങ്കിൽ', 'Bigger teams')}</span></div><div class="ls">remotion.dev/docs/license</div></div>`);
}
// S16 recap
function sRecap(t, o) {
  const tiles = [['Remotion', 'React → MP4'], ['Agent Skills', L('14 free skills', '14 free skills')], [L('ഒരു sentence', 'One sentence'), '/remotion-create']];
  return card('scn', 0, 0, 1920, 1080, o, `<div class="recap">${tiles.map(([a, b], i) => { const k = pop(t, S.f33 + .2 + i * .55, .4, 1.8); return `<div class="rt2" style="opacity:${fin(t, S.f33 + .2 + i * .55, .15)};transform:scale(${.6 + .4 * k})"><b>${a}</b><span>${b}</span></div>${i < 2 ? `<em style="opacity:${fin(t, S.f33 + .5 + i * .55)}">+</em>` : ''}`; }).join('')}</div>
    ${player({ rect: [560, 470, 800, 500], at: clamp((t - at('f33', .7)) * 2 + 7.5, 0, 9.99), op: fin(t, at('f33', .7), .3), id: 'recapP' })}`);
}
function teaser(t) {   // next episode (Blender connector)
  const k = back(seg(t, B.nextIn, B.nextIn + .5), 1.6), o = seg(t, B.nextIn, B.nextIn + .15);
  if (o <= 0) return '';
  const u = t - B.nextIn, a = u * 40;
  const box = (w, h, d, x, y, z, c) => { const f = (tf, ww, hh, cc) => `<i style="width:${ww}px;height:${hh}px;margin:${-hh / 2}px 0 0 ${-ww / 2}px;transform:translate3d(${x}px,${y}px,${z}px) ${tf};background:${cc}"></i>`;
    return f(`translateZ(${d / 2}px)`, w, h, c[0]) + f(`rotateY(180deg) translateZ(${d / 2}px)`, w, h, c[0]) + f(`rotateY(90deg) translateZ(${w / 2}px)`, d, h, c[1]) + f(`rotateY(-90deg) translateZ(${w / 2}px)`, d, h, c[1]) + f(`rotateX(90deg) translateZ(${h / 2}px)`, w, d, c[2]); };
  const boat = box(300, 46, 110, 0, 40, 0, ['#6b4a2b', '#5a3d22', '#7d5835']) + box(200, 70, 90, 0, -18, 0, ['#c9a46a', '#b38f58', '#3d6b3a']) + box(70, 40, 70, 110, -6, 0, ['#c9a46a', '#b38f58', '#3d6b3a']);
  return `<div class="teaser" data-a="teaser" style="opacity:${o};transform:translateY(${(1 - k) * 80}px) scale(${.92 + .08 * k})">
    <div class="th"><span class="tk">${L('അടുത്തത്', 'NEXT')}</span><span>Claude Unlocked · #3</span><span class="tr">Blender × Claude</span></div>
    <div class="tt">${L('Claude ഒരു <em>3D scene</em> build ചെയ്യുന്നു', 'Claude builds a <em>3D scene</em>')}</div>
    <div class="tp3"><div class="grid3"></div><div class="sc3" style="transform:rotateX(-18deg) rotateY(${a}deg)">${boat}</div><div class="tc">${L('ഒരു sentence → 3D', 'one sentence → 3D')}</div></div></div>`;
}

// ---------- scene schedule ----------
const SC = [
  { a: -1, b: S.f04 - .2, fn: sHook, key: 'player' },
  { a: S.f04 - .4, b: S.f05 - .2, fn: sRemotion, key: 'reactbox' },
  { a: S.f05 - .4, b: S.f07 - .2, fn: sComp, key: 'rootcode' },
  { a: S.f07 - .4, b: S.f08 - .2, fn: sFrame },
  { a: S.f08 - .4, b: S.f09 - .2, fn: sUCF, key: 'ucf' },
  { a: S.f09 - .4, b: S.f10 - .2, fn: sInterp },
  { a: S.f10 - .4, b: S.f11 - .3, fn: sRender },
  { a: S.f11 - .5, b: S.f12 - .2, fn: sRules },
  { a: S.f12 - .4, b: S.f13 - .2, fn: sSkillMd },
  { a: S.f13 - .4, b: S.f16 - .3, fn: sSkills, key: 'skills' },
  { a: S.f16 - .5, b: S.f19 - .3, fn: sTerm, key: 'term' },
  { a: S.f19 - .5, b: S.f25 - .3, fn: sClaude, key: 'cc' },
  { a: S.f25 - .5, b: S.f28 - .3, fn: sLayers },
  { a: S.f28 - .5, b: S.f31 - .3, fn: sEdit, key: 'fup' },
  { a: S.f31 - .5, b: S.f33 - .3, fn: sNotes },
  { a: S.f33 - .5, b: B.next + .3, fn: sRecap },
];
const XF = .35;
const CHAP = [
  { a: S.f04 - .3, b: S.f11 - .4, no: '01', nm: 'Remotion' }, { a: S.f11 - .4, b: S.f16 - .4, no: '02', nm: 'Agent Skills' }, { a: S.f16 - .4, b: S.f19 - .4, no: '03', nm: 'Setup' },
  { a: S.f19 - .4, b: S.f25 - .4, no: '04', nm: L('ഒരൊറ്റ sentence', 'One sentence') }, { a: S.f25 - .4, b: S.f28 - .4, no: '05', nm: L('ഒരു frame-നുള്ളിൽ', 'Inside a frame') },
  { a: S.f28 - .4, b: S.f31 - .4, no: '06', nm: 'Edit' }, { a: S.f31 - .4, b: S.f33 - .4, no: '07', nm: L('അറിയേണ്ടത്', 'Good to know') }];
window.CHAPTERS = CHAP.map(c => ({ t: c.a, no: c.no, nm: c.nm }));

// ---------- events for the mixer ----------
const EV = [];
for (const id of ORDER) EV.push({ t: S[id], type: 'vo', id });
EV.push({ t: .02, type: 'drums' }, { t: .02, type: 'impact' }, { t: .12, type: 'slam' });
SC.slice(1).forEach(s => EV.push({ t: s.a + .1, type: 'swish' }));
CHAP.forEach(c => EV.push({ t: c.a, type: 'chapter' }));
[at('f05', .55), at('f05', .66), at('f05', .78), at('f05', .9)].forEach(x => EV.push({ t: x, type: 'pop' }));
for (let i = 0; i < 5; i++) EV.push({ t: S.f11 + .3 + i * .35, type: 'pop' });
for (let i = 0; i < 14; i++) EV.push({ t: S.f13 + i * .07, type: 'tick' });
EV.push({ t: at('f13', .55) - .02, type: 'stamp' }, { t: at('f10', .7), type: 'chime' });
{ const c1a = at('f16', .3); for (let i = 0; i < 14; i++) EV.push({ t: c1a + i * .1, type: 'key' }); EV.push({ t: c1a + 1.5, type: 'enter' }, { t: c1a + 4.1, type: 'done' });
  const c2a = at('f18', .35); for (let i = 0; i < 12; i++) EV.push({ t: c2a + i * .09, type: 'key' }); }
{ const pA = at('f19', .3), pB = E.f19 - .1; for (let i = 0; i < 26; i++) EV.push({ t: pA + (pB - pA) * i / 25, type: 'key' }); EV.push({ t: pB + .15, type: 'enter' }); }
EV.push({ t: E.f24 + .6, type: 'chime' }, { t: at('f31', .5) - .02, type: 'stamp' }, { t: at('f30', .55), type: 'wipe', d: 1.0 });
{ const pA = S.f28 + .3; for (let i = 0; i < 20; i++) EV.push({ t: pA + i * .1, type: 'key' }); }
for (let i = 0; i < 3; i++) EV.push({ t: S.f33 + .2 + i * .55, type: 'pop' });
EV.push({ t: B.next, type: 'swish' }, { t: B.nextIn, type: 'pop' });
EV.push({ t: O0 + OU(.25), type: 'leap' }, { t: O0 + OU(.9), type: 'thud' }, { t: O0 + OU(1.0), type: 'resolve' }, { t: O0 + OU(1.75), type: 'logo' }, { t: O0 + OU(2.55), type: 'btn' }, { t: O0 + OU(2.7), type: 'btn' }, { t: O0 + OU(2.85), type: 'btn' }, { t: O0 + OU(3.55), type: 'click' }, { t: O0 + OU(3.6), type: 'like' }, { t: O0 + OU(4.25), type: 'click' }, { t: O0 + OU(4.3), type: 'subscribe' });

// ---------- mascot stations ----------
const ST = [{ t: .75, key: 'player', fx: .9, px: 1.4, from: { x: 1700, y: -60 } }];
SC.slice(1).forEach(s => { if (s.key) ST.push({ t: s.a + .9, key: s.key, fx: .88, px: 1.1 }); });
ST.push({ t: B.nextIn + .45, key: 'teaser', fx: .88, px: 1.3 });
const CHEER = new Set([ST.length - 1]);
const JT = .45;
EV.push(...ST.map(s => ({ t: s.t - JT, type: 'hop' })), ...ST.map(s => ({ t: s.t, type: 'land' })));
for (const c of window.SUBS) EV.push({ t: c.t0, type: 'sub', t1: c.t1, text: c.text });
window.EV = EV.sort((a, b) => a.t - b.t);

// ---------- camera: a slow push inside each scene, settle on cuts ----------
function camAt(t) {
  let z = 1, cx = 960, cy = 540;
  for (const s of SC) if (t >= s.a && t < s.b) { const u = clamp((t - s.a) / (s.b - s.a), 0, 1); z = 1 + .045 * eio(u); }
  if (t > O0) z = 1.08;
  return [cx, cy, Math.max(1, z)];
}
function blurAt(t) { return 0; }

function world(t) {
  let h = `<div class="desk"></div>`;
  for (const s of SC) if (t > s.a && t < s.b + XF) { const o = Math.min(eo(seg(t, s.a, s.a + XF)), 1 - seg(t, s.b, s.b + XF)); if (o > 0) h += s.fn(t, o); }
  if (t > B.nextIn) h += teaser(t);
  return h;
}
