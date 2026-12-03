// ---------- locked style v2: what each step of the Short says ----------
const PROMPT_CARD = { k: '› PROMPT · CLAUDE CODE', v: '“Make a 10-second cinematic launch ad for the Noctis Ø1 electric hypercar.”' };
const CARD2_AT = B.c2a - .3;
const CFG = {
  V: true, EP: 2,
  THEME: 'light', TOPIC: 'REMOTION AGENT SKILLS', OUT_AT: B.next,
  STEPS: [
    { a: -1, no: 0, name: 'the result', title: ['One sentence.', 'One full ad.'], card: PROMPT_CARD, file: 'out/ad.mp4 · 10 s' },
    { a: B.nleIn - .1, no: 1, name: 'the old way', title: ['After Effects?', 'Hours.'], card: { k: '› THE OLD WAY', v: 'Keyframes, timelines and hours of work' }, file: 'timeline.aep' },
    { a: B.codeIn, no: 2, name: 'remotion', title: ['Video is just', 'React code.'], card: { k: '› REMOTION', v: 'Every frame is a React component' }, file: 'src/Root.tsx' },
    { a: B.skIn, no: 3, name: 'agent skills', title: ['Free Agent', 'Skills.'], card: { k: '› AGENT SKILLS · FREE', v: 'Rules that teach Claude Remotion' }, file: '.claude/skills' },
    { a: B.termIn, no: 4, name: 'setup', title: ['One command', 'to set up.'], card: { k: '› NEW PROJECT · TERMINAL', v: 'npx create-video@latest --skills' }, card2: { at: CARD2_AT, k: '› EXISTING PROJECT · TERMINAL', v: 'npx remotion skills add' }, file: 'terminal — zsh' },
    { a: B.ccIn, no: 5, name: 'the prompt', title: ['Type one', 'sentence.'], card: PROMPT_CARD, file: 'claude code' },
    { a: B.full, no: 6, name: 'the result', title: ['Headlights on.', 'Specs fly in.'], card: { k: '› RESULT · NOCTIS Ø1', v: 'A 10-second launch ad, all code' }, file: 'out/ad.mp4 · 10 s' },
    { a: B.zero, no: 7, name: 'render', title: ['Zero follow-ups.', 'Real MP4.'], card: { k: '› RENDER', v: 'out/ad.mp4 · 300 frames · 6.9 MB' }, file: 'out/ad.mp4' },
  ],
  OUTRO: { no: 7, name: 'full video', topic: "THAT'S A WRAP", title: ['Full video.', 'Every step.'], file: 'full-video.mp4', note: 'on our channel: 7 chapters, 3:00', cardW: 620,
    html: `<div class="k">▶ ON OUR CHANNEL · FULL BREAKDOWN</div><div style="margin-top:8px">${['Remotion', 'Skills', 'Setup', 'The prompt', 'Layers', 'Edit'].map(c => `<span class="czchip">${c}</span>`).join('')}</div>` },
  OUT_SCREEN: `<img src="brand/preview.jpg" style="width:100%;height:100%;object-fit:cover;display:block;filter:brightness(.45) saturate(.7)">
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><div id="czplay" style="width:150px;height:150px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 14px rgba(255,255,255,.18),0 20px 50px rgba(0,0,0,.5)"><div style="width:0;height:0;border-left:46px solid #1d540a;border-top:30px solid transparent;border-bottom:30px solid transparent;margin-left:12px"></div></div></div>
    <div class="czm" style="position:absolute;right:16px;bottom:14px;background:rgba(0,0,0,.75);padding:4px 10px;border-radius:6px;font-size:20px;font-weight:700;color:#fff">3:00</div>`,
  OUT_TICK: (t, el) => { const p = el.querySelector('#czplay'); if (p && t > B.next) { const u = t - B.next; p.style.transform = `scale(${1 + .06 * Math.sin(u * 4) * Math.min(1, u)})`; } },
};
