"""Markhor Patches — four Meta ads (Dec 2026).

    python3 -I scripts/mk-drops-specs.py .

Writes src/markhor/drops/{brand40,fast25,panther18,racing18}.json (+ <name>/edl.json for
scripts/conform-shots.py markhor/drops/<name>). Engine: src/markhor/drops/MarkhorAd.tsx.

  brand40    Premium brand commercial, long ElevenLabs VO (35.6 s) as the master clock.
  fast25     Fast showcase, short VO (20.5 s): per-word slams, quicker cuts.
  panther18  Panther PVC drop, no VO, 120 BPM: hand → DOOF drop on the jacket → cap → backpack → CTA.
  racing18   Retro Racing embroidered drop, same grammar: hand → jacket → cap → backpack → CTA.

Footage (assets/source/markhor/drops/lib/, links): the new Panther / Racing clips
(p-hand, p-jacket, p-cap, p-bag, r-hand, r-jacket, r-cap, r-cap2, r-bag, r-bagstill) and the
Markhor library (m-clips, f03). Ranges avoid generation artefacts: p-cap after 2.6 s (cap
turns away), p-jacket 1.0–2.5 s (hand in frame), r-hand 1.8–2.5 s (patch flip), r-cap /
r-cap2 / r-bag 2.8–3.6 s (morph). Not used: m7/m11/m14/m17/m18 (another client), m9/m12/m15
(jewellery), m13, m16, m25 after 0.85 s (real-brand logos), w01–w04 (website: no funnel).
Word times: src/markhor/drops/vo-{brand,fast}.json (forced alignment; the patch-type and
audience lists measured from the energy envelope + per-word ASR).
"""
import json
import os
import sys

ROOT = sys.argv[1]
FPS = 30
fr = lambda t: int(round(t * FPS))  # noqa: E731


def timeline(cuts, end):
    out = []
    for i, c in enumerate(cuts):
        t, sid, src, a, b, tr = c[:6]
        extra = dict(c[6]) if len(c) > 6 else {}
        t1 = cuts[i + 1][0] if i + 1 < len(cuts) else end
        out.append(dict(id=sid, source=f'{src}.mp4', **{'from': fr(t)}, frames=fr(t1) - fr(t), srcIn=a, srcOut=b, trans=tr,
                        interp=extra.pop('interp', False), **extra))
    return out


def H(t0, t1, lines, top=270, size=100):
    return dict(type='head', **{'from': fr(t0)}, to=fr(t1), top=top, size=size,
                lines=[[dict(t=w[0], at=fr(w[1]), hi=len(w) > 2 and w[2]) for w in l] for l in lines])


def L(t0, t1, text):
    return dict(type='label', **{'from': fr(t0)}, to=fr(t1), text=text)


def SLAM(t0, t1, word, size=170, top=270, sub=None):
    return dict(type='slam', **{'from': fr(t0)}, to=fr(t1), text=word, size=size, top=top, sub=sub)


def MAT(t0, t1, word, idx):
    return dict(type='material', **{'from': fr(t0)}, to=fr(t1), text=word, idx=idx, of=5)


def card(t0, lines, cta, cta_t, size=84):
    """lines: [[(word, t_abs, hi?)]] — card-local frames are computed from t0."""
    return {'from': fr(t0), 'lines': [[[w[0], fr(w[1] - t0)] + ([True] if len(w) > 2 else []) for w in l] for l in lines],
            'cta': cta, 'ctaAt': fr(cta_t - t0), 'urlAt': fr(cta_t - t0) + 10, 'size': size}


def write(name, d):
    os.makedirs(os.path.join(ROOT, f'src/markhor/drops/{name}'), exist_ok=True)
    json.dump(d, open(os.path.join(ROOT, f'src/markhor/drops/{name}.json'), 'w'), indent=1)
    json.dump(dict(fps=FPS, shots=d['shots']), open(os.path.join(ROOT, f'src/markhor/drops/{name}/edl.json'), 'w'), indent=1)
    print(f'{name}: {d["durationInFrames"] / FPS:.2f} s · {len(d["shots"])} shots')


