// ---------- locked style v2: what each chapter of the full film says ----------
const PROMPT_CARD = { k: '› PROMPT · CLAUDE CODE', v: '“Make a 10-second cinematic launch ad for the Noctis Ø1 electric hypercar.”' };
const CH_ = window.CHAPTERS;
const CARD2_AT = at('f18', .35) - .3;
const CFG = {
  V: false, EP: 2,
  THEME: 'light', LAYOUT: 'B',
  // device steps aside where the screen shows nothing useful: chapter list + 'Remotion' title card, empty pre-render stage, blank terminal / Claude Code while they open
  HIDE: [[11.2, 17.0], [49.6, 53.2], [81.0, 84.6], [95.0, 97.8]], TOPIC: 'REMOTION AGENT SKILLS', OUT_AT: B.next,
  STEPS: [
    { a: -1, no: 0, name: 'the result', title: ['One sentence.', 'One full ad.'], card: PROMPT_CARD, file: 'out/ad.mp4 · 10 s' },
    { a: CH_[0].t, no: 1, name: 'remotion', title: ['Video is just', 'React code.'], card: { k: '› REMOTION', v: 'Every frame is a React component' }, file: 'src/Root.tsx' },
    { a: CH_[1].t, no: 2, name: 'agent skills', title: ['Free Agent', 'Skills.'], card: { k: '› AGENT SKILLS · FREE', v: '14 skills that teach Claude Remotion' }, file: '.claude/skills' },
    { a: CH_[2].t, no: 3, name: 'setup', title: ['One command', 'to set up.'], card: { k: '› NEW PROJECT · TERMINAL', v: 'npx create-video@latest --skills' }, card2: { at: CARD2_AT, k: '› EXISTING PROJECT · TERMINAL', v: 'npx remotion skills add' }, file: 'terminal — zsh' },
    { a: CH_[3].t, no: 4, name: 'the prompt', title: ['One sentence.', 'One full ad.'], card: PROMPT_CARD, file: 'claude code' },
    { a: CH_[4].t, no: 5, name: 'inside a frame', title: ['Inside', 'one frame.'], card: { k: '› INSIDE A FRAME', v: 'Six layers, composited every frame' }, file: 'src/NoctisAd.tsx' },
    { a: CH_[5].t, no: 6, name: 'edit', title: ['One follow-up.', 'Two lines.'], card: { k: '› FOLLOW-UP EDIT', v: '2 lines changed · re-render in 1 m 2 s' }, file: 'src/scenes/Reveal.tsx' },
    { a: CH_[6].t, no: 7, name: 'good to know', title: ['Good', 'to know.'], card: { k: '› GOOD TO KNOW', v: 'Demo specs are invented. Check the Remotion licence.' }, file: 'notes.md' },
    { a: S.f33 - .4, no: 7, name: 'recap', title: ['The whole flow,', 'recapped.'], card: { k: '› RECAP', v: 'Install → prompt → render → edit' }, file: 'recap' },
  ],
  OUTRO: { no: 7, name: 'like · share · subscribe', topic: "THAT'S A WRAP", title: ['Like. Share.', 'Subscribe.'], file: 'episode-003', headline: ['// coming next', 'Claude builds 3D scenes in Blender'],
  },
  BTNS: [
    { t: 'LIKE', bg: 'rgba(8,30,4,.35)', fg: '#fff', ic: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M2 10h4v11H2zM8 21V10l5-8c1.3 0 2.2 1.1 2 2.4L14.3 9H20a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21z" fill="currentColor"/></svg>' },
    { t: 'SHARE', bg: 'rgba(8,30,4,.35)', fg: '#fff', ic: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M14 4l8 7-8 7v-4.2C8.5 13.8 5 15.6 2 20c1-6 4.5-10.4 12-11.3z" fill="currentColor"/></svg>' },
    { t: 'SUBSCRIBE', bg: '#fff', fg: '#0d2a07', ic: '<i style="width:14px;height:14px;border-radius:7px;background:#e53935;display:block"></i>' },
  ],
  OUT_SCREEN: `<div style="position:absolute;inset:0;background:radial-gradient(500px 300px at 50% 60%,#1b2a44,#070b14)"></div>
    <svg viewBox="0 0 400 225" style="position:absolute;inset:0;width:100%;height:100%"><g id="czcube" fill="none" stroke="#9BF53B" stroke-width="1.4" opacity=".9"><path d="M200 50 L270 90 L270 160 L200 200 L130 160 L130 90 Z"/><path d="M130 90 L200 130 L270 90 M200 130 L200 200"/></g><g stroke="rgba(155,245,59,.18)" stroke-width=".7">${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 34 - 10}" y1="225" x2="${200 + (i - 6) * 6}" y2="150"/>`).join('')}</g>
    <text x="200" y="36" text-anchor="middle" fill="#9BF53B" font-family="Mono" font-size="9" font-weight="700" letter-spacing="3">COMING NEXT · EP 003</text></svg>
    <div style="position:absolute;left:0;right:0;bottom:7%;text-align:center;color:#fff"><div style="font:900 64px Mont;letter-spacing:-2px">Blender × Claude</div><div style="font:600 24px Mont;opacity:.8;margin-top:6px">Claude builds 3D scenes in Blender</div></div>`,
  OUT_TICK: (t, el) => { const c = el.querySelector('#czcube'); if (c) { const u = Math.max(0, t - B.next); c.setAttribute('transform', `translate(200 125) scale(${1 + .03 * Math.sin(u * 2)}) rotate(${u * 6}) translate(-200 -125)`); } },
};
