"""Cut a take into N lines at its N-1 longest silences -> dict id -> (file, a, b)."""
import subprocess, re, json, sys
def silences(f, db=-40, d=0.18):
    o = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af',f'silencedetect=noise={db}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    s = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; e = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)]
    return list(zip(s, e))
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def cut(f, ids):
    S = silences(f); D = dur(f)
    lead = S[0][1] if S and S[0][0] < 0.05 else 0.0
    tail = S[-1][0] if S and S[-1][1] > D - 0.05 else D
    inner = [x for x in S if x[0] > lead + 0.05 and x[1] < tail - 0.05]
    big = sorted(sorted(inner, key=lambda x: x[1]-x[0], reverse=True)[:len(ids)-1])
    bounds = [lead] + [v for g in big for v in g] + [tail]
    out = {}
    for i, k in enumerate(ids):
        a, b = bounds[2*i], bounds[2*i+1]; out[k] = (f, round(a,3), round(b,3))
    gaps = [round(g[1]-g[0],2) for g in big]; rest = sorted([round(x[1]-x[0],2) for x in inner if x not in big], reverse=True)[:3]
    print(f, 'lines', len(ids), 'min chosen gap', min(gaps) if gaps else None, 'max unchosen gap', rest[:1], file=sys.stderr)
    return out
if __name__ == '__main__':
    ids = lambda p, a, b: [f'{p}{i:02d}' for i in range(a, b+1)]
    C = {}
    C.update(cut('ml_full_A.wav', ids('f', 1, 17)))
    C.update(cut('ml_full_B.wav', ids('f', 18, 34)))
    C['f19'] = cut('ml_fix_f19.wav', ['f19'])['f19']
    json.dump(C, open('cuts_ml_full.json', 'w'), indent=1)
    E = cut('en_full.wav', ids('f', 1, 34)); json.dump(E, open('cuts_en_full.json', 'w'), indent=1)
    for k in sorted(C): print(k, C[k][1], C[k][2], round(C[k][2]-C[k][1],2), '| EN', E[k][1], E[k][2], round(E[k][2]-E[k][1],2))
