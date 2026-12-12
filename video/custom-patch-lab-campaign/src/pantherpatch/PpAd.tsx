/**
 * Panther Patch (pantherpatch.com) — Wolf / Bull / Tiger patch-set ads with the real quote funnel.
 * Same engine as the Quality Badges / Markhor social ads, re-skinned with the client's own brand
 * from their site (app/globals.css): ink #0A0A0B, volt #E3FF15, teal #0D9488 → #0F766E, white;
 * Outfit ExtraBold (their wordmark face). Logo: public/assets/logo-512.webp from their site
 * (unaltered black "P" tile) + the typeset "PANTHER PATCH" wordmark as on their header.
 * CTA = the site's "Get my free quote", URL pantherpatch.com. Headline "See your real patch
 * before we make the rest" is their own hero line.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FilmGrain} from '../shared/components/FilmGrain';
import {easeIn, easeInOut, easeOut, mix, prog} from '../shared/motion';
import {CPL_THEME, Themed, type Theme} from '../shared/theme';
import {ShotLayer, segPath, type Trans} from '../markhor/commercial';
import {BrandProvider, Headline, Line, type Brand, type Word} from '../markhor/hyper';

export const INK = '#0A0A0B';
export const INK2 = '#1B1C1F';
export const VOLT = '#E3FF15';
export const TEAL = '#0D9488';
export const TEAL_D = '#0F766E';
export const WHITE = '#FFFFFF';
const LOGO = 'brand/pp-logo.webp'; // 512 x 512 tile, from pantherpatch.com
const URL = 'pantherpatch.com';
export const FONT = 'Outfit, Inter, Arial, sans-serif';
export const STRIP = `linear-gradient(100deg, ${TEAL} 0%, ${TEAL_D} 100%)`;
export const VSTRIP = `linear-gradient(100deg, ${VOLT} 0%, #D2EE00 100%)`;
/** shared components: `navy` = dark type colour, `cyan` = accent. */
export const PP_BRAND: Brand = {
  c: {navy: INK, royal: TEAL, cyan: VOLT, white: WHITE, light: '#F6F7F4', deep: INK},
  font: FONT,
  weight: 800,
  slant: -6,
  tracking: '-0.005em',
  strip: 'slant',
  stripGradient: STRIP,
  logo: LOGO,
  logoTile: false,
  url: URL,
  domain: URL,
  motif: 'strip',
};
export const THEME: Theme = {
  ...CPL_THEME,
  base: INK,
  tint: 'none',
  vignette: 'radial-gradient(120% 80% at 50% 48%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)',
  shadeRgb: '10,10,11',
};

