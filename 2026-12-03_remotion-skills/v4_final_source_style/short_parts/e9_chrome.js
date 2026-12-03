
// ---------- TheOwlStack style v3 "Source file" (LOCKED 3 Dec 2026) ----------
// The whole frame is the episode's own code file: each step is a component, its title is a <Title> line,
// the screen is a <Preview> block, the subtitle sits under "// what the voice says", and a status bar shows step and time.
const CV_ = CFG.V, CWd = CV_ ? 1080 : 1920, CHt = CV_ ? 1920 : 1080;
const GUT = CV_ ? 84 : 120, CFS = CV_ ? 26 : 27, CLH = CV_ ? 1.7 : 1.75;
const PV = CV_ ? { x: GUT + 20, y: 820, w: CWd - GUT - 20 - 30 } : { x: 180, y: 438, w: 920 };
PV.h = PV.w * 9 / 16;
const SCR = { x: PV.x, y: PV.y, w: PV.w, h: PV.h, k: PV.w / 1920 };
const OA = CFG.OUT_AT, HANDLE = EN ? '@TheOwlStack' : '@TheOwlStackMalayalam';
document.head.insertAdjacentHTML('beforeend', `<style>
@font-face{font-family:SGx;src:url(fonts2/space-grotesk-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:SGx;src:url(fonts2/space-grotesk-latin-500-normal.woff2);font-weight:500}
@font-face{font-family:Plx;src:url(fonts2/ibm-plex-mono-latin-500-normal.woff2);font-weight:500}
html,body{width:${CWd}px;height:${CHt}px;overflow:hidden;background:#E8F1E4!important}
#vhead,#vfoot{display:none!important}
#stage{left:${SCR.x}px!important;top:${SCR.y}px!important;width:1920px!important;height:1080px!important;transform:scale(${SCR.k})!important;transform-origin:0 0!important;border-radius:${6 / SCR.k}px!important;box-shadow:none!important;overflow:hidden!important}
#hud{position:absolute!important;left:0!important;top:0!important;width:${CWd}px!important;height:${CHt}px!important}
.sx{position:absolute}.sxc{font-family:Plx;font-weight:500;color:#1f2b1c;font-size:${CFS}px;line-height:${CLH}}
.sxln{display:flex;white-space:nowrap}.sxln b{font-weight:500;color:#9db394;text-align:right;flex:none;width:${GUT - 30}px;margin-right:30px}
.sxk{color:#7a3fb0}.st{color:#1d4ea8}.ss{color:#2f7d14}.sc{color:#7d9776}
.sxt{font-family:SGx;font-weight:700;color:#0f1d0b;white-space:nowrap}.sxt em{font-style:normal;color:#2f7d14}
.sxcap{font-family:Mal;font-weight:600;color:#0f1d0b}
.sxbtn{display:inline-flex;align-items:center;gap:14px;font:700 40px SGx;padding:18px 34px;border-radius:14px;border:3px solid #2f7d14;color:#2f7d14;background:#F5FAF2;white-space:nowrap}
.sxbtn.sub{background:#2f7d14;color:#F5FAF2}
</style>`);
await document.fonts.load('700 100px SGx'); await document.fonts.load('500 20px Plx');
// --- back: gutter + preview frame (sits behind the stage)
const BK = document.createElement('div'); BK.style.cssText = 'position:absolute;inset:0'; document.body.insertBefore(BK, document.body.firstChild);
BK.innerHTML = `<div class="sx" style="left:0;top:0;bottom:0;width:${GUT}px;background:#DCE9D6"></div>
 <div class="sx" id="sxpv" style="left:${PV.x}px;top:${PV.y}px;width:${PV.w}px;height:${PV.h}px;border-radius:6px;background:#0b1222;box-shadow:0 0 0 2px #2f7d14"></div>`;
