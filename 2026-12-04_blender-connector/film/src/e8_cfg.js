// ---------- what each step says (titles, notes, preview file names) ----------
const B = { next: SHORT ? S.s09 - .1 : S.f34 - .1 };
const CFG = SHORT ? {
  V: true, EP: 3, OUT_AT: B.next, HIDE: [],
  STEPS: [
    { a: -1, no: 0, name: 'the result', title: ['Claude built', 'this in Blender.'], card: { v: 'Built live with the Blender connector' }, file: 'renders/houseboat.png' },
    { a: S.s02 - .45, no: 1, name: 'how', title: ['Claude writes', 'the Python.'], card: { v: 'Blender Python API · execute_blender_code' }, file: 'execute_blender_code' },
    { a: S.s03 - .45, no: 2, name: 'connector', title: ['Add the', 'connector.'], card: { v: 'Customize › Connectors › Blender' }, file: 'Customize › Connectors' },
    { a: S.s04 - .45, no: 3, name: 'add-on', title: ['Start the', 'MCP server.'], card: { v: 'Edit › Preferences › Add-ons › BlenderMCP' }, file: 'Preferences › Add-ons' },
    { a: S.s05 - .45, no: 4, name: 'prompt', title: ['One prompt.', 'Six steps.'], card: { v: 'A kettuvallam at golden hour' }, file: 'claude desktop' },
    { a: S.s06 - .45, no: 5, name: 'build', title: ['Built live,', 'step by step.'], card: { v: 'Real recording · Blender 5.3' }, file: 'blender — live' },
    { a: S.s07 - .45, no: 6, name: 'render', title: ['Rendered in', '31 seconds.'], card: { v: 'EEVEE · 1920×1080' }, file: 'houseboat_render.png' },
    { a: S.s08 - .45, no: 7, name: 'code', title: ['No models.', 'All code.'], card: { v: 'Saved as houseboat.blend' }, file: 'houseboat.blend' },
  ],
  OUTRO: { no: 7, name: 'full video', title: ['Full video.', 'Every step.'], file: 'full-video.mp4', note: 'on our channel: 7 chapters, 3:00' },
  OUT_SCREEN: `<img src="media/houseboat_render.png" style="width:100%;height:100%;object-fit:cover;display:block;filter:brightness(.45) saturate(.7)">
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><div id="czplay" style="width:150px;height:150px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 14px rgba(255,255,255,.18),0 20px 50px rgba(0,0,0,.5)"><div style="width:0;height:0;border-left:46px solid #1d540a;border-top:30px solid transparent;border-bottom:30px solid transparent;margin-left:12px"></div></div></div>
    <div style="position:absolute;right:16px;bottom:14px;background:rgba(0,0,0,.75);padding:4px 10px;border-radius:6px;font:700 20px Inter;color:#fff">3:00</div>`,
  OUT_TICK: (t, el) => { const p = el.querySelector('#czplay'); if (p && t > B.next) { const u = t - B.next; p.style.transform = `scale(${1 + .06 * Math.sin(u * 4) * Math.min(1, u)})`; } },
} : {
  V: false, EP: 3, OUT_AT: B.next,
  HIDE: [[S.f31 - .45, lineEnd('f31') + .3]],
  STEPS: [
    { a: -1, no: 0, name: 'the result', title: ['Claude built', 'this in Blender.'], card: { v: 'Built live with the Blender connector · 4 Dec 2026' }, file: 'renders/houseboat.png' },
    { a: S.f04 - .45, no: 1, name: 'the connector', title: ['The Blender', 'connector.'], card: { v: 'Made by Blender Lab · Anthropic verified' }, file: 'claude.com/connectors/blender' },
    { a: S.f07 - .45, no: 2, name: 'how it works', title: ['Claude writes', 'the Python.'], card: { v: 'Blender Python API · execute_blender_code' }, file: 'execute_blender_code' },
    { a: S.f11 - .45, no: 3, name: 'setup', title: ['Set up in', 'three steps.'], card: { v: 'Claude Desktop + Blender 4.2 or later' }, file: 'Customize › Connectors' },
    { a: S.f16 - .45, no: 4, name: 'the build', title: ['Six steps.', 'One scene.'], card: { v: '6 code steps · real recording · Blender 5.3' }, file: 'blender — live' },
    { a: S.f25 - .45, no: 5, name: 'the result', title: ['Real 3D,', 'from code.'], card: { v: 'No downloaded models · saved as houseboat.blend' }, file: 'houseboat_render.png' },
    { a: S.f29 - .45, no: 6, name: 'good to know', title: ['Good', 'to know.'], card: { v: 'Ask in steps · save first · review the code' }, file: 'notes.md' },
    { a: S.f31 - .45, no: 6, name: 'save first', title: ['Save', 'first.'], card: { v: 'The code runs straight in your open file' }, file: 'notes.md' },
    { a: S.f32 - .45, no: 6, name: 'good to know', title: ['Good', 'to know.'], card: { v: 'Ask Claude to show the code before it runs' }, file: 'claude desktop' },
    { a: S.f33 - .45, no: 7, name: 'recap', title: ['Connector. Add-on.', 'One prompt.'], card: { v: 'connector → add-on → prompt → 3D scene' }, file: 'recap' },
  ],
  OUTRO: { no: 7, name: 'like · share · subscribe', title: ['Like. Share.', 'Subscribe.'], file: 'episode-004', headline: ['// coming next', 'Claude designs in Autodesk Fusion'] },
  BTNS: [
    { t: 'LIKE', ic: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M2 10h4v11H2zM8 21V10l5-8c1.3 0 2.2 1.1 2 2.4L14.3 9H20a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21z" fill="currentColor"/></svg>' },
    { t: 'SHARE', ic: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M14 4l8 7-8 7v-4.2C8.5 13.8 5 15.6 2 20c1-6 4.5-10.4 12-11.3z" fill="currentColor"/></svg>' },
    { t: 'SUBSCRIBE', ic: '<i style="width:14px;height:14px;border-radius:7px;background:#e53935;display:block"></i>' },
  ],
  OUT_SCREEN: `<div style="position:absolute;inset:0;background:radial-gradient(500px 300px at 50% 60%,#1b2a44,#070b14)"></div>
    <svg viewBox="0 0 400 225" style="position:absolute;inset:0;width:100%;height:100%"><g id="czgear" fill="none" stroke="#9BF53B" stroke-width="1.4" opacity=".9"><circle cx="200" cy="118" r="34"/><circle cx="200" cy="118" r="12"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${200 + 34 * Math.cos(a)}" y1="${118 + 34 * Math.sin(a)}" x2="${200 + 46 * Math.cos(a)}" y2="${118 + 46 * Math.sin(a)}" stroke-width="6"/>`; }).join('')}</g><g stroke="rgba(155,245,59,.18)" stroke-width=".7">${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 34 - 10}" y1="225" x2="${200 + (i - 6) * 6}" y2="160"/>`).join('')}</g>
    <text x="200" y="36" text-anchor="middle" fill="#9BF53B" font-family="Mono" font-size="9" font-weight="700" letter-spacing="3">COMING NEXT · EP 004</text></svg>
    <div style="position:absolute;left:0;right:0;bottom:7%;text-align:center;color:#fff"><div style="font:900 64px Mont;letter-spacing:-2px">Fusion × Claude</div><div style="font:600 24px Mont;opacity:.8;margin-top:6px">Claude designs in Autodesk Fusion</div></div>`,
  OUT_TICK: (t, el) => { const c = el.querySelector('#czgear'); if (c) { const u = Math.max(0, t - B.next); c.setAttribute('transform', `rotate(${u * 14} 200 118)`); } },
};
