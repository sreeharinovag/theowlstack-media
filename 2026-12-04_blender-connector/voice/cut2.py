import json, re, sys
from cut import silences, dur
def snap_cut(f, ids, expect):
    """expect: list of len(ids)-1 expected boundary times; snap each to the best nearby silence."""
    S = silences(f, -40, 0.12); D = dur(f)
    lead = S[0][1] if S and S[0][0] < 0.05 else 0.0
    tail = S[-1][0] if S and S[-1][1] > D - 0.05 else D
    inner = [x for x in S if x[0] > lead + 0.05 and x[1] < tail - 0.05]
    bounds = [lead]; used = set(); worst = 0
    for t in expect:
        cand = [(abs((s+e)/2 - t) - 0.8*(e-s), i) for i, (s, e) in enumerate(inner) if i not in used and abs((s+e)/2 - t) < 1.6]
        if not cand: print('NO SILENCE near', f, t, file=sys.stderr); sys.exit(1)
        sc, i = min(cand); used.add(i); s, e = inner[i]; worst = max(worst, abs((s+e)/2 - t))
        bounds += [s, e]
    bounds.append(tail)
    print(f, 'worst snap offset', round(worst, 2), file=sys.stderr)
    return {k: (f, round(bounds[2*j],3), round(bounds[2*j+1],3)) for j, k in enumerate(ids)}
ids = lambda p, a, b: [f'{p}{i:02d}' for i in range(a, b+1)]
GA = {'f01':(0.9,5.0),'f02':(5.2,11.0),'f03':(11.3,14.7),'f04':(15.1,17.8),'f05':(18.2,22.8),'f06':(23.0,26.9),'f07':(27.2,30.6),'f08':(31.0,35.0),'f09':(35.3,38.5),'f10':(38.8,42.2),'f11':(42.5,44.5),'f12':(44.7,49.6),'f13':(49.9,55.6),'f14':(56.0,61.4),'f15':(61.7,66.1),'f16':(66.3,70.7),'f17':(71.0,74.7)}
GB = {'f18':(0.0,4.2),'f19':(4.5,9.1),'f20':(9.5,13.3),'f21':(13.5,16.4),'f22':(16.7,19.6),'f23':(20.0,24.8),'f24':(25.8,30.7),'f25':(31.0,33.0),'f26':(33.3,37.2),'f27':(37.4,41.8),'f28':(42.2,45.6),'f29':(46.0,50.6),'f30':(50.8,54.8),'f31':(55.1,59.5),'f32':(59.8,64.4),'f33':(64.8,70.0),'f34':(70.2,74.7)}
def exp(G):
    k = sorted(G); return [(G[k[i]][1] + G[k[i+1]][0]) / 2 for i in range(len(k)-1)]
C = {}; C.update(snap_cut('ml_full_A.wav', ids('f',1,17), exp(GA))); C.update(snap_cut('ml_full_B.wav', ids('f',18,34), exp(GB)))
from cut import cut
C['f19'] = cut('ml_fix_f19.wav', ['f19'])['f19']
json.dump(C, open('cuts_ml_full.json','w'), indent=1)
# EN: expected by text share (words + 0.6 s per line gap)
d = json.load(open('../script/script.json')); EN = [x[2] for x in d['full']]
w = [len(re.findall(r"[\w']+", s)) + 1.0 for s in EN]; D = dur('en_full.wav'); gap = 0.55
speech = D - gap*(len(EN)-1); per = speech / sum(w); t = 0; ex = []
for i in range(len(EN)-1): t += w[i]*per; ex.append(t + gap/2); t += gap
E = snap_cut('en_full.wav', ids('f',1,34), ex); json.dump(E, open('cuts_en_full.json','w'), indent=1)
for k in sorted(C): print(k, round(C[k][2]-C[k][1],2), '| EN', round(E[k][2]-E[k][1],2), len(EN[int(k[1:])-1]))
