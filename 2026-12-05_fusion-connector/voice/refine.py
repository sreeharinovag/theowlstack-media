"""Refine Gemini fragment labels: at each line change, move the cut to the longest pause within +/-2 fragment edges."""
import json, sys
from cut import silences
M = json.load(open('chunks_meta.json'))
lang = sys.argv[1]; L = json.load(open(f'labels_{lang}.json')); out = {}
for p in ('A', 'B'):
    take = f'{lang}_full_{p}.wav'; fr = M[take]; lab = L[p]
    S = silences(take, -38, 0.07)
    def gap_at(t):  # silence length at an edge time (edge = silence midpoint)
        return max([e - s for s, e in S if s - .01 <= t <= e + .01] or [0])
    edges = [fr[i][0] for i in range(1, len(fr))]  # edge k sits between fragment k and k+1
    ids = []; [ids.append(x) for x in lab if x not in ids]
    trans = [i for i in range(1, len(lab)) if lab[i] != lab[i - 1]]
    cuts = []
    for i in trans:
        cand = [j for j in range(max(1, i - 2), min(len(fr), i + 3)) if (not cuts or j > cuts[-1])]
        best = max(cand, key=lambda j: (round(gap_at(fr[j][0]), 2), -abs(j - i)))
        cuts.append(best)
    bounds = [0] + cuts + [len(fr)]
    for k, line in enumerate(ids):
        a, b = bounds[k], bounds[k + 1] - 1
        out[line] = [take, fr[a][0], fr[b][1]]
    print(take, ' '.join(f'{ids[k]}:{"=" if c == t else ("+" if c > t else "-")}{abs(c - t)}' for k, (c, t) in enumerate(zip(cuts, trans), 1)))
json.dump(out, open(f'qc_{lang}_exact.json', 'w'), indent=1)
print(' '.join(f'{k}:{v[2]-v[1]:.1f}' for k, v in sorted(out.items())))
