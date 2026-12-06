# Patch sets — Security, Horse, Bear (Dec 2026)

Six vertical videos (1080×1920, 30 fps, H.264, AAC, −14 LUFS), **unbranded for now** — the end card is
plain (SEND US YOUR DESIGN. + GET YOUR CUSTOM PATCH QUOTE pill, no logo / website). When the brand is
chosen, set `plain: false` on the card (or add a brand card) in `scripts/sets3-specs.py` and re-render.

| File | Composition | Length |
| --- | --- | --- |
| out/Security-Patch-40s.mp4 / -20s | SetSecurity40 / SetSecurity20 | 39.6 s / 19.5 s |
| out/Horse-Patch-40s.mp4 / -20s | SetHorse40 / SetHorse20 | 37.8 s / 19.6 s |
| out/Bear-Patch-40s.mp4 / -20s | SetBear40 / SetBear20 | 36.0 s / 21.4 s |

Engine: `src/markhor/drops/MarkhorAd.tsx` (light premium look, plain card). Specs: `scripts/sets3-specs.py`.

## Voiceover

Generated through the ElevenLabs API (key stored as an environment network secret for
api.elevenlabs.io — never in the repo): voice "Jack John - Conversational and Upbeat"
(7EzWGsX10sAS4c9m9cPf), eleven_multilingual_v2, stability 0.5, similarity 0.75, mp3 44.1 kHz 128 kbps
(192 kbps needs the Creator tier). Scripts and takes: `assets/source/sets3/audio/<set>-<len>.{txt,mp3}`.
The take is placed phrase by phrase with extra air (voBlocks); captions use `vo-<name>-placed.json`.

## Footage

The user's Flow clips (`assets/source/sets3/footage/`). The Security hand clip is letterboxed and the
Horse hand clip partly letterboxed with a "9:16" label in the band: both are blur-filled (patch kept whole).
Letterbox openings, the Security cap cross-fade and the frames with faces are not used. The Bear jacket is
the supplied still, cropped below the face, as a slow push-in plate.

## Sound — no music

Voiceover over daf, claps, unpitched vocal sounds, whooshes and fabric / patch foley; the bed ducks under the voice.
