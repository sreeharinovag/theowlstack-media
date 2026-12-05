"""Cut each take at real pauses, guided by Gemini's line timings (qc_*_gemini.json).
Gemini's clock can drift, so its timeline is scaled linearly onto the take (lead silence -> tail silence),
then every boundary snaps to the silence gap nearest its predicted midpoint.
Fix clips (FIX) replace failed lines. Writes film/voices_<fmt>/<lang>/<id>.wav (48 kHz mono) + dur.json."""
import json, os, subprocess, sys
from cut import silences, dur
H = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.join(H, '..', 'film')
TAKES = {  # take file, ids, gemini json
    'ml': [('ml_full_A.wav', [f'f{i:02d}' for i in range(1, 18)]), ('ml_full_B.wav', [f'f{i:02d}' for i in range(18, 35)]), ('ml_short.wav', [f's{i:02d}' for i in range(1, 10)])],
    'en': [('en_full_A.wav', [f'f{i:02d}' for i in range(1, 18)]), ('en_full_B.wav', [f'f{i:02d}' for i in range(18, 35)]), ('en_short.wav', [f's{i:02d}' for i in range(1, 10)])],
}
FIX = json.load(open(os.path.join(H, 'fix_map.json'))) if os.path.exists(os.path.join(H, 'fix_map.json')) else {}
def cut_take(f, ids, G):
    F = os.path.join(H, f); S = silences(F, -38, 0.12); D = dur(F)
    lead = S[0][1] if S and S[0][0] < 0.05 else 0.0
    tail = S[-1][0] if S and S[-1][1] > D - 0.05 else D
    g0, g1 = G[ids[0]][0], G[ids[-1]][1]
    sc = lambda x: lead + (x - g0) * (tail - lead) / (g1 - g0)
    inner = [s for s in S if s[0] > lead + .1 and s[1] < tail - .1]
    out = {}; a = lead; used = set()
    for j, k in enumerate(ids):
        if j == len(ids) - 1: out[k] = (F, a, tail); break
        m = sc((G[k][1] + G[ids[j + 1]][0]) / 2)
        cand = [(abs((s + e) / 2 - m) - .4 * min(e - s, 1), s, e) for s, e in inner if s > a + .5 and (s, e) not in used]
        _, s, e = min(cand); used.add((s, e)); out[k] = (F, a, s); a = e
    return out
def write(lang, fmt, C):
    d = os.path.join(FILM, f'voices_{fmt}', lang); os.makedirs(d, exist_ok=True); du = {}
    for k, (F, a, b) in C.items():
        a = max(0, a - .05); b = b + .12; o = os.path.join(d, f'{k}.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', F, '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-ac', '1', '-af', 'aresample=48000', o], check=True)  # output-side seek: AI Studio WAV headers break input seeking
        du[k] = round(b - a, 3)
    json.dump(dict(sorted(du.items())), open(os.path.join(d, 'dur.json'), 'w'), indent=1)
    return du
if __name__ == '__main__':
    for lang in ('ml', 'en'):
        G = json.load(open(os.path.join(H, f'qc_{lang}_gemini.json')))
        allc = {}
        for f, ids in TAKES[lang]: allc.update(cut_take(f, ids, G))
        ex = os.path.join(H, f'qc_{lang}_exact.json')   # exact spans from Gemini-labelled fragments win
        if os.path.exists(ex):
            for k, (t, a, b) in json.load(open(ex)).items(): allc[k] = (os.path.join(H, t), a, b)
        for k, v in FIX.get(lang, {}).items(): allc[k] = (os.path.join(H, v[0]), v[1], v[2])
        json.dump({k: [os.path.basename(v[0]), round(v[1], 3), round(v[2], 3)] for k, v in allc.items()}, open(os.path.join(H, f'cuts_{lang}.json'), 'w'), indent=1)
        full = {k: v for k, v in allc.items() if k[0] == 'f'}; short = {k: v for k, v in allc.items() if k[0] == 's'}
        a = write(lang, 'full', full); b = write(lang, 'short', short)
        print(lang, 'full', round(sum(a.values()), 1), 's |', ' '.join(f'{k}:{v:.1f}' for k, v in a.items()))
        print(lang, 'short', round(sum(b.values()), 1), 's |', ' '.join(f'{k}:{v:.1f}' for k, v in b.items()))
