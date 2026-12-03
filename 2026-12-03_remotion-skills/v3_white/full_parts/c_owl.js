// ---------- mascot: the channel logo as a pixel sprite (brand/owl.json, built from brand/logo.png by brand/make_owl.py) ----------
const OWLJ = await (await fetch('brand/owl.json')).json();
const OC = { k: '#16200F', w: '#FFFFFF', G: '#9BF53B' };
const rect = (c, r, col) => `<rect x="${c}" y="${r}" width="1.04" height="1.04" fill="${col}"/>`;
const OWL_BODY = OWLJ.body.map(([c, r, k]) => rect(c, r, OC[k])).join('');
const OWL_EYES = OWLJ.eyes.map(([c, r]) => rect(c, r, OC.G)).join('');
const eyeRows = OWLJ.eyes.map(e => e[1]), eyeMid = Math.round((Math.min(...eyeRows) + Math.max(...eyeRows)) / 2);
const OWL_BLINK = OWLJ.eyes.map(([c, r]) => rect(c, r, r === eyeMid ? OC.G : OC.k)).join('');
const OWL_CODE = OWLJ.codeOutline.map(([c, r]) => rect(c, r, OC.k)).join('') + OWLJ.code.map(([c, r]) => rect(c, r, OC.G)).join('');
const codeBottom = Math.max(...OWLJ.codeOutline.map(e => e[1])) + 1;
// x,y = point under the sprite (world); px = one logo pixel; sq squash (+) / stretch (−); lift = how far the </> floats up (in logo pixels)
function kili({ x, y, px = 2, sq = 0, eyes = 'n', op = 1, lift = 0 }) {
  const C = OWLJ.cols, R = OWLJ.rows, sy = 1 - sq, sx = 1 + sq * .7, w = C * px * sx, h = R * px * sy;
  const body = `<svg class="px" viewBox="0 0 ${C} ${R}" width="${w}" height="${h}" style="left:${x - w / 2}px;top:${y - h}px;opacity:${op}" shape-rendering="crispEdges">${OWL_BODY}${eyes === 'blink' ? OWL_BLINK : OWL_EYES}</svg>`;
  // the </> rides on top as its own layer: it lags the body and lifts when the owl cheers
  const ch = codeBottom * px, cy = y - h - lift * px;   // body box top = row 0 of the logo grid
  const code = `<svg class="px" viewBox="0 0 ${C} ${codeBottom}" width="${C * px}" height="${ch}" style="left:${x - C * px / 2}px;top:${cy}px;opacity:${op}" shape-rendering="crispEdges">${OWL_CODE}</svg>`;
  return body + code;
}
function dust(x, y, k, px) {
  if (k <= 0 || k >= 1) return ''; let s = '';
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1, j = (i >> 1) + 1, e = eo(k), sz = px * (1 - k * .7);
    s += `<div style="position:absolute;left:${x + side * (14 + j * 13) * e - sz / 2}px;top:${y - (6 + j * 4) * Math.sin(Math.PI * k) - sz}px;width:${sz}px;height:${sz}px;background:#d8cfbd;opacity:${1 - k}"></div>`; }
  return s;
}
function spark(x, y, px, op) { let s = ''; for (const [c, r] of [[2, 0], [2, 1], [0, 2], [1, 2], [3, 2], [4, 2], [2, 3], [2, 4]]) s += `<rect x="${c}" y="${r}" width="1.04" height="1.04" fill="#8EE62C"/>`;
  return `<svg class="px" viewBox="0 0 5 5" width="${5 * px}" height="${5 * px}" style="left:${x - 2.5 * px}px;top:${y - 2.5 * px}px;opacity:${op}" shape-rendering="crispEdges">${s}</svg>`; }

