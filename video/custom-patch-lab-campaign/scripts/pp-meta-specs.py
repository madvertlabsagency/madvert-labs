"""Panther Patch Meta ads — the classic CPL / American Custom / FPP format, ~43 s + ~20 s, for each of
the Wolf / Bull / Tiger sets (6 ads).

    python3 -I scripts/pp-meta-specs.py .

Writes src/pantherpatch/meta-<set>-<len>.json (+ meta-<set>-<len>/edl.json for scripts/conform-shots.py)
and src/pantherpatch/vo-meta-<len>-placed.json. Engine: src/pantherpatch/PpMetaAd.tsx.

Voiceovers (supplied by the user, ElevenLabs "Mike Mills - Commercial Advertising"):
assets/source/pantherpatch/audio/meta-long.mp3 (48.8 s raw) and meta-short.mp3 (19.8 s raw), word times
src/pantherpatch/vo-meta-<len>.json. Every pause is cut down to a breath (voBlocks): ~0.05 s inside a
sentence, ~0.10 s between sentences, so the read runs with no dead air.

Patch types: the client's own type photos (pantherpatch.com /assets/types). Funnel: the client's desktop
screen recording (kept OUT of the repo — it shows an email, phone number and local files). Only these
clean moments are used, each cropped to the funnel card:
  type grid 0.0–1.05 s · quantity 4.6–6.2 s · artwork uploaded 16.2–17.0 s (email field still empty)
  "Included with every order: free artwork setup and a free Digital Mockup" panel 7.0–8.4 s · hero headline 0.0–1.0 s
  (before the page scrolls)
    python3 -I scripts/conform-desk.py pantherpatch/meta-<set>-<len> src/pantherpatch/meta-<set>-<len>.json <recording.mp4>
"""
import json
import os
import re
import sys

ROOT = sys.argv[1]
FPS = 30
fr = lambda t: int(round(t * FPS))  # noqa: E731
LOW = dict(y=90, scale=1.1)
UP = dict(y=60, scale=1.07)
FRAMING = {None: {}, 'low': LOW, 'up': UP}

# funnel moments: (srcIn, srcOut, crop w, h, x, y, title, kind, taps [(src time, x, y)])
DESK = {
    'type': (0.0, 1.05, 634, 578, 1016, 178, 'PICK YOUR PATCH TYPE', 'type', [(0.75, 97, 252)]),
    'qty': (4.6, 6.2, 1150, 680, 100, 210, 'CHOOSE YOUR QUANTITY', 'qty', [(4.95, 214, 326)]),
    'upload': (16.2, 17.0, 1150, 600, 100, 86, 'UPLOAD YOUR ARTWORK', 'uploaded', []),
    'mock': (7.0, 8.4, 380, 332, 1272, 88, 'FREE MOCKUP IN 24 HOURS', 'mock', []),
    'hero': (0.0, 1.0, 810, 330, 90, 190, 'SEE YOUR REAL PATCH FIRST', 'hero', []),
}
TYPES = {
    'embroidered': 'EMBROIDERED', 'chenille': 'CHENILLE', 'pvc': 'PVC', 'woven': 'WOVEN', 'leather': 'LEATHER', 'printed': 'PRINTED',
}

# per-set footage (clip, in, out, framing); ranges are the clean, full-frame parts (see scripts/pp-sets-specs.py)
SETS = {
    'wolf': dict(hand=('w-hand', 0.3, 2.2, 'low'), hand2=('w-hand', 4.6, 7.6, 'low'), jacket=('w-jacket', 1.4, 3.4, 'low'), jacket2=('w-jacket', 4.0, 7.0, 'low'),
                 cap=('w-cap', 0.3, 2.2, 'low'), cap2=('w-cap', 2.6, 5.6, 'low'), bag=('w-bag', 1.0, 3.0, 'up'), bag2=('w-bag', 3.4, 7.0, 'up')),
    'bull': dict(hand=('b-hand', 0.3, 2.2, 'low'), hand2=('b-hand', 4.4, 7.4, 'low'), jacket=('b-jacket', 1.6, 3.8, 'low'), jacket2=('b-jacket', 4.0, 7.0, 'low'),
                 cap=('b-cap', 5.0, 6.6, 'up'), cap2=('b-cap', 6.2, 7.9, 'up'), bag=('b-bag', 0.3, 2.6, 'low'), bag2=('b-bag', 2.6, 5.6, 'low')),
    'tiger': dict(hand=('t-hand', 1.6, 3.4, None), hand2=('t-handbf', 5.6, 7.6, 'low'), jacket=('t-jacket', 1.0, 3.5, 'low'), jacket2=('t-jacket', 4.0, 7.0, 'low'),
                  cap=('t-cap', 0.6, 2.8, 'up'), cap2=('t-cap', 3.0, 6.0, 'up'), bag=('t-bag', 1.0, 3.4, 'up'), bag2=('t-bag', 3.4, 6.4, 'up')),
}


