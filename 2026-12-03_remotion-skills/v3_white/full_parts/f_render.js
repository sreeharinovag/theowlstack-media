
// ---------- render ----------
function render(t) {
  const [cx, cy, z] = camAt(t);
  const tf = `translate(960px,540px) scale(${z}) translate(${-cx}px,${-cy}px)`;
  W.innerHTML = world(t); W.style.transform = tf; SP.style.transform = tf; const bl = blurAt(t); W.style.filter = bl > .3 ? `blur(${bl.toFixed(1)}px)` : '';
  const cache = {}, SR = document.getElementById('stage').getBoundingClientRect();
  const A = (key, fx = .5, fy = 0) => {
    const el = key in cache ? cache[key] : (cache[key] = W.querySelector(`[data-a="${key}"]`)); if (!el) return null;
    const r = el.getBoundingClientRect(), k_ = SR.width / 1920, lx = (r.left - SR.left) / k_, ly = (r.top - SR.top) / k_, lw = r.width / k_, lh = r.height / k_; return { x: (lx + lw * fx - 960) / z + cx, y: (ly + lh * fy - 540) / z + cy, w: lw / z, h: lh / z, sx: r.left, sy: r.top, sw: r.width, sh: r.height };
  };
  let sp = '';
  // mascot
  const posAt = (i, tt) => { const s = ST[i], p = A(s.key, s.fx, 0); return p ? { x: p.x, y: p.y } : null; };
  let k = -1; for (let i = 0; i < ST.length; i++) if (t >= ST[i].t - JT) k = i;
  if (k >= 0 && t < O0 + .25) {
    const s = ST[k], pxA = (ST[k - 1] && ST[k - 1].px) || 1.6, pxB = s.px || 1.6; let px = pxB; let x, y, sq = 0, eyes = 'n', lift = 0;
    const tj = t - (s.t - JT);
    const p1 = posAt(k, t) || (window.__owl ? { x: window.__owl.x, y: window.__owl.y } : { x: 960, y: 540 });
    if (t < s.t) {
      const p0 = k === 0 ? s.from : (posAt(k - 1, t) || (window.__owlLast || p1)), u = tj / JT; px = lerp(pxA, pxB, eio(u));
      if (u < .2) { x = p0.x; y = p0.y; sq = .25 * Math.sin(Math.PI * u / .2 * .5); eyes = 'wide'; }
      else { const v = eio((u - .2) / .8); x = lerp(p0.x, p1.x, v); const hgt = Math.max(60, Math.abs(p1.x - p0.x) * .18 + 50);
        y = lerp(p0.y, p1.y, v) - hgt * 4 * v * (1 - v); sq = -.14 * Math.sin(Math.PI * v); lift = -3 * Math.sin(Math.PI * v); }
    } else {
      x = p1.x; y = p1.y; const tl = t - s.t;
      sq = tl < .35 ? .3 * Math.exp(-tl * 9) * Math.cos(tl * 26) : .025 * Math.sin(t * Math.PI * 2 * 1.6);
      sp += dust(x, y, tl / .4, 4);
      const bl = hash(Math.floor(t * 1.3) + 7) > .82 && (t * 1.3 % 1) < .12;
      eyes = bl ? 'blink' : 'n';
      lift = tl < .5 ? 4 * Math.exp(-tl * 7) * Math.sin(tl * 22) : 0;
      if (CHEER.has(k) && tl < 1.6) lift += 9 * Math.sin(Math.PI * seg(tl, .15, 1.5));
      if (CHEER.has(k) && tl < 1.2) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .4, e = eo(tl / 1.2); sp += spark(x + Math.cos(a) * (50 + e * 70), y - 44 * px + Math.sin(a) * (30 + e * 50), 5, 1 - tl / 1.2); }
    }
    if (t > O0) { const c = seg(t, O0, O0 + .25); sq = .28 * Math.sin(Math.PI * .5 * c); eyes = 'n'; lift = -2 * c; }
    sp += kili({ x, y: y + 1, px, sq, eyes, lift });
    window.__owl = { x, y, px }; window.__owlLast = { x, y };
  }
  // cursor (only while she is pointing at things)
  let cv = 0; for (const [a, b] of CURV) cv = Math.max(cv, Math.min(seg(t, a, a + .2), 1 - seg(t, b - .2, b)));
  let ci = 0; while (ci < CUR.length - 2 && t > CUR[ci + 1][0]) ci++;
  const cp = tg => tg.key ? (A(tg.key, typeof tg.fx === 'function' ? tg.fx(t) : tg.fx, tg.fy) || null) : tg;
  const [ta, ga] = CUR[ci], [tb, gb] = CUR[ci + 1];
  const pa = cp(ga), pb = cp(gb);
  if (pa && pb && cv > 0) {
    const u = eio(seg(t, Math.max(ta, tb - 1.0), tb)), x = lerp(pa.x, pb.x, u), y = lerp(pa.y, pb.y, u) - Math.sin(Math.PI * u) * 30;
    let ring = 0, push = 1; for (const c of CLICKS) { if (t >= c && t < c + .45) ring = seg(t, c, c + .45); if (Math.abs(t - c) < .08) push = .86; }
    const s = 1.5 * push / z;
    if (ring > 0) sp += `<div class="ring" style="left:${x - 30 * ring / z}px;top:${y - 30 * ring / z}px;width:${60 * ring / z}px;height:${60 * ring / z}px;opacity:${1 - ring};border-width:${3 / z}px"></div>`;
    sp += `<svg style="position:absolute;left:${x - 2 * s}px;top:${y - 2 * s}px;opacity:${cv};filter:drop-shadow(0 ${2 / z}px ${3 / z}px rgba(0,0,0,.35))" width="${22 * s}" height="${30 * s}" viewBox="0 0 22 30"><path d="M2 2 L2 24 L7.5 18.5 L11 27 L15 25.2 L11.6 17 L19 17 Z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  }
  SP.innerHTML = sp;
  // HUD (screen space)
  let h = '';
  for (const Lh of HL) if (t > Lh.a && t < Lh.b) {
    const o = Math.min(seg(t, Lh.a, Lh.a + .2), 1 - seg(t, Lh.b - .2, Lh.b));
    for (const key of [Lh.key, ...(Lh.also || [])]) { const p = A(key); if (!p) continue; const pad = 8 + 3 * Math.sin(t * 6);
      h += `<div class="hl" style="left:${p.sx - pad}px;top:${p.sy - pad}px;width:${p.sw + pad * 2}px;height:${p.sh + pad * 2}px;opacity:${o}"></div>`;
      if (Lh.lab && key === Lh.key) {   // label pill: what it is, with its real value
        const lk = back(seg(t, Lh.a + .05, Lh.a + .4), 2.2), below = p.sy + p.sh + 90 < 960;
        const lx = clamp(p.sx + 10, 30, 1500), ly = below ? p.sy + p.sh + pad + 14 : p.sy - pad - 78;
        const chip = Lh.sw ? `<i class="sw" style="background:${Lh.sw}"></i>` : Lh.font ? `<i class="fa" style="font-family:${Lh.font}">${'Aa'}</i>` : '<i class="fa">▶</i>';
        h += `<div class="lab" style="left:${lx}px;top:${ly}px;opacity:${o};transform:scale(${.6 + .4 * lk})">${chip}<b>${Lh.lab}</b><span>${Lh.code}</span></div>`;
      }
    }
  }
  // chapter chip, Enter keys, kinetic type and subtitles are drawn by the locked chrome (e9_chrome.js)
  // hook flash on the very first frames, and the rewind flash
  HUD.innerHTML = h;
  outro(t, cx, cy, z);
  chrome(t);
  return Promise.all([...W.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
}
window.render = render;
window.T = { S, E, B, O0 };
await document.fonts.load('600 38px Mal'); await document.fonts.load('16px Inter'); await document.fonts.load('40px Serif'); await document.fonts.load('15px Win'); await document.fonts.load('24px Mono'); await document.fonts.load('800 40px Mont');
render(+(Q.get('t') || 0));
window.READY = true;
