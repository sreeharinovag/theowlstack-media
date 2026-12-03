
// ---------- TheOwlStack visual style v2 (GREEN, locked 3 Dec 2026) — chrome around the film ----------
// Wraps the existing 1920×1080 scene stage inside the locked layout: header, giant episode number,
// corner brackets, step/topic pills, title, device, callout card, subtitle, footer, outro.
const CV_ = CFG.V, CWd = CV_ ? 1080 : 1920, CHt = CV_ ? 1920 : 1080;
const LAY = CV_ ? 'V' : (Q.get('layout') || CFG.LAYOUT || 'A');
const DEV = CV_ ? { x: 120, y: 752, w: 840 } : LAY === 'B' ? { x: 470, y: 262, w: 980 } : { x: 640, y: 150, w: 1140 };
const SCR = { x: DEV.x + 14, y: DEV.y + 14 + 34, w: DEV.w - 28 }; SCR.h = SCR.w * 9 / 16; SCR.k = SCR.w / 1920;
const OA = CFG.OUT_AT;
const EI = CV_ ? 30 : 22, HFS = CV_ ? 24 : 17, LGH = CV_ ? 36 : 26;   // edge inset, corner text size, logo height
const LT = (Q.get('theme') || CFG.THEME) === 'light';
const P = LT ? { bg: `radial-gradient(1100px 900px at 6% 0%,#ffffff,transparent 65%),radial-gradient(1000px 1000px at 100% 100%,rgba(155,245,59,.22),transparent 70%),linear-gradient(${CV_ ? 165 : 160}deg,#ffffff 0%,#f1f9ec 45%,#e2f2d8 80%,#d3ebc4 100%)`,
    ink: '#1d540a', grid: 'rgba(29,84,10,.07)', dgFill: 'rgba(63,148,24,.16)', dgStroke: 'rgba(29,84,10,.42)', brk: 'rgba(29,84,10,.38)',
    pillB: 'rgba(29,84,10,.35)', pillBg: 'rgba(63,148,24,.08)', dot: '#1d540a', dot0: 'rgba(29,84,10,.25)', dotGlow: 'none', tshadow: 'none',
    emFg: '#ffffff', emBg: '#1d540a', cardBg: '#1d540a', cardFg: '#ffffff', chipBg: 'rgba(255,255,255,.16)', chipFg: '#ffffff',
    barT: 'rgba(29,84,10,.15)', bar: '#1d540a', barGlow: 'none', devShadow: '0 0 0 1px rgba(29,84,10,.15),0 40px 90px rgba(20,60,8,.28)' }
  : { bg: `radial-gradient(1100px 900px at 6% 0%,rgba(190,255,120,.55),transparent 65%),radial-gradient(1000px 1000px at 100% 100%,rgba(10,50,6,.55),transparent 70%),linear-gradient(${CV_ ? 165 : 160}deg,#5fb82a 0%,#3f9418 40%,#2a700f 75%,#1d540a 100%)`,
    ink: '#fff', grid: 'rgba(255,255,255,.07)', dgFill: 'rgba(6,34,2,.40)', dgStroke: 'rgba(255,255,255,.5)', brk: 'rgba(6,34,2,.40)',
    pillB: 'rgba(255,255,255,.35)', pillBg: 'rgba(8,30,4,.35)', dot: '#fff', dot0: 'rgba(255,255,255,.3)', dotGlow: '0 0 8px rgba(255,255,255,.8)', tshadow: '0 6px 30px rgba(10,40,4,.35)',
    emFg: '#0d2a07', emBg: 'rgba(255,255,255,.92)', cardBg: '#fff', cardFg: '#0d2a07', chipBg: '#eaf6df', chipFg: '#1d540a',
    barT: 'rgba(0,0,0,.2)', bar: '#fff', barGlow: '0 0 10px rgba(255,255,255,.8)', devShadow: '0 0 0 1px rgba(255,255,255,.25),0 50px 120px rgba(0,0,0,.55)' };