/** Dark field: ink with a soft volt glow and a teal light streak (the site's dark sections). */
export const DarkField: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(90% 55% at 50% 30%, ${INK2} 0%, ${INK} 70%)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 140, right: 140, top: 140, height: 700, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(227,255,21,0.10), rgba(227,255,21,0))', transform: `scale(${1 + Math.sin(f / 40) * 0.04})`}} />
      <div style={{position: 'absolute', left: -300, right: -300, top: 1600 + Math.sin(f / 30) * 10, height: 130, background: 'linear-gradient(100deg, rgba(13,148,136,0) 0%, rgba(13,148,136,0.22) 40%, rgba(227,255,21,0.14) 70%, rgba(227,255,21,0) 100%)', transform: `skewY(-6deg) translateX(${(f % 120) * 2 - 120}px)`}} />
      <div style={{position: 'absolute', left: -300, right: -300, top: 1760, height: 18, background: `linear-gradient(100deg, rgba(13,148,136,0), ${TEAL}, ${VOLT}, rgba(227,255,21,0))`, transform: 'skewY(-6deg)', opacity: 0.55}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ spec */

export type Shot = {id: string; from: number; frames: number; trans: Trans; scale?: number; y?: number; drift?: [number, number]; origin?: {x: number; y: number}};
export type W = {t: string; at: number; hi?: boolean};
export type Text =
  | {type: 'head'; from: number; to: number; top: number; size: number; lines: W[][]}
  | {type: 'slam'; from: number; to: number; text: string; size: number; top: number; sub?: string | null}
  | {type: 'label'; from: number; to: number; text: string};
export type VoWord = {w: string; start: number; end: number};
export type VoPhrase = {start: number; end: number; words: VoWord[]};
type Desk = {id: string; from: number; frames: number; step: number; title: string; zoom?: [number, number]};
export type Card = {from: number; lines: [string, number, boolean?][][]; cta: string; ctaAt: number; urlAt: number; size?: number};
export type PpSpec = {
  durationInFrames: number;
  voFile: string;
  shots: Shot[];
  desk: Desk[];
  text: Text[];
  card: Card;
  capsOff?: [number, number][];
  flashes: number[];
  shakes: number[];
};

/* ------------------------------------------------------------------ pieces */

/** Wipe: the next panel sweeps in behind a volt bar. Local frames. */
export const Wipe: React.FC<{children: React.ReactNode; dur?: number}> = ({children, dur = 8}) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, dur, easeInOut);
  return (
    <>
      <AbsoluteFill style={{clipPath: `polygon(0 0, ${p * 140}% 0, ${p * 140 - 40}% 100%, 0 100%)`}}>{children}</AbsoluteFill>
      {p > 0 && p < 1 && <div style={{position: 'absolute', top: -200, bottom: -200, left: `${p * 140 - 20}%`, width: 70, background: VSTRIP, transform: 'skewX(-22deg)', boxShadow: `0 0 60px ${VOLT}`}} />}
    </>
  );
};

export const Slam: React.FC<{text: string; size: number; top: number; sub?: string | null; len: number}> = ({text, size, top, sub, len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 11, stiffness: 320, mass: 0.55}});
  const q = prog(f, len - 3, 3, easeIn);
  const fit = Math.min(size, Math.floor(1000 / (text.length * 0.7)));
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', opacity: (1 - q) * Math.min(1, s * 2.2)}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: -60, bottom: -40, background: 'radial-gradient(closest-side, rgba(10,10,11,0.6), rgba(10,10,11,0.28) 60%, rgba(10,10,11,0) 100%)'}} />
      {sub && <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: '0.18em', color: VOLT, marginBottom: 6, textShadow: '0 4px 18px rgba(0,0,0,0.8)', transform: `translateY(${(1 - s) * -30}px)`}}>{sub}</div>}
      <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: fit, lineHeight: 1, letterSpacing: '-0.01em', color: WHITE, transform: `skewX(-6deg) scale(${mix(1.45, 1, s) + q * 0.1})`, textShadow: `0 10px 40px rgba(0,0,0,0.8), 5px 5px 0 ${INK}`}}>{text}</div>
      <div style={{position: 'relative', margin: '16px auto 0', width: 300 * s, height: 12, background: VSTRIP, transform: 'skewX(-20deg)'}} />
    </div>
  );
};

/** Ink label with a volt bar (the site's dark chips). */
export const TopLabel: React.FC<{text: string; len: number}> = ({text, len}) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, 7, easeOut);
  const q = prog(f, len - 4, 4, easeIn);
  return (
    <div style={{position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: p * (1 - q)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 40px 18px 28px', borderRadius: 18, background: 'rgba(10,10,11,0.88)', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 16px 40px rgba(0,0,0,0.45)', transform: `translateY(${(1 - p) * -24}px) skewX(-6deg)`}}>
        <span style={{width: 12, height: 52, borderRadius: 6, background: VSTRIP}} />
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, letterSpacing: '0.02em', color: WHITE, whiteSpace: 'nowrap'}}>{text}</span>
      </div>
    </div>
  );
};

