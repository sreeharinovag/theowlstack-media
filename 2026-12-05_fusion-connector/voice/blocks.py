"""Stretches whose internal cut points could not be verified play as ONE continuous piece of the original take.
The first line of a block carries the whole block audio; the other lines get a silent stub. Their durations
(for subtitles and scene changes) split the block in proportion to Gemini's line timestamps. Gaps inside a block are zero."""
import json, os, subprocess
H = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.join(H, '..', 'film')
ids = lambda a, b: [f'f{i:02d}' for i in range(a, b + 1)]
EX = {'ml': json.load(open(os.path.join(H, 'qc_ml_exact.json')))}
CUT = {l: json.load(open(os.path.join(H, f'cuts_{l}.json'))) for l in ('ml', 'en')}
G = {l: json.load(open(os.path.join(H, f'qc_{l}_gemini.json'))) for l in ('ml', 'en')}
B = {
  'ml': [(ids(7, 15), 'ml_full_A.wav', EX['ml']['f07'][1], EX['ml']['f15'][2]),
         (ids(25, 29), 'ml_full_B.wav', EX['ml']['f25'][1], EX['ml']['f29'][2])],
  'en': [(ids(6, 8), 'en_full_A.wav', CUT['en']['f06'][1], CUT['en']['f08'][2]),
         (ids(11, 17), 'en_full_A.wav', 41.08, 68.84),   # starts at "Setup takes"; ends after the first "Claude built it in five steps"
         (ids(31, 32), 'en_full_B.wav', CUT['en']['f31'][1], CUT['en']['f32'][2])],
}
out = {}
for lang, blocks in B.items():
    d = os.path.join(FILM, 'voices_full', lang); dur = json.load(open(os.path.join(d, 'dur.json')))
    for L, take, a, b in blocks:
        a = max(0, a - .05); b = b + .12
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(H, take), '-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-ac', '1', '-af', 'aresample=48000', os.path.join(d, f'{L[0]}.wav')], check=True)
        g0, g1 = G[lang][L[0]][0], G[lang][L[-1]][1]; m = lambda x: a + (x - g0) * (b - a) / (g1 - g0)
        cuts = [a] + [m((G[lang][L[k]][1] + G[lang][L[k + 1]][0]) / 2) for k in range(len(L) - 1)] + [b]
        for k, i in enumerate(L):
            dur[i] = round(cuts[k + 1] - cuts[k], 3)
            if k: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', '0.02', os.path.join(d, f'{i}.wav')], check=True)
        out.setdefault(lang, []).append(L)
        print(lang, L[0], '-', L[-1], f'{b - a:.1f}s', ' '.join(f'{i}:{dur[i]:.1f}' for i in L))
    json.dump(dict(sorted(dur.items())), open(os.path.join(d, 'dur.json'), 'w'), indent=1)
json.dump(out, open(os.path.join(FILM, 'voices_full', 'blocks.json'), 'w'), indent=1)
