"""Build the sound-effects map data (sound/map/data.json + mix.mp3) from the last render's mix report. Run from the video folder."""
import json, re, bisect, subprocess, pathlib
V = pathlib.Path('.'); B = V / 'animatic/build'
rep = json.load(open(B / 'mix_report.json')); amb = json.load(open(B / 'amb.json'))
TL = json.load(open(B / 'timeline.json')); S = json.load(open(V / 'story.json'))
lib = json.load(open('../../../_shared/sound-pack/library.json'))
words = json.load(open(V / 'voice/words.json')); wt = [w['t0'] for w in words]
moments = json.load(open(V / 'sound/moments.json'))['moments']
titles = S['review']['scenes']
def word_at(t):
    i = bisect.bisect_right(wt, t) - 1
    for j in (i, i + 1):
        if 0 <= j < len(words) and words[j]['t0'] - 0.25 <= t <= words[j]['t1'] + 0.25: return words[j]['w'].strip('.,;:!?"\'')
    return ''
# per-scene comment hints from the scene code: the // comment on a line that plays the sound
hints = {}; seen = {}
for sh in TL['shots']:
    f = V / f"animatic/scenes/{sh['id']}.js"
    if not f.exists(): continue
    for ln in f.read_text().splitlines():
        c = ln.split('//', 1)[1].strip() if '//' in ln else ''
        if 'sfx(' in ln:
            for n in set(re.findall(r"sfx\([^;]*?'([a-z0-9-]+)'", ln)):
                seen[(sh['id'], n)] = seen.get((sh['id'], n), 0) + 1
                if '//' in ln: hints[(sh['id'], n)] = c
hints = {k: v for k, v in hints.items() if seen.get(k) == 1}   # only when that sound is played from one line of the scene
scenes = [{'id': s['id'], 'title': titles.get(s['id'], s['id']), 'chapter': s.get('chapter'), 't0': round(s['t0'], 2), 't1': round(s['t1'], 2), 'place': s.get('place', '')} for s in TL['shots']]
st = [s['t0'] for s in scenes]
def scene_of(t): return scenes[max(0, bisect.bisect_right(st, t) - 1)]['id']
buried = set()
for b in rep['buried']:
    t, n = b.split(' ', 1); buried.add((round(float(t), 2), n))
OWN_WHAT = json.load(open(V / 'sound/variety/what.json')) if (V / 'sound/variety/what.json').exists() else {}
what = lambda n: OWN_WHAT.get(n) or (lib.get(n) or {}).get('what', '')
cues = []
for r in rep['spotting']:
    sc = scene_of(r['t'])
    cues.append({'t': round(r['t'], 2), 'n': r['sound'], 'k': r['kind'], 's': sc, 'w': word_at(r['t']), 'h': hints.get((sc, r['sound']), ''), 'q': (round(r['t'], 2), r['sound']) in buried})
beds = [{'t0': round(a['t0'], 2), 't1': round(a['t1'], 2), 'n': a['name'], 'g': a['gain'], 's': scene_of(a['t0'])} for a in amb]
mom = []
for m, row in zip(rep['moments'] and moments, rep['moments']):
    mom.append({'id': m['id'], 'what': m['what'], 'tier': m['tier'], 's': m['scene'], 't': row['t'], 'pass': row['pass'], 'punch': row['punch_db'], 'layers': [l.get('sound') for l in m.get('layers', [])]})
names = sorted({c['n'] for c in cues} | {b['n'] for b in beds})
data = {'end': TL['end'], 'scenes': scenes, 'cues': cues, 'beds': beds, 'moments': mom, 'what': {n: what(n) for n in names},
        'stats': {'heard': len(cues), 'written': rep['events_in'], 'dropped_repeat': rep['dropped']['repeat'], 'dropped_crowded': rep['dropped']['crowded'], 'quiet': len(rep['buried']), 'beds': len(beds), 'kinds': len(names), 'lufs': rep['master']['lufs'], 'peak': rep['master']['true_peak']}}
(V / 'sound/map/data.json').write_text(json.dumps(data, separators=(',', ':')))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(B / 'mix.wav'), '-ac', '1', '-b:a', '64k', str(V / 'sound/map/mix.mp3')], check=True)
print(len(cues), len(beds), len(mom), sum(1 for c in cues if c['h']), 'with hints;', sum(1 for c in cues if c['w']), 'with words')
