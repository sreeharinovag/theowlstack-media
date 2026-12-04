// ---------- what the <Preview> shows: real render, real recording, real code; setup screens redrawn from the official tutorial ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// real code Claude sent through execute_blender_code (stage = one call), trimmed to the lines that matter on screen
const CODE = {
  1: ['# Stage 1: clear the default scene, lay calm backwater and the green bank', "for ob in list(SCN.collection.all_objects):", "    if ob.name.split('.')[0] in ('Cube', 'Light', 'Camera'):", '        bpy.data.objects.remove(ob, do_unlink=True)', "water = mat('Backwater', (0.01, 0.035, 0.03), rough=0.02)", 'bmesh.ops.create_grid(bm, x_segments=2, y_segments=2, size=120)', "obj_from_bm('Water', bm, C, water, smooth=False)", "grass = mat('BankGrass', (0.10, 0.17, 0.04), rough=1.0)", "obj_from_bm('Bank', bm, C, grass)"],
  2: ['# Stage 2: the kettuvallam hull, long and low with upswept bow and stern', "wood = mat('HullWood', (0.16, 0.08, 0.035), rough=0.55)", 'L, HW, RINGS, SEG = 7.2, 1.55, 48, 12', 'for i in range(RINGS + 1):', '    t = -1 + 2 * i / RINGS', '    hw = max(0.05, HW * max(0.0, 1 - abs(t) ** 3) ** 0.5)', '    sheer = 0.55 + 1.7 * abs(t) ** 6', '    keel = -0.45 * (1 - t ** 4) + 0.9 * abs(t) ** 8', "hull = obj_from_bm('Hull', bm, C, wood)", "hull.modifiers.new('Thickness', 'SOLIDIFY')"],
  3: ['# Stage 3: curved thatched roof with bamboo ribs, cabin walls and glowing windows', "thatch = mat('Thatch', (0.50, 0.33, 0.14), rough=0.95)", 'X0, X1, R, BASE, H = -4.6, 4.6, 1.85, 1.75, 1.35', 'for k in range(10):', "    cu = bpy.data.curves.new(f'Rib{k}', 'CURVE')", '    cu.bevel_depth = 0.035', "glow = mat('WindowGlow', (1.0, 0.55, 0.2), emit=(1.0, 0.55, 0.22),", '           strength=6.0)', "obj_from_bm(f'Window{side}_{k}', bm, C, glow, smooth=False)"],
  4: ['# Stage 4: warm lights inside the cabin, lanterns, and coconut palms', "ld = bpy.data.lights.new(f'CabinLight{k}', 'POINT'); ld.energy = 120", "lamp = mat('Lantern', (1.0, 0.6, 0.25), emit=(1.0, 0.6, 0.25), strength=25.0)", 'def palm(name, base, height, lean, yaw, seed):', "    cu = bpy.data.curves.new(name + 'Trunk', 'CURVE')", '    for k in range(11):   # fronds', '        ln = rnd.uniform(2.6, 3.6); droop = rnd.uniform(0.8, 1.5)', 'for i, (x, y) in enumerate(spots):   # 10 palms', "    palm(f'Palm{i:02d}', (x, y, 0.6), r.uniform(7.5, 11.5), ...)"],
  5: ['# Stage 5: golden-hour sun and sky, soft mist on the water, wide camera', "sd = bpy.data.lights.new('GoldenSun', 'SUN'); sd.energy = 5.5", 'sun.rotation_euler = (math.radians(80), 0, math.radians(215))', "ramp.color_ramp.elements[0].color = (1.0, 0.42, 0.12, 1)", "mv = mn.nodes.new('ShaderNodeVolumePrincipled')", "mv.inputs['Density'].default_value = 0.02", "cd = bpy.data.cameras.new('CinemaCam'); cd.lens = 24", "r.engine = 'BLENDER_EEVEE'; r.resolution_x = 1920; r.resolution_y = 1080", 'SCN.eevee.use_raytracing = True'],
  6: ['# Stage 6: look through the camera, render the preview image, save the scene', "sp.shading.type = 'RENDERED'", "sp.region_3d.view_perspective = 'CAMERA'", 'scn.eevee.taa_render_samples = 48', "scn.render.filepath = r'D:\\TheOwlStack\\blender-connector\\houseboat_render.png'", 'bpy.ops.render.render(write_still=True)', "bpy.ops.wm.save_as_mainfile(filepath=r'...\\houseboat.blend')"],
};
const pyHL = l => {
  if (/^\s*#/.test(l)) return `<span class="pc">${esc(l)}</span>`;
  return esc(l).replace(/('[^']*'|r'[^']*')/g, '<span class="ps">$1</span>').replace(/\b(for|in|if|def|import|from|return|max|abs|range|enumerate)\b/g, '<span class="pk">$1</span>').replace(/\b(\d+\.?\d*)\b/g, '<span class="pn">$1</span>');
};
function codePane(n, u, x, y, w, h, title) {   // u: 0→1 typing progress
  const L = CODE[n], shown = Math.floor(L.length * clamp(u, 0, 1) + .999);
  return `<div class="code" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="ch"><i></i><i></i><i></i><span>${title}</span></div><div class="cb">${L.slice(0, shown).map((l, i) => `<div><b>${i + 1}</b>${pyHL(l)}</div>`).join('')}${shown < L.length ? '<div><b></b><span class="car"></span></div>' : ''}</div></div>`;
}
// recording: rec/a_NNNN = recording 8.0 s + N/30 ; rec/b_NNNN = recording 104.0 s + N/30
const recImg = r => r < 70 ? `rec/a_${String(clamp(Math.round((r - 8) * 30), 0, 1859)).padStart(4, '0')}.jpg` : `rec/b_${String(clamp(Math.round((r - 104) * 30), 0, 629)).padStart(4, '0')}.jpg`;
function blenderWin(r, x, y, h, label) {
  const w = h * 900 / 980;
  return `<div class="bwin" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><img src="${recImg(r)}">${label ? `<div class="live"><i></i>${label}</div>` : ''}</div>`;
}
const img = (src, x, y, w, h, extra = '') => `<img class="pic" src="${src}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">`;
function kenburns(src, u, z0, z1, fx = .5, fy = .5) {
  const z = lerp(z0, z1, eio(clamp(u, 0, 1)));
  return `<div class="kb"><img src="${src}" style="transform-origin:${fx * 100}% ${fy * 100}%;transform:scale(${z})"></div>`;
}
const ring = (x, y, w, h, o, lab) => `<div class="ring2" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${o}"></div>${lab ? `<div class="rlab" style="left:${x}px;top:${y + h + 18}px;opacity:${o}">${lab}</div>` : ''}`;
const fadeIO = (t, a, b, f = .35) => Math.min(seg(t, a, a + f), 1 - seg(t, b - f, b));
// scenes: [from, to, draw(t, u)] — times come from the voice slots
const sc = [];
const scene = (a, b, fn) => sc.push({ a, b, fn });
const lineEnd = id => { const i = ORDER.indexOf(id); return i < ORDER.length - 1 ? S[ORDER[i + 1]] - .15 : DUR; };
const span = (a, b) => [S[a] - .45, lineEnd(b)];
// --- shared screens ---
const PROMPT_TXT = 'Build a Kerala houseboat (kettuvallam) floating on calm backwaters at golden hour, with a curved thatched bamboo roof, warm lights glowing inside, coconut palms leaning over the bank, soft mist on the water, and a wide cinematic camera, then render a preview image.';
const chat = (u) => { const n = Math.floor(PROMPT_TXT.length * clamp(u, 0, 1)); return `<div class="chat"><div class="cht">Claude · Blender connector on</div><div class="bub">${esc(PROMPT_TXT.slice(0, n))}${n < PROMPT_TXT.length ? '<span class="car w"></span>' : ''}</div><div class="tool2" style="opacity:${seg(u, 1, 1.15)}"><img class="bl" src="brand/official/blender-logo.png">Using Blender: <b>Execute blender code</b></div></div>`; };
const connCard = (o) => `<div class="cdir" style="opacity:${o}"><div class="cdh"><div class="cdi"><img class="blogo" src="brand/official/blender-logo.png"></div><div><div class="cdn">Blender</div><div class="cdb">Blender Lab</div></div><div class="cdv">✓ Anthropic verified</div></div><div class="cdd">Natural language interface with the Python API and documentation</div><div class="cdrow"><span class="cdbtn">Add to Claude</span><span class="cdm">Works with Claude Desktop · any plan, including Free</span></div></div>`;
const claudeConnectors = (u) => `<div class="cdesk"><div class="cside"><div class="cl">Customize</div><div class="ci on">Connectors</div><div class="ci">Skills</div></div><div class="cmain"><div class="cmh">Connectors</div><div class="csearch">⌕ ${'Blender'.slice(0, Math.ceil(7 * clamp(u * 2, 0, 1)))}<span class="car"></span></div><div class="crow" style="opacity:${seg(u, .45, .6)}"><div class="cdi sm"><img class="blogo" src="brand/official/blender-logo.png"></div><div><b>Blender</b><span>Blender Lab</span></div><span class="cadd${u > .78 ? ' on' : ''}">${u > .86 ? 'Added' : 'Add'}</span></div></div></div>`;
const blPrefs = (u) => `<div class="bprefs"><div class="bph">Blender Preferences</div><div class="bpb"><div class="bpside"><div>Interface</div><div>Viewport</div><div class="on">Add-ons</div><div>Get Extensions</div><div>System</div></div><div class="bpmain"><div class="bprow"><span class="cb2 ${u > .2 ? 'on' : ''}">${u > .2 ? '✓' : ''}</span><b>BlenderMCP</b><span class="bpsrc">lab extension</span></div><div class="bpbtn${u > .62 ? ' on' : ''}">${u > .7 ? 'MCP server running' : 'Start MCP server'}</div></div></div></div>`;
const labPage = (u) => { const d = eio(seg(u, .25, .75)); return `<div class="lab"><div class="lbar">blender.org/lab/mcp-server</div><div class="lbody"><div class="lt">Blender MCP Server</div><div class="lpill" style="transform:translate(${d * 760}px,${d * 70}px) rotate(${d * 4}deg);opacity:${1 - seg(u, .8, .9)}">⤓ install link</div></div></div><div class="bdrop" style="box-shadow:0 0 0 ${6 * seg(u, .6, .8)}px #9BF53B"><div class="bdl">Blender 5.3</div><div class="bdt">drag here — twice:<br>1 · allow the “lab” repository<br>2 · install the add-on</div></div>`; };
const chips = (arr, o) => `<div class="chips" style="opacity:${o}">${arr.map((c, i) => `<div class="chip" style="transform:translateY(${(1 - eo(clamp(o * 3 - i * .6, 0, 1))) * 30}px)">${c}</div>`).join('')}</div>`;
function buildDefs() {
  const H = SHORT;
  // hook: the finished render
  scene(-1, S[ORDER[1]] ? (H ? S.s02 - .3 : S.f04 - .45) : 5, (t) => kenburns('media/houseboat_render.png', t / 9, 1.18, 1.0, .45, .55) + `<div class="tagr">Blender 5.3 · EEVEE · rendered by Claude</div>`);
  if (!H) {
    scene(...span('f04', 'f06'), (t) => `<div class="desk"></div>` + connCard(1));
    scene(...span('f07', 'f10'), (t) => { const u = seg(t, S.f07, E.f10); return `<div class="desk"></div>` + codePane(2, u * 1.6, 1010, 110, 860, 640, 'execute_blender_code') + blenderWin(clamp(lerp(19, 26, seg(t, S.f08, E.f10)), 19, 26), 70, 60, 960, 'your Blender') + `<div class="arrow" style="left:960px;top:400px;opacity:${seg(t, S.f09, S.f09 + .4)}">→ runs here</div>`; });
    scene(...span('f11', 'f11'), (t) => `<div class="desk"></div>` + chips(['① Connector', '② Add-on', '③ Start server'], seg(t, S.f11 - .45, S.f11 + .6)));
    scene(...span('f12', 'f12'), (t) => `<div class="desk"></div>` + claudeConnectors(seg(t, S.f12, E.f12)));
    scene(...span('f13', 'f13'), (t) => `<div class="desk"></div>` + labPage(seg(t, S.f13, E.f13)));
    scene(...span('f14', 'f14'), (t) => `<div class="desk"></div>` + blPrefs(seg(t, S.f14, E.f14)));
    scene(...span('f15', 'f15'), (t) => `<div class="desk"></div>` + chips(['Blender 4.2+', 'Claude Desktop', 'Any plan · incl. Free'], seg(t, S.f15 - .45, S.f15 + .6)));
    scene(...span('f16', 'f16'), (t) => `<div class="desk"></div>` + chat(seg(t, S.f16 - .2, E.f16 - .6)));
    scene(...span('f17', 'f17'), (t) => `<div class="desk"></div>` + `<div class="stl">${['water &amp; bank', 'hull', 'roof · walls · windows', 'lights · palms', 'sun · sky · mist · camera', 'render · save'].map((s, i) => `<div style="opacity:${seg(t, S.f17 + i * .3, S.f17 + i * .3 + .3)}"><b>${i + 1}</b>execute_blender_code <span>${s}</span></div>`).join('')}</div>`);
    // the real build, one stage per line: recording time follows the film at real speed
    const ST = [['f18', 1, 11.5], ['f19', 2, 21.0], ['f20', 3, 35.6], ['f21', 3, 41.5], ['f22', 4, 53.6], ['f23', 5, 106.0]];
    for (const [id, n, r0] of ST) scene(...span(id, id), (t) => { const r = r0 + Math.max(0, t - (S[id] - .45)); return `<div class="desk"></div>` + blenderWin(Math.min(r, r0 < 70 ? 69.9 : 124.9), 70, 50, 980, `stage ${n} / 6 · live`) + codePane(n, seg(t, S[id] - .3, S[id] + 1.6), 1010, 110, 860, 560, `stage ${n} / 6 · execute_blender_code`); });
    scene(...span('f24', 'f24'), (t) => { const u = seg(t, S.f24 - .3, E.f24); return kenburns('media/houseboat_render.png', u, 1.0, 1.04) + `<div class="rchip" style="opacity:${seg(u, .25, .45)}">● Render done · ${(31.1 * clamp(seg(u, .2, .7), 0, 1)).toFixed(1)} s · 1920×1080</div>`; });
    // the result, up close
    scene(...span('f25', 'f25'), (t) => kenburns('media/houseboat_render.png', 0, 1, 1));
    scene(...span('f26', 'f26'), (t) => kenburns('media/houseboat_render.png', seg(t, S.f26, E.f26), 1.0, 1.35, .5, .9) + ring(560, 700, 900, 300, fadeIO(t, S.f26 + .3, lineEnd('f26')), 'ray-traced reflections'));
    scene(...span('f27', 'f27'), (t) => kenburns('media/houseboat_render.png', seg(t, S.f27, E.f27), 1.0, 1.25, .5, .55) + ring(300, 380, 1200, 400, fadeIO(t, S.f27 + .3, lineEnd('f27')), 'hull + roof: built from code'));
    scene(...span('f28', 'f28'), (t) => kenburns('media/houseboat_render.png', 1, 1.0, 1.0) + `<div class="file2" style="opacity:${seg(t, S.f28, S.f28 + .4)}"><b>houseboat.blend</b><span>saved · open it in Blender, change anything</span></div>`);
    // good to know
    scene(...span('f29', 'f29'), (t) => img('media/cold_run.jpg', 0, 0, 1920, 1080, 'object-fit:cover') + `<div class="rchip warn" style="opacity:${seg(t, S.f29 + .3, S.f29 + .7)}">One big prompt: 4 m 35 s of planning, no scene yet</div>`);
    scene(...span('f30', 'f30'), (t) => { const L = ['media/test_render.png', 'media/test_render2.png', 'media/test_render3.png', 'media/houseboat_render.png'], lab = ['test 1 · mist too thick', 'test 2 · mist off', 'test 3 · tuned', 'final']; return `<div class="desk"></div><div class="tests">${L.map((s, i) => `<div style="opacity:${seg(t, S.f30 + i * .5, S.f30 + i * .5 + .35)}"><img src="${s}"><span>${lab[i]}</span></div>`).join('')}</div>`; });
    scene(...span('f32', 'f32'), (t) => `<div class="desk"></div><div class="chat"><div class="cht">Claude · Blender connector on</div><div class="bub">Show me the code before you run it.</div></div>`);
    scene(...span('f33', 'f33'), (t) => kenburns('media/houseboat_render.png', seg(t, S.f33, DUR), 1.0, 1.08));
  } else {
    scene(...span('s02', 's02'), (t) => { const u = seg(t, S.s02, E.s02); return `<div class="desk"></div>` + codePane(2, u * 1.5, 1010, 110, 860, 640, 'execute_blender_code') + blenderWin(lerp(20, 26, u), 70, 60, 960, 'your Blender'); });
    scene(...span('s03', 's03'), (t) => `<div class="desk"></div>` + claudeConnectors(seg(t, S.s03, E.s03)));
    scene(...span('s04', 's04'), (t) => `<div class="desk"></div>` + blPrefs(seg(t, S.s04, E.s04)));
    scene(...span('s05', 's05'), (t) => `<div class="desk"></div>` + chat(seg(t, S.s05 - .3, S.s05 + 1.6)));
    // montage: water → hull → roof → palms, real recording, a little faster than real time
    scene(...span('s06', 's06'), (t) => { const u = seg(t, S.s06 - .45, lineEnd('s06')), seq = [[11.5, 16], [21, 25], [36, 41], [54, 59]], k = Math.min(3, Math.floor(u * 4)), v = u * 4 - k; return `<div class="desk"></div>` + blenderWin(lerp(seq[k][0], seq[k][1], v), 70, 50, 980, `stage ${[1, 2, 3, 4][k]} / 6 · live`) + codePane([1, 2, 3, 4][k], 1, 1010, 110, 860, 560, `stage ${[1, 2, 3, 4][k]} / 6 · execute_blender_code`); });
    scene(...span('s07', 's07'), (t) => { const u = seg(t, S.s07 - .3, E.s07); return u < .35 ? `<div class="desk"></div>` + blenderWin(lerp(106, 112, u / .35), 70, 50, 980, 'stage 5 / 6 · live') + codePane(5, 1, 1010, 110, 860, 560, 'stage 5 / 6 · execute_blender_code') : kenburns('media/houseboat_render.png', u, 1.0, 1.05) + `<div class="rchip" style="opacity:${seg(u, .45, .6)}">● Render done · 31.1 s · 1920×1080</div>`; });
    scene(...span('s08', 's08'), (t) => kenburns('media/houseboat_render.png', seg(t, S.s08, E.s08), 1.0, 1.3, .5, .6) + ring(300, 380, 1200, 400, fadeIO(t, S.s08 + .3, lineEnd('s08')), 'built from code'));
  }
}
buildDefs();
function world(t) {
  let h = ''; for (const s of sc) if (t >= s.a - .4 && t < s.b + .4) { const o = Math.min(seg(t, s.a - .4, s.a), 1 - seg(t, s.b, s.b + .4)); if (o > 0) h += `<div class="scn" style="opacity:${o}">${s.fn(t)}</div>`; }
  return h;
}