document.head.insertAdjacentHTML('beforeend', `<style>
html,body{width:${CWd}px;height:${CHt}px;overflow:hidden;background:${P.bg}!important}
#vhead,#vfoot{display:none!important}
#stage{left:${SCR.x}px!important;top:${SCR.y}px!important;width:1920px!important;height:1080px!important;transform:scale(${SCR.k})!important;transform-origin:0 0!important;border-radius:${8 / SCR.k}px!important;box-shadow:none!important;overflow:hidden!important}
#hud{position:absolute!important;left:0!important;top:0!important;width:${CWd}px!important;height:${CHt}px!important}
.cz{position:absolute}.czm{font-family:Mono}
.czgrid{position:absolute;inset:0;opacity:.4;background:linear-gradient(${P.grid} 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,${P.grid} 1px,transparent 1px) 0 0/48px 48px;-webkit-mask:radial-gradient(closest-side,#000 40%,transparent 100%)}
.czhd{font-size:${HFS}px;font-weight:600;letter-spacing:2px;color:${P.ink};white-space:nowrap}
.czpill{display:inline-flex;align-items:center;gap:12px;font:600 19px Mono;letter-spacing:4px;padding:10px 22px;border-radius:40px;border:1.5px solid ${P.pillB};background:${P.pillBg};color:${P.ink};white-space:nowrap}
.czdot{width:9px;height:9px;border-radius:5px;background:${P.dot};box-shadow:${P.dotGlow};display:block}.czd0{background:${P.dot0};box-shadow:none}
.czttl{font:900 ${CV_ ? 98 : LAY === 'B' ? 58 : 60}px/${CV_ ? .98 : 1} Mont;letter-spacing:${CV_ ? -5 : -4}px;color:${P.ink};white-space:nowrap;text-shadow:${P.tshadow}}
.czcap{font:600 ${CV_ ? 35 : 36}px/1.4 Mal;text-align:center;color:${P.ink}}.czcap em{font-style:normal;color:${P.emFg};background:${P.emBg};padding:0 10px;border-radius:8px}
.czcard{position:absolute;transform-origin:0 100%;background:${P.cardBg};color:${P.cardFg};border-radius:18px;padding:18px 26px;box-shadow:0 24px 60px rgba(0,0,0,.45)}
.czcard .k{font:700 15px Mono;letter-spacing:4px;opacity:.7;white-space:nowrap}.czcard .v{font:800 ${CV_ ? 26 : 27}px/1.25 Mont;margin-top:6px}
.czchip{display:inline-block;font:700 18px Mono;letter-spacing:1px;padding:7px 13px;border-radius:10px;background:${P.chipBg};color:${P.chipFg};margin:5px 4px}
.czbtn{display:inline-flex;align-items:center;gap:12px;font:800 ${!CV_ && LAY === 'B' ? 30 : 26}px Mont;padding:${!CV_ && LAY === 'B' ? '16px 34px' : '15px 26px'};border-radius:40px;border:2px solid #fff;box-shadow:0 14px 40px rgba(0,0,0,.3);white-space:nowrap}
</style>`);
const LOGO = `<span style="display:inline-flex;align-items:center;background:#0b1222;border-radius:${CV_ ? 14 : 10}px;padding:${CV_ ? "10px 16px" : "7px 11px"};box-shadow:0 6px 20px rgba(0,0,0,.25),inset 0 0 0 1px rgba(155,245,59,.25)"><img src="brand/inline_logo.png" style="height:${LGH}px;display:block"></span>`;
const EPS = 'EP ' + String(CFG.EP).padStart(3, '0'), HANDLE = EN ? '@TheOwlStack' : '@TheOwlStackMalayalam';
// --- back layer: grid, giant episode number, device frame
const BK = document.createElement('div'); BK.id = 'czback'; BK.style.cssText = 'position:absolute;inset:0'; document.body.insertBefore(BK, document.body.firstChild);
BK.innerHTML = `<div class="czgrid"></div><div id="czdg"></div>
 <div class="cz" id="czdev" style="left:${DEV.x}px;top:${DEV.y}px;width:${DEV.w}px;height:${14 + 34 + SCR.h + 22}px;transform-origin:50% 50%;background:linear-gradient(180deg,#1d2230,#0e1119);border-radius:22px;box-shadow:${P.devShadow}">
  <div style="position:absolute;left:18px;top:14px;height:34px;display:flex;gap:8px;align-items:center"><i style="width:12px;height:12px;border-radius:6px;background:#ff5f57;display:block"></i><i style="width:12px;height:12px;border-radius:6px;background:#febc2e;display:block"></i><i style="width:12px;height:12px;border-radius:6px;background:#28c840;display:block"></i><span id="czfile" class="czm" style="margin-left:12px;font-size:16px;color:#6f7f9c;letter-spacing:2px;white-space:nowrap"></span></div>
  <div style="position:absolute;left:14px;top:48px;width:${SCR.w}px;height:${SCR.h}px;border-radius:8px;background:#000"></div></div>`;
{ const fs = CV_ ? 1720 : 1360, gtop = CV_ ? 120 : -150, off = CV_ ? -560 : -470, D = document.getElementById('czdg'), ch = [...String(CFG.EP).padStart(2, '0')];
  const st = `position:absolute;top:${gtop}px;font:900 ${fs}px/1 Mont;white-space:nowrap`;
  const box = (t, pos) => { const el = document.createElement('div'); el.style.cssText = st + ';visibility:hidden;' + pos; el.textContent = t; document.body.appendChild(el); const r = el.getBoundingClientRect(); el.remove(); return r; };
  const g = (t, pos) => { for (const k of [0, 1]) { const el = document.createElement('div'); el.textContent = t; el.style.cssText = st + ';' + pos + ';' + (k ? `color:transparent;-webkit-text-stroke:4px ${P.dgStroke}` : `color:${P.dgFill}`); D.appendChild(el); } };
  await document.fonts.load(`900 ${fs}px Mont`);
  const inL = box('0', `left:${off}px`).right, inR = box('2', `right:${off}px`).left;
  g(ch[0], `left:${inL - box(ch[0], 'left:0').width}px`); g(ch[ch.length - 1], `left:${inR}px`);
  ch.slice(1, -1).forEach((d, k, a) => g(d, `left:${inL + (inR - inL) * (k + 1) / (a.length + 1)}px;transform:translateX(-50%)`)); }
