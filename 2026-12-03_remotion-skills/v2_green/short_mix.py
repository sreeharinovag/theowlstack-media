"""Score + foley + voice → out/mix.wav (48 kHz stereo). Everything is driven by events.json (exported from film.js)."""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ['LIB']; sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, whoosh, pop, ding, compress, limit, add

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, os.environ.get('EVENTS', 'events.json')))); DUR, EV = D['dur'], D['ev']
N = int((DUR + .5) * SR); mus = np.zeros((N, 2)); fx = np.zeros((N, 2)); vo = np.zeros((N, 2))
rng = np.random.default_rng(3)
ev = lambda ty: [e for e in EV if e['type'] == ty]
first = lambda ty: ev(ty)[0]['t']

# ---------------- score: 96 bpm, warm EP + upright bass + brushes; chip voice = the mascot ----------------
BPM = 100; BEAT = 60 / BPM; BAR = 4 * BEAT
mf = lambda m: 440 * 2 ** ((m - 69) / 12)
def ep(f, d, v=1.):
    tt = t_(d); e = np.exp(-tt / .9) * (1 - np.exp(-tt / .004))
    x = np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .25) + .12 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt / .12)
    x *= 1 + .08 * np.sin(2 * np.pi * 4.5 * tt)  # tremolo
    return x * e * v
def bass(f, d=.7, v=1.):
    tt = t_(d); e = np.exp(-tt / .35) * (1 - np.exp(-tt / .006))
    return (np.sin(2 * np.pi * f * tt) + .45 * np.sin(4 * np.pi * f * tt) + .2 * np.sin(6 * np.pi * f * tt)) * e * v
def brush(v=1.):
    d = .22; return lp(hp(noise(d), 2500), 9000) * np.exp(-t_(d) / .06) * v
def kick(v=1.):
    d = .25; tt = t_(d); return np.sin(2 * np.pi * (52 + 60 * np.exp(-tt / .03)) * tt) * np.exp(-tt / .12) * v
def sq(f, d, v=1., duty=.5):
    tt = t_(d); x = np.where((tt * f) % 1 < duty, 1., -1.); return lp(x, 5000) * np.minimum(1, np.exp(-(tt - d * .6) / .05)) * v

CH = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65]]   # Fmaj7 Am7 Dm7 G7
ROOT = [41, 45, 38, 43]
t0 = .25
drop_a, drop_b = (first('uac') - .3, first('gateok')) if ev('uac') else (-1, -1)           # drums out during the permission prompt, back on "Yes"
O0 = (first('outro') if ev('outro') else first('leap')) - .25   # locked style v2: the new outro opens at 'outro'
end_t = O0 + 1.0                                                  # brand sting lands when the pixels resolve into the logo
b = 0; t = t0
while t < end_t:
    ci = b // 4 % 4; beat = b % 4
    if beat == 0:
        for m in CH[ci]: add(mus, ep(mf(m + 12), BAR * 1.05, .10), t, 1, (m % 5 - 2) * .15)
    if beat in (0, 2): add(mus, bass(mf(ROOT[ci] + (7 if beat == 2 else 0)), .8, .30), t, 1, 0)
    if t > first('drums') and not (drop_a < t < drop_b):
        if beat in (1, 3): add(mus, brush(.10), t, 1, .25)
        add(mus, brush(.035), t + BEAT / 2, 1, -.25)
        if beat == 0: add(mus, kick(.30), t, 1, 0)
    b += 1; t = t0 + b * BEAT
# outro: riser under the leap → brand sting (Cmaj9) → chip motif under the name → soft pulse under the CTA
rd = end_t - (O0 + .2); rr = t_(rd); riser = hp(noise(rd), 3000) * (rr / rd) ** 2.5 * .12
add(mus, riser, O0 + .2, 1, 0)
def pad(f, d, v=1.):
    tt = t_(d); x = sum(np.sin(2 * np.pi * f * k * tt + k) / k for k in (1, 2, 3)) * np.minimum(1, tt / .4) * np.minimum(1, (d - tt) / 1.2)
    return lp(x, 2500) * v
for m in [48, 55, 59, 62, 64]: add(mus, ep(mf(m + 12), 3.0, .14), end_t, 1, (m - 56) * .03); add(mus, pad(mf(m), DUR - end_t, .05), end_t, 1, 0)
add(mus, bass(mf(36), 2.0, .4), end_t, 1, 0); add(mus, kick(.5), end_t, 1, 0)
add(mus, lp(hp(noise(2.0), 4000), 12000) * env_exp(2.0, .6) * .06, end_t, 1, 0)      # crash
for i, m in enumerate([72, 76, 79, 84]): add(fx, sq(mf(m), .16, .05, .25), (first('logo') if ev('logo') else first('outro') + 1.6) + i * .12, 1, (i - 1.5) * .2)
for b in range(int((DUR - end_t - .8) / BEAT)):
    tb = end_t + 1.25 + b * BEAT
    if tb > DUR - .6: break
    add(mus, kick(.18), tb, 1, 0); add(mus, brush(.05), tb + BEAT / 2, 1, .2)
    if b % 2 == 0: add(mus, bass(mf(36 if b % 4 == 0 else 43), .6, .22), tb, 1, 0)