// --- front
const FR = document.createElement('div'); FR.style.cssText = 'position:absolute;inset:0;pointer-events:none'; document.body.appendChild(FR);
FR.innerHTML = `<div class="sx" style="left:${CV_ ? 106 : 146}px;top:${CV_ ? 28 : 30}px"><span style="display:inline-flex;background:#0b1222;border-radius:10px;padding:9px 13px"><img src="brand/inline_logo.png" style="height:${CV_ ? 34 : 30}px;display:block"></span></div>
 <div class="sx sxc" style="right:${CV_ ? 28 : 46}px;top:${CV_ ? 40 : 44}px;font-size:20px;line-height:1;color:#4d6646">episode-${String(CFG.EP).padStart(3, '0')}.tsx${CV_ ? '' : ' — ' + HANDLE}</div>
 <div class="sx sxc" id="sxhead" style="left:${CV_ ? 22 : 26}px;top:${CV_ ? 190 : 120}px"></div>
 <div class="sx" id="sxttl"></div>
 <div class="sx sxc" id="sxpvl" style="left:${CV_ ? 22 : 26}px;top:${PV.y - (CV_ ? 60 : 66)}px"></div>
 <div class="sx" id="sxscr" style="left:${PV.x}px;top:${PV.y}px;width:${PV.w}px;height:${PV.h}px;border-radius:6px;overflow:hidden;opacity:0">${CFG.OUT_SCREEN}</div>
 <div class="sx" id="sxbtns" style="left:180px;top:240px;display:flex;gap:26px"></div>
 <div class="sx sxc" id="sxside" style="${CV_ ? `left:${GUT + 20}px;right:40px;top:1380px` : 'left:1150px;top:438px;width:700px'}"></div>
 <div class="sx sxc" id="sxfoot" style="left:${CV_ ? 22 : 26}px;top:${CV_ ? 1640 : 978}px"></div>
 ${CV_ ? `<div class="sx sxc" style="left:${GUT + 20}px;top:1730px;font-size:22px;color:#4d6646">${HANDLE}</div>` : ''}
 <div class="sx sxc" id="sxbar" style="left:0;right:0;bottom:0;height:${CV_ ? 44 : 34}px;background:#2f7d14;color:#eaf7e2;display:flex;justify-content:space-between;align-items:center;padding:0 ${CV_ ? 22 : 24}px;font-size:${CV_ ? 18 : 17}px;line-height:1"></div>`;