// --- front layer
const FR = document.createElement('div'); FR.id = 'czfront'; FR.style.cssText = 'position:absolute;inset:0;pointer-events:none'; document.body.appendChild(FR);
{ const br = '';   // corner brackets removed (3 Dec 2026)
  const TL = CV_ ? `<div class="cz" id="czp1" style="left:0;right:0;top:270px;text-align:center"><span class="czpill" id="czstep"></span></div>
     <div class="cz" id="czp2" style="left:0;right:0;top:342px;text-align:center"><span class="czpill" id="cztopic" style="font-size:17px;padding:8px 18px"></span></div>
     <div class="cz" id="czttl" style="left:0;right:0;top:442px;text-align:center"></div>`
   : LAY === 'B' ? `<div class="cz" id="czp1" style="left:0;right:0;top:122px;display:flex;justify-content:center;gap:16px"><span class="czpill" id="czstep"></span><span class="czpill" id="cztopic" style="font-size:17px;padding:8px 18px"></span></div>
     <div class="cz" id="czttl" style="left:0;right:0;top:184px;text-align:center"></div><div class="cz" id="czbtns" style="left:0;right:0;top:150px;display:flex;justify-content:center;gap:28px"></div>`
   : `<div class="cz" style="left:110px;top:260px;width:480px"><span class="czpill" id="czstep" style="font-size:16px;padding:8px 16px;gap:9px"></span><br><span class="czpill" id="cztopic" style="font-size:14px;padding:6px 14px;margin-top:16px"></span>
     <div id="czttl" style="margin-top:32px;position:relative"></div><div id="czbtns" style="display:flex;flex-direction:column;align-items:flex-start;gap:14px;margin-top:34px"></div></div>`;
  FR.innerHTML = br + `<div class="cz czm czhd" style="left:${EI}px;top:${EI}px;display:flex;align-items:center;gap:${CV_ ? 16 : 11}px">${LOGO}<span style="opacity:.5">|</span>${EPS}</div>
   <div class="cz czm czhd" id="czhr" style="right:${EI}px;top:${EI + (CV_ ? 17 : 11)}px"></div>` + TL +
   `<div class="cz" id="czscr" style="left:${SCR.x}px;top:${SCR.y}px;width:${SCR.w}px;height:${SCR.h}px;border-radius:8px;overflow:hidden;opacity:0">${CFG.OUT_SCREEN}</div>
   <div id="czcard"></div>
   <div class="cz czcap" id="czcap" style="${CV_ ? 'left:110px;right:130px;top:1478px' : (LAY === 'B' ? 'left:200px;right:200px;top:930px' : 'left:200px;right:200px;top:900px')}${EN ? ';font-family:Mont' : ''}"></div>
   <div class="cz czm czhd" style="left:${EI}px;top:${CHt - EI - HFS * 1.3 - 14}px">${HANDLE}</div><div class="cz czm czhd" id="cztc" style="right:${EI}px;top:${CHt - EI - HFS * 1.3 - 14}px;opacity:.8"></div>
   <div class="cz" style="left:${EI}px;right:${EI}px;top:${CHt - EI - 4}px;height:${CV_ ? 5 : 4}px;border-radius:3px;background:${P.barT}"></div><div class="cz" id="czbar" style="left:${EI}px;top:${CHt - EI - 4}px;height:${CV_ ? 5 : 4}px;border-radius:3px;background:${P.bar};box-shadow:${P.barGlow}"></div>`;
}
const $c = id => document.getElementById(id);
// title auto-fit (never wider than its column)
const TMAX = CV_ ? 960 : LAY === 'B' ? 1500 : 480, TFS = CV_ ? 98 : LAY === 'B' ? 58 : 60;
const fitCache = {};
function fitTitle(lines) { const key = lines.join('|'); if (fitCache[key]) return fitCache[key];
  const el = document.createElement('div'); el.className = 'czttl'; el.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; el.innerHTML = lines.join('<br>'); FR.appendChild(el);
  const w = el.getBoundingClientRect().width; el.remove(); return (fitCache[key] = w > TMAX ? Math.floor(TFS * TMAX / w) : TFS); }