LOW = dict(y=110, scale=1.13)   # macro shots under type: push the patch below the type band
UP = dict(y=50, scale=1.07)

# ====================================================================== 01 BRAND (35.6 s VO)
END, REV, CARD = 38.2, 31.5, 32.95
shots = timeline([
    (0.00, 'a01', 'p-hand', 0.30, 2.30, 'cut', dict(LOW, drift=[1.0, 1.05])),            # Still printing your brand on everything?
    (2.30, 'a02', 'r-hand', 2.60, 4.80, 'impact', dict(LOW, drift=[1.0, 1.05])),         # something people can actually feel
    (4.98, 'a03', 'p-jacket', 4.00, 5.40, 'impact', dict(drift=[1.5, 1.1], origin={'x': 540, 'y': 860})),  # a custom patch turns
    (6.45, 'a04', 'r-jacket', 5.00, 6.80, 'whip', dict(drift=[1.0, 1.06])),              # a plain jacket into a statement
    (8.28, 'a05', 'p-cap', 0.00, 0.80, 'punch', UP),                                     # a cap
    (9.10, 'a06', 'r-cap', 3.70, 4.70, 'whip', dict(UP, drift=[1.0, 1.04])),             # into a signature
    (10.08, 'a07', 'm25', 0.00, 0.85, 'punch', dict(interp=True, drift=[1.05, 1.0])),    # and a uniform
    (11.27, 'a08', 'm22', 5.50, 7.50, 'zoom', dict(drift=[1.0, 1.05])),                  # into a brand people recognize
    (13.30, 'a09', 'p-bag', 0.00, 1.80, 'impact', dict(LOW)),                            # from bold PVC
    (15.15, 'a10', 'r-hand', 4.20, 5.70, 'punch', dict(LOW)),                            # detailed embroidery
    (16.62, 'a11', 'm3', 0.60, 1.30, 'punch'),                                           # premium chenille
    (17.25, 'a12', 'm10', 4.10, 4.90, 'punch'),                                          # woven
    (17.95, 'a13', 'm20', 5.50, 6.40, 'punch'),                                          # and leather patches
    (19.18, 'a14', 'm23', 5.40, 7.60, 'dissolve', dict(drift=[1.0, 1.06])),              # there's a finish for every idea
    (21.22, 'a15', 'm22', 1.40, 2.50, 'whip'),                                           # streetwear labels
    (22.36, 'a16', 'm3', 5.50, 6.70, 'whip'),                                            # sports teams
    (23.48, 'a17', 'm22', 2.75, 3.80, 'whip'),                                           # businesses
    (24.45, 'a18', 'm6', 0.20, 1.80, 'slide'),                                           # and creators
    (25.90, 'a19', 'm26', 0.10, 1.00, 'punch'),                                          # who care about the details
    (26.75, 'a20', 'm29', 0.10, 1.20, 'dissolve'),                                       # because the right patch
    (27.75, 'a21', 'm1', 2.50, 3.70, 'cut'),                                             # doesn't just sit
    (28.75, 'a22', 'm24', 2.80, 3.70, 'cut'),                                            # on your product
    (29.55, 'a23', 'p-jacket', 6.00, 7.90, 'impact', dict(interp=True, drift=[1.0, 1.1])),  # it becomes part of your identity
], REV)
text = [
    H(0.00, 2.25, [[('STILL', 0.05), ('PRINTING', 0.30)], [('YOUR', 0.68), ('BRAND?', 0.77, True)]], size=100, top=260),
    H(2.30, 4.92, [[('SOMETHING', 2.67)], [('PEOPLE', 3.02), ('CAN', 3.34)], [('FEEL.', 3.99, True)]], size=96, top=250),
    L(6.45, 8.25, 'JACKETS'), L(8.28, 10.05, 'CAPS'), L(10.08, 11.24, 'UNIFORMS'),
    H(11.27, 13.25, [[('A', 11.25), ('BRAND', 11.31)], [('PEOPLE', 11.74), ('RECOGNIZE.', 12.08, True)]], size=92, top=260),
    MAT(13.84, 15.12, 'PVC', 1), MAT(15.15, 16.59, 'EMBROIDERED', 2), MAT(16.62, 17.22, 'CHENILLE', 3),
    MAT(17.25, 17.92, 'WOVEN', 4), MAT(17.95, 19.15, 'LEATHER', 5),
    H(19.18, 21.18, [[('A', 19.37), ('FINISH', 19.41), ('FOR', 19.80)], [('EVERY', 20.06), ('IDEA.', 20.40, True)]], size=92, top=260),
    L(21.38, 22.33, 'STREETWEAR LABELS'), L(22.36, 23.45, 'SPORTS TEAMS'), L(23.48, 24.42, 'BUSINESSES'), L(24.45, 25.87, 'CREATORS'),
    H(26.75, 29.50, [[('THE', 26.98), ('RIGHT', 27.06)], [('PATCH.', 27.36, True)]], size=110, top=260),
    H(29.55, 31.45, [[('PART', 30.03), ('OF', 30.29), ('YOUR', 30.38)], [('IDENTITY.', 30.53, True)]], size=96, top=260),
]
write('brand40', dict(
    fps=FPS, durationInFrames=fr(END), style='premium', vo='brand', voPath='assets/source/markhor/drops/audio/vo-brand.mp3', voFile='mk-brand40',
    shots=shots, desk=[], text=text,
    reveal=dict(**{'from': fr(REV)}, to=fr(CARD), lines=[]),
    card=card(CARD, [[('YOUR', 33.35), ('DESIGN.', 33.46, True)], [('OUR', 34.0), ('CRAFT.', 34.2, True)]], 'GET YOUR CUSTOM PATCH QUOTE', 34.78, size=130),
    capsOff=[[0, fr(4.95)], [fr(REV), fr(END)]], flashes=[], shakes=[],
    music=[[0.0, 4.98, 'intro'], [4.98, 13.30, 'groove'], [13.30, 19.18, 'drop'], [19.18, 26.75, 'drop2'],
           [26.75, REV, 'half'], [REV, CARD, 'reveal'], [CARD, END, 'outro']],
    foley={'a01': 'pvc', 'a02': 'handle', 'a03': 'fabric', 'a04': 'fabric', 'a05': 'cap', 'a06': 'cap', 'a07': 'fabric',
           'a08': 'fabric', 'a09': 'pvc', 'a10': 'handle', 'a11': 'brush', 'a12': 'fabric', 'a13': 'leather', 'a14': 'paper',
           'a15': 'fabric', 'a16': 'fabric', 'a17': 'fabric', 'a18': 'paper', 'a19': 'machine', 'a20': 'machine', 'a21': 'machine',
           'a22': 'machine', 'a23': 'fabric'},
    drops=[4.98, 13.30, REV]))

