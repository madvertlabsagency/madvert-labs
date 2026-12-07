"""Quality Badges (qualitybadges.com) — the three patch sets (Security, Horse, Bear), ~40 s + ~20 s each.

    python3 -I scripts/qb-sets-specs.py .

Same cuts as scripts/sets3-specs.py (same shots, so the conformed segments in public/segments/sets3/
are reused), now branded: engine src/qualitybadges/QbAd.tsx, a "Quality Badges." voice line (same
ElevenLabs voice, assets/source/qualitybadges/audio/brand.mp3) placed where the CTA phrase began, the
logo end card starting on that line, CTA pill GET CUSTOM QUOTE (the site's button) and qualitybadges.com.
The take and the brand line are joined into assets/source/qualitybadges/audio/<name>.wav (take, 0.5 s
silence, brand line) and placed with voBlocks.
"""
import json
import subprocess
import os
import re
import sys

ROOT = sys.argv[1]
FPS = 30
fr = lambda t: int(round(t * FPS))  # noqa: E731
LOW = dict(y=110, scale=1.13)
UP = dict(y=60, scale=1.07)
FRAMING = {None: {}, 'low': LOW, 'up': UP}


def norm(w):
    return re.sub(r'[^a-z0-9]', '', w.lower())


BRAND = 'assets/source/qualitybadges/audio/brand.mp3'
BRAND_DUR = 1.05


