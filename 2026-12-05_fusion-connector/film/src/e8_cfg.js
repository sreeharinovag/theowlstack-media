// ---------- what each step says (titles, notes, preview file names) ----------
const B = { next: SHORT ? S.s09 - .1 : S.f34 - .1 };
const CFG = SHORT ? {
  V: true, EP: 4, OUT_AT: B.next, HIDE: [],
  STEPS: [
    { a: -1, no: 0, name: 'the result', title: ['Claude designed', 'this in Fusion.'], card: { v: 'Real run with the Autodesk Fusion connector' }, file: 'owlstack_phone_stand.f3d' },
    { a: S.s02 - .45, no: 1, name: 'how', title: ['Claude writes', 'the Python.'], card: { v: 'Fusion API · fusion_mcp_execute' }, file: 'fusion_mcp_execute' },
    { a: S.s03 - .45, no: 2, name: 'mcp server', title: ['Turn on the', 'MCP server.'], card: { v: 'Preferences › General › API' }, file: 'Preferences › API' },
    { a: S.s04 - .45, no: 3, name: 'connector', title: ['Add the', 'connector.'], card: { v: 'Customize › Connectors › Autodesk Fusion' }, file: 'Customize › Connectors' },
    { a: S.s05 - .45, no: 4, name: 'prompt', title: ['One prompt.', 'Five steps.'], card: { v: 'A 3D-printable phone stand' }, file: 'claude desktop' },
    { a: S.s06 - .45, no: 5, name: 'build', title: ['Built live,', 'step by step.'], card: { v: 'Real run · Fusion 2707.1' }, file: 'fusion — live' },
    { a: S.s07 - .45, no: 6, name: 'stl', title: ['Print-ready', 'STL.'], card: { v: 'Watertight · prints without supports' }, file: 'owlstack_phone_stand.stl' },
    { a: S.s08 - .45, no: 7, name: 'parametric', title: ['Change it', 'in one number.'], card: { v: 'width 70 → 80 mm' }, file: 'parameters' },
  ],
  OUTRO: { no: 7, name: 'full video', title: ['Full video.', 'Every step.'], file: 'full-video.mp4', note: 'on our channel: 7 chapters, 3:00' },
  OUT_SCREEN: `<img src="media/s6_lime_iso.jpg" style="width:100%;height:100%;object-fit:cover;display:block;filter:brightness(.5) saturate(.8)">
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><div id="czplay" style="width:150px;height:150px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 14px rgba(255,255,255,.18),0 20px 50px rgba(0,0,0,.5)"><div style="width:0;height:0;border-left:46px solid #1d540a;border-top:30px solid transparent;border-bottom:30px solid transparent;margin-left:12px"></div></div></div>
    <div style="position:absolute;right:16px;bottom:14px;background:rgba(0,0,0,.75);padding:4px 10px;border-radius:6px;font:700 20px Inter;color:#fff">3:00</div>`,
  OUT_TICK: (t, el) => { const p = el.querySelector('#czplay'); if (p && t > B.next) { const u = t - B.next; p.style.transform = `scale(${1 + .06 * Math.sin(u * 4) * Math.min(1, u)})`; } },
} : {
  V: false, EP: 4, OUT_AT: B.next,
  HIDE: [[S.f32 - .45, lineEnd('f32') + .3]],
  STEPS: [
    { a: -1, no: 0, name: 'the result', title: ['Claude designed', 'this in Fusion.'], card: { v: 'Real run with the Autodesk Fusion connector · 5 Dec 2026' }, file: 'owlstack_phone_stand.f3d' },
    { a: S.f04 - .45, no: 1, name: 'the connector', title: ['The Fusion', 'connector.'], card: { v: 'Made by Autodesk · Anthropic verified' }, file: 'claude.com/connectors/autodesk-fusion' },
    { a: S.f07 - .45, no: 2, name: 'how it works', title: ['Claude writes', 'the Python.'], card: { v: 'Fusion API · fusion_mcp_execute' }, file: 'fusion_mcp_execute' },
    { a: S.f11 - .45, no: 3, name: 'setup', title: ['Set up in', 'three steps.'], card: { v: 'Fusion + MCP server + Claude Desktop' }, file: 'Preferences › API' },
    { a: S.f16 - .45, no: 4, name: 'the build', title: ['Five steps.', 'One part.'], card: { v: '5 scripts · real run · Fusion 2707.1' }, file: 'fusion — live' },
    { a: S.f24 - .45, no: 5, name: 'the result', title: ['Print-ready,', 'from code.'], card: { v: '90 × 91 × 70 mm · watertight STL' }, file: 'owlstack_phone_stand.stl' },
    { a: S.f29 - .45, no: 6, name: 'good to know', title: ['Good', 'to know.'], card: { v: 'Not printed yet · print on its side' }, file: 'notes.md' },
    { a: S.f32 - .45, no: 6, name: 'save first', title: ['Save first.', 'Ask in steps.'], card: { v: 'The script runs straight in your open design' }, file: 'notes.md' },
    { a: S.f33 - .45, no: 7, name: 'recap', title: ['MCP server. Connector.', 'One prompt.'], card: { v: 'MCP server → connector → prompt → STL' }, file: 'recap' },
  ],
  OUTRO: { no: 7, name: 'like · share · subscribe', title: ['Like. Share.', 'Subscribe.'], file: 'episode-005', headline: ['// coming next', 'The next Claude superpower'] },
  BTNS: [
    { t: 'LIKE', ic: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M2 10h4v11H2zM8 21V10l5-8c1.3 0 2.2 1.1 2 2.4L14.3 9H20a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21z" fill="currentColor"/></svg>' },
    { t: 'SHARE', ic: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M14 4l8 7-8 7v-4.2C8.5 13.8 5 15.6 2 20c1-6 4.5-10.4 12-11.3z" fill="currentColor"/></svg>' },
    { t: 'SUBSCRIBE', ic: '<i style="width:14px;height:14px;border-radius:7px;background:#e53935;display:block"></i>' },
  ],
  OUT_SCREEN: `<div style="position:absolute;inset:0;background:radial-gradient(500px 300px at 50% 60%,#1b2a44,#070b14)"></div>
    <svg viewBox="0 0 400 225" style="position:absolute;inset:0;width:100%;height:100%"><g id="czgear" fill="none" stroke="#9BF53B" stroke-width="1.4" opacity=".9"><circle cx="200" cy="118" r="34"/><circle cx="200" cy="118" r="12"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${200 + 34 * Math.cos(a)}" y1="${118 + 34 * Math.sin(a)}" x2="${200 + 46 * Math.cos(a)}" y2="${118 + 46 * Math.sin(a)}" stroke-width="6"/>`; }).join('')}</g><g stroke="rgba(155,245,59,.18)" stroke-width=".7">${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 34 - 10}" y1="225" x2="${200 + (i - 6) * 6}" y2="160"/>`).join('')}</g>
    <text x="200" y="36" text-anchor="middle" fill="#9BF53B" font-family="Mono" font-size="9" font-weight="700" letter-spacing="3">COMING NEXT · EP 005</text></svg>
    <div style="position:absolute;left:0;right:0;bottom:7%;text-align:center;color:#fff"><div style="font:900 64px Mont;letter-spacing:-2px">Claude Unlocked #5</div><div style="font:600 24px Mont;opacity:.8;margin-top:6px">Tomorrow · 7 PM IST</div></div>`,
  OUT_TICK: (t, el) => { const c = el.querySelector('#czgear'); if (c) { const u = Math.max(0, t - B.next); c.setAttribute('transform', `rotate(${u * 14} 200 118)`); } },
};
