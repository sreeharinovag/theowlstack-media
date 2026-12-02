// ---------- outro: the pixel owl leaps out, the navy brand screen opens from it, pixels resolve into the real logo ----------
const IMG = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
const EMB = await IMG('brand/outro_emblem_a.png'), WMK = await IMG('brand/outro_wordmark_a.png');
const OS = 0.5, EW = 1254 * OS, EH = 952 * OS, WH = 148 * OS, EX = 960 - EW / 2, EY = 64;   // logo placement (keeps the original proportions)
const OL = document.createElement('div'); OL.id = 'outro'; document.getElementById('stage').appendChild(OL);
OL.innerHTML = `<div class="o-bg"></div><div class="o-dust"></div><canvas class="o-emb" width="${Math.round(EW)}" height="${Math.round(EH)}"></canvas>
  <canvas class="o-wm" width="${Math.round(EW)}" height="${Math.round(WH)}"></canvas><div class="o-owl"></div>
  <div class="o-kick">Like, Share <b>&amp;</b> Subscribe</div><div class="o-row"></div><div class="o-cur"></div><div class="o-fade"></div>`;
const $ = c => OL.querySelector(c), CV = $('.o-emb'), CX = CV.getContext('2d'), WV = $('.o-wm'), WX = WV.getContext('2d');
const SM = document.createElement('canvas'), SX = SM.getContext('2d');
function sheen(ctx, w, h, k, off) {   // a light band clipped to the artwork's own pixels
  if (k <= 0 || k >= 1) return; const x = -300 + k * (w + 600) - off;
  const g = ctx.createLinearGradient(x - 90, 0, x + 90, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = g; ctx.transform(1, 0, -.25, 1, 0, 0); ctx.fillRect(x - 200, 0, 400 + h * .3, h); ctx.restore();
}
function mosaic(block) {   // the emblem drawn at a coarse pixel size, then sharpened to the original
  CX.clearRect(0, 0, CV.width, CV.height);
  if (block <= 1) { CX.imageSmoothingEnabled = true; CX.drawImage(EMB, 0, 0, CV.width, CV.height); return; }
  const w = Math.max(2, Math.round(CV.width / block)), h = Math.max(2, Math.round(CV.height / block));
  SM.width = w; SM.height = h; SX.imageSmoothingEnabled = true; SX.drawImage(EMB, 0, 0, w, h);
  CX.imageSmoothingEnabled = false; CX.drawImage(SM, 0, 0, CV.width, CV.height);
}
const IC = {
  like: f => `<svg viewBox="0 0 24 24" width="34" height="34"><path d="M2 10h4v11H2zM8 21h9.2a2 2 0 0 0 2-1.6l1.6-7.6A2 2 0 0 0 18.8 9.4H14l.9-4.3A2 2 0 0 0 13 2.7L8 9.5z" fill="${f ? '#9BF53B' : 'none'}" stroke="${f ? '#9BF53B' : '#fff'}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  share: () => `<svg viewBox="0 0 24 24" width="34" height="34"><path d="M14 4l7 7-7 7v-4c-6 0-9.5 1.8-12 6 .8-6.5 4-11.5 12-12.3z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  bell: (a) => `<svg viewBox="0 0 24 24" width="34" height="34" style="transform:rotate(${a}deg);transform-origin:50% 10%"><path d="M12 3a6 6 0 0 0-6 6v4.5L4 17h16l-2-3.5V9a6 6 0 0 0-6-6zM9.5 19.5a2.5 2.5 0 0 0 5 0" fill="none" stroke="#0A1406" stroke-width="2" stroke-linejoin="round"/></svg>`,
};
const cursorSvg = s => `<svg width="${22 * s}" height="${30 * s}" viewBox="0 0 22 30" style="filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))"><path d="M2 2 L2 24 L7.5 18.5 L11 27 L15 25.2 L11.6 17 L19 17 Z" fill="#fff" stroke="#000B21" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
function outro(t, cx, cy, z) {
  const ur = t - O0, u = ur <= 1 ? ur : 1 + (ur - 1) * 4.6 / (OUT - 1);   // u runs on the 5.6 s design grid
  if (u < .25) { OL.style.display = 'none'; return; }
  OL.style.display = '';
  const o = window.__owl || { x: 960, y: 560, px: 1.6 };
  const sx = (o.x - cx) * z + 960, sy = (o.y - cy) * z + 540;
  // navy brand screen opens as a circle from the owl's feet
  const R = eio(seg(u, .25, .95)) * 2400;
  $('.o-bg').style.clipPath = `circle(${R}px at ${sx}px ${sy - 30}px)`;
  // pixel dust: square lime pixels drifting up (the film's pixel grid, now on brand navy)
  let d = ''; for (let i = 0; i < 46; i++) { const x = hash(i * 3.1) * 1920, sp = 18 + hash(i * 5.7) * 30, y = 1080 - ((hash(i * 9.3) * 1200 + u * sp) % 1200), sz = 3 + Math.floor(hash(i * 2.2) * 3) * 2;
    d += `<i style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;opacity:${(.12 + .25 * hash(i * 4.4)) * seg(u, .6, 1.4)}"></i>`; }
  $('.o-dust').innerHTML = d;
  // the leap: pixel owl flies from the chat box to centre stage, growing to the emblem's size
  const ART = { x0: 214 * OS, x1: 1040 * OS, y1: 933 * OS };   // the emblem's artwork box inside the crop
  const PXT = (ART.x1 - ART.x0) / (OWLJ.cols - 2);  // one sprite pixel = one cell of the artwork at final size
  const lu = seg(u, .25, .9), le = eio(lu);
  const tx = EX + (ART.x0 + ART.x1) / 2, ty = EY + ART.y1 + PXT;   // land exactly on top of the real artwork
  let owl = '';
  if (u < 1.12) {
    const px = lerp(o.px * z, PXT * .985, le), x = lerp(sx, tx, le), y = lerp(sy, ty, le) - Math.min(140, Math.max(0, lerp(sy, ty, le) - 70 - (OWLJ.rows * px))) * Math.sin(Math.PI * lu);
    const sq = u < .9 ? -.12 * Math.sin(Math.PI * lu) : .14 * Math.exp(-(u - .9) * 14) * Math.cos((u - .9) * 30);
    owl = kili({ x, y, px, sq, op: 1 - seg(u, 1.0, 1.12) });
  }
  $('.o-owl').innerHTML = owl;
  // resolve: coarse pixels → the original artwork
  const ru = seg(u, 1.0, 1.75), steps = [PXT, 18, 12, 8, 5, 3, 1];
  CV.style.left = EX + 'px'; CV.style.top = EY + 'px'; CV.style.opacity = u < 1.0 ? 0 : 1;
  if (u >= 1.0) mosaic(steps[Math.min(steps.length - 1, Math.floor(ru * steps.length))]);
  const pop = u > 1.0 ? 1 + .035 * Math.exp(-(u - 1.0) * 6) * Math.sin((u - 1.0) * 14) : 1;
  CV.style.transform = `scale(${pop})`;
  // wordmark: wipes in left to right, rising slightly
  const wu = eo(seg(u, 1.75, 2.35));
  WV.style.left = EX + 'px'; WV.style.top = (EY + EH + (1 - wu) * 14) + 'px';
  WV.style.clipPath = `inset(0 ${(1 - wu) * 100}% 0 0)`; WV.style.opacity = seg(u, 1.75, 1.9);
  WX.clearRect(0, 0, WV.width, WV.height); WX.drawImage(WMK, 0, 0, WV.width, WV.height);
  // one light sweep across the emblem and the name, clipped to the artwork
  const su = seg(u, 2.2, 3.0);
  if (u >= 1.75) sheen(CX, CV.width, CV.height, su, 0);
  sheen(WX, WV.width, WV.height, su, 0);
  // call to action
  const ku = eo(seg(u, 2.35, 2.75)), kk = $('.o-kick'); kk.style.opacity = ku; kk.style.transform = `translate(-50%, ${(1 - ku) * 16}px)`;
  const liked = u > 3.6, subbed = u > 4.3;
  const btn = (i, cls, icon, label) => { const bu = seg(u, 2.55 + i * .15, 2.95 + i * .15), b = back(bu, 2.2);
    const press = (i === 0 && Math.abs(u - 3.55) < .08) || (i === 2 && Math.abs(u - 4.25) < .08) ? .94 : 1;
    return `<div class="o-btn ${cls}" style="opacity:${seg(bu, 0, .4)};transform:translateY(${(1 - b) * 30}px) scale(${(.85 + .15 * b) * press})">${icon}<span>${label}</span></div>`; };
  const ring = subbed ? 18 * Math.exp(-(u - 4.3) * 4) * Math.sin((u - 4.3) * 28) : 0;
  let row = btn(0, liked ? 'on' : '', IC.like(liked), 'Like') + btn(1, '', IC.share(), 'Share') + btn(2, 'sub' + (subbed ? ' done' : ''), IC.bell(ring), subbed ? 'Subscribed' : 'Subscribe');
  // +1 burst on like, lime pixels on subscribe
  const burst = (bx, by, k, n) => { let q = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .3, r = 20 + eo(k) * 70;
    q += `<i class="o-px" style="left:${bx + Math.cos(a) * r}px;top:${by + Math.sin(a) * r * .7}px;opacity:${1 - k}"></i>`; } return q; };
  $('.o-row').innerHTML = row;
  let fx = '';
  if (u > 3.6 && u < 4.2) fx += burst(960 - 260, 796, seg(u, 3.6, 4.2), 10);
  if (u > 4.3 && u < 5.0) fx += burst(960 + 260, 796, seg(u, 4.3, 5.0), 14);
  // the film's cursor, now white on navy, does the liking and subscribing
  const cu = $('.o-cur');
  if (u > 3.0) {
    const K = [[3.0, 1500, 980], [3.5, 690, 804], [3.75, 700, 814], [4.2, 1210, 804], [5.6, 1230, 824]];
    let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++;
    const [ta, xa, ya] = K[i], [tb, xb, yb] = K[i + 1], e = eio(seg(u, ta, tb));
    const x = lerp(xa, xb, e), y = lerp(ya, yb, e), pr = (Math.abs(u - 3.55) < .08 || Math.abs(u - 4.25) < .08) ? .86 : 1;
    cu.innerHTML = fx + `<div style="position:absolute;left:${x - 3}px;top:${y - 3}px">${cursorSvg(1.5 * pr)}</div>`; cu.style.opacity = seg(u, 3.0, 3.2);
  } else cu.innerHTML = fx;
  $('.o-fade').style.opacity = ei(seg(t, DUR - .45, DUR));
}