def norm(w):
    return re.sub(r'[^a-z0-9]', '', w.lower())


def place_vo(length):
    """Cut every pause in the take down to a breath. Returns phrases on the new timeline + voBlocks."""
    vo = json.load(open(os.path.join(ROOT, f'src/pantherpatch/vo-meta-{length}.json')))
    P = vo['phrases']
    new, blocks, t = [], [], 0.25
    for i, p in enumerate(P):
        if i:
            prev = P[i - 1]['words'][-1]['w']
            t += 0.05 if not re.search(r"[.!?]$", prev) else 0.10
        a0, b0 = p['start'] - 0.04, p['end'] + 0.08
        blocks.append([round(a0, 3), round(b0, 3), round(t - 0.04, 3)])
        sh = t - p['start']
        new.append(dict(start=round(p['start'] + sh, 3), end=round(p['end'] + sh, 3),
                        words=[dict(w=w['w'], start=round(w['start'] + sh, 3), end=round(w['end'] + sh, 3)) for w in p['words']]))
        t = p['end'] + sh
    json.dump({'source': vo['source'], 'phrases': new}, open(os.path.join(ROOT, f'src/pantherpatch/vo-meta-{length}-placed.json'), 'w'), indent=1)
    return new, blocks, t


def build(set_name, length, segments, tail=2.3):
    name = f'meta-{set_name}-{length}'
    P, blocks, vo_end = place_vo(length)
    F = SETS[set_name]
    starts = [p['start'] for p in P]
    seg_t = lambda i: 0.0 if i == 0 else starts[i] - 0.05  # noqa: E731
    card_t = seg_t(len(P) - 2)
    end = vo_end + tail

    def wt(i, key):
        for w in P[i]['words']:
            if norm(w['w']) == norm(key):
                return w['start']
        raise KeyError((name, i, key))

    shots, text, types, desk, doofs, flashes, shakes, caps_off = [], [], [], [], [], [], [], []
    music = []
    for seg in segments:
        kind, i0, i1 = seg[0], seg[1], seg[2]
        t0, t1 = seg_t(i0), seg_t(i1 + 1)
        music.append([round(t0, 2), round(t1, 2), seg[-1] if isinstance(seg[-1], str) and seg[-1] in ('hook', 'drop', 'drop2', 'groove', 'outro', 'build') else 'drop'])
        if kind == 'type':
            _, _, _, key, chips, idx, of = seg[:7]
            types.append(dict(**{'from': fr(t0)}, to=fr(t1), img=f'brand/pp-types/{key}.webp', title=TYPES[key], idx=idx, of=of,
                              chips=[[c, fr(wt(pi, kw) - t0)] for c, pi, kw in chips], fast=not chips))
            doofs.append(round(t0 + 0.02, 2)); flashes.append(fr(t0)); caps_off.append([fr(t0), fr(t1)])
        elif kind == 'shots':
            _, _, _, picks, tx = seg[:5]
            # cuts: on given (phrase, keyword) points, else even
            n = len(picks)
            cut_at = [t0] + [wt(pi, kw) - 0.05 for (_, pi, kw) in picks[1:]] if all(len(p) == 3 for p in picks[1:]) and n > 1 else [t0 + (t1 - t0) * k / n for k in range(n)]
            for k, p in enumerate(picks):
                clip, a, b, framing = F[p[0]] if isinstance(p[0], str) else p[0]
                tr = ['impact', 'punch', 'whip', 'zoom', 'cut'][len(shots) % 5] if k else ('impact' if shots else 'cut')
                cuts_end = cut_at[k + 1] if k + 1 < n else t1
                extra = dict(FRAMING[framing])
                shots.append(dict(id=f's{len(shots) + 1:02d}', source=f'{clip}.mp4', **{'from': fr(cut_at[k])}, frames=fr(cuts_end) - fr(cut_at[k]),
                                  srcIn=a, srcOut=b, trans=tr, interp=False, **extra))
            for d in tx:
                if d[0] == 'H':      # ('H', phrase, 'WORD|WORD*', size)
                    _, pi, spec_, size = d
                    lines = [[dict(t=wd.rstrip('*'), at=fr(wt(pi, wd.rstrip('*'))), hi=wd.endswith('*')) for wd in ln.split()] for ln in spec_.split('|')]
                    a = seg_t(pi) if pi != i0 else t0
                    b = seg_t(pi + 1) if pi < i1 else t1
                    text.append(dict(type='head', **{'from': fr(a)}, to=fr(b - 0.04), top=250, size=size, lines=lines))
                elif d[0] == 'S':    # ('S', [(phrase, keyword, 'SLAM', sub, size), ...])
                    items = d[1]
                    for j, (pi, kw, word, sub, size) in enumerate(items):
                        a = wt(pi, kw) - 0.04 if j or pi != i0 else t0
                        b = wt(items[j + 1][0], items[j + 1][1]) - 0.06 if j + 1 < len(items) else (seg_t(pi + 1) if pi < i1 else t1) - 0.04
                        text.append(dict(type='slam', **{'from': fr(a)}, to=fr(b), text=word, size=size, top=250, sub=sub))
                        shakes.append(fr(a)) if size >= 200 else None
        elif kind == 'desk':
            _, _, _, steps = seg[:4]
            pts = [t0] + [wt(pi, kw) - 0.05 for (_, pi, kw) in steps[1:]] + [t1]
            for j, (key, _, _) in enumerate(steps):
                si, so, w, h, x, y, title, dk, taps = DESK[key]
                frames = fr(pts[j + 1]) - fr(pts[j])
                tt = [[round(frames * (ts - si) / (so - si)), tx_, ty_] for ts, tx_, ty_ in taps]
                desk.append(dict(id=f'd{j + 1}', source='form.mp4', **{'from': fr(pts[j])}, frames=frames, srcIn=si, srcOut=so,
                                 crop=f'{w}:{h}:{x}:{y}', w=w, h=h, step=j + 1, title=title, kind=dk, taps=tt))
    music.append([round(card_t, 2), round(end, 2), 'outro'])
    last = len(P) - 1
    b0 = starts[last - 1] - card_t
    card = {'from': fr(card_t), 'size': 84, 'cta': 'GET MY FREE QUOTE',
            'lines': [[['SEE', fr(b0 + 0.3)], ['YOUR', fr(b0 + 0.38)], ['REAL', fr(b0 + 0.46)], ['PATCH', fr(b0 + 0.54), True]],
                      [['BEFORE', fr(b0 + 0.7)], ['WE', fr(b0 + 0.78)], ['MAKE', fr(b0 + 0.86)]], [['THE', fr(b0 + 0.94)], ['REST.', fr(b0 + 1.02)]]],
            'ctaAt': fr(wt(last, 'get') - card_t), 'urlAt': fr(wt(last, 'quote') - card_t)}
    caps_off.append([fr(card_t), fr(end)])
    deskT = desk[0]['from'] / FPS if desk else None
    spec = dict(fps=FPS, durationInFrames=fr(end), style='aggressive', bpm=128, vo=name,
                voPath=f'assets/source/pantherpatch/audio/meta-{length}.mp3', voBlocks=blocks, voFile=f'pp-{name}',
                bedLevel=0.8, duck=0.5,
                shots=shots, text=text, types=types, desk=desk, card=card,
                capsOff=caps_off, flashes=flashes, shakes=shakes[:6],
                music=music, doofs=doofs, chops=[round(starts[1] - 0.05, 2)],
                drops=[round(x, 2) for x in ([types[0]['from'] / FPS] if types else []) + ([deskT] if deskT else []) + [card_t] if x > 1.5],
                foley={s['id']: {'hand': 'handle', 'handbf': 'handle', 'bag': 'fabric', 'cap': 'cap', 'jacket': 'fabric'}.get(s['source'].split('-')[1].split('.')[0], 'fabric')
                       for s in shots})
    os.makedirs(os.path.join(ROOT, f'src/pantherpatch/{name}'), exist_ok=True)
    json.dump(spec, open(os.path.join(ROOT, f'src/pantherpatch/{name}.json'), 'w'), indent=1)
    json.dump(dict(fps=FPS, shots=shots), open(os.path.join(ROOT, f'src/pantherpatch/{name}/edl.json'), 'w'), indent=1)
    print(f'{name}: {end:.1f} s · {len(shots)} shots · {len(types)} types · funnel {deskT:.1f} · card {card_t:.1f}')