const fmtT = s => { s = Math.max(0, Math.floor(s + 1e-6)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const STEPS = CFG.STEPS;   // [{a, no (0 = intro), name, title:[..], card:{k,v} | html, file}]
function chrome(t) {
  const out = t >= OA;
  let i = 0; for (let j = 0; j < STEPS.length; j++) if (t >= STEPS[j].a) i = j;
  const S0 = out ? CFG.OUTRO : STEPS[i], a = out ? OA : S0.a, b = out ? DUR + 1 : (STEPS[i + 1] ? STEPS[i + 1].a : OA);
  const no = S0.no, tot = 7;
  // pills + header
  $c('czstep').innerHTML = (no ? `STEP ${String(no).padStart(2, '0')} / 07` : 'INTRO') + '&nbsp;' + Array.from({ length: tot }, (_, k) => `<i class="czdot${k < no ? '' : ' czd0'}"></i>`).join('');
  $c('cztopic').innerHTML = `<i class="czdot"></i>${S0.topic || CFG.TOPIC}`;
  $c('czhr').textContent = `${String(no).padStart(2, '0')} / 07 — ${S0.name}`;
  $c('czfile').textContent = S0.file;
  const btnTop = !CV_ && LAY === 'B';
  if (btnTop) { const pk = 1 - seg(t, OA - .3, OA); $c('czp1').style.opacity = pk; }
  // title: rises in on each step, fades before the next
  const TL_ = LAY === 'B' ? [S0.title.join(' ')] : S0.title;
  const ui = seg(t, a, a + .4), uo = seg(t, b - .22, b), fs = fitTitle(TL_);
  if (btnTop && out) $c('czttl').innerHTML = ''; else $c('czttl').innerHTML = `<div class="czttl" style="font-size:${fs}px;opacity:${Math.min(eo(ui), 1 - uo)};transform:translateY(${(1 - eo(ui)) * 26 - uo * 16}px)">${TL_.join('<br>')}</div>`;
  // callout card: pops in slightly after the title
  const c2 = S0.card2 && t >= S0.card2.at, ca = c2 ? S0.card2.at - .15 : a, cb = (S0.card2 && !c2) ? S0.card2.at - .05 : b;
  const ci = seg(t, ca + .15, ca + .55), co = seg(t, cb - .2, cb), cs = .86 + .14 * back(ci, 2.2);
  const cpos = CV_ ? (out ? 'left:60px;top:1312px;width:960px;text-align:center' : `left:66px;top:1226px;width:${S0.cardW || 580}px`) : `left:${DEV.x - 60}px;top:${SCR.y + SCR.h - 90}px;width:${S0.cardW || 600}px`;
  if ((!out && CFG.NO_STEP_CARD !== false) || (out && !S0.card && !S0.html)) { $c('czcard').innerHTML = ''; } else {
  const cd = c2 ? S0.card2 : S0.card, body = S0.html || `<div class="k">${cd.k}</div><div class="v">${cd.v}</div>`;
  $c('czcard').innerHTML = `<div class="czcard" style="${cpos};opacity:${Math.min(ci * 1.4, 1 - co)};transform:rotate(${out && CV_ ? 0 : -2.5}deg) scale(${cs})">${body}</div>`; }
  // device only when the screen has something to show (CFG.HIDE = [[from, to], ...])
  let hv = 1; for (const [h0, h1] of (CFG.HIDE || [])) hv = Math.min(hv, 1 - Math.min(eio(seg(t, h0, h0 + .55)), 1 - eio(seg(t, h1 - .55, h1))));
  const dv = $c('czdev'); dv.style.opacity = hv; dv.style.transform = `translateY(${(1 - hv) * 40}px) scale(${.92 + .08 * hv})`;
  document.getElementById('hud').style.opacity = hv;
  const lift = eio(clamp((1 - hv - .45) / .55, 0, 1)), dy = CV_ ? lift * 330 : lift * 300, gs = 1 + lift * (CV_ ? .22 : .55);
  for (const id of ['czp1', 'czp2']) { const e_ = $c(id); if (e_) e_.style.transform = `translateY(${dy}px)`; }
  if (CV_ || LAY === 'B') { const tt_ = $c('czttl'); tt_.style.transform = `translateY(${dy + lift * 20}px) scale(${gs})`; tt_.style.transformOrigin = '50% 0'; }

  const ko = seg(t, OA, OA + .45); $c('czscr').style.opacity = ko; document.getElementById('stage').style.opacity = (1 - ko) * hv;
  if (!CV_) { let bt = ''; if (out) CFG.BTNS.forEach((B_, k) => { const u = seg(t, OA + .5 + k * .18, OA + .85 + k * .18); const sub_ = B_.t === 'SUBSCRIBE', bbg = LT ? (sub_ ? P.ink : P.pillBg) : B_.bg, bfg = LT ? (sub_ ? '#fff' : P.ink) : B_.fg; bt += `<span class="czbtn" style="border-color:${P.ink};background:${bbg};color:${bfg};opacity:${u};transform:scale(${.8 + .2 * back(u, 2.4)})">${B_.ic}${B_.t}</span>`; }); $c('czbtns').innerHTML = bt; }
  if (CFG.OUT_TICK) CFG.OUT_TICK(t, $c('czscr'));
  // subtitle
  let cap = '', co2 = 0; if (!Q.has('nosubs')) for (const c of SUBS) if (t >= c.t0 && t < c.t1) { cap = c.text; co2 = Math.min(seg(t, c.t0, c.t0 + .12), 1 - seg(t, c.t1 - .1, c.t1)); }
  const ce = $c('czcap'); ce.innerHTML = cap; ce.style.opacity = co2;
  // footer
  $c('cztc').textContent = `${fmtT(t)} / ${fmtT(DUR)}`; $c('czbar').style.width = `${(CWd - 2 * EI) * clamp(t / DUR, 0, 1)}px`;
}
// the old outro's sound cues go with its visuals; the new outro gets its own
window.EV = window.EV.filter(e => !(e.t >= OA && !['vo', 'sub'].includes(e.type)));
window.EV.push({ t: OA, type: 'swish' }, { t: OA, type: 'outro' }); if (!CV_) CFG.BTNS.forEach((_, k) => window.EV.push({ t: OA + .55 + k * .18, type: 'btn' }));
for (const s_ of STEPS.slice(1)) if (!window.EV.some(e => e.type === 'chapter' && Math.abs(e.t - s_.a) < .5)) window.EV.push({ t: s_.a, type: 'chapter' });
window.EV.sort((x, y) => x.t - y.t);
