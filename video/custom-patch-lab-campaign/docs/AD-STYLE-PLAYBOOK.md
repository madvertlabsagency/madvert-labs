# Ad Style Playbook — energetic VO ads with kinetic type + real funnel

Use this to make vertical social ads for **any business** in the same style as the Panther Patch / American Custom / FPP Meta ads. Each ad pairs:
- an energetic voiceover,
- word-synced captions,
- kinetic slams and headlines,
- a dark premium background with a brand-colour accent,
- hard and fast cuts on the spoken words,
- the brand's real website funnel shown step by step,
- a branded end card,
- percussion only: daf, claps, SFX. No music.

Reference renders: `out/Panther-Patch-Meta-{Wolf,Bull,Tiger}{43,20}.mp4`.
Reference code (reuse it; don't rebuild it):

| What | File |
|---|---|
| Engine | `src/pantherpatch/PpMetaAd.tsx` + pieces in `src/pantherpatch/PpAd.tsx` |
| Spec generator (timeline from VO word times) | `scripts/pp-meta-specs.py` |
| Audio bed | `scripts/fpp_ads_audio.py` (via `scripts/sound-design-<name>.py`) |

To make a new brand:
1. Copy `PpAd.tsx` and `PpMetaAd.tsx` into `src/<brand>/`.
2. Swap the brand tokens (§2).
3. Copy `pp-meta-specs.py` and change the phrase map, footage, funnel moments and type list.

---

## 0. Hard rules (non-negotiable)
1. **No music, ever.** The bed is daf (dum / tak / ka), hand claps, unpitched vocal sounds ("hup", "hah", whispers, inhales), SFX and foley. This holds even if a brief asks for music.
2. **Logos:** use the client's logo file exactly as supplied. Never recolour, redraw or restyle it. A typeset wordmark next to it is fine only if their site does the same.
3. **Claims:** only use claims the client's own website makes (MOQ, turnaround, free shipping, mockups…). Quote them nearly word for word. Leave out anything you can't find on their site and flag it to the user (e.g. "3D puff" was not offered, so it was dropped).
4. **Privacy:**
   - Screen recordings often show emails, phone numbers, names, CRM data or desktop files. Use only the clean moments.
   - Keep the recording out of the git repo; store it in the scratchpad.
   - Never show a filled contact form.
5. **Safe zones** (1080×1920):
   - No text above y≈230 or below y≈1560.
   - Keep text off the product / patch face.
   - Captions sit at y 1400 (y 1500 while the funnel is on screen).
6. **Verify before you deliver:**
   - Look at the source assets first.
   - Render, then look at stills from every section.
   - Run QC (§9).
7. **Audio:** soft rather than harsh, loudness-normalised to −14 LUFS, true peak −1.5 dBTP.

---

## 1. Format and structure

- 1080×1920, 30 fps, H.264. Two lengths per creative: **~43 s (long)** and **~20 s (short)**.
- The whole timeline is driven by the voiceover's word timings. **Every cut, slam, chip and step change lands on a spoken word.**

### Long (~43 s) beat sheet
| Section | VO (example) | Visual |
|---|---|---|
| Hook 0–4 s | "Your logo deserves more than a sticker. [Brand] makes it real." | Product footage, 2 shots. Headline slams in word by word, last word on the highlight strip. |
| Product types ~4–21 s | "Embroidered — bold thread, classic look. Chenille — …" (6 types × ~2.8 s) | **Type cards**: "01 / 06" counter, giant title, the client's own product photo on a light card, 2 chips that pop on the describing words. A DOOF and a flash on every new type. |
| Use cases ~21–25 s | "Hats, jackets, bags, uniforms. Your team, your brand, your crew." | One footage cut per noun, each with a full-width **slam** word (HATS. JACKETS. …). |
| Funnel ~25–34 s | "Here's how it works: pick…, choose…, upload…, get a free mockup…, see your real … before…" | **Desk block**: browser window with the real site, step title + progress dots above, tap rings on clicks. One step per spoken step. |
| Offer ~34–39 s | "From just 25 pieces. Free artwork setup. Free shipping…" | Footage + slams with small sub-labels (FROM JUST / 25 PIECES.). |
| End card ~39–44 s | "[Brand]. Get your free quote today!" | Logo + wordmark, brand promise line, CTA pill on "get", URL on "quote". |

### Short (~20 s) beat sheet
| Section | VO (example) | Visual |
|---|---|---|
| Rapid types 0–4 s | "Embroidered. Chenille. PVC. Woven. Leather." | Type card per word (~0.7 s each), no chips. |
| Promise 4–7 s | "Any patch, any style. Made from your logo." | Footage cuts + 2 slams + headline. |
| Funnel 7–14 s | "Upload your artwork, get a free mockup in 24 hours and see your real patch before we make the rest." | Desk block with 3 steps. |
| Offer 14–15 s | "From just 25 pieces." | One slam on footage. |
| End card 15–19 s | "[Brand]. Get your free quote today!" | As in the long cut. |

---

## 2. Visual system (brand tokens — swap these per client)

Take every token from the **client's own website** (CSS variables, fonts, button text).

| Token | Panther Patch example | Role |
|---|---|---|
| `INK` | #0A0A0B | Background, dark text on the accent |
| `INK2` | #1B1C1F | Glow centre of the background |
| `ACCENT` (volt) | #E3FF15 | Eyebrows, underline bars, current caption word, progress dots, CTA pill, chips |
| `HIGHLIGHT` gradient | teal #0D9488 → #0F766E | Strip behind the highlighted headline word (white text on it) |
| `WHITE` | #FFFFFF | Headlines, slams, caption words |
| Font | Outfit 800 (their wordmark face) | Everything: weight 800, slight italic lean `skewX(-6deg)` |
| CTA text | "GET MY FREE QUOTE" (their button) | End card pill |
| URL | pantherpatch.com | End card + browser bar |

Rules for picking the tokens:
- Pick **one loud accent** from the brand, plus **one darker highlight colour** that white text reads well on.
- If the brand is light (white or blue), use the light variant: white field, navy type. See `src/qualitybadges/QbAd.tsx` and `src/markhor/drops/MarkhorAd.tsx`.

**Background (DarkField):**
- Radial gradient `INK2 → INK`.
- A soft accent glow ellipse near the top, breathing ±4% (sin, period ~4 s).
- A skewed (−6°) diagonal light streak near y 1600, sliding continuously, plus a thin accent line at y 1760.
- Film grain at 3%.
- Footage gets a 0.5 shade and a vignette.

---

## 3. Kinetic typography components (exact behaviour)

All springs use Remotion `spring()`. Frames are at 30 fps.

| Component | Where | Motion |
|---|---|---|
| **Headline** | Top band (y 250), 100–140 px | Each word appears **on its spoken frame**: spring (damping 15, stiffness 260, mass 0.6), rises from +0.5em, scales 1.25→1. One word per line carries the highlight strip, which wipes in left→right (scaleX 0→1 over 6 f). Exits 5 f before the end: −30 px and fade. |
| **Slam** | Top band, 150–240 px (auto-fit to the width) | Single big word with a full stop ("BAGS."). Spring (damping 11, stiffness 320, mass 0.55), scale 1.45→1, `skewX(-6deg)`, hard shadow `5px 5px 0 INK`. Optional small accent **sub-label** above it ("ON A", "FROM JUST"), letter-spacing 0.18em. Accent underline bar grows to 300 px. Exit: last 3 f, fade + scale +0.1. A soft dark radial blob behind it keeps it readable on footage. |
| **Top label** | y 290 | Dark frosted pill: accent bar on the left + 54 px label ("CUSTOM WOLF PATCH"). Fades in over 7 f, slides down 24 px. |
| **Type card** | Full screen | Shows a "01 / 06" counter (accent, 0.4em tracking) and a giant title (scale 1.5→1). The product photo sits on a light rounded card (radius 44, accent outline glow) that springs up 160 px, scales 0.8→1, rotates −4°→0 and slowly pushes in 7% while on screen. An accent light sweep runs behind it. **Chips** below pop on their words: accent-filled, then outlined, alternating. |
| **Captions** | y 1400 (y 1500 during the funnel) | Dark plate (rgba INK 0.86, radius 18). Max 6 words per chunk. Upcoming words show at 35% opacity, spoken words at 100%. **The current word is in the accent colour at scale 1.06.** Captions turn off during type cards (the chips carry the words) and on the end card. |
| **Wipe** | Section changes | A clip-path diagonal reveal over 6–8 f, led by a skewed accent bar with a glow. |
| **FlashShake** | Big beats | White radial flash (screen blend, 5 f) on each type card. Camera shake (9 f decay, ±14 px) on slams ≥200 px. |
| **End card** | Last ~4.5 s | Logo tile (spring scale 0.86→1, slow breathe) + wordmark, accent underline sweep, then a 2–3-line promise (the brand's own hero line) word by word with one highlighted word. CTA pill springs in on "get" with a nudging arrow and a shine sweep. URL fades up on "quote". |

**Copy style:** ALL CAPS on screen, short, a full stop on slams ("JACKET." "25 PIECES."), and one highlighted word per headline.

---

## 4. Editing rhythm and energy

- **Cut on the word.** When a phrase lists things ("hats, jackets, bags"), give each noun its own shot, cut 0.05 s before the word.
- Typical shot length 0.6–2.5 s. Nothing static for more than ~2.5 s: use a slow push (zoom 1→1.07), drift or punch-in.
- Transitions rotate between `impact` (thump), `punch` (zoom 1.3–1.35 on a detail), `whip`, `zoom` and `cut`. Use a `whip` / `zoom` with a whoosh into new sections.
- Punch-ins point at the detail being named ("the icy eyes" → zoom on the eyes; "the stars" → zoom on the stars).
- Avoid in footage: faces, letterbox bars, third-party brand logos, AI artefacts. Letterboxed clips get a blur-fill background (blurred, darkened copy behind the sharp band) so the product stays whole.

---

## 5. Funnel walkthrough ("how it works")

Show the **brand's real website**:
- **Desktop recording:** in a browser window. Traffic-light dots, a URL pill with a lock icon showing the brand domain, radius 26, deep shadow + accent glow.
- **Mobile recording:** in a phone frame (radius 64, 16 px bezel).

Above the window:
- Accent eyebrow "— GET YOUR FREE QUOTE —".
- Progress dots: the active dot is a 76 px pill, done dots are accent-coloured, the rest at 18% white.
- The **step title** in white, 6° lean, changing on the spoken step ("PICK YOUR PATCH TYPE", "CHOOSE YOUR QUANTITY", "UPLOAD YOUR ARTWORK", "FREE MOCKUP IN 24 HOURS", "SEE YOUR REAL PATCH FIRST").

Window behaviour:
- Rises in with a spring (+260 px, scale 0.92→1).
- Each step is its own **crop of the funnel card only**: no OS taskbar, no "Activate Windows" watermark, no browser chrome from the recording.
- Each step is retimed to fill its spoken window.
- The window animates its size between crops over 8 f, with a slow 3.5% push-in.
- **Tap rings** on real clicks: an accent ring expands from the click point, the dot presses in.
- SFX: whoosh into the funnel, UI click on every step change, a double tick when a file is added.

How to pick moments from the recording:
- Scrub it at 0.2 s steps and pick 0.8–1.6 s clean windows **before** the page scrolls or jumps.
- Never use moments that show personal data (typed email, phone, name, file dialogs, CRM).
- Use the "thank you / request received" screen only if it shows no customer name or quote code.

---

## 6. Voiceover

- **Energetic commercial read.** In ElevenLabs:
  - A commercial / advertising male voice ("Mike Mills – Commercial Advertising" worked well).
  - Stability ~0.30–0.50, similarity 0.75, style 0.3–0.45, speaker boost on, speed ~1.05–1.1.
  - Calm settings (stability 0.5, style 0) sound slow and flat.
- **Script shape:**
  - Hook.
  - Each product type as "**Type.** two-beat description." (e.g. "Chenille. Thick, soft, varsity style.").
  - Use cases.
  - "Here's how it works: pick…, choose…, upload…".
  - The offer, in the brand's own claims.
  - "[Brand]. Get your free quote today!"
  - Long ≈ 105 words, short ≈ 48 words.
- **Kill the pauses:**
  - Get phrase and word timings with `scripts/vo-timing.py <audio> <phrases.txt> <out.json> -45 0.18` (one line per spoken phrase; adjust lines until the phrase count matches).
  - Re-place the take phrase by phrase (`voBlocks`). Gaps: **0.05 s inside a sentence, 0.10 s between sentences.**
  - Captions must use the **placed** timings (`vo-…-placed.json`).
- ASR-check every take (and the final mix) so no word is slurred or wrong.

---

## 7. Sound design (no music)

- **Daf groove** at 128 bpm (16-step patterns):

  | Pattern | Steps |
  |---|---|
  | hook | `DkkTkDkTDkkTkDTk` |
  | drop | `D.k.T.kkD.k.T.k.` |
  | drop2 | `D.kTk.T.D.kTk.Tk` |
  | groove | `D...T..kD.k.T...` |

  Claps on 2 and 4 in the busy sections.
- **Section map:** hook → drop (types) → drop2 (use cases) → groove (funnel) → drop2 (offer) → outro (end card).
- Bed level ≈ −2 dB under the voice. It ducks ~50% under speech, so the energy stays up between words.
- **DOOF on every product reveal:** doubled daf dum + low thump + soft boom + a "hah" exhale.
- **Drops** (into the types, the funnel and the end card): air swell + inhale + 0.1 s silence gap, then the hit.
- **Accents:**
  - Slams: daf dum + tak + whoosh.
  - Headlines: text swish + a click on the highlighted word.
  - Labels: soft click.
  - Cuts: thump / tish / whoosh by transition type.
- **Foley:** fabric rustle for jackets and bags, cloth flick for caps, a handle sound on held patches.
- Master: loudness-normalise to **−14 LUFS, −1.5 dBTP** (`bash scripts/build-audio.sh <name> -14 -1.5`).

---

## 8. Pipeline (this repo)

```
# 1 assets: footage -> assets/source/<brand>/footage, brand files -> public/brand, font -> public/fonts + src/shared/fonts.ts
# 2 VO timings
python3 -I scripts/vo-timing.py assets/source/<brand>/audio/<cut>.mp3 <phrases.txt> src/<brand>/vo-<cut>.json -45 0.18
# 3 specs (timeline, shots, text, types, funnel, card, audio cues)
python3 -I scripts/<brand>-meta-specs.py .
# 4 conform footage + funnel crops
python3 -I scripts/conform-shots.py <brand>/<cut>
python3 -I scripts/conform-desk.py <brand>/<cut> src/<brand>/<cut>.json <recording.mp4>
# 5 audio
bash scripts/build-audio.sh <brand>-<cut> -14 -1.5
# 6 register in src/<brand>/compositions.ts + a Folder in src/Root.tsx, then render ONE AT A TIME
npx remotion render src/index.ts <CompId> out/<File>.mp4 < /dev/null
```

(In shell loops always use `ffmpeg -nostdin` and `< /dev/null`, or the loop's stdin gets eaten.)

---

## 9. QC checklist (before delivery)

- [ ] Frame count = spec duration. A full decode shows 0 errors. No black frames (`blackdetect`).
- [ ] Loudness −14 LUFS ±0.3, peak ≤ −1.5 dBTP.
- [ ] ASR of the final mix reads the script correctly.
- [ ] Contact sheet of 16–24 stills reviewed. Check:
  - every slam matches the shot under it (CAP. on a cap);
  - no text on the product face or outside the safe zones;
  - no scrolled or broken funnel crops;
  - no personal data;
  - no third-party logos.
- [ ] Captions in sync with the voice (placed timings).
- [ ] Logo untouched; every claim traceable to the client's site.
- [ ] Deliver the MP4s + a zip, and commit the specs and code.

---

## 10. What to collect from the client for a new brand
1. Website URL (for colours, fonts, logo, button text, claims, product-type photos).
2. Logo file(s), original.
3. Product footage (vertical, or letterboxed clips we can blur-fill) and/or product photos per type.
4. A screen recording of the quote / order funnel, filled with dummy data (we crop out anything personal).
5. VO: approve the script, then either they generate it in ElevenLabs or we do (energetic settings above).