# ====================================================================== 02 FAST (20.5 s VO)
END, REV, CARD = 23.0, 15.40, 16.85
shots = timeline([
    (0.00, 'b01', 'r-cap', 0.00, 0.60, 'cut', UP),                                       # Your logo
    (0.50, 'b02', 'p-cap', 0.30, 0.90, 'cut', UP),                                       # deserves
    (1.00, 'b03', 'm2', 0.20, 0.90, 'punch'),                                            # more than another
    (1.50, 'b04', 'f03', 4.10, 4.90, 'whip'),                                            # print.
    (2.50, 'b05', 'p-hand', 2.00, 3.60, 'impact', dict(LOW, drift=[1.0, 1.06])),         # Make it a custom patch.
    (4.15, 'b06', 'p-bag', 0.20, 0.90, 'impact', LOW),                                   # PVC
    (5.01, 'b07', 'r-hand', 4.50, 5.30, 'punch', LOW),                                   # embroidery
    (5.79, 'b08', 'm3', 1.00, 1.70, 'punch'),                                            # chenille
    (6.53, 'b09', 'm10', 4.10, 4.70, 'punch'),                                           # woven
    (7.13, 'b10', 'm28', 5.40, 6.40, 'punch'),                                           # or leather
    (8.05, 'b11', 'm24', 0.20, 1.20, 'whip'),                                            # bring your design
    (8.90, 'b12', 'm24', 5.50, 6.80, 'impact'),                                          # to life
    (10.00, 'b13', 'r-jacket', 5.00, 5.70, 'impact'),                                    # jackets
    (10.76, 'b14', 'p-cap', 0.00, 0.60, 'punch', UP),                                    # caps
    (11.32, 'b15', 'r-bag', 0.30, 1.00, 'punch', UP),                                    # bags
    (12.04, 'b16', 'm25', 0.00, 0.85, 'punch', dict(interp=True)),                       # and uniforms
    (12.95, 'b17', 'm26', 0.10, 0.50, 'cut'),                                            # small
    (13.30, 'b18', 'm21', 0.20, 0.60, 'cut'),                                            # details
    (13.83, 'b19', 'r-jacket', 6.40, 7.90, 'impact', dict(drift=[1.0, 1.08])),           # make a big statement
], REV)
text = [
    SLAM(0.00, 1.47, 'YOUR LOGO', size=150),
    SLAM(1.50, 2.47, 'PRINT?', size=190, sub='MORE THAN ANOTHER'),
    SLAM(2.55, 4.12, 'CUSTOM PATCH.', size=140, sub='MAKE IT A'),
    SLAM(4.18, 4.98, 'PVC.', size=230), SLAM(5.04, 5.76, 'EMBROIDERY.', size=130), SLAM(5.82, 6.50, 'CHENILLE.', size=160),
    SLAM(6.56, 7.10, 'WOVEN.', size=190), SLAM(7.16, 8.02, 'LEATHER.', size=170),
    SLAM(8.10, 9.95, 'TO LIFE.', size=190, sub='BRING YOUR DESIGN'),
    SLAM(10.15, 10.73, 'JACKETS.', size=170), SLAM(10.79, 11.29, 'CAPS.', size=210), SLAM(11.35, 12.01, 'BAGS.', size=210),
    SLAM(12.07, 12.92, 'UNIFORMS.', size=160),
    SLAM(13.86, 15.35, 'BIG STATEMENT.', size=130, sub='SMALL DETAILS'),
]
write('fast25', dict(
    fps=FPS, durationInFrames=fr(END), style='aggressive', vo='fast', voPath='assets/source/markhor/drops/audio/vo-fast.mp3', voFile='mk-fast25',
    shots=shots, desk=[], text=text,
    reveal=dict(**{'from': fr(REV)}, to=fr(CARD), lines=[]),
    card=card(CARD, [[('CUSTOM', 17.0), ('PATCHES.', 17.2)], [('YOUR', 17.5), ('WAY.', 17.7, True)]], 'GET YOUR QUOTE TODAY', 19.66, size=90),
    capsOff=[[fr(REV), fr(END)]],
    flashes=[fr(2.50), fr(4.15), fr(10.00), fr(13.83)], shakes=[fr(2.50), fr(4.15), fr(10.00), fr(13.83)],
    music=[[0.0, 2.50, 'hook'], [2.50, 8.05, 'drop'], [8.05, 10.00, 'groove'], [10.00, REV, 'drop2'],
           [REV, CARD, 'reveal'], [CARD, END, 'outro']],
    foley={'b02': 'cap', 'b05': 'pvc', 'b06': 'pvc', 'b07': 'handle', 'b08': 'brush', 'b09': 'fabric', 'b10': 'leather',
           'b11': 'paper', 'b12': 'machine', 'b13': 'fabric', 'b14': 'cap', 'b15': 'fabric', 'b16': 'fabric', 'b19': 'fabric'},
    drops=[2.50, 10.00, REV]))


