"""Turn Gemini's fragment labels (labels_<lang>.json) into exact line spans for the full-film takes.
Each line = from the start of its first fragment to the end of its last fragment (first occurrence only, so a repeated f17 is dropped).
Writes qc_<lang>_exact.json {id: [take, a, b]} used by cut_qc.py."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
M = json.load(open(os.path.join(H, 'chunks_meta.json')))
for lang in sys.argv[1:]:
    L = json.load(open(os.path.join(H, f'labels_{lang}.json')))
    out = {}
    for part in ('A', 'B'):
        take = f'{lang}_full_{part}.wav'; frags = M[take]
        lab = next(v for k, v in L.items() if k.endswith(f'_{part}.wav') or k == part)
        if len(lab) != len(frags): print(f'WARNING {take}: {len(lab)} labels for {len(frags)} fragments', file=sys.stderr)
        n = min(len(lab), len(frags)); seen_end = {}
        ids = [x[1] if isinstance(x, list) else x for x in lab[:n]]
        i = 0
        while i < n:
            k = ids[i]; j = i
            while j + 1 < n and ids[j + 1] == k: j += 1
            if k not in out: out[k] = [take, frags[i][0], frags[j][1]]
            i = j + 1
    json.dump(dict(sorted(out.items())), open(os.path.join(H, f'qc_{lang}_exact.json'), 'w'), indent=1)
    print(lang, len(out), 'lines:', ' '.join(f'{k}:{v[2]-v[1]:.1f}' for k, v in sorted(out.items())))