def build(name, plan, cta='GET CUSTOM QUOTE', lead=0.4, air=0.3, tail=3.2, card_lines=None):
    vo = json.load(open(os.path.join(ROOT, f'src/sets3/vo-{name}.json')))
    P = vo['phrases']
    assert len(P) == len(plan), (name, len(P), len(plan))
    # place the take phrase by phrase: phrase i moves by lead + i * air
    off = [lead + i * air for i in range(len(P))]
    blocks = []
    for i, p in enumerate(P):
        a = 0.0 if i == 0 else (P[i - 1]['end'] + p['start']) / 2
        b = vo['duration'] if i == len(P) - 1 else (p['end'] + P[i + 1]['start']) / 2
        blocks.append([round(a, 3), round(b, 3), round(a + off[i], 3)])
    # brand line "Quality Badges." in the CTA phrase's slot; the CTA phrase moves after it
    last = len(P) - 1
    b_at = P[last]['start'] + off[last]
    off[last] += BRAND_DUR + 0.35
    blocks[last][2] = round(blocks[last][0] + off[last], 3)
    joined = f'assets/source/qualitybadges/audio/{name}.wav'
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'assets/source/sets3/audio/{name}.mp3', '-i', BRAND,
                    '-filter_complex', '[0:a]aresample=44100,apad=pad_dur=0.5[a];[1:a]aresample=44100[b];[a][b]concat=n=2:v=0:a=1',
                    '-ac', '1', os.path.join(ROOT, joined)], check=True)
    blocks.append([round(vo['duration'] + 0.5, 3), round(vo['duration'] + 0.5 + BRAND_DUR, 3), round(b_at, 3)])
    T = lambda i, t: t + off[i]  # noqa: E731
    starts = [T(i, p['start']) for i, p in enumerate(P)]
    card_t = b_at - 0.15
    end = T(len(P) - 1, P[-1]['end']) + tail

    def word_time(i, key, after=None):
        words = P[i]['words']
        for w in words:
            if norm(w['w']) == norm(key) and (after is None or w['start'] >= after):
                return T(i, w['start'])
        return starts[i]

    cuts, text = [], []
    for i, (shots, tx) in enumerate(plan[:-1]):
        t0 = 0.0 if i == 0 else starts[i] - 0.08
        t1 = starts[i + 1] - 0.08 if i + 1 < len(plan) - 1 else card_t
        n = len(shots)
        for k, sh in enumerate(shots):
            clip, a, b, tr = sh[:4]
            extra = dict(FRAMING[sh[4]] if len(sh) > 4 and isinstance(sh[4], (str, type(None))) else (sh[4] if len(sh) > 4 else {}))
            cuts.append((t0 + (t1 - t0) * k / n, clip, a, b, tr, extra))
        for d in tx or []:
            kind = d[0]
            if kind == 'H':      # ('H', 'WORD WORD|WORD*', size)
                lines, cursor = [], starts[i] - 0.01
                for ln in d[1].split('|'):
                    row = []
                    for wd in ln.split():
                        hi = wd.endswith('*')
                        wd = wd.rstrip('*')
                        at = word_time(i, wd, cursor - off[i])
                        cursor = at
                        row.append(dict(t=wd, at=fr(at), hi=hi))
                    lines.append(row)
                text.append(dict(type='head', **{'from': fr(t0)}, to=fr(t1 - 0.04), top=d[3] if len(d) > 3 else 260, size=d[2], lines=lines))
            elif kind == 'L':    # ('L', [(keyword, 'LABEL'), ...])
                ts = [word_time(i, kw) for kw, _ in d[1]]
                for j, (kw, lab) in enumerate(d[1]):
                    a = t0 if j == 0 else ts[j] - 0.05
                    b = (ts[j + 1] - 0.08) if j + 1 < len(ts) else t1 - 0.04
                    text.append(dict(type='label', **{'from': fr(a)}, to=fr(b), text=lab))
            elif kind == 'S':    # ('S', [(keyword, 'SLAM', sub, size), ...])
                ts = [word_time(i, kw) for kw, *_ in d[1]]
                for j, (kw, word, sub, size) in enumerate(d[1]):
                    a = ts[j] - 0.03
                    b = (ts[j + 1] - 0.06) if j + 1 < len(ts) else t1 - 0.04
                    text.append(dict(type='slam', **{'from': fr(a)}, to=fr(b), text=word, size=size, top=250, sub=sub))
    shots = []
    for j, c in enumerate(cuts):
        t, clip, a, b, tr, extra = c
        t1 = cuts[j + 1][0] if j + 1 < len(cuts) else card_t
        shots.append(dict(id=f's{j + 1:02d}', source=f'{clip}.mp4', **{'from': fr(t)}, frames=fr(t1) - fr(t), srcIn=a, srcOut=b, trans=tr,
                          interp=extra.pop('interp', False), **extra))
    last = len(P) - 1
    lines = card_lines or [[('SEND', 'Send'), ('US', 'us')], [('YOUR', 'your'), ('DESIGN.', 'design', True)]]
    card = {'from': fr(card_t), 'size': 110, 'cta': cta,
            'lines': [[[w[0], fr(word_time(last, w[1]) - card_t)] + ([True] if len(w) > 2 else []) for w in l] for l in lines],
            'ctaAt': fr(word_time(last, 'quote') - card_t), 'urlAt': fr(word_time(last, 'quote') - card_t) + 10}
    long = name.endswith('long')
    secs = [s for s in [0.0, starts[1] - 0.08, starts[len(P) // 3], starts[2 * len(P) // 3], card_t, end]]
    modes = ['intro', 'groove', 'drop', 'drop2', 'outro'] if long else ['hook', 'drop', 'drop2', 'groove', 'outro']
    music = [[round(secs[k], 2), round(secs[k + 1], 2), modes[k]] for k in range(5)]
    spec = dict(fps=FPS, durationInFrames=fr(end), style='premium' if long else 'aggressive', vo=name,
                voPath=joined, voBlocks=blocks, voFile=f'qb-{name}',
                shots=shots, desk=[], text=text, card=card,
                capsOff=[[fr(card_t), fr(end)]], flashes=[], shakes=[],
                music=music, drops=[round(starts[1] - 0.08, 2), round(card_t, 2)],
                foley={s['id']: k for s in shots for k in [{'hand': 'handle', 'bag': 'fabric', 'cap': 'cap', 'jacket': 'fabric'}.get(s['source'].split('-')[1].split('.')[0].replace('handbf', 'hand'), 'fabric')]
                       if int(s['id'][1:]) % 2 == 1})
    # captions follow the voiceover as placed (phrase i shifted by off[i])
    placed = {'source': vo['source'], 'phrases': [dict(start=round(T(i, p['start']), 3), end=round(T(i, p['end']), 3),
                                                       words=[dict(w=w['w'], start=round(T(i, w['start']), 3), end=round(T(i, w['end']), 3)) for w in p['words']])
                                                  for i, p in enumerate(P)]}
    bw = b_at
    placed['phrases'].insert(last, dict(start=round(bw + 0.1, 3), end=round(bw + 1.0, 3),
                                        words=[dict(w='Quality', start=round(bw + 0.1, 3), end=round(bw + 0.44, 3)), dict(w='Badges.', start=round(bw + 0.46, 3), end=round(bw + 1.0, 3))]))
    json.dump(placed, open(os.path.join(ROOT, f'src/qualitybadges/vo-{name}-placed.json'), 'w'), indent=1)
    os.makedirs(os.path.join(ROOT, 'src/qualitybadges'), exist_ok=True)
    json.dump(spec, open(os.path.join(ROOT, f'src/qualitybadges/{name}.json'), 'w'), indent=1)
    print(f'{name}: {end:.1f} s · {len(shots)} shots · VO {vo["duration"]:.1f} s · card {card_t:.1f} s')


CTA = [None]  # placeholder entry for the closing phrase (end card)

# ======================================================================= SECURITY
build('security-long', [
    ([('s-jacket', 2.6, 4.4, 'cut', 'up')], [('H', 'MORE THAN|A UNIFORM.*', 104)]),
    ([('s-hand', 0.4, 1.8, 'impact', 'up')], [('H', 'IT WEARS|A BADGE.*', 110)]),
    ([('s-hand', 1.8, 3.4, 'zoom', 'up')], [('L', [('custom', 'CUSTOM SECURITY PATCH')])]),
    ([('s-hand', 3.4, 4.6, 'punch', dict(scale=1.35, origin={'x': 380, 'y': 860})), ('s-hand', 4.6, 5.8, 'punch', dict(scale=1.35, origin={'x': 640, 'y': 900})),
      ('s-hand', 5.8, 7.6, 'zoom', 'up')], [('L', [('flag', 'THE FLAG'), ('officer', 'THE OFFICER'), ('every', 'EVERY DETAIL')])]),
    ([('s-bag', 1.0, 2.8, 'whip'), ('s-cap', 0.3, 1.8, 'whip', 'up')], [('L', [('made', 'MADE FOR YOUR GEAR')])]),
    ([('s-hand', 0.8, 2.6, 'impact', 'up')], [('S', [('solid', 'SOLID.', 'IN YOUR HAND', 190)])]),
    ([('s-jacket', 4.4, 7.9, 'zoom', dict(interp=True))], [('S', [('sleeve', 'SLEEVE.', 'ON THE', 200)])]),
    ([('s-cap', 0.0, 2.8, 'impact', 'up'), ('s-cap', 4.8, 6.6, 'zoom', 'up')], [('S', [('cap', 'CAP.', 'ON THE', 230)])]),
    ([('s-bag', 2.8, 5.2, 'impact'), ('s-bag', 5.2, 7.9, 'zoom', dict(interp=True))], [('S', [('backpack', 'BACKPACK.', 'ON THE', 170)])]),
    ([('s-jacket', 6.2, 6.8, 'cut'), ('s-cap', 6.6, 7.2, 'cut', 'up'), ('s-bag', 6.9, 7.5, 'cut'), ('s-hand', 6.8, 7.4, 'cut', 'up')],
     [('L', [('security', 'SECURITY TEAMS'), ('guards', 'GUARDS'), ('agencies', 'AGENCIES'), ('departments', 'DEPARTMENTS')])]),
    ([('s-cap', 2.0, 3.0, 'impact', 'up')], [('S', [('design', 'YOUR DESIGN.', None, 150)])]),
    ([('s-bag', 7.0, 7.9, 'punch')], [('S', [('colors', 'YOUR COLORS.', None, 150)])]),
    ([('s-jacket', 6.6, 7.9, 'impact', dict(interp=True))], [('S', [('standard', 'YOUR STANDARD.', None, 130)])]),
    CTA,
])
build('security-short', [
    ([('s-hand', 0.4, 1.8, 'cut', 'up')], [('S', [('team', 'YOUR TEAM.', None, 170), ('badge', 'YOUR BADGE.', None, 160)])]),
    ([('s-hand', 3.4, 4.8, 'impact', dict(scale=1.3, origin={'x': 520, 'y': 900})), ('s-hand', 5.6, 7.4, 'zoom', 'up')],
     [('S', [('detail', 'EVERY DETAIL.', 'SHARP', 140)])]),
    ([('s-jacket', 4.6, 6.4, 'impact')], [('S', [('sleeve', 'SLEEVE.', 'ON THE', 200)])]),
    ([('s-cap', 0.2, 1.4, 'punch', 'up')], [('S', [('cap', 'CAP.', None, 240)])]),
    ([('s-bag', 3.4, 5.4, 'punch')], [('S', [('pack', 'PACK.', None, 240)])]),
    ([('s-bag', 5.4, 7.9, 'zoom', dict(interp=True))], [('H', 'FOR THE PEOPLE|WHO KEEP WATCH.*', 92)]),
    CTA,
], lead=0.3, air=0.4, tail=3.6)

# ======================================================================= HORSE
build('horse-long', [
    ([('h-hand', 2.8, 4.2, 'cut', 'low')], [('H', 'BORN|TO RUN.*', 120)]),
    ([('h-cap', 2.6, 4.2, 'impact', 'up')], [('L', [('custom', 'CUSTOM HORSE PATCH')])]),
    ([('h-handbf', 0.2, 1.4, 'punch')], [('L', [('mane', 'THE MANE')])]),
    ([('h-handbf', 1.2, 2.4, 'punch')], [('L', [('horseshoe', 'THE HORSESHOE')])]),
    ([('h-hand', 4.2, 4.9, 'punch', dict(scale=1.25, origin={'x': 520, 'y': 1350}))], [('L', [('stars', 'THE STARS')])]),
    ([('h-jacket', 4.8, 7.9, 'zoom', dict(interp=True))], [('H', 'EVERY THREAD|IN ITS PLACE.*', 96)]),
    ([('h-hand', 2.8, 5.3, 'impact', 'low')], [('S', [('detail', 'DETAIL.', 'FEEL THE', 210)])]),
    ([('h-jacket', 3.0, 4.6, 'impact')], [('S', [('jacket', 'JACKET.', 'ON A', 200)])]),
    ([('h-jacket', 5.6, 7.0, 'punch', dict(scale=1.2))], [('S', [('statement', 'STATEMENT.', 'A', 170)])]),
    ([('h-cap', 2.6, 5.2, 'impact', 'up')], [('S', [('cap', 'CAP.', 'ON A', 240)])]),
    ([('h-bag', 0.8, 3.4, 'impact'), ('h-bag', 3.4, 7.0, 'zoom', dict(interp=True))], [('S', [('backpack', 'BACKPACK.', 'ON A', 170)])]),
    ([('h-cap', 6.0, 6.7, 'cut', 'up'), ('h-bag', 6.6, 7.4, 'cut'), ('h-jacket', 7.0, 7.7, 'cut'), ('h-hand', 3.4, 4.1, 'cut', 'low'), ('h-cap', 7.0, 7.9, 'cut', 'up')],
     [('L', [('ranches', 'RANCHES'), ('rodeo', 'RODEO TEAMS'), ('stables', 'STABLES'), ('clubs', 'CLUBS'), ('brands', 'BRANDS')])]),
    ([('h-jacket', 6.4, 7.9, 'impact', dict(interp=True))], [('H', 'YOUR DESIGN.|PROUD TO WEAR.*', 100)]),
    CTA,
])
build('horse-short', [
    ([('h-hand', 2.8, 3.6, 'cut', 'low'), ('h-cap', 3.0, 3.8, 'cut', 'up'), ('h-jacket', 5.0, 5.8, 'cut')],
     [('S', [('wild', 'WILD.', None, 240), ('bold', 'BOLD.', None, 240), ('yours', 'YOURS.', None, 230)])]),
    ([('h-hand', 3.6, 5.3, 'impact', 'low'), ('h-jacket', 4.4, 5.6, 'impact'), ('h-cap', 4.0, 5.0, 'punch', 'up'), ('h-bag', 1.0, 2.6, 'punch')],
     [('L', [('custom', 'CUSTOM HORSE PATCH'), ('jacket', 'JACKET'), ('cap', 'CAP'), ('backpack', 'BACKPACK')])]),
    ([('h-bag', 3.0, 7.0, 'zoom', dict(interp=True))], [('H', 'BRANDS THAT|RUN FREE.*', 104)]),
    CTA,
], lead=0.3, air=0.5, tail=3.6)

# ======================================================================= BEAR
build('bear-long', [
    ([('b-hand', 0.3, 1.8, 'cut', 'low')], [('H', 'BELONGS IN|THE WILD.*', 110)]),
    ([('b-hand', 5.2, 6.4, 'impact', 'low'), ('b-cap', 0.5, 1.6, 'punch', 'up'), ('b-jacket', 0.0, 2.0, 'punch', dict(drift=[1.25, 1.15], origin={'x': 520, 'y': 600}))],
     [('L', [('custom', 'CUSTOM BEAR PATCH'), ('mountain', 'THE MOUNTAIN'), ('moon', 'THE MOON'), ('pine', 'THE PINES')])]),
    ([('b-hand', 6.2, 7.9, 'zoom', 'low')], [('H', 'MADE TO|STAND OUT.*', 120)]),
    ([('b-hand', 0.6, 1.6, 'impact', 'low')], [('S', [('hold', 'HOLD IT.', None, 200)])]),
    ([('b-hand', 1.6, 2.2, 'punch', 'low')], [('S', [('depth', 'DEPTH.', 'FEEL THE', 210)])]),
    ([('b-jacket', 0.0, 4.0, 'impact', dict(drift=[1.0, 1.12], origin={'x': 520, 'y': 620}))], [('S', [('jacket', 'JACKET.', 'ON A', 200)])]),
    ([('b-cap', 1.6, 4.2, 'impact', 'up')], [('S', [('cap', 'CAP.', 'ON A', 240)])]),
    ([('b-bag', 0.0, 2.6, 'impact'), ('b-bag', 2.6, 5.5, 'zoom', dict(interp=True))], [('S', [('backpack', 'BACKPACK.', 'ON A', 170)])]),
    ([('b-cap', 4.6, 5.3, 'cut', 'up'), ('b-bag', 6.0, 6.7, 'cut'), ('b-hand', 7.0, 7.7, 'cut', 'low'), ('b-jacket', 4.0, 5.0, 'cut', dict(scale=1.2, origin={'x': 520, 'y': 620})), ('b-cap', 6.4, 7.2, 'cut', 'up')],
     [('L', [('outdoor', 'OUTDOOR BRANDS'), ('camps', 'CAMPS'), ('hiking', 'HIKING CLUBS'), ('adventure', 'ADVENTURE CREWS')])]),
    ([('b-bag', 5.5, 7.9, 'punch')], [('S', [('design', 'YOUR DESIGN.', None, 150)])]),
    ([('b-cap', 5.0, 7.9, 'zoom', 'up')], [('H', 'MADE TO|BE WORN.*', 120)]),
    CTA,
])
build('bear-short', [
    ([('b-hand', 0.3, 1.5, 'cut', 'low')], [('S', [('wild', 'THE WILD.', 'BUILT FOR', 200)])]),
    ([('b-hand', 5.2, 6.6, 'impact', 'low')], [('L', [('custom', 'CUSTOM BEAR PATCH')])]),
    ([('b-jacket', 0.0, 1.6, 'punch', dict(scale=1.3, origin={'x': 520, 'y': 560})), ('b-cap', 0.5, 1.6, 'punch', 'up')],
     [('L', [('mountain', 'MOUNTAIN'), ('moon', 'MOON'), ('pines', 'PINES')])]),
    ([('b-hand', 6.4, 7.9, 'zoom', 'low')], [('S', [('detail', 'EVERY DETAIL.', None, 140)])]),
    ([('b-jacket', 0.0, 2.0, 'impact', dict(drift=[1.0, 1.08], origin={'x': 520, 'y': 620})), ('b-cap', 1.6, 3.2, 'punch', 'up')],
     [('S', [('jacket', 'JACKET.', None, 210), ('cap', 'CAP.', None, 240)])]),
    ([('b-bag', 0.2, 2.2, 'punch')], [('S', [('backpack', 'BACKPACK.', None, 170)])]),
    ([('b-bag', 2.6, 6.0, 'zoom', dict(interp=True))], [('H', 'OUTDOOR BRANDS,|CLUBS & CREWS.*', 92)]),
    CTA,
], lead=0.3, air=0.35, tail=3.6)
