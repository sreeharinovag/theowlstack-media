import json, re, sys
from cut import silences, dur
def dp_cut(f, ids, weights, db=-35, d=0.22):
    S = silences(f, db, d); D = dur(f)
    lead = S[0][1] if S and S[0][0] < 0.05 else 0.0
    tail = S[-1][0] if S and S[-1][1] > D - 0.05 else D
    C = [x for x in S if x[0] > lead + 0.05 and x[1] < tail - 0.05]
    n, m = len(ids), len(C)
    best = None
    for rate_k in [i/100 for i in range(80, 121, 2)]:
        rate = (tail - lead - 0.4*(n-1)) / sum(weights) * rate_k
        pred = [w*rate for w in weights]
        INF = 1e18; dp = [[INF]*(m+1) for _ in range(n)]; bk = [[None]*(m+1) for _ in range(n)]
        # dp[j][c]: line j ends at silence c (c=m means tail)
        for c in range(m+1):
            end = C[c][0] if c < m else tail
            dp[0][c] = ((end - lead) - pred[0])**2 / pred[0] - (0.5*(C[c][1]-C[c][0]) if c < m else 0)
        for j in range(1, n):
            for c in range(j, m+1):
                end = C[c][0] if c < m else tail
                for p in range(j-1, c):
                    st = C[p][1]; cost = dp[j-1][p] + ((end - st) - pred[j])**2 / pred[j] - (0.5*(C[c][1]-C[c][0]) if c < m else 0)
                    if cost < dp[j][c]: dp[j][c] = cost; bk[j][c] = p
        tot = dp[n-1][m]
        if best is None or tot < best[0]: best = (tot, rate_k, [row[:] for row in bk])
    tot, rk, bk = best; cuts = []; c = m
    for j in range(n-1, 0, -1): p = bk[j][c]; cuts.append(p); c = p
    cuts = cuts[::-1]; bounds = [lead]
    for p in cuts: bounds += [C[p][0], C[p][1]]
    bounds.append(tail)
    return {k: (f, round(bounds[2*j],3), round(bounds[2*j+1],3)) for j, k in enumerate(ids)}
def words(s): return len(re.findall(r"[\w']+", re.sub(r'<[^>]+>', '', s)))
if __name__ == '__main__':
    d = json.load(open('../script/script.json'))
    ids = [f'f{i:02d}' for i in range(1, 35)]
    EN = [x[2] for x in d['full']]; ML = [x[1] for x in d['full']]
    E = dp_cut('en_full.wav', ids, [words(s)+0.8 for s in EN]); json.dump(E, open('cuts_en_full.json','w'), indent=1)
    mlw = lambda s: len(re.sub(r'<[^>]+>|\s|[.,!?:]', '', s))/6 + 0.8
    M = {}; M.update(dp_cut('ml_full_A.wav', ids[:17], [mlw(s) for s in ML[:17]])); M.update(dp_cut('ml_full_B.wav', ids[17:], [mlw(s) for s in ML[17:]]))
    from cut import cut
    M['f19'] = cut('ml_fix_f19.wav', ['f19'])['f19']; json.dump(M, open('cuts_ml_full.json','w'), indent=1)
    for k in ids: print(k, 'ML', M[k][1], M[k][2], '| EN', E[k][1], E[k][2], round(E[k][2]-E[k][1],2), EN[int(k[1:])-1][:38])