# ====================================================================== 03 / 04 — 18 s beat drops (120 BPM, no VO)
def drop18(name, cuts, text, card_lines, cta, foley, card_size=130):
    END, CARD = 18.0, 15.0
    doofs = [3.0, 7.0, 11.0, CARD]
    write(name, dict(
        fps=FPS, durationInFrames=fr(END), style='aggressive', bpm=120, vo=None, voFile=f'mk-{name}',
        shots=timeline(cuts, CARD), desk=[], text=text,
        card=card(CARD, card_lines, cta, CARD + 0.75, size=card_size),
        flashes=[fr(x) for x in doofs[:3]], shakes=[fr(x) for x in doofs],
        music=[[0.0, 3.0, 'tension'], [3.0, 7.0, 'drop'], [7.0, 11.0, 'hook'], [11.0, 14.0, 'drop2'], [14.0, CARD, 'build'], [CARD, END, 'outro']],
        drops=[3.0, CARD], doofs=doofs, chops=[7.0, 9.0], foley=foley))


drop18('panther18', [
    (0.00, 'p01', 'p-hand', 0.30, 1.90, 'cut', dict(LOW, drift=[1.0, 1.04])),
    (1.50, 'p02', 'p-hand', 2.20, 3.40, 'zoom', dict(LOW, drift=[1.0, 1.03])),
    (2.50, 'p03', 'p-hand', 5.50, 6.10, 'punch', dict(scale=1.15)),
    (3.00, 'p04', 'p-jacket', 4.00, 5.10, 'impact', dict(drift=[1.6, 1.12], origin={'x': 540, 'y': 860})),   # DROP — match cut
    (4.00, 'p05', 'p-jacket', 5.10, 6.10, 'punch', dict(y=60, scale=1.06)),
    (5.00, 'p06', 'p-jacket', 6.00, 7.90, 'zoom', dict(interp=True, drift=[1.0, 1.08])),
    (7.00, 'p07', 'p-cap', 0.00, 1.00, 'impact', dict(drift=[1.0, 1.05])),                                     # cap
    (8.00, 'p08', 'p-cap', 1.00, 1.90, 'whip'),
    (9.00, 'p09', 'p-cap', 1.90, 2.50, 'punch', dict(scale=1.12)),
    (9.50, 'p10', 'p-hand', 6.20, 7.90, 'zoom', dict(drift=[1.0, 1.06])),
    (11.00, 'p11', 'p-bag', 0.00, 1.00, 'impact', dict(drift=[1.0, 1.05])),                                    # backpack
    (12.00, 'p12', 'p-jacket', 7.00, 7.30, 'cut', dict(scale=1.25)),
    (12.25, 'p13', 'p-cap', 0.40, 0.70, 'cut', dict(scale=1.15)),
    (12.50, 'p14', 'p-hand', 4.00, 4.30, 'cut', dict(scale=1.1)),
    (12.75, 'p15', 'p-bag', 3.60, 7.90, 'zoom', dict(interp=True, drift=[1.0, 1.03])),
], [
    H(0.15, 1.45, [[('YOUR', 0.2), ('DESIGN.', 0.5, True)]], size=110, top=270),
    H(1.50, 2.45, [[('YOUR', 1.55), ('PATCH.', 2.0, True)]], size=110, top=270),
    SLAM(4.00, 6.95, 'JACKET.', size=170, top=240, sub='ON YOUR'),
    SLAM(12.75, 14.95, 'BACKPACK.', size=150, top=240, sub='ON YOUR'),
], [[('MADE', 6), ('TO', 8)], [('STAND', 10), ('OUT.', 12, True)]], 'GET YOUR CUSTOM PATCHES',
    {'p01': 'pvc', 'p02': 'handle', 'p04': 'fabric', 'p05': 'fabric', 'p06': 'fabric', 'p07': 'cap', 'p08': 'cap', 'p10': 'pvc',
     'p11': 'fabric', 'p15': 'fabric'})

