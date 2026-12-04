"""events_<fmt>_<lang>.json → SRTs. Also English text on the Malayalam timing (for the Malayalam video's English track)."""
import json, sys, re
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = int(t % 60); ms = int(round((t - int(t)) * 1000))
    if ms == 1000: s += 1; ms = 0
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'
def write(cues, out):
    with open(out, 'w', encoding='utf-8') as f:
        for i, c in enumerate(cues, 1): f.write(f"{i}\n{ts(c['t0'])} --> {ts(c['t1'])}\n{c['text']}\n\n")
    print(out, len(cues), 'cues')
def cues(evf): return [{'t0': e['t'], 't1': e['t1'], 'text': e['text']} for e in json.load(open(evf))['ev'] if e['type'] == 'sub']
fmt = sys.argv[1]; key = 'full' if fmt == 'full' else 'short'
ml, en = cues(f'out/events_{fmt}_ml.json'), cues(f'out/events_{fmt}_en.json')
pre = '' if fmt == 'full' else 'short_'
write(ml, f'out/{pre}subtitles_ml.srt'); write(en, f'out/{pre}subtitles_en.srt')
# English on the Malayalam timing: each line's English text over that line's Malayalam span, split by sentence share
S = json.load(open('script.json'))[key]; ev = json.load(open(f'out/events_{fmt}_ml.json'))['ev']
vo = [e for e in ev if e['type'] == 'vo']; subs = [e for e in ev if e['type'] == 'sub']
out = []
for i, v in enumerate(vo):
    nxt = vo[i + 1]['t'] if i + 1 < len(vo) else 1e9
    span = [s for s in subs if v['t'] - .1 <= s['t'] < nxt - .1]; a, b = span[0]['t'], span[-1]['t1']
    txt = re.sub(r'<[^>]+>', ' ', [l for l in S if l[0] == v['id']][0][2]).strip(); txt = re.sub(r'\s+', ' ', txt)
    parts = re.split(r'(?<=[.?!:])\s+', txt); parts2 = []
    for p in parts:
        if parts2 and (len(parts2[-1]) < 14 or len(p) < 10): parts2[-1] += ' ' + p
        else: parts2.append(p)
    tot = sum(len(p) for p in parts2); acc = 0; t0 = a
    for j, p in enumerate(parts2):
        acc += len(p); t1 = b if j == len(parts2) - 1 else a + (b - a) * acc / tot
        out.append({'t0': t0, 't1': t1, 'text': p}); t0 = t1
write(out, f'out/{pre}subtitles_en_for_malayalam_video.srt')
