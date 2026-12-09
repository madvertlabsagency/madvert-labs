"""Panther Patch (pantherpatch.com) — Wolf / Bull / Tiger sets, a ~40 s and a ~20 s voiceover cut each,
ending on the client's real quote funnel and a branded end card.

    python3 -I scripts/pp-sets-specs.py .

Writes src/pantherpatch/<set>-<len>.json (+ <set>-<len>/edl.json for scripts/conform-shots.py and
vo-<set>-<len>-placed.json for the captions). Engine: src/pantherpatch/PpAd.tsx.

Voiceovers: ElevenLabs "Jack John" (eleven_multilingual_v2, stability 0.5, similarity 0.75),
assets/source/pantherpatch/audio/<set>-<len>.mp3 (+ .txt script, ASR-checked). Word times:
src/pantherpatch/vo-<set>-<len>.json. The take is placed phrase by phrase with extra air (voBlocks).

Footage: assets/source/pantherpatch/footage (the user's Flow clips, "set 3 new.zip").
Blur-filled (letterboxed sources, patch kept whole): w-jacket, w-hand, w-cap, b-bag, b-hand, b-jacket,
t-jacket, t-handbf. Raw clips used only in their full-frame ranges: b-cap 5.0–7.9, t-bag >= 1.0,
t-cap >= 0.5, t-hand 1.5–5.4, w-bag >= 1.0. Faces avoided: w-jacket < 1.3 s, b-jacket < 1.5 s.

Funnel: the client's walkthrough recording (kept OUT of the repo — its later CRM part shows a
person's name), cropped to the phone screen above the explainer tooltips (deskCrop 600:780:660:0):
  w1 4.0–5.9 hero "See your real patch before we make the rest" + step 1 patch type
  w2 12.0–14.9 quantity · w3 22.0–25.0 artwork upload · w4 34.0–36.5 "Your quote request is in!"
    python3 -I scripts/conform-desk.py pantherpatch/<cut> src/pantherpatch/<cut>.json <walkthrough.mp4>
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
WALK = {'w1': (4.0, 5.9), 'w2': (12.0, 14.9), 'w3': (22.0, 25.0), 'w4': (34.0, 36.5)}


def norm(w):
    return re.sub(r'[^a-z0-9]', '', w.lower())


def build(name, plan, desk, cta='GET MY FREE QUOTE', lead=0.4, air=0.3, tail=3.2):
    """plan: one entry per VO phrase before the funnel (shots, text); desk: [(phrase, keyword, walk seg, step, title)].
    The last two phrases ("Panther Patch." / "Get your free quote") play over the end card."""
    vo = json.load(open(os.path.join(ROOT, f'src/pantherpatch/vo-{name}.json')))
    P = vo['phrases']
    first_desk = desk[0][0]
    assert len(plan) == first_desk, (name, len(plan), first_desk)
    off = [lead + i * air for i in range(len(P))]
    blocks = []
    for i, p in enumerate(P):
        a = 0.0 if i == 0 else (P[i - 1]['end'] + p['start']) / 2
        b = vo['duration'] if i == len(P) - 1 else (p['end'] + P[i + 1]['start']) / 2
        blocks.append([round(a, 3), round(b, 3), round(a + off[i], 3)])
    T = lambda i, t: t + off[i]  # noqa: E731
    starts = [T(i, p['start']) for i, p in enumerate(P)]
    brand = len(P) - 2
    card_t = starts[brand] - 0.15
    end = T(len(P) - 1, P[-1]['end']) + tail

    def word_time(i, key, after=None):
        for w in P[i]['words']:
            if norm(w['w']) == norm(key) and (after is None or w['start'] >= after):
                return T(i, w['start'])
        return starts[i]

    desk_t = starts[first_desk] - 0.12
    cuts, text = [], []
    for i, (shots, tx) in enumerate(plan):
        t0 = 0.0 if i == 0 else starts[i] - 0.08
        t1 = starts[i + 1] - 0.08 if i + 1 < first_desk else desk_t
        n = len(shots)
        # when a phrase has one shot per slam / label, cut on the spoken keywords so word and picture match
        keyed = [d for d in (tx or []) if d[0] in ('S', 'L') and len(d[1]) == n]
        at = [t0] + [word_time(i, e[0]) - 0.05 for e in keyed[0][1][1:]] if keyed and n > 1 else [t0 + (t1 - t0) * k / n for k in range(n)]
        for k, sh in enumerate(shots):
            clip, a, b, tr = sh[:4]
            extra = dict(FRAMING[sh[4]] if len(sh) > 4 and isinstance(sh[4], (str, type(None))) else (sh[4] if len(sh) > 4 else {}))
            cuts.append((at[k], clip, a, b, tr, extra))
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
                    a = t0 if j == 0 and i == 0 else ts[j] - 0.03
                    b = (ts[j + 1] - 0.06) if j + 1 < len(ts) else t1 - 0.04
                    text.append(dict(type='slam', **{'from': fr(a)}, to=fr(b), text=word, size=size, top=250, sub=sub))
    shots = []
    for j, c in enumerate(cuts):
        t, clip, a, b, tr, extra = c
        t1 = cuts[j + 1][0] if j + 1 < len(cuts) else desk_t
        shots.append(dict(id=f's{j + 1:02d}', source=f'{clip}.mp4', **{'from': fr(t)}, frames=fr(t1) - fr(t), srcIn=a, srcOut=b, trans=tr,
                          interp=extra.pop('interp', False), **extra))
    # the funnel on a phone, step by step on the spoken keywords
    dts = [desk_t if j == 0 else word_time(pi, kw) - 0.05 for j, (pi, kw, *_) in enumerate(desk)] + [card_t]
    desk_items = []
    for j, (pi, kw, seg, step, title) in enumerate(desk):
        a, b = WALK[seg]
        desk_items.append(dict(id=f'd{j + 1}', source='walk.mp4', **{'from': fr(dts[j])}, frames=fr(dts[j + 1]) - fr(dts[j]),
                               srcIn=a, srcOut=b, step=step, title=title, taps=[], kind=seg))
    last = len(P) - 1
    rel = lambda t: fr(t - card_t)  # noqa: E731
    b0 = starts[brand] - card_t
    card = {'from': fr(card_t), 'size': 84, 'cta': cta,
            'lines': [[['SEE', fr(b0 + 0.45)], ['YOUR', fr(b0 + 0.55)], ['REAL', fr(b0 + 0.65)], ['PATCH', fr(b0 + 0.75), True]],
                      [['BEFORE', fr(b0 + 0.95)], ['WE', fr(b0 + 1.05)], ['MAKE', fr(b0 + 1.15)]], [['THE', fr(b0 + 1.25)], ['REST.', fr(b0 + 1.35)]]],
            'ctaAt': rel(word_time(last, 'get')), 'urlAt': rel(word_time(last, 'quote'))}
    long = name.endswith('long')
    secs = [0.0, starts[1] - 0.08, starts[first_desk // 2], desk_t, card_t, end]
    modes = ['intro', 'groove', 'drop', 'drop2', 'outro'] if long else ['hook', 'drop', 'drop2', 'groove', 'outro']
    music = [[round(secs[k], 2), round(secs[k + 1], 2), modes[k]] for k in range(5)]
    spec = dict(fps=FPS, durationInFrames=fr(end), style='premium' if long else 'aggressive', vo=name,
                voPath=f'assets/source/pantherpatch/audio/{name}.mp3', voBlocks=blocks, voFile=f'pp-{name}',
                deskCrop='600:780:660:0',
                shots=shots, desk=desk_items, text=text, card=card,
                capsOff=[[fr(card_t), fr(end)]], flashes=[], shakes=[],
                music=music, drops=[round(starts[1] - 0.08, 2), round(desk_t, 2), round(card_t, 2)],
                foley={s['id']: {'hand': 'handle', 'bag': 'fabric', 'cap': 'cap', 'jacket': 'fabric'}.get(s['source'].split('-')[1].split('.')[0].replace('handbf', 'hand'), 'fabric')
                       for s in shots if int(s['id'][1:]) % 2 == 1})
    placed = {'source': vo['source'], 'phrases': [dict(start=round(T(i, p['start']), 3), end=round(T(i, p['end']), 3),
                                                       words=[dict(w=w['w'], start=round(T(i, w['start']), 3), end=round(T(i, w['end']), 3)) for w in p['words']])
                                                  for i, p in enumerate(P)]}
    json.dump(placed, open(os.path.join(ROOT, f'src/pantherpatch/vo-{name}-placed.json'), 'w'), indent=1)
    os.makedirs(os.path.join(ROOT, f'src/pantherpatch/{name}'), exist_ok=True)
    json.dump(spec, open(os.path.join(ROOT, f'src/pantherpatch/{name}.json'), 'w'), indent=1)
    json.dump(dict(fps=FPS, shots=shots), open(os.path.join(ROOT, f'src/pantherpatch/{name}/edl.json'), 'w'), indent=1)
    print(f'{name}: {end:.1f} s · {len(shots)} shots · funnel {desk_t:.1f}–{card_t:.1f} · card {card_t:.1f} s')


LONG_DESK = lambda heres, choose, upload, see: [  # noqa: E731
    (heres, "here's", 'w1', 1, 'PICK YOUR PATCH TYPE'),
    (choose, 'choose', 'w2', 2, 'CHOOSE YOUR QUANTITY'),
    (upload, 'upload', 'w3', 3, 'UPLOAD YOUR ARTWORK'),
    (see, 'see', 'w4', 4, 'SEE YOUR REAL PATCH FIRST'),
]
SHORT_DESK = lambda p: [(p, 'upload', 'w3', 1, 'UPLOAD YOUR DESIGN'), (p, 'see', 'w1', 2, 'SEE YOUR REAL PATCH FIRST')]  # noqa: E731

# ======================================================================= WOLF
build('wolf-long', [
    ([('w-jacket', 1.4, 3.0, 'cut', 'low')], [('H', 'LEAD|THE PACK.*', 130)]),
    ([('w-hand', 0.3, 1.8, 'impact', 'low'), ('w-hand', 1.8, 3.2, 'punch', dict(scale=1.35, origin={'x': 540, 'y': 860})), ('w-hand', 3.2, 4.6, 'zoom', 'low')],
     [('L', [('custom', 'CUSTOM WOLF PATCH'), ('icy', 'THE ICY EYES'), ('shield', 'THE SHIELD')])]),
    ([('w-hand', 4.6, 5.6, 'punch', dict(scale=1.35, origin={'x': 540, 'y': 1450}))], [('L', [('stars', 'THE STARS')])]),
    ([('w-hand', 5.6, 7.6, 'zoom', 'low')], [('S', [('sharp', 'SHARP.', 'EVERY DETAIL', 220)])]),
    ([('w-hand', 1.0, 3.0, 'impact', 'low')], [('H', 'HOLD IT.|FEEL IT.*', 120)]),
    ([('w-jacket', 3.0, 6.0, 'impact', 'low')], [('S', [('jacket', 'JACKET.', 'ON A', 200)])]),
    ([('w-cap', 0.3, 1.8, 'impact', 'low')], [('S', [('cap', 'CAP.', 'ON A', 240)])]),
    ([('w-cap', 2.0, 5.0, 'zoom', 'low')], [('H', 'WHO YOU|RUN WITH.*', 116)]),
    ([('w-bag', 1.0, 3.0, 'impact', 'up')], [('S', [('backpack', 'BACKPACK.', 'ON A', 170)])]),
    ([('w-bag', 3.0, 7.0, 'zoom', dict(interp=True, **UP))], [('H', 'WHEREVER|YOU GO.*', 116)]),
], LONG_DESK(10, 11, 12, 13), air=0.45)
build('wolf-short', [
    ([('w-jacket', 1.4, 2.6, 'cut', 'low')], [('S', [('pack', 'THE PACK.', 'LEAD', 200)])]),
    ([('w-hand', 0.4, 2.0, 'impact', 'low'), ('w-hand', 2.2, 3.8, 'punch', dict(scale=1.3, origin={'x': 540, 'y': 900}))],
     [('L', [('custom', 'CUSTOM WOLF PATCH'), ('every', 'EVERY DETAIL SHARP')])]),
    ([('w-jacket', 3.0, 4.0, 'cut', 'low')], []),
    ([('w-jacket', 4.0, 5.4, 'impact', 'low'), ('w-cap', 0.4, 1.8, 'punch', 'low'), ('w-bag', 1.2, 3.0, 'punch', 'up')],
     [('S', [('jacket', 'JACKET.', None, 210), ('cap', 'CAP.', None, 240), ('backpack', 'BACKPACK.', None, 170)])]),
], SHORT_DESK(4), lead=0.3, air=0.5, tail=3.4)

# ======================================================================= BULL
build('bull-long', [
    ([('b-hand', 0.3, 1.8, 'cut', 'low')], [('H', 'RAW|POWER.*', 140)]),
    ([('b-hand', 1.8, 3.4, 'impact', 'low'), ('b-hand', 3.4, 4.4, 'punch', dict(scale=1.35, origin={'x': 540, 'y': 760}))],
     [('L', [('custom', 'CUSTOM BULL PATCH'), ('horns', 'THE HORNS')])]),
    ([('b-hand', 4.4, 5.6, 'punch', dict(scale=1.3, origin={'x': 540, 'y': 980})), ('b-hand', 5.6, 7.0, 'zoom', 'low')],
     [('L', [('muscle', 'THE MUSCLE'), ('bold', 'THE BOLD BORDER')])]),
    ([('b-cap', 5.0, 7.9, 'zoom', 'up')], [('H', 'EVERY DETAIL|IN ITS PLACE.*', 100)]),
    ([('b-hand', 0.6, 2.4, 'impact', 'low')], [('S', [('depth', 'DEPTH.', 'FEEL THE', 210)])]),
    ([('b-bag', 0.3, 2.6, 'impact', 'low'), ('b-bag', 2.6, 5.0, 'zoom', dict(interp=True, **LOW))], [('S', [('backpack', 'BACKPACK.', 'ON A', 170)])]),
    ([('b-cap', 5.0, 7.0, 'impact', 'up')], [('S', [('cap', 'CAP.', 'ON A', 240)])]),
    ([('b-jacket', 1.6, 4.0, 'impact', 'low'), ('b-jacket', 4.0, 7.0, 'zoom', dict(interp=True, **LOW))], [('S', [('sleeve', 'SLEEVE.', 'ON A JACKET', 200)])]),
], LONG_DESK(8, 9, 9, 10), air=0.8)
build('bull-short', [
    ([('b-hand', 0.3, 1.4, 'cut', 'low')], [('S', [('power', 'RAW POWER.', None, 170)])]),
    ([('b-hand', 1.6, 3.2, 'impact', 'low'), ('b-cap', 5.2, 6.8, 'punch', 'up')], [('L', [('custom', 'CUSTOM BULL PATCH'), ('every', 'EVERY DETAIL IN PLACE')])]),
    ([('b-bag', 1.0, 2.4, 'impact', 'low'), ('b-cap', 6.6, 7.9, 'punch', 'up'), ('b-jacket', 3.0, 4.6, 'punch', 'low')],
     [('S', [('backpack', 'BACKPACK.', None, 170), ('cap', 'CAP.', None, 240), ('sleeve', 'SLEEVE.', None, 210)])]),
], SHORT_DESK(3), lead=0.3, air=0.8, tail=3.6)

# ======================================================================= TIGER
build('tiger-long', [
    ([('t-hand', 1.6, 2.8, 'cut')], [('S', [('tiger', 'THE TIGER.', 'UNLEASH', 200)])]),
    ([('t-hand', 2.8, 4.0, 'impact'), ('t-handbf', 5.6, 6.6, 'punch', dict(scale=1.3, origin={'x': 540, 'y': 900})),
      ('t-handbf', 6.6, 7.6, 'punch', dict(scale=1.3, origin={'x': 540, 'y': 1100})), ('t-hand', 4.0, 5.4, 'zoom')],
     [('L', [('custom', 'CUSTOM TIGER PATCH'), ('stripes', 'THE STRIPES'), ('claws', 'THE CLAWS'), ('mountains', 'THE MOUNTAINS')])]),
    ([('t-jacket', 4.0, 7.0, 'zoom', 'low')], [('H', 'MADE TO|STAND OUT.*', 120)]),
    ([('t-hand', 1.6, 3.6, 'impact'), ('t-handbf', 5.6, 7.6, 'zoom', 'low')], [('S', [('close', 'UP CLOSE.', 'SEE IT', 200)])]),
    ([('t-bag', 1.0, 3.4, 'impact', 'up'), ('t-bag', 3.4, 6.0, 'zoom', dict(interp=True, **UP))], [('S', [('backpack', 'BACKPACK.', 'ON A', 170)])]),
    ([('t-cap', 0.6, 3.0, 'impact', 'up'), ('t-cap', 3.0, 6.0, 'zoom', 'up')], [('S', [('cap', 'CAP.', 'ON A', 240)])]),
    ([('t-jacket', 1.0, 3.5, 'impact', 'low'), ('t-jacket', 3.5, 6.5, 'zoom', dict(interp=True, **LOW))], [('S', [('sleeve', 'SLEEVE.', 'ON A JACKET', 200)])]),
], LONG_DESK(7, 9, 10, 11), air=0.4)
build('tiger-short', [
    ([('t-hand', 1.6, 2.8, 'cut')], [('S', [('tiger', 'THE TIGER.', 'UNLEASH', 200)])]),
    ([('t-hand', 2.8, 4.2, 'impact'), ('t-handbf', 5.6, 7.2, 'punch', 'low'), ('t-jacket', 5.0, 6.5, 'zoom', 'low')],
     [('L', [('custom', 'CUSTOM TIGER PATCH'), ('every', 'MADE TO STAND OUT')])]),
    ([('t-bag', 1.0, 2.4, 'impact', 'up'), ('t-cap', 0.6, 2.0, 'punch', 'up'), ('t-jacket', 2.0, 3.6, 'punch', 'low')],
     [('S', [('backpack', 'BACKPACK.', None, 170), ('cap', 'CAP.', None, 240), ('sleeve', 'SLEEVE.', None, 210)])]),
], SHORT_DESK(3), lead=0.3, air=0.4, tail=3.4)