drop18('racing18', [
    (0.00, 'r01', 'r-hand', 0.20, 1.75, 'cut', dict(LOW, drift=[1.0, 1.04])),
    (1.50, 'r02', 'r-hand', 2.60, 3.80, 'zoom', dict(LOW, drift=[1.0, 1.03])),
    (2.50, 'r03', 'r-hand', 5.00, 5.60, 'punch', dict(scale=1.15)),
    (3.00, 'r04', 'r-jacket', 3.50, 4.50, 'impact', dict(drift=[1.6, 1.12], origin={'x': 560, 'y': 860})),   # DROP — match cut
    (4.00, 'r05', 'r-jacket', 4.50, 5.50, 'punch', dict(y=60, scale=1.06)),
    (5.00, 'r06', 'r-jacket', 5.50, 7.90, 'zoom', dict(interp=True, drift=[1.0, 1.08])),
    (7.00, 'r07', 'r-cap', 0.00, 1.00, 'impact', dict(drift=[1.0, 1.05])),                                     # cap
    (8.00, 'r08', 'r-cap', 3.70, 4.70, 'whip'),
    (9.00, 'r09', 'r-cap2', 4.00, 4.50, 'punch', dict(scale=1.1)),
    (9.50, 'r10', 'r-cap', 5.50, 7.20, 'zoom', dict(drift=[1.0, 1.06])),
    (11.00, 'r11', 'r-bag', 0.00, 1.00, 'impact', dict(drift=[1.0, 1.05])),                                    # backpack
    (12.00, 'r12', 'r-jacket', 7.00, 7.30, 'cut', dict(scale=1.2)),
    (12.25, 'r13', 'r-cap', 6.00, 6.30, 'cut', dict(scale=1.15)),
    (12.50, 'r14', 'r-hand', 6.50, 6.80, 'cut', dict(scale=1.1)),
    (12.75, 'r15', 'r-bagstill', 0.00, 3.00, 'zoom', dict(drift=[1.12, 1.0], origin={'x': 540, 'y': 800})),
], [
    H(0.15, 1.45, [[('SMALL', 0.2), ('DETAILS.', 0.5, True)]], size=110, top=270),
    H(1.50, 2.45, [[('BIG', 1.55), ('IMPACT.', 1.9, True)]], size=110, top=270),
    SLAM(4.00, 6.95, 'JACKET.', size=170, top=240, sub='ON YOUR'),
    SLAM(12.75, 14.95, 'BACKPACK.', size=150, top=240, sub='ON YOUR'),
], [[('CUSTOM', 6), ('PATCHES.', 8)], [('YOUR', 10), ('WAY.', 12, True)]], 'GET YOUR QUOTE TODAY',
    {'r01': 'handle', 'r02': 'handle', 'r04': 'fabric', 'r05': 'fabric', 'r06': 'fabric', 'r07': 'cap', 'r08': 'cap', 'r10': 'cap',
     'r11': 'fabric', 'r15': 'fabric'}, card_size=90)

