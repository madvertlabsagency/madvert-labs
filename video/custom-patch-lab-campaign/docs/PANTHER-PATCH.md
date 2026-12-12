# Panther Patch — Wolf / Bull / Tiger ads (40 s + 20 s)

Client: pantherpatch.com. Six 1080×1920 voiceover ads. Each one ends on the client's real quote funnel and a branded end card.

| Video | Length |
|---|---|
| out/Panther-Patch-Wolf-40s.mp4 | ~40 s |
| out/Panther-Patch-Wolf-20s.mp4 | ~20 s |
| out/Panther-Patch-Bull-40s.mp4 | ~38.5 s |
| out/Panther-Patch-Bull-20s.mp4 | ~19 s |
| out/Panther-Patch-Tiger-40s.mp4 | ~39 s |
| out/Panther-Patch-Tiger-20s.mp4 | ~20 s |

## Brand (from the client's website)
- Colours: ink #0A0A0B, volt #E3FF15, teal #0D9488 → #0F766E.
- Font: Outfit ExtraBold.
- Logo: the "P" tile from their site (unaltered) plus the typeset "PANTHER PATCH" wordmark.
- CTA: "GET MY FREE QUOTE" (their button text).
- Headline: their hero line, "See your real patch before we make the rest".

## Pipeline
```
python3 -I scripts/pp-sets-specs.py .
python3 -I scripts/conform-shots.py pantherpatch/<cut>
python3 -I scripts/conform-desk.py pantherpatch/<cut> src/pantherpatch/<cut>.json <walkthrough.mp4>
bash scripts/build-audio.sh pp-<cut> -14 -1.5
npx remotion render src/index.ts Pp<Set><40|20> out/Panther-Patch-<Set>-<len>s.mp4
```

## Audio
- Voice: ElevenLabs "Jack John" (eleven_multilingual_v2). Every take was checked with ASR.
- The bed is daf, claps, unpitched vocal sounds, SFX and foley. **No music.**

## Walkthrough recording
The client walkthrough is kept out of the repo, because its CRM part (from 47 s on) shows a person's name.

Only these clean phone-screen ranges are used, cropped `600:780:660:0` so the explainer tooltips stay out of frame:

| Range | Screen |
|---|---|
| 4.0–5.9 s | hero + step 1 |
| 12.0–14.9 s | quantity |
| 22.0–25.0 s | upload |
| 34.0–36.5 s | "quote request is in" |

# Panther Patch Meta ads — classic format (43 s + 20 s × Wolf / Bull / Tiger)

`out/Panther-Patch-Meta-{Wolf,Bull,Tiger}{43,20}.mp4`. Engine: `src/pantherpatch/PpMetaAd.tsx`. Spec generator: `scripts/pp-meta-specs.py`.

Each ad is built in the classic CPL / American Custom / FPP format, in this order:
1. Hook on the patch footage.
2. Every patch type on its own beat. The type photos are the client's own, from pantherpatch.com `/assets/types`, and the VO words pop up as chips.
3. Hats / jackets / bags slams.
4. The real desktop quote funnel in a browser frame.
5. Offer slams: 25 pieces, free artwork setup, free shipping to the lower 48.
6. End card.

## Voiceovers
- Supplied by the user: ElevenLabs "Mike Mills – Commercial Advertising".
- Files: `assets/source/pantherpatch/audio/meta-{long,short}.mp3`.
- Pauses are cut down to a breath with voBlocks: 0.05 s inside a sentence, 0.10 s between sentences.

## Audio bed
- Energetic daf at 128 bpm (`bedLevel` 0.8, duck 0.5), plus claps, unpitched vocal chops, doofs on each patch type, SFX and foley.
- **No music.**

## Funnel recording
The recording is kept out of the repo, because later in it there are an email, a phone number and local files.

Only these clean moments are used:

| Range | Screen |
|---|---|
| 0.0–1.05 s | type grid |
| 4.6–6.2 s | quantity |
| 16.2–17.0 s | artwork uploaded (email field still empty) |
| 7.0–8.4 s | "free Digital Mockup" panel |
| 0.0–1.0 s | hero headline |