LONG_P = {  # phrase indices in vo-meta-long.json
    'hook': 0, 'real': 1, 'emb': 2, 'che': 5, 'pvc': 7, 'wov': 9, 'lea': 12, 'pri': 15, 'hats': 18, 'team': 19, 'crew': 20,
    'how': 21, 'choose': 23, 'upload': 24, 'mock': 25, 'see': 26, 'pieces': 27, 'setup': 28, 'ship': 29}
L = LONG_P


def long_ad(s):
    build(s, 'long', [
        ('shots', 0, 1, [('hand',), ('jacket', 1, 'panther')],
         [('H', 0, 'YOUR LOGO|DESERVES MORE.*', 116), ('H', 1, 'MAKES IT|REAL.*', 140)], 'hook'),
        ('type', 2, 4, 'embroidered', [('BOLD THREAD', 3, 'bold'), ('CLASSIC LOOK', 4, 'classic')], 1, 6, 'drop'),
        ('type', 5, 6, 'chenille', [('THICK & SOFT', 6, 'thick'), ('VARSITY STYLE', 6, 'varsity')], 2, 6, 'drop'),
        ('type', 7, 8, 'pvc', [('RUBBER TOUGH', 8, 'rubber'), ('BUILT FOR OUTDOORS', 8, 'built')], 3, 6, 'drop'),
        ('type', 9, 11, 'woven', [('FINE DETAIL', 10, 'fine'), ('CRISP SMALL TEXT', 11, 'crisp')], 4, 6, 'drop2'),
        ('type', 12, 14, 'leather', [('PREMIUM', 13, 'premium'), ('MADE TO LAST', 14, 'made')], 5, 6, 'drop2'),
        ('type', 15, 17, 'printed', [('FULL COLOR', 16, 'full'), ('EVERY SHADE', 17, 'every')], 6, 6, 'drop2'),
        ('shots', 18, 18, [('cap',), ('jacket2', 18, 'jackets'), ('bag', 18, 'bags'), ('jacket', 18, 'uniforms')],
         [('S', [(18, 'hats', 'HATS.', None, 240), (18, 'jackets', 'JACKETS.', None, 200), (18, 'bags', 'BAGS.', None, 240), (18, 'uniforms', 'UNIFORMS.', None, 170)])], 'drop'),
        ('shots', 19, 20, [('hand2',), ('cap2', 20, 'brand'), ('bag2', 20, 'crew')],
         [('S', [(19, 'team', 'YOUR TEAM.', None, 170), (20, 'brand', 'YOUR BRAND.', None, 160), (20, 'crew', 'YOUR CREW.', None, 170)])], 'drop2'),
        ('desk', 21, 26, [('type', 21, "here's"), ('qty', 23, 'choose'), ('upload', 24, 'upload'), ('mock', 25, 'get'), ('hero', 26, 'see')], 'groove'),
        ('shots', 27, 29, [('hand',), ('cap', 28, 'free'), ('jacket2', 29, 'free')],
         [('S', [(27, '25', '25 PIECES.', 'FROM JUST', 170), (28, 'artwork', 'ARTWORK SETUP.', 'FREE', 120), (29, 'shipping', 'SHIPPING.', 'FREE · LOWER 48', 150)])], 'drop2'),
    ])


def short_ad(s):
    build(s, 'short', [
        ('type', 0, 0, 'embroidered', [], 1, 5, 'hook'),
        ('type', 1, 1, 'chenille', [], 2, 5, 'hook'),
        ('type', 2, 2, 'pvc', [], 3, 5, 'hook'),
        ('type', 3, 3, 'woven', [], 4, 5, 'hook'),
        ('type', 4, 4, 'leather', [], 5, 5, 'hook'),
        ('shots', 5, 6, [('hand',), ('cap', 5, 'style'), ('jacket', 6, 'made')],
         [('S', [(5, 'patch', 'ANY PATCH.', None, 170), (5, 'style', 'ANY STYLE.', None, 170)]), ('H', 6, 'MADE FROM|YOUR LOGO.*', 120)], 'drop'),
        ('desk', 7, 8, [('upload', 7, 'upload'), ('mock', 8, 'get'), ('hero', 8, 'see')], 'groove'),
        ('shots', 9, 9, [('bag2',)], [('S', [(9, '25', '25 PIECES.', 'FROM JUST', 170)])], 'drop2'),
    ], tail=2.2)


for s in ('wolf', 'bull', 'tiger'):
    long_ad(s)
    short_ad(s)