# caption word times for the measured lists (forced alignment fell back to syllable weights there)
FIX = {'brand': {'From': 13.36, 'bold': 13.55, 'PVC': 13.86, 'and': 14.6, 'detailed': 14.76, 'embroidery': 15.2, 'to': 15.94,
                 'premium': 16.16, 'chenille,': 16.7, 'woven': 17.28, 'leather': 17.98, 'patches.': 18.34,
                 'For': 21.26, 'streetwear': 21.4, 'labels,': 21.9, 'sports': 22.4, 'teams,': 22.8, 'businesses,': 23.52,
                 'creators': 24.5, 'who': 24.9, 'care': 25.32, 'about': 25.5, 'the': 25.76, 'details.': 25.97,
                 'Markhor': 31.62, 'Patches.': 32.08},
       'fast': {'PVC,': 4.18, 'embroidery,': 5.04, 'chenille,': 5.82, 'woven': 6.56, 'or': 7.16, 'leather.': 7.3,
                'Markhor': 15.52, 'Patches.': 15.94}}
for v, fix in FIX.items():
    p = os.path.join(ROOT, f'src/markhor/drops/vo-{v}.json')
    d = json.load(open(p))
    for ph in d['phrases']:
        if ph['method'] != 'forced-alignment':
            for w in ph['words']:
                w['start'] = fix.get(w['w'], w['start'])
            for i, w in enumerate(ph['words']):
                w['end'] = ph['words'][i + 1]['start'] - 0.02 if i + 1 < len(ph['words']) else ph['end']
            ph['method'] = 'measured'
    json.dump(d, open(p, 'w'), indent=1)
