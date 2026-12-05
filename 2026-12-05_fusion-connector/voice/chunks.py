"""Split takes into small fragments at every pause and build beep-separated files for Gemini to label.
Gemini returns the line id of each fragment; boundaries go where the id changes (see apply_chunks.py)."""
import json, os, sys, subprocess
import numpy as np, soundfile as sf
from cut import silences, dur
H = os.path.dirname(os.path.abspath(__file__))
TAKES = ['ml_full_A.wav', 'ml_full_B.wav', 'en_full_A.wav', 'en_full_B.wav']
sr = 48000; tt = np.arange(int(.25 * sr)) / sr
beep = .25 * np.sin(2 * np.pi * 1000 * tt) * np.minimum(1, np.minimum(tt, .25 - tt) / .01); gap = np.zeros(int(.45 * sr))
def load(f):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(out, dtype=np.float32)
meta = {}
for f in TAKES:
    F = os.path.join(H, f); x = load(F); D = len(x) / sr
    S = silences(F, -38, 0.07)
    lead = S[0][1] if S and S[0][0] < .05 else 0; tail = S[-1][0] if S and S[-1][1] > D - .05 else D
    cuts = [(s + e) / 2 for s, e in S if s > lead + .05 and e < tail - .05]
    edges = [lead] + cuts + [tail]
    ch = [(edges[i], edges[i + 1]) for i in range(len(edges) - 1) if edges[i + 1] - edges[i] > .12]
    parts = []
    for a, b in ch: parts += [beep, gap, x[int(a * sr):int(b * sr)], gap]
    parts.append(beep)
    sf.write(os.path.join(H, 'chunks_' + f), np.concatenate(parts), sr, subtype='PCM_16')
    meta[f] = [[round(a, 3), round(b, 3)] for a, b in ch]
    print(f, len(ch), 'fragments')
json.dump(meta, open(os.path.join(H, 'chunks_meta.json'), 'w'), indent=1)
