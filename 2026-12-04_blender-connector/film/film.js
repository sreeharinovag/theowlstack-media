import { clamp, lerp, seg, eio, eo, ei, back, hash } from '/core/lib.js';
// TheOwlStack · Claude Unlocked #3 · Blender connector · locked style v3 "Source file"
// ?fmt=short → 1080×1920 Short (59 s) · default → 1920×1080 full film (3:00). ?lang=en → English voice + captions (picture identical).
const Q = new URLSearchParams(location.search);
const SHORT = Q.get('fmt') === 'short';
const LANG = Q.get('lang') === 'en' ? 'en' : 'ml', EN = LANG === 'en';
const J = async (u, d) => { try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) {} return d; };
const W = document.getElementById('world'), HUD = document.getElementById('hud');
const SCRIPT = await J('script.json', {});
const LINES = SHORT ? SCRIPT.short : SCRIPT.full;            // [id, ml, en]
const ORDER = LINES.map(l => l[0]);
const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const TXT = Object.fromEntries(LINES.map(l => [l[0], { ml: strip(l[1]), en: strip(l[2]) }]));
// voice: the picture is always timed to the Malayalam take; the English take is placed on the same slots
const VDIR = SHORT ? 'voices_short' : 'voices_full';
const est = s => .35 + s.length / 15;
const DML = await J(`${VDIR}/ml/dur.json`, null) || Object.fromEntries(ORDER.map(k => [k, est(TXT[k].ml)]));
const DEN = await J(`${VDIR}/en/dur.json`, null) || Object.fromEntries(ORDER.map(k => [k, est(TXT[k].en)]));
const DURS = Object.fromEntries(ORDER.map(k => [k, Math.max(DML[k], DEN[k] || 0)]));   // slot = the longer of the two takes
const DUR = SHORT ? 59 : 180; window.DUR = DUR;
// gaps: chapter turns breathe longer; the rest is stretched so the last line ends where the outro needs it
const TURN = SHORT ? { s01: 1, s04: 1, s07: 1 } : { f03: 1, f06: 1, f10: 1, f15: 1, f17: .6, f18: .8, f19: .8, f20: .8, f21: .8, f22: .8, f23: .8, f24: 1, f28: 1, f32: 1, f33: .6 };
const LAST_END = SHORT ? 54.6 : 173.6, T0 = .15;
const speech = ORDER.reduce((a, k) => a + DURS[k], 0), base = ORDER.slice(0, -1).map(k => .35 + (TURN[k] || 0));
const extra = (LAST_END - T0 - speech - base.reduce((a, b) => a + b, 0)) / base.length;
const S = {}, E = {}; { let t = T0; ORDER.forEach((id, i) => { S[id] = t; E[id] = t + DURS[id]; t = E[id] + (i < base.length ? Math.max(.25, base[i] + extra) : 0); }); }
const at = (id, f) => S[id] + DURS[id] * f;
// ---------- captions: split at sentence ends, timed by text share of the take that is playing ----------
const CD = EN ? DEN : DML;
const SUBS = [];
for (const id of ORDER) {
  const txt = TXT[id][LANG], parts = txt.split(/(?<=[.?!:])\s+(?=\S)/).reduce((acc, p) => { if (acc.length && (acc[acc.length - 1].length < 14 || p.length < 10)) acc[acc.length - 1] += ' ' + p; else acc.push(p); return acc; }, []);
  const tot = parts.reduce((a, p) => a + p.length, 0), t0 = S[id], d = CD[id] - .08; let a = t0, acc = 0;
  const nx = S[ORDER[ORDER.indexOf(id) + 1]] || DUR;
  parts.forEach((p, i) => { acc += p.length; const b = i === parts.length - 1 ? t0 + d : t0 + d * acc / tot; SUBS.push({ t0: Math.max(0, a - .05), t1: i === parts.length - 1 ? Math.min(b + .3, nx - .06) : b, text: p }); a = b; });
}
window.SUBS = SUBS;
// ---------- events (voice + subtitles → mix.py / subs) ----------
window.EV = [];
for (const id of ORDER) window.EV.push({ t: S[id], type: 'vo', id });
for (const s of SUBS) window.EV.push({ t: s.t0, t1: s.t1, type: 'sub', text: s.text });
window.T = { S, E, DURS };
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
// ---------- render ----------
function render(t) {
  W.innerHTML = world(t);
  chrome(t);
  return Promise.all([...document.querySelectorAll('#world img, #sxscr img')].map(i => i.decode().catch(() => {})));
}
window.render = render;
window.TEXTS = t => [];
await document.fonts.load('600 38px Mal'); await document.fonts.load('16px Inter'); await document.fonts.load('24px Mono'); await document.fonts.load('800 40px Mont');
await render(+(Q.get('t') || 0));
window.READY = true;
