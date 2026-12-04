import json, re, sys
from cut import silences, dur
def seq_cut(f, ids, texts, rate=None):
    S = silences(f, -40, 0.12); D = dur(f)
    lead = S[0][1] if S and S[0][0] < 0.05 else 0.0
    tail = S[-1][0] if S and S[-1][1] > D - 0.05 else D
    inner = [x for x in S if x[0] > lead + 0.05 and x[1] < tail - 0.05]
    w = [len(re.findall(r"[\w']+", s)) for s in texts]
    rate = rate or (tail - lead - 0.45*(len(texts)-1)) / sum(w)
    out = {}; a = lead
    for j, k in enumerate(ids):
        if j == len(ids)-1: out[k] = (f, round(a,3), round(tail,3)); break
        t = a + w[j]*rate
        cand = [(abs(s - t) - 1.2*(e-s), s, e) for (s, e) in inner if s > a + 0.4 and abs(s - t) < 2.5]
        if not cand: print('none', k, t, file=sys.stderr); sys.exit(1)
        _, s, e = min(cand); out[k] = (f, round(a,3), round(s,3)); a = e
    return out
d = json.load(open('../script/script.json')); EN = [x[2] for x in d['full']]
E = seq_cut('en_full.wav', [f'f{i:02d}' for i in range(1,35)], EN)
json.dump(E, open('cuts_en_full.json','w'), indent=1)
for k in sorted(E): print(k, E[k][1], E[k][2], round(E[k][2]-E[k][1],2), round((E[k][2]-E[k][1])/len(re.findall(r"[\w']+", EN[int(k[1:])-1])),2), EN[int(k[1:])-1][:40])
