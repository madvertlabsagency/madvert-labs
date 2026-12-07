# Quality Badges (qualitybadges.com) — Security / Horse / Bear ads

Six vertical videos (1080×1920, 30 fps, H.264, AAC, −14 LUFS): `out/QualityBadges-{Security,Horse,Bear}-{40s,20s}.mp4`.
Compositions `Qb{Security,Horse,Bear}{40,20}` (folder "Quality-Badges"); engine `src/qualitybadges/QbAd.tsx`;
specs `scripts/qb-sets-specs.py` (same cuts as `scripts/sets3-specs.py`; segments shared from `public/segments/sets3/`).

## Brand (taken from qualitybadges.com, 7 Dec 2026)

- Logo: `assets/images/logo/logo.png` from the site → `assets/source/qualitybadges/brand/logo.png`,
  `public/brand/qb-logo.png` (unaltered; the site's "logo-white.png" is the same black-wordmark file,
  so the logo sits on the light field).
- Colours (site CSS custom properties): primary #1e3a8a, primary-light #3b82f6, secondary #f59e0b,
  orange #f97316 (the logo's QB / needle), bg-light #f8fafc, bg-dark #0f172a.
- Type: Montserrat (headings; the site uses Montserrat + Rubik).
- CTA: the site's button "Get Custom Quote"; URL qualitybadges.com.

## Voice

The ElevenLabs takes of the patch sets plus one line "Quality Badges." (same voice and settings,
`assets/source/qualitybadges/audio/brand.mp3`) placed where the CTA phrase began; the logo card starts on it.
No music: daf, claps, unpitched vocal sounds and SFX under the voice.
