"""Split the six AI Studio takes into lines at their pauses, write 48 kHz mono line files + dur.json for the film.
Opening lines (f01, s01): anything before speech onset is muted (house rule since EP003: no breath/gasp before the first word)."""
import json, os, re, subprocess, sys
from align import dp_cut, words
from cut import silences
HERE = os.path.dirname(os.path.abspath(__file__))
FILM = os.path.join(HERE, '..', 'film')
S = json.load(open(os.path.join(HERE, '..', 'script', 'script.json')))
mlw = lambda s: len(re.sub(r'<[^>]+>|\s|[.,!?:]', '', s)) / 6 + 0.8
enw = lambda s: words(s) + 0.8
def plan():
    F = [x[0] for x in S['full']]; Sh = [x[0] for x in S['short']]
    ML = {x[0]: x[1] for x in S['full'] + S['short']}; EN = {x[0]: x[2] for x in S['full'] + S['short']}
    jobs = {'ml_full': [('ml_full_A.wav', F[:17]), ('ml_full_B.wav', F[17:])], 'ml_short': [('ml_short.wav', Sh)],
            'en_full': [('en_full_A.wav', F[:17]), ('en_full_B.wav', F[17:])], 'en_short': [('en_short.wav', Sh)]}
    out = {}
    for key, parts in jobs.items():
        txt = ML if key.startswith('ml') else EN; wf = mlw if key.startswith('ml') else enw
        C = {}
        for f, ids in parts:
            C.update(dp_cut(os.path.join(HERE, f), ids, [wf(txt[i]) for i in ids]))
        out[key] = C
        json.dump(C, open(os.path.join(HERE, f'cuts_{key}.json'), 'w'), indent=1)
    return out
def write(out):
    for key, C in out.items():
        lang, fmt = key.split('_'); d = os.path.join(FILM, f'voices_{fmt}', lang); os.makedirs(d, exist_ok=True)
        dur = {}
        for k, (f, a, b) in C.items():
            a = max(0, a - .04); b = b + .12
            o = os.path.join(d, f'{k}.wav')
            af = 'aresample=48000'
            if k in ('f01', 's01'):
                # mute everything before the first word: first sustained energy after a
                sil = silences(f, -32, 0.05); onset = a
                for s0, s1 in sil:
                    if s0 <= a + 0.02 and s1 > a: onset = s1
                if onset > a + .05: af = f"volume=enable='lt(t,{onset - a - .03:.3f})':volume=0,aresample=48000"
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', f, '-ac', '1', '-af', af, o], check=True)
            dur[k] = round(b - a, 3)
        json.dump(dict(sorted(dur.items())), open(os.path.join(d, 'dur.json'), 'w'), indent=1)
        print(key, len(dur), 'lines', round(sum(dur.values()), 1), 's')
if __name__ == '__main__':
    o = plan(); write(o)
    for key, C in o.items():
        print(key, ' '.join(f"{k}:{C[k][2]-C[k][1]:.1f}" for k in C))
