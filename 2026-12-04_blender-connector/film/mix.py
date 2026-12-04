"""Voice + score + foley -> out/mix_<fmt>_<lang>.wav (48 kHz stereo). Driven by events_<fmt>_<lang>.json from film.js.
usage: LIB=... python mix.py <events.json> <voices_dir> <out.wav>"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ['LIB']; sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
from sfx import SR, t_, env_exp, lp, hp, noise, whoosh, pop, ding, add
from scipy.signal import resample_poly
EVF, VDIR, OUT = sys.argv[1:4]
D = json.load(open(EVF)); DUR, EV = D['dur'], D['ev']
N = int((DUR + .5) * SR); mus = np.zeros((N, 2)); fx = np.zeros((N, 2)); vo = np.zeros((N, 2))
ev = lambda ty: [e for e in EV if e['type'] == ty]
# ---- voice: each line at its slot (48 kHz mono files)
for e in ev('vo'):
    x, sr = sf.read(os.path.join(VDIR, e['id'] + '.wav'), dtype='float64')
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = resample_poly(x, SR, sr)
    add(vo, x * .95, e['t'], 1, 0)
# ---- score: 96 bpm, warm electric piano + upright bass + brushes (house style)
BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT
mf = lambda m: 440 * 2 ** ((m - 69) / 12)
def ep(f, d, v=1.):
    tt = t_(d); e = np.exp(-tt / .9) * (1 - np.exp(-tt / .004))
    x = np.sin(2 * np.pi * f * tt) + .35 * np.sin(4 * np.pi * f * tt) * np.exp(-tt / .25) + .12 * np.sin(6 * np.pi * f * tt) * np.exp(-tt / .12)
    return x * (1 + .08 * np.sin(2 * np.pi * 4.5 * tt)) * e * v
def bass(f, d=.7, v=1.):
    tt = t_(d); e = np.exp(-tt / .35) * (1 - np.exp(-tt / .006)); return (np.sin(2 * np.pi * f * tt) + .45 * np.sin(4 * np.pi * f * tt)) * e * v
def brush(v=1.): d = .22; return lp(hp(noise(d), 2500), 9000) * np.exp(-t_(d) / .06) * v
def kick(v=1.): d = .25; tt = t_(d); return np.sin(2 * np.pi * (52 + 60 * np.exp(-tt / .03)) * tt) * np.exp(-tt / .12) * v
def sq(f, d, v=1., duty=.25): tt = t_(d); x = np.where((tt * f) % 1 < duty, 1., -1.); return lp(x, 5000) * np.minimum(1, np.exp(-(tt - d * .6) / .05)) * v
CH = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65]]; ROOT = [41, 45, 38, 43]
OA = ev('outro')[0]['t'] if ev('outro') else DUR - 5
b = 0; t = .2
while t < OA:
    ci = b // 4 % 4; beat = b % 4
    if beat == 0:
        for m in CH[ci]: add(mus, ep(mf(m + 12), BAR * 1.05, .10), t, 1, (m % 5 - 2) * .15)
    if beat in (0, 2): add(mus, bass(mf(ROOT[ci] + (7 if beat == 2 else 0)), .8, .30), t, 1, 0)
    if t > 4.0:
        if beat in (1, 3): add(mus, brush(.10), t, 1, .25)
        add(mus, brush(.035), t + BEAT / 2, 1, -.25)
        if beat == 0: add(mus, kick(.28), t, 1, 0)
    b += 1; t = .2 + b * BEAT
# outro: Cmaj9 brand sting + chip motif + soft pad to the end
def pad(f, d, v=1.):
    tt = t_(d); x = sum(np.sin(2 * np.pi * f * k * tt + k) / k for k in (1, 2, 3)) * np.minimum(1, tt / .4) * np.minimum(1, (d - tt) / 1.2); return lp(x, 2500) * v
for m in [48, 55, 59, 62, 64]: add(mus, ep(mf(m + 12), 3.0, .14), OA, 1, (m - 56) * .03); add(mus, pad(mf(m), max(1.5, DUR - OA), .05), OA, 1, 0)
add(mus, bass(mf(36), 2.0, .4), OA, 1, 0); add(mus, kick(.5), OA, 1, 0)
add(mus, lp(hp(noise(2.0), 4000), 12000) * env_exp(2.0, .6) * .06, OA, 1, 0)
for i, m in enumerate([72, 76, 79, 84]): add(fx, sq(mf(m), .16, .05), OA + .6 + i * .12, 1, (i - 1.5) * .2)
# ---- foley
for e in ev('chapter'): add(fx, whoosh(.35, .16), e['t'] - .15, 1, 0)
for e in ev('swish'): add(fx, whoosh(.45, .2), e['t'] - .1, 1, 0)
for e in ev('btn'): add(fx, pop(.25), e['t'], 1, 0)
# ---- duck the music ~20 dB under the voice
env = np.abs(vo).max(1); k = int(.25 * SR); env = np.convolve(env, np.ones(k) / k, 'same'); env = np.clip(env / (env.max() + 1e-9) * 6, 0, 1)
g = 1 - .9 * env; g = np.convolve(g, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')
mix = vo + mus * g[:, None] * .9 + fx
mix = mix[:int(DUR * SR)]
sf.write(OUT, (mix / max(1, np.abs(mix).max() / .95)).astype('float32'), SR)
print('wrote', OUT, round(len(mix) / SR, 3), 's')