const $s = id => document.getElementById(id);
const ln = (n, h, ind = 0) => `<div class="sxln"><b>${n}</b><span style="padding-left:${ind * CFS * 1.2}px">${h}</span></div>`;
const fmtT = s => { s = Math.max(0, Math.floor(s + 1e-6)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
// title fitting
const fitC = {};
function fitTitle(html, fs, max) { const k = html + fs; if (fitC[k]) return fitC[k]; const el = document.createElement('div'); el.className = 'sxt'; el.style.cssText = `position:absolute;visibility:hidden;font-size:${fs}px;line-height:1.02`; el.innerHTML = html; FR.appendChild(el); const w = el.getBoundingClientRect().width; el.remove(); return (fitC[k] = w > max ? Math.floor(fs * max / w) : fs); }
const STEPS = CFG.STEPS;
function chrome(t) {
  const out = t >= OA;
  let i = 0; for (let j = 0; j < STEPS.length; j++) if (t >= STEPS[j].a) i = j;
  const S0 = out ? CFG.OUTRO : STEPS[i], a = out ? OA : S0.a, b = out ? DUR + 1 : (STEPS[i + 1] ? STEPS[i + 1].a : OA);
  const no = S0.no, L0 = out ? (CV_ ? 88 : 171) : 10 + i * 14 + (i > 1 ? 3 : 0);
  const comp = out ? 'Outro' : no ? `Step${no}` : 'Intro', tag = out ? 'End' : 'Step';
  // device visibility (screen empty → the <Preview> folds away)
  let hv = 1; for (const [h0, h1] of (CFG.HIDE || [])) hv = Math.min(hv, 1 - Math.min(eio(seg(t, h0, h0 + .55)), 1 - eio(seg(t, h1 - .55, h1))));
  const lift = eio(clamp((1 - hv - .45) / .55, 0, 1));
  // step change: the new component fades in, the old one fades out
  const ui = seg(t, a, a + .35), uo = seg(t, b - .2, b), op = Math.min(eo(ui), 1 - uo);
  $s('sxhead').innerHTML = `<div style="opacity:${op}">${ln(L0, `<span class="sxk">export const</span> <span class="st">${comp}</span> = () => (`)}${ln(L0 + 1, out ? '&lt;<span class="st">End</span>&gt;' : `&lt;<span class="st">Step</span> n={<span class="ss">${no}</span>} of={<span class="ss">7</span>}&gt;`, 1)}</div>`;
  // title
  const tl = S0.title;
  if (out && !CV_) $s('sxttl').innerHTML = '';
  else if (CV_) { const fs = Math.min(...tl.map(x => fitTitle(`<em>${x}</em>`, 104, CWd - GUT - 70)));
    $s('sxttl').style.cssText = `left:${GUT + 28}px;top:300px`;
    $s('sxttl').innerHTML = `<div class="sxt" style="font-size:104px;line-height:1.02;letter-spacing:-4px;opacity:${op};transform:translateY(${(1 - eo(ui)) * 18}px)">&lt;Title&gt;<br><em style="font-size:${fs}px">${tl.join('<br>')}</em><br>&lt;/Title&gt;</div>`; }
  else { const one = `&lt;Title&gt;<em>${tl.join(' ')}</em>&lt;/Title&gt;`, fs1 = fitTitle(one, 112, 1700), big = Math.min(150, ...tl.map(x => fitTitle(`<em>${x}</em>`, 150, 940)));
    $s('sxttl').style.cssText = 'left:180px;top:0;right:0;bottom:0';
    $s('sxttl').innerHTML = `<div class="sxt" style="position:absolute;left:0;top:232px;font-size:${fs1}px;line-height:1;letter-spacing:-4px;opacity:${op * (1 - lift)}">${one}</div>
      <div class="sxt" style="position:absolute;left:0;top:${330 - (1 - lift) * 30}px;font-size:${big}px;line-height:1.02;letter-spacing:-6px;opacity:${op * lift}">&lt;Title&gt;<br><em>${tl.join('<br>')}</em><br>&lt;/Title&gt;</div>`; }
  // preview line + frame + stage
  const pk = hv;
  $s('sxpvl').innerHTML = `<div style="opacity:${Math.min(op, pk)}">${ln(L0 + 3, `&lt;<span class="st">Preview</span> src=<span class="ss">"${S0.file.split(' · ')[0]}"</span> /&gt;`, 2)}</div>`;
  const ko = seg(t, OA, OA + .45);
  $s('sxpv').style.opacity = pk; $s('sxpv').style.transform = `translateY(${(1 - pk) * 30}px) scale(${.94 + .06 * pk})`;
  document.getElementById('stage').style.opacity = (1 - ko) * pk; document.getElementById('hud').style.opacity = pk;
  $s('sxscr').style.opacity = ko;
  if (CFG.OUT_TICK) CFG.OUT_TICK(t, $s('sxscr'));
  // buttons (wide outro)
  if (!CV_) { let bt = ''; if (out) CFG.BTNS.forEach((B_, k) => { const u = seg(t, OA + .4 + k * .18, OA + .75 + k * .18); bt += `<span class="sxbtn${B_.t === 'SUBSCRIBE' ? ' sub' : ''}" style="opacity:${u};transform:scale(${.85 + .15 * back(u, 2.4)})">${B_.ic}&lt;${B_.t[0] + B_.t.slice(1).toLowerCase()} /&gt;</span>`; }); $s('sxbtns').innerHTML = bt; }
  // side comments: what the voice says (+ a note)
  let cap = '', cop = 0; if (!Q.has('nosubs')) for (const c of SUBS) if (t >= c.t0 && t < c.t1) { cap = c.text.replace(/<\/?em>/g, ''); cop = Math.min(seg(t, c.t0, c.t0 + .12), 1 - seg(t, c.t1 - .1, c.t1)); }
  const c2 = S0.card2 && t >= S0.card2.at, note = out ? (S0.note || '') : (c2 ? S0.card2.v : (S0.card ? S0.card.v : ''));
  const capFs = CV_ ? 40 : 38, side = !CV_ && lift > 0 ? `transform:translateX(${lift * 90}px)` : '';
  const head = out && S0.headline ? `<div class="sc">${S0.headline[0]}</div><div class="sxt" style="font-size:${CV_ ? 52 : 64}px;line-height:1.05;letter-spacing:-2px;margin:10px 0 36px;white-space:normal">${S0.headline[1]}</div>` : '';
  $s('sxside').innerHTML = `<div style="${side}">${head}<div class="sc" style="display:${Q.has('nosubs') ? 'none' : 'block'}">${out && CV_ && S0.note ? '// ' + S0.note : '// what the voice says'}</div><div class="sxcap" style="font-size:${capFs}px;line-height:1.5;margin-top:${CV_ ? 10 : 14}px;opacity:${cop};min-height:${capFs * 1.5}px">${cap}</div>${note && !CV_ ? `<div class="sc" style="margin-top:40px;opacity:${op};white-space:normal">// ${note}</div>` : ''}</div>`;
  $s('sxfoot').innerHTML = `<div style="opacity:${op}">${ln(L0 + (out ? 12 : 11), `&lt;/<span class="st">${tag}</span>&gt;`, 1)}</div>`;
  $s('sxbar').innerHTML = CV_ ? `<span>${out ? '7 / 7 done' : no ? `step ${no} / 7` : 'intro'}</span><span>EP ${String(CFG.EP).padStart(3, '0')}</span><span>${fmtT(t)} / ${fmtT(DUR)}</span>`
    : `<span>Ln ${L0 + 2}, Col 18</span><span>${out ? '7 / 7 done' : no ? `step ${no} / 7` : 'intro'}</span><span>${fmtT(t)} / ${fmtT(DUR)}</span>`;
}
// the old outro's sound cues go with its visuals; the new outro gets its own
window.EV = window.EV.filter(e => !(e.t >= OA && !['vo', 'sub'].includes(e.type)));
window.EV.push({ t: OA, type: 'swish' }, { t: OA, type: 'outro' }); if (!CV_) CFG.BTNS.forEach((_, k) => window.EV.push({ t: OA + .45 + k * .18, type: 'btn' }));
for (const s_ of STEPS.slice(1)) if (!window.EV.some(e => e.type === 'chapter' && Math.abs(e.t - s_.a) < .5)) window.EV.push({ t: s_.a, type: 'chapter' });
window.EV.sort((x, y) => x.t - y.t);