# chip voice: rising hop, landing note (pentatonic, climbing over the film)
PENTA = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93]
for i, e in enumerate(ev('hop')):
    tt = t_(.12); f = mf(PENTA[min(i, 9)] - 12) * (1 + 1.2 * tt / .12); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt / .08)
    add(fx, lp(x, 4000) * .05, e['t'], 1, 0)
for i, e in enumerate(ev('land')):
    add(fx, sq(mf(PENTA[min(i, 9)]), .14, .045, .25), e['t'], 1, 0)
    add(fx, lp(noise(.07), 900) * env_exp(.07, .015) * .05, e['t'], 1, 0)

# ---------------- foley ----------------
def tick(v=1.):   # trackpad click
    d = .03; return (hp(noise(d), 3000) * env_exp(d, .002) + np.sin(2 * np.pi * 1800 * t_(d)) * env_exp(d, .004) * .6) * v
def key(v=1., big=False):   # thock + click
    d = .08; tt = t_(d)
    th = np.sin(2 * np.pi * (180 if big else 240) * tt) * env_exp(d, .012) + bp(noise(d), 300, 1400) * env_exp(d, .01) * .7
    return norm(th + hp(noise(d), 4000) * env_exp(d, .002) * .6) * v
def chime(notes, v=1.):
    out = np.zeros(int(1.2 * SR))
    for i, m in enumerate(notes):
        tt = t_(.9); x = (np.sin(2 * np.pi * mf(m) * tt) + .3 * np.sin(4 * np.pi * mf(m) * tt)) * env_exp(.9, .25); s = int(i * .11 * SR); out[s:s + len(x)] += x
    return out * v
for e in EV:
    ty, t = e['type'], e['t']
    if ty == 'click': add(fx, tick(.32), t, 1, .1)
    elif ty == 'key': add(fx, key(.16 + .05 * rng.random()), t, 1, rng.uniform(-.2, .2))
    elif ty == 'enter': add(fx, key(.28, True), t, 1, .1)
    elif ty == 'scroll':
        for k in range(8): add(fx, tick(.07), t + k * e['d'] / 8, 1, .2)
    elif ty == 'pop': add(fx, pop(.18), t, 1, .2)
    elif ty == 'chime': add(fx, chime([79, 84], .07), t, 1, .3)
    elif ty == 'uac': add(fx, chime([76, 72], .09), t, 1, 0)
    elif ty == 'done': add(fx, chime([72, 76, 79], .08), t, 1, 0)
    elif ty == 'swish': add(fx, whoosh(.3, .07), t, 1, 0)
    elif ty == 'window': add(fx, whoosh(.25, .06), t - .05, 1, 0); add(fx, pop(.12), t + .15, 1, 0)
    elif ty == 'ding': add(fx, ding(.10), t, 1, 0)
    elif ty == 'leap':
        tt = t_(.35); f = 300 * (1 + 3 * tt / .35); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt / .25); add(fx, lp(x, 4000) * .06, t, 1, 0); add(fx, whoosh(.5, .08), t, 1, 0)
    elif ty == 'thud': add(fx, lp(noise(.12), 700) * env_exp(.12, .03) * .25, t, 1, 0)
    elif ty == 'resolve':
        for i in range(6): add(fx, chime([91 + i % 3 * 2], .025), t + i * .1, 1, (i - 2.5) * .25)
    elif ty == 'btn': add(fx, pop(.10), t, 1, .1)
    elif ty == 'like': add(fx, pop(.16), t, 1, -.3); add(fx, sq(mf(84), .1, .04, .25), t + .05, 1, -.3)
    elif ty == 'subscribe': add(fx, ding(.12), t, 1, .3); add(fx, chime([84, 88], .06), t + .05, 1, .3)
    elif ty == 'impact':
        d = 1.6; tt = t_(d); add(fx, (np.sin(2 * np.pi * (38 + 70 * np.exp(-tt / .05)) * tt) * np.exp(-tt / .45) * .55 + lp(noise(d), 1800) * env_exp(d, .25) * .18), t, 1, 0)
    elif ty == 'slam': add(fx, whoosh(.22, .09), t - .12, 1, 0); add(fx, lp(noise(.1), 1200) * env_exp(.1, .02) * .22, t + .08, 1, 0)
    elif ty == 'hit':
        d = .35; tt = t_(d); add(fx, np.sin(2 * np.pi * (90 + 120 * np.exp(-tt / .02)) * tt) * np.exp(-tt / .12) * .32 + hp(noise(d), 5000) * env_exp(d, .015) * .12, t, 1, 0)
    elif ty == 'glitch':
        d = .3; x = noise(d); x = np.round(x * 4) / 4; x *= (np.floor(t_(d) * 40) % 2); add(fx, bp(x, 800, 5000) * .1, t, 1, 0)
    elif ty == 'tick':
        d = .08; add(fx, (np.sin(2 * np.pi * 2400 * t_(d)) * env_exp(d, .01) + hp(noise(d), 6000) * env_exp(d, .004)) * .16, t, 1, 0)
    elif ty == 'stamp':
        d = .4; tt = t_(d); add(fx, np.sin(2 * np.pi * (60 + 90 * np.exp(-tt / .03)) * tt) * np.exp(-tt / .15) * .5 + bp(noise(d), 200, 2500) * env_exp(d, .05) * .3, t, 1, 0)
    elif ty == 'plus': add(fx, chime([84, 88, 91], .07), t, 1, .2); add(fx, whoosh(.3, .05), t - .2, 1, 0)
    elif ty == 'pour':
        d = 2.6; tt = t_(d); x = bp(noise(d), 600, 3200) * (.6 + .4 * np.sin(2 * np.pi * 7 * tt + 3 * np.sin(2 * np.pi * 1.3 * tt))) * np.minimum(1, tt / .2) * np.minimum(1, (d - tt) / .6)
        add(fx, x * .09, t, 1, .25)
    elif ty == 'rewind':
        d = .35; tt = t_(d); f = 1400 * np.exp(-tt / .12) + 200; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .2) * .12; add(fx, x + whoosh(.35, .06)[:len(x)], t - .1, 1, 0)
    elif ty == 'drag': add(fx, tick(.3), t, 1, 0)
    elif ty == 'rev':   # electric drive whine rising with the throttle
        d = e['d'] + .6; tt = t_(d); k = np.clip(tt / e['d'], 0, 1); k = k * k * (3 - 2 * k)
        f = 180 + 1500 * k; ph = 2 * np.pi * np.cumsum(f) / SR
        x = (np.sin(ph) + .35 * np.sin(2 * ph) + .15 * np.sin(3.01 * ph)) * (.25 + .75 * k) * np.minimum(1, (d - tt) / .5)
        add(fx, lp(x, 6000) * .07 + bp(noise(d), 300, 3000) * k * np.minimum(1, (d - tt) / .5) * .05, t, 1, 0)
    elif ty == 'wipe': add(fx, whoosh(max(.3, e['d']), .08), t, 1, 0)
    elif ty == 'chapter': add(fx, lp(hp(noise(.8), 5000), 11000) * env_exp(.8, .25) * .035, t, 1, .3)
