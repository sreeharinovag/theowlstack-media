import json
from cut import silences
def fix(path, ops):
    C = json.load(open(path)); ids = sorted(C)
    cache = {}
    def sil(f):
        if f not in cache: cache[f] = [x for x in silences(f, -38, 0.15)]
        return cache[f]
    def setb(j, s, e):  # boundary between ids[j] and ids[j+1]
        a, b = ids[j], ids[j+1]; C[a] = [C[a][0], C[a][1], round(s,3)]; C[b] = [C[b][0], round(e,3), C[b][2]]
    for op in ops:
        kind, k = op[0], op[1]; j = ids.index(k); f = C[k][0]; t = C[k][2]
        L = sil(f)
        if kind == 'later':   # move the end of k to the next pause after its current end
            s, e = next(x for x in L if x[0] > t + 0.15)
        elif kind == 'earlier':
            s, e = [x for x in L if x[1] < t - 0.15 and x[0] > C[k][1] + 0.3][-1]
        elif kind == 'biggest_in':  # split at the biggest pause inside line op[2]
            m = op[2]; a, b = C[m][1], C[m][2]
            s, e = max([x for x in L if x[0] > a + 0.3 and x[1] < b - 0.3], key=lambda x: x[1]-x[0])
        elif kind == 'copy':   # end of k = given boundary (s, e)
            s, e = op[2]
        setb(j, s, e); print(path, op, '->', round(s,2), round(e,2))
    json.dump(C, open(path, 'w'), indent=1)
    return C
# Malayalam (file A: f01-f17, file B: f18-f34)
fix('cuts_ml_full.json', [('later','f02'), ('later','f03'), ('later','f04'), ('earlier','f10'), ('earlier','f11'), ('earlier','f22'), ('earlier','f32')])
# English: f03 should end after "step by step", f04 after "connector.", f05 after "Blender Lab."
E = json.load(open('cuts_en_full.json'))
b4old = (E['f04'][2], E['f05'][1]); b5old = (E['f05'][2], E['f06'][1])
fix('cuts_en_full.json', [('later','f02'), ('copy','f03', b4old), ('copy','f04', b5old), ('biggest_in','f05','f06'), ('later','f12'), ('earlier','f13'), ('earlier','f32')])