/** Word-synced captions: ink plate, white words, current word volt. */
export const Captions: React.FC<{phrases: VoPhrase[]; off: [number, number][]; top: number; low: [number, number][]; lowTop: number}> = ({phrases, off, top, low, lowTop}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  if (off.some(([a, b]) => f >= a && f < b)) return null;
  const i = phrases.findIndex((p, k) => t >= p.start - 0.08 && t < (k + 1 < phrases.length ? Math.min(phrases[k + 1].start - 0.08, p.end + 0.6) : p.end + 0.6));
  if (i < 0) return null;
  const p = phrases[i];
  const chunk = Math.floor(p.words.filter((w) => t >= w.start - 0.03).length / 6.0001);
  const words = p.words.slice(chunk * 6, chunk * 6 + 6);
  const cStart = words.length ? words[0].start : p.start;
  const inP = prog(f, Math.round((cStart - 0.08) * 30), 5, easeOut);
  const y = low.some(([a, b]) => f >= a && f < b) ? lowTop : top;
  return (
    <div style={{position: 'absolute', top: y, left: 60, right: 60, display: 'flex', justifyContent: 'center', opacity: inP}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 14, rowGap: 2, maxWidth: 940, padding: '14px 30px', borderRadius: 18, background: 'rgba(10,10,11,0.86)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 12px 30px rgba(0,0,0,0.4)', transform: `translateY(${(1 - inP) * 14}px)`}}>
        {words.map((w, k) => {
          const on = t >= w.start - 0.03;
          const cur = on && (k + 1 >= words.length || t < words[k + 1].start - 0.03);
          return (
            <span key={k} style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: cur ? VOLT : WHITE, opacity: on ? 1 : 0.35, transform: cur ? 'scale(1.06)' : undefined, display: 'inline-block'}}>
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** The client's P tile (unaltered) + typeset wordmark, as in their site header. */
export const Logo: React.FC<{at: number; top: number; tile?: number}> = ({at, top, tile = 190}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 15, stiffness: 150, mass: 0.8}});
  const breathe = 1 + Math.sin(Math.max(0, f - at - 20) / 22) * 0.006;
  const line = prog(f, at + 6, 16, easeOut);
  if (f < at) return null;
  const word = tile * 0.42;
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, s * 1.5)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: tile * 0.16, transform: `scale(${mix(0.86, 1, s) * breathe})`}}>
        <div style={{width: tile, height: tile, borderRadius: tile * 0.22, boxShadow: `0 0 0 3px rgba(255,255,255,0.16), 0 0 70px rgba(227,255,21,0.25)`, overflow: 'hidden'}}>
          <Img src={staticFile(LOGO)} style={{width: tile, height: tile, display: 'block'}} />
        </div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: word, lineHeight: 0.92, letterSpacing: '0.01em', color: WHITE}}>
          PANTHER
          <br />
          PATCH
        </div>
      </div>
      <div style={{marginTop: 34, width: 640 * line, height: 8, borderRadius: 4, background: VSTRIP}} />
    </div>
  );
};