md = [e for e in EV if e['type'] == 'mdrop']
for e in md:
    a, b = e['t'], e['t'] + e['d']; tt = np.arange(N) / SR
    g2 = 1 - .85 * np.clip(np.minimum((tt - a) / .08, (b - tt) / .04), 0, 1)
    mus *= g2[:, None]
    rd = b - a; rr = t_(rd); add(mus, hp(noise(rd), 2500) * (rr / rd) ** 2 * .1, a, 1, 0)
    add(mus, kick(.5), b, 1, 0); add(mus, lp(hp(noise(1.2), 4000), 12000) * env_exp(1.2, .4) * .05, b, 1, 0)
# room tone
mus += np.stack([lp(noise(N / SR), 300)[:N], lp(noise(N / SR), 300)[:N]], 1) * .004

# ---------------- voice ----------------
for e in ev('vo'):
    f = os.path.join(HERE, os.environ.get('VOICE_DIR', 'voices'), e['id'] + '.wav')
    if not os.path.exists(f): continue   # draft without voice
    w, sr = sf.read(f, dtype='float32')
    if w.ndim > 1: w = w.mean(1)
    assert sr == SR, sr
    add(vo, compress(w * .9, thr=.2, ratio=3), e['t'], 1, 0)

# ---------------- duck music under voice, balance, sum ----------------
envv = np.abs(vo[:, 0]); k = int(.02 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = np.where(envv > .01, 1., 0.); k = int(.25 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
g = 1 - .55 * duck
rms = lambda x: np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= ((rms(vo) if np.abs(vo).max() > 0 else .08) / rms(mus)) * 10 ** (-13 / 20)   # music ~13 dB under voice before ducking
out = vo + mus * g[:, None] + fx * .9
out = out / max(1e-6, np.abs(out).max()) * .9
out = np.stack([limit(out[:, 0], .95), limit(out[:, 1], .95)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', os.environ.get('MIX_OUT', 'mix.wav')), out[:int(DUR * SR)].astype('float32'), SR)
print('mix ok', round(DUR, 2), 's')
