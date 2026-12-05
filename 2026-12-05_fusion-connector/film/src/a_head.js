import { clamp, lerp, seg, eio, eo, ei, back, hash } from '/core/lib.js';
// TheOwlStack · Claude Unlocked #4 · Autodesk Fusion connector · locked style v3 "Source file"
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
const DURS = Object.fromEntries(ORDER.map(k => [k, (EN ? DEN : DML)[k]]));   // EP004: each language is timed to its own take
const BLK = SHORT ? [] : ((await J('voices_full/blocks.json', {}))[LANG] || []);   // continuous stretches: no gap inside
const INB = new Set(BLK.flatMap(b => b.slice(0, -1)));
const DUR = SHORT ? 59 : 180; window.DUR = DUR;
// gaps: chapter turns breathe longer; the rest is stretched so the last line ends where the outro needs it
const TURN = SHORT ? { s01: 1, s04: 1, s07: 1 } : { f03: 1, f06: 1, f10: 1, f15: 1, f17: .6, f18: .8, f19: .8, f20: .8, f21: .8, f22: .8, f23: 1, f28: 1, f31: .6, f32: 1, f33: .6 };
const LAST_END = SHORT ? 54.6 : 173.6, T0 = .15;
const speech = ORDER.reduce((a, k) => a + DURS[k], 0), base = ORDER.slice(0, -1).map(k => INB.has(k) ? 0 : .35 + (TURN[k] || 0));
const extra = (LAST_END - T0 - speech - base.reduce((a, b) => a + b, 0)) / ORDER.slice(0, -1).filter(k => !INB.has(k)).length;
const S = {}, E = {}; { let t = T0; ORDER.forEach((id, i) => { S[id] = t; E[id] = t + DURS[id]; t = E[id] + (i < base.length ? (INB.has(id) ? 0 : Math.max(.25, base[i] + extra)) : 0); }); }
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
