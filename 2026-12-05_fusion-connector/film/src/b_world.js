// ---------- what the <Preview> shows: Fusion's own captures from the real run (5 Dec 2026), the real scripts, the real STL check;
// setup screens are redrawn from Autodesk's help page and the Claude connector listing; the Fusion Preferences panel is the owner's own screenshot ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// the real scripts Claude sent through fusion_mcp_execute (featureType "script"), trimmed to the lines that matter on screen
const CODE = {
  1: ['# Stage 1: parameters + the side profile (Fusion is Y-up here)', "up.add('angle', ValueInput.createByString('65 deg'), 'deg', ...)", 't, slot, lip, depth, L = 5.0, 12.0, 20.0, 90.0, 95.0', 'a = math.radians(65)', 'pts = [(0, 0), (depth, 0), (depth, t), B, ot, it, ib,', '       (t, t), (t, lip), (0, lip)]', 'sk = root.sketches.add(root.xYConstructionPlane)', "sk.name = 'Side profile'", 'lines.addByTwoPoints(start, end)   # 10 lines, 1 profile'],
  2: ['# Stage 2: extrude the profile 70 mm wide', "sk = root.sketches.itemByName('Side profile')", 'inp = ef.createInput(sk.profiles.item(0),', '        FeatureOperations.NewBodyFeatureOperation)', "inp.setSymmetricExtent(ValueInput.createByString('width'), True)", 'ext = ef.add(inp)', "body.name = 'Phone stand'", "print('size_mm', ...)   # 90.0 x 91.1 x 70.0"],
  3: ['# Stage 3: a rounded window through the brace', 'T = [(22.52, 5.0), (90.0, 5.0), (41.17, 45.0)]', 'k = (r - 5.0) / r          # keep 5 mm walls', 'W = [(I[0] + (p[0] - I[0]) * k, ...) for p in T]', 'sk.sketchCurves.sketchArcs.addFillet(la, ..., lb, ..., 0.3)', 'ci = ef.createInput(sk.profiles.item(0),', '        FeatureOperations.CutFeatureOperation)', "ef.add(ci).name = 'Brace window'"],
  4: ['# Stage 4: a 14 mm cable notch through the front lip', 'sk = root.sketches.add(root.yZConstructionPlane)', 'q = [(5, -7), (5, 7), (25, 7), (25, -7)]', 'ni = ef.createInput(sk.profiles.item(0),', '        FeatureOperations.CutFeatureOperation)', "ni.setOneSideExtent(DistanceExtentDefinition.create(", "        ValueInput.createByString('6 mm')), ...)", "ef.add(ni).name = 'Cable notch'"],
  5: ['# Stage 5: soften the edges, then export a print-ready STL', "targets = [(0, 20), (5, 20), (61.68, 88.99), (57.15, 91.1)]", 'fi.edgeSetInputs.addConstantRadiusEdgeSet(edges,', "        ValueInput.createByString('1.5 mm'), True)", "path = r'D:\\TheOwlStack\\fusion-connector\\run\\owlstack_phone_stand.stl'", 'opt = em.createSTLExportOptions(body, path)', 'opt.meshRefinement = MeshRefinementSettings.MeshRefinementHigh', 'em.execute(opt)'],
};
const pyHL = l => {
  if (/^\s*#/.test(l)) return `<span class="pc">${esc(l)}</span>`;
  return esc(l).replace(/(#.*)$/, '<span class="pc">$1</span>').replace(/('[^']*'|r'[^']*')/g, '<span class="ps">$1</span>').replace(/\b(for|in|if|def|import|from|return|True|range)\b/g, '<span class="pk">$1</span>').replace(/\b(\d+\.?\d*)\b/g, '<span class="pn">$1</span>');
};
function codePane(n, u, x, y, w, h, title) {   // u: 0→1 typing progress
  const L = CODE[n], shown = Math.floor(L.length * clamp(u, 0, 1) + .999);
  return `<div class="code" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="ch"><i></i><i></i><i></i><span>${title}</span></div><div class="cb">${L.slice(0, shown).map((l, i) => `<div><b>${i + 1}</b>${pyHL(l)}</div>`).join('')}${shown < L.length ? '<div><b></b><span class="car"></span></div>' : ''}</div></div>`;
}
// Fusion window: a real capture saved by Fusion (viewport.saveAsImageFile, 1920×1080)
function fusionWin(src, x, y, w, label, z = 1) {
  const h = w * 9 / 16;
  return `<div class="fwin" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="fbar"><span>Autodesk Fusion</span><span class="fdoc">Untitled</span></div><div class="fimg"><img src="${src}" style="transform:scale(${z})"></div>${label ? `<div class="live"><i></i>${label}</div>` : ''}</div>`;
}
// turntable: 72 real Fusion frames, 5° apart
const ttImg = f => `media/tt/tt_${String(((Math.floor(f) % 72) + 72) % 72).padStart(2, '0')}.jpg`;
const turntable = (t, speed = 6) => `<div class="kb"><img src="${ttImg(t * speed)}"></div>`;
const img = (src, x, y, w, h, extra = '') => `<img class="pic" src="${src}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">`;
function kenburns(src, u, z0, z1, fx = .5, fy = .5) {
  const z = lerp(z0, z1, eio(clamp(u, 0, 1)));
  return `<div class="kb"><img src="${src}" style="transform-origin:${fx * 100}% ${fy * 100}%;transform:scale(${z})"></div>`;
}
const ring = (x, y, w, h, o, lab, below = true) => `<div class="ring2" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${o}"></div>${lab ? `<div class="rlab" style="left:${x}px;top:${below ? y + h + 18 : y - 80}px;opacity:${o}">${lab}</div>` : ''}`;
const fadeIO = (t, a, b, f = .35) => Math.min(seg(t, a, a + f), 1 - seg(t, b - f, b));
const sc = [];
const scene = (a, b, fn) => sc.push({ a, b, fn });
const lineEnd = id => { const i = ORDER.indexOf(id); return i < ORDER.length - 1 ? S[ORDER[i + 1]] - .15 : DUR; };
const span = (a, b) => [S[a] - .45, lineEnd(b)];
// --- shared screens ---
const PROMPT_TXT = 'Design a 3D-printable phone stand in Fusion: back rest at 65°, a 12 mm slot for a phone in its case, a notch for the charging cable, 5 mm walls, printable without supports. Then export an STL.';
const FICON = (s = 72) => `<img class="fic" src="brand/official/fusion-logo-alpha.png" style="height:${s}px;width:auto">`;   // official Autodesk Fusion logo (supplied by owner), natural 390:414 proportions
const chat = (u) => { const n = Math.floor(PROMPT_TXT.length * clamp(u, 0, 1)); return `<div class="chat"><div class="cht">Claude · Autodesk Fusion connector on</div><div class="bub">${esc(PROMPT_TXT.slice(0, n))}${n < PROMPT_TXT.length ? '<span class="car w"></span>' : ''}</div><div class="tool2" style="opacity:${seg(u, 1, 1.15)}">${FICON(44)}Using Autodesk Fusion: <b>fusion_mcp_execute · script</b></div></div>`; };
const connCard = (o) => `<div class="cdir" style="opacity:${o}"><div class="cdh">${FICON(120)}<div><div class="cdn">Autodesk Fusion</div><div class="cdb">Autodesk, Inc.</div></div><div class="cdv">✓ Anthropic verified</div></div><div class="cdd">Create, modify, and inspect CAD geometry in Fusion</div><div class="cdrow"><span class="cdbtn">Add to Claude</span><span class="cdm">Desktop extension · local-only connection</span></div></div>`;
const claudeConnectors = (u) => `<div class="cdesk"><div class="cside"><div class="cl">Customize</div><div class="ci on">Connectors</div><div class="ci">Skills</div></div><div class="cmain"><div class="cmh">Connectors <span class="cplus">+</span></div><div class="csearch">⌕ ${'Fusion'.slice(0, Math.ceil(6 * clamp(u * 2, 0, 1)))}<span class="car"></span></div><div class="crow" style="opacity:${seg(u, .45, .6)}">${FICON(72)}<div><b>Autodesk Fusion</b><span>Autodesk, Inc. · Desktop</span></div><span class="cadd${u > .74 ? ' on' : ''}">${u > .82 ? 'Installed' : 'Install'}</span></div><div class="cport" style="opacity:${seg(u, .86, .96)}">Configure › port <b>27182</b> (matches Fusion)</div></div></div>`;
const prefs = (t, a) => { const k = 1800 / 1606, X = 60, Y = 250; const R = (x0, y0, x1, y1) => [X + x0 * k, Y + y0 * k, (x1 - x0) * k, (y1 - y0) * k]; return `<div class="desk"></div>` + img('media/fusion_prefs_api.png', X, Y, 1800, 522 * k, 'border-radius:14px;box-shadow:0 30px 90px rgba(0,0,0,.6)') + `<div class="ptag">Fusion › Preferences › General › API</div>` + ring(...R(70, 360, 325, 410), fadeIO(t, a + .4, a + 99), 'tick this') + ring(...R(288, 412, 625, 460), seg(t, a + 2.2, a + 2.6), '127.0.0.1:27182/mcp', false); };
const chips = (arr, o) => `<div class="chips" style="opacity:${o}">${arr.map((c, i) => `<div class="chip" style="transform:translateY(${(1 - eo(clamp(o * 3 - i * .6, 0, 1))) * 30}px)">${c}</div>`).join('')}</div>`;
const stlCheck = (u) => { const L = ['$ python -c "import trimesh; m = trimesh.load(\'owlstack_phone_stand.stl\')"', 'watertight        True', 'winding           True', 'bodies            1', 'triangles         1484', 'volume_cm3        121.28', 'extents_mm        90.0 × 90.6 × 70.0']; const n = Math.ceil(L.length * clamp(u, 0, 1)); return `<div class="desk"></div><div class="term">${L.slice(0, n).map((l, i) => `<div class="${i ? 'ok' : 'cmd'}">${esc(l)}</div>`).join('')}</div>`; };
const fileCard = (o, name, sub) => `<div class="file2" style="opacity:${o}"><b>${name}</b><span>${sub}</span></div>`;
const dims = (o) => `<div class="dim" style="opacity:${o}"><span style="left:780px;top:930px">90 mm deep</span><span style="left:1330px;top:330px">91 mm tall</span><span style="left:120px;top:120px">width 70 mm</span></div>`;
function buildDefs() {
  const H = SHORT;
  // hook: the real model turning (72 frames from Fusion)
  scene(-1, H ? S.s02 - .3 : S.f04 - .45, (t) => turntable(t, 7) + `<div class="tagr">Autodesk Fusion · designed by Claude</div>`);
  if (!H) {
    scene(...span('f04', 'f06'), (t) => `<div class="desk"></div>` + connCard(1) + `<div class="rchip" style="opacity:${seg(t, S.f06, S.f06 + .4)}">runs locally · on your computer</div>`);
    scene(...span('f07', 'f09'), (t) => { const u = seg(t, S.f07, E.f09); return `<div class="desk"></div>` + codePane(2, u * 1.6, 1010, 110, 860, 600, 'fusion_mcp_execute · script') + fusionWin('media/s2_extrude_iso.jpg', 70, 230, 900, 'your Fusion') + `<div class="arrow" style="left:960px;top:800px;opacity:${seg(t, S.f09, S.f09 + .4)}">← runs here</div>`; });
    scene(...span('f10', 'f10'), (t) => `<div class="desk"></div>` + chips(['read the design', 'screenshots', 'export STL'], seg(t, S.f10 - .45, S.f10 + .6)));
    scene(...span('f11', 'f11'), (t) => `<div class="desk"></div>` + chips(['① Fusion', '② MCP Server', '③ Connector'], seg(t, S.f11 - .45, S.f11 + .6)));
    scene(...span('f12', 'f12'), (t) => `<div class="desk"></div><div class="trial"><div class="tu">autodesk.com/products/fusion-360/free-trial</div><div class="tt">Autodesk Fusion</div><div class="tb">30-day free trial · Windows & Mac</div><div class="tbtn">Download free trial</div></div>`);
    scene(...span('f13', 'f13'), (t) => prefs(t, S.f13));
    scene(...span('f14', 'f14'), (t) => `<div class="desk"></div>` + claudeConnectors(seg(t, S.f14, E.f14 + .4)));
    scene(...span('f15', 'f15'), (t) => `<div class="desk"></div>` + img('media/cube_test.png', 160, 90, 1600, 900, 'border-radius:14px;box-shadow:0 30px 90px rgba(0,0,0,.6)') + `<div class="rchip" style="opacity:${seg(t, S.f15 + 1.2, S.f15 + 1.6)}">“Create a 10 mm cube” · 10.0 × 10.0 × 10.0 mm ✓</div>`);
    scene(...span('f16', 'f16'), (t) => `<div class="desk"></div>` + chat(seg(t, S.f16 - .2, E.f16 - .3)));
    scene(...span('f17', 'f17'), (t) => `<div class="desk"></div>` + `<div class="stl">${['side profile', 'extrude 70 mm', 'brace window', 'cable notch', 'fillets · export STL'].map((s, i) => `<div style="opacity:${seg(t, S.f17 + i * .3, S.f17 + i * .3 + .3)}"><b>${i + 1}</b>script <span>${s}</span></div>`).join('')}</div>`);
    // the real build, one stage per line
    const ST = [['f18', 1, 'media/s1_profile_front.jpg'], ['f19', 2, 'media/s2_extrude_iso.jpg'], ['f20', 3, 'media/s3_window_iso.jpg'], ['f21', 4, 'media/s4_notch_iso.jpg'], ['f22', 5, 'media/s5_fillet_iso.jpg']];
    for (const [id, n, src] of ST) scene(...span(id, id), (t) => `<div class="desk"></div>` + fusionWin(src, 50, 250, 960, `stage ${n} / 5 · real run`, lerp(1, 1.06, seg(t, S[id] - .45, lineEnd(id)))) + codePane(n, seg(t, S[id] - .3, S[id] + 1.6), 1040, 110, 840, 600, `stage ${n} / 5 · fusion_mcp_execute`));
    scene(...span('f23', 'f23'), (t) => `<div class="desk"></div>` + fusionWin('media/s5_fillet_iso.jpg', 260, 120, 1400, '') + fileCard(seg(t, S.f23 + .3, S.f23 + .7), 'owlstack_phone_stand.stl', 'exported · 74 KB · high mesh refinement'));
    // the result, up close
    scene(...span('f24', 'f24'), (t) => turntable(t, 5));
    scene(...span('f25', 'f25'), (t) => kenburns('media/s6_lime_front.jpg', 0, 1, 1) + dims(seg(t, S.f25, S.f25 + .5)));
    scene(...span('f26', 'f26'), (t) => kenburns('media/s6_lime_front.jpg', seg(t, S.f26, E.f26), 1.0, 1.5, .37, .78) + ring(470, 720, 330, 230, fadeIO(t, S.f26 + .5, lineEnd('f26')), '12 mm slot', false));
    scene(...span('f27', 'f27'), (t) => stlCheck(seg(t, S.f27, S.f27 + 2.2)));
    scene(...span('f28', 'f28'), (t) => { const sw = seg(t, S.f28 + 1.6, S.f28 + 2.1); return `<div class="kb"><img src="media/s6_lime_iso.jpg" style="opacity:${1 - sw}"></div><div class="kb"><img src="media/s7_width80_iso.jpg" style="opacity:${sw}"></div><div class="rchip">width = ${sw > .5 ? '80' : '70'} mm</div>`; });
    // good to know
    scene(...span('f29', 'f29'), (t) => turntable(t, 3) + `<div class="rchip warn" style="opacity:${seg(t, S.f29 + .3, S.f29 + .7)}">Not printed yet · a print-ready design</div>`);
    scene(...span('f30', 'f30'), (t) => kenburns('media/s6_lime_front.jpg', 0, 1, 1) + `<div class="rchip" style="opacity:${seg(t, S.f30 + .3, S.f30 + .7)}">print on its side · this face down · no supports</div>`);
    scene(...span('f31', 'f31'), (t) => `<div class="desk"></div><div class="quote"><div class="qs">Autodesk Fusion blog · Claude Desktop connector FAQ</div><div class="qt">“not yet reliable” for complex CAD models or full assemblies</div><div class="qn">validate before production use</div></div>`);
    scene(...span('f33', 'f33'), (t) => turntable(t, 6));
  } else {
    scene(...span('s02', 's02'), (t) => { const u = seg(t, S.s02, E.s02); return `<div class="desk"></div>` + codePane(2, u * 1.5, 1010, 110, 860, 600, 'fusion_mcp_execute · script') + fusionWin('media/s2_extrude_iso.jpg', 70, 230, 900, 'your Fusion'); });
    scene(...span('s03', 's03'), (t) => prefs(t, S.s03));
    scene(...span('s04', 's04'), (t) => `<div class="desk"></div>` + claudeConnectors(seg(t, S.s04, E.s04 + .3)));
    scene(...span('s05', 's05'), (t) => `<div class="desk"></div>` + chat(seg(t, S.s05 - .3, S.s05 + 1.8)));
    // montage: the five real stages
    scene(...span('s06', 's06'), (t) => { const u = seg(t, S.s06 - .45, lineEnd('s06')), L = ['s1_profile_front', 's2_extrude_iso', 's3_window_iso', 's4_notch_iso', 's5_fillet_iso'], k = Math.min(4, Math.floor(u * 5)); return `<div class="desk"></div>` + fusionWin(`media/${L[k]}.jpg`, 50, 250, 960, `stage ${k + 1} / 5 · real run`) + codePane(k + 1, 1, 1040, 110, 840, 600, `stage ${k + 1} / 5 · fusion_mcp_execute`); });
    scene(...span('s07', 's07'), (t) => kenburns('media/s6_lime_front.jpg', 0, 1, 1) + fileCard(seg(t, S.s07, S.s07 + .4), 'owlstack_phone_stand.stl', 'watertight · 1 body · print on its side'));
    scene(...span('s08', 's08'), (t) => { const sw = seg(t, S.s08 + 1.0, S.s08 + 1.5); return `<div class="kb"><img src="media/s6_lime_iso.jpg" style="opacity:${1 - sw}"></div><div class="kb"><img src="media/s7_width80_iso.jpg" style="opacity:${sw}"></div><div class="rchip">width = ${sw > .5 ? '80' : '70'} mm</div>`; });
  }
}
buildDefs();
function world(t) {
  let h = ''; for (const s of sc) if (t >= s.a - .4 && t < s.b + .4) { const o = Math.min(seg(t, s.a - .4, s.a), 1 - seg(t, s.b, s.b + .4)); if (o > 0) h += `<div class="scn" style="opacity:${o}">${s.fn(t)}</div>`; }
  return h;
}