/** The site's volt button: ink text + ink arrow box. */
export const VoltPill: React.FC<{at: number; text: string; top: number; size?: number}> = ({at, text, top, size = 54}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 14, stiffness: 200, mass: 0.7}});
  const nudge = Math.sin(Math.max(0, f - at - 14) * 0.22) * 6 * prog(f, at + 14, 8);
  const shine = prog(f, at + 24, 20, easeInOut);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: f < at ? 0 : Math.min(1, s * 1.6), transform: `translateY(${(1 - s) * 40}px) scale(${mix(0.9, 1, s)})`}}>
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 26, padding: '22px 22px 22px 52px', borderRadius: 999, background: VOLT, boxShadow: '0 22px 60px rgba(227,255,21,0.28)', overflow: 'hidden', whiteSpace: 'nowrap'}}>
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: '0.01em', color: INK, lineHeight: 1}}>{text}</span>
        <div style={{width: size * 1.5, height: size * 1.5, borderRadius: 999, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={size * 0.8} height={size * 0.6} viewBox="0 0 54 40" style={{transform: `translateX(${nudge}px)`}}>
            <path d="M 4 20 L 46 20 M 30 5 L 48 20 L 30 35" fill="none" stroke={VOLT} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {shine > 0 && shine < 1 && <div style={{position: 'absolute', top: 0, bottom: 0, left: `${shine * 140 - 30}%`, width: 120, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.7), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />}
      </div>
    </div>
  );
};

/* ---- the real quote funnel on a phone (their walkthrough recording, cropped to the phone screen) */
const SRC = {w: 600, h: 780}; // scripts/conform-desk.py deskCrop 600:780:660:0
const PH = {w: 700, top: 520, bezel: 16};
const PH_H = Math.round((PH.w * SRC.h) / SRC.w);

const PhoneBlock: React.FC<{items: Desk[]; start: number; dir: string}> = ({items, start, dir}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rise = spring({frame: f - 1, fps, config: {damping: 18, stiffness: 160, mass: 0.7}});
  const cur = items.reduce((a, w) => (f >= w.from - start ? w : a), items[0]);
  const stepIn = prog(f, cur.from - start, 7, easeOut);
  const eyebrow = prog(f, 2, 8, easeOut);
  const title = cur.title;
  const tSize = Math.min(96, Math.floor(980 / (title.length * 0.62)));
  return (
    <AbsoluteFill>
      <DarkField />
      <div style={{position: 'absolute', top: 236, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: eyebrow, fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: '0.2em', color: VOLT}}>
          <span style={{width: 50, height: 4, background: VOLT}} />
          GET YOUR FREE QUOTE
          <span style={{width: 50, height: 4, background: VOLT}} />
        </div>
        <div style={{display: 'flex', gap: 14, margin: '20px 0 16px'}}>
          {items.map((w) => (
            <div key={w.step} style={{width: w.step === cur.step ? 76 : 22, height: 14, borderRadius: 7, background: w.step <= cur.step ? VOLT : 'rgba(255,255,255,0.18)'}} />
          ))}
        </div>
        <div key={cur.step} style={{fontFamily: FONT, fontWeight: 800, fontSize: tSize, lineHeight: 1, letterSpacing: '0.0em', color: WHITE, opacity: stepIn, transform: `translateY(${(1 - stepIn) * 26}px) skewX(-6deg)`, whiteSpace: 'nowrap'}}>
          {title}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 540 - PH.w / 2 - PH.bezel,
          top: PH.top,
          width: PH.w + PH.bezel * 2,
          height: PH_H + PH.bezel * 2,
          borderRadius: 64,
          background: '#151518',
          boxShadow: `0 0 0 3px rgba(255,255,255,0.14), 0 40px 100px rgba(0,0,0,0.6), 0 0 90px rgba(227,255,21,0.12)`,
          padding: PH.bezel,
          transform: `translateY(${(1 - rise) * 260}px) scale(${mix(0.92, 1, rise)})`,
          opacity: Math.min(1, rise * 1.5),
        }}
      >
        <div style={{position: 'relative', width: PH.w, height: PH_H, borderRadius: 50, overflow: 'hidden', background: WHITE}}>
          {items.map((w) => {
            const local = f - (w.from - start);
            const [z0, z1] = w.zoom ?? [1, 1.04];
            const z = mix(z0, z1, prog(local, 0, w.frames, easeInOut));
            return (
              <Sequence key={w.id} from={w.from - start} durationInFrames={w.frames} name={w.id}>
                <OffthreadVideo muted src={staticFile(segPath(dir, w.id))} style={{width: PH.w, height: PH_H, display: 'block', transform: `scale(${z})`, transformOrigin: '50% 30%'}} />
              </Sequence>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC<{card: Card}> = ({card}) => {
  const f = useCurrentFrame();
  const url = prog(f, card.urlAt, 12, easeOut);
  return (
    <AbsoluteFill>
      <DarkField />
      <Logo at={0} top={330} />
      <div style={{position: 'absolute', top: 700, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 14}}>
        {card.lines.map((l, i) => (
          <Line key={i} words={l.map(([t, at, hi]) => ({t, at, hi: !!hi}) as Word)} size={card.size ?? 96} dark={false} />
        ))}
      </div>
      <VoltPill at={card.ctaAt} text={card.cta} top={1040} size={card.cta.length > 18 ? 48 : 54} />
      <div style={{position: 'absolute', top: 1222, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 48, letterSpacing: '0.06em', color: WHITE, opacity: url, transform: `translateY(${(1 - url) * 14}px)`}}>
        {URL}
      </div>
    </AbsoluteFill>
  );
};

export const FlashShake: React.FC<{flashes: number[]; shakes: number[]; children: React.ReactNode}> = ({flashes, shakes, children}) => {
  const f = useCurrentFrame();
  const sh = shakes.reduce((a, s) => a + (f >= s && f < s + 9 ? 1 - (f - s) / 9 : 0), 0);
  const dx = Math.sin(f * 2.3) * 14 * sh;
  const dy = Math.cos(f * 3.1) * 10 * sh;
  const fl = flashes.reduce((a, s) => Math.max(a, f >= s && f < s + 5 ? 0.5 * (1 - (f - s) / 5) : 0), 0);
  return (
    <>
      <AbsoluteFill style={{transform: sh > 0 ? `translate(${dx}px, ${dy}px) scale(${1 + sh * 0.02})` : undefined}}>{children}</AbsoluteFill>
      {fl > 0 && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #FFFFFF, #F4FFB0 70%)', opacity: fl, mixBlendMode: 'screen'}} />}
    </>
  );
};

/* ------------------------------------------------------------------ composition */

export const makePpAd = (spec: PpSpec, dir: string, vo: {phrases: VoPhrase[]} | null = null) => {
  const deskFrom = spec.desk.length ? spec.desk[0].from : 0;
  const deskLen = spec.desk.reduce((a, w) => a + w.frames, 0);
  const Comp: React.FC = () => (
    <BrandProvider value={PP_BRAND}>
      <Themed theme={THEME}>
        <AbsoluteFill style={{background: INK}}>
          <FlashShake flashes={spec.flashes} shakes={spec.shakes}>
            {spec.shots.map((s, i) => {
              const nx = spec.shots[i + 1];
              const next = nx && nx.from === s.from + s.frames ? nx : undefined;
              return (
                <Sequence key={s.id} from={s.from} durationInFrames={s.frames + 8} name={s.id}>
                  <ShotLayer s={s} next={next} dir={dir} id={dir.replace(/\//g, '-')} shade={0.5} />
                </Sequence>
              );
            })}
            {spec.text.map((t, i) => {
              const len = t.to - t.from;
              return (
                <Sequence key={i} from={t.from} durationInFrames={len} name={`${t.type} ${t.from}`}>
                  {t.type === 'head' && <Headline lines={t.lines.map((l) => l.map((x) => ({t: x.t, at: x.at - t.from, hi: x.hi}) as Word))} size={t.size} top={t.top} exitAt={len - 5} />}
                  {t.type === 'slam' && <Slam text={t.text} size={t.size} top={t.top} sub={t.sub} len={len} />}
                  {t.type === 'label' && <TopLabel text={t.text} len={len} />}
                </Sequence>
              );
            })}
          </FlashShake>
          {spec.desk.length > 0 && (
            <Sequence from={deskFrom} durationInFrames={deskLen + 2} name="quote funnel">
              <Wipe dur={7}>
                <PhoneBlock items={spec.desk} start={deskFrom} dir={dir} />
              </Wipe>
            </Sequence>
          )}
          <Sequence from={spec.card.from} name="end card">
            <Wipe dur={7}>
              <EndCard card={spec.card} />
            </Wipe>
          </Sequence>
          {vo && <Captions phrases={vo.phrases} off={spec.capsOff ?? []} top={1400} low={spec.desk.length ? [[deskFrom, deskFrom + deskLen]] : []} lowTop={1468} />}
          <FilmGrain opacity={0.03} />
          <Audio src={staticFile(`audio/${spec.voFile}-mix.wav`)} />
        </AbsoluteFill>
      </Themed>
    </BrandProvider>
  );
  return Comp;
};
