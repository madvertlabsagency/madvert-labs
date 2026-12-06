/**
 * Markhor Patches — Meta ads (Dec 2026): Brand 40 s + Fast 25 s (voiceover) and the
 * Panther / Racing 18 s beat-drop ads (no voiceover). Specs: scripts/mk-drops-specs.py.
 *
 * Look = the Markhor social-content system (./../hyper.tsx): bright white → ice field
 * with cyan → royal light streaks, Manrope ExtraBold slanted type, highlight words on an
 * angled cyan → royal strip, navy CTA pill, the original logo on white. Footage keeps its
 * own colours; type over footage is white with a navy shadow.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FilmGrain} from '../../shared/components/FilmGrain';
import {easeIn, easeInOut, easeOut, mix, prog} from '../../shared/motion';
import {CPL_THEME, Themed, type Theme} from '../../shared/theme';
import {ShotLayer, type Trans} from '../commercial';
import {BrandProvider, BrightField, CtaPill, H, Headline, LOGO_LIGHT, Line, MARKHOR_BRAND, URL, type Word} from '../hyper';

const FONT = 'Manrope, Inter, Arial, sans-serif';
const DEEP = '#06152B';
const STRIP = `linear-gradient(100deg, ${H.cyan} 0%, ${H.royal} 100%)`;
const THEME: Theme = {
  ...CPL_THEME,
  base: DEEP,
  tint: 'none',
  vignette: 'radial-gradient(120% 80% at 50% 48%, rgba(0,0,0,0) 62%, rgba(6,21,43,0.4) 100%)',
  shadeRgb: '6,21,43',
};

/* ------------------------------------------------------------------ spec */

type Shot = {id: string; from: number; frames: number; trans: Trans; scale?: number; y?: number; drift?: [number, number]; origin?: {x: number; y: number}};
type W = {t: string; at: number; hi?: boolean};
type Text =
  | {type: 'head'; from: number; to: number; top: number; size: number; lines: W[][]}
  | {type: 'slam'; from: number; to: number; text: string; size: number; top: number; sub?: string | null}
  | {type: 'label'; from: number; to: number; text: string}
  | {type: 'material'; from: number; to: number; text: string; idx: number; of?: number};
type VoWord = {w: string; start: number; end: number};
type VoPhrase = {start: number; end: number; words: VoWord[]};
/** `plain`: unbranded card (no logo, no website) — for sets whose brand is decided later. */
type Card = {from: number; lines: [string, number, boolean?][][]; cta: string; ctaAt: number; urlAt: number; size?: number; plain?: boolean};
export type MkSpec = {
  durationInFrames: number;
  voFile: string;
  shots: Shot[];
  text: Text[];
  reveal?: {from: number; to: number; lines: [string, number, boolean?][][]};
  card: Card;
  capsOff?: [number, number][];
  flashes: number[];
  shakes: number[];
};

/* ------------------------------------------------------------------ pieces */

/** Bright wipe: a white panel sweeps in behind a cyan → royal bar. Local frames. */
const Wipe: React.FC<{children: React.ReactNode; dur?: number}> = ({children, dur = 8}) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, dur, easeInOut);
  return (
    <>
      <AbsoluteFill style={{clipPath: `polygon(0 0, ${p * 140}% 0, ${p * 140 - 40}% 100%, 0 100%)`}}>{children}</AbsoluteFill>
      {p > 0 && p < 1 && (
        <div style={{position: 'absolute', top: -200, bottom: -200, left: `${p * 140 - 20}%`, width: 70, background: STRIP, transform: 'skewX(-22deg)', boxShadow: `0 0 60px ${H.cyan}`}} />
      )}
    </>
  );
};

const Slam: React.FC<{text: string; size: number; top: number; sub?: string | null; len: number}> = ({text, size, top, sub, len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 11, stiffness: 320, mass: 0.55}});
  const q = prog(f, len - 3, 3, easeIn);
  const fit = Math.min(size, Math.floor(1000 / (text.length * 0.74)));
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', opacity: (1 - q) * Math.min(1, s * 2.2)}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: -60, bottom: -40, background: 'radial-gradient(closest-side, rgba(6,21,43,0.55), rgba(6,21,43,0.25) 60%, rgba(6,21,43,0) 100%)'}} />
      {sub && (
        <div style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: '0.18em', color: H.cyan, marginBottom: 6, textShadow: '0 4px 18px rgba(0,0,0,0.75)', transform: `translateY(${(1 - s) * -30}px)`}}>{sub}</div>
      )}
      <div
        style={{
          position: 'relative',
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: fit,
          lineHeight: 1,
          letterSpacing: '-0.01em',
          color: H.white,
          transform: `skewX(-8deg) scale(${mix(1.45, 1, s) + q * 0.1})`,
          textShadow: `0 10px 40px rgba(6,21,43,0.75), 5px 5px 0 ${H.royal}`,
        }}
      >
        {text}
      </div>
      <div style={{position: 'relative', margin: '16px auto 0', width: 300 * s, height: 12, background: STRIP, transform: 'skewX(-20deg)'}} />
    </div>
  );
};

/** White frosted label with a cyan bar — the bright Markhor look over footage. */
const TopLabel: React.FC<{text: string; len: number}> = ({text, len}) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, 7, easeOut);
  const q = prog(f, len - 4, 4, easeIn);
  return (
    <div style={{position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: p * (1 - q)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 40px 18px 28px', borderRadius: 18, background: 'rgba(255,255,255,0.93)', boxShadow: '0 16px 40px rgba(6,21,43,0.35)', transform: `translateY(${(1 - p) * -24}px) skewX(-8deg)`}}>
        <span style={{width: 12, height: 52, borderRadius: 6, background: STRIP}} />
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 54, letterSpacing: '0.02em', color: H.navy, whiteSpace: 'nowrap'}}>{text}</span>
      </div>
    </div>
  );
};

const MaterialTag: React.FC<{text: string; idx: number; of: number; len: number}> = ({text, idx, of, len}) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, 6, easeOut);
  const q = prog(f, len - 4, 4, easeIn);
  const size = Math.min(150, Math.floor(960 / (text.length * 0.78)));
  return (
    <div style={{position: 'absolute', top: 262, left: 0, right: 0, opacity: 1 - q}}>
      <div style={{textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: '0.4em', color: H.cyan, opacity: p, textShadow: '0 3px 12px rgba(0,0,0,0.7)'}}>
        {String(idx).padStart(2, '0')} / {String(of).padStart(2, '0')}
      </div>
      <div style={{marginTop: 10}}>
        <Line words={[{t: `${text}.`, at: 0, hi: true}]} size={size} dark={false} />
      </div>
    </div>
  );
};

/** Word-synced captions: white plate, navy words, current word royal blue. */
const Captions: React.FC<{phrases: VoPhrase[]; off: [number, number][]; top: number}> = ({phrases, off, top}) => {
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
  return (
    <div style={{position: 'absolute', top, left: 60, right: 60, display: 'flex', justifyContent: 'center', opacity: inP}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 14, rowGap: 2, maxWidth: 940, padding: '14px 30px', borderRadius: 18, background: 'rgba(255,255,255,0.9)', boxShadow: '0 12px 30px rgba(6,21,43,0.3)', transform: `translateY(${(1 - inP) * 14}px)`}}>
        {words.map((w, k) => {
          const on = t >= w.start - 0.03;
          const cur = on && (k + 1 >= words.length || t < words[k + 1].start - 0.03);
          return (
            <span key={k} style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: cur ? H.royal : H.navy, opacity: on ? 1 : 0.35, transform: cur ? 'scale(1.06)' : undefined, display: 'inline-block'}}>
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Feather the outer 3 % of the logo file's near-white canvas (253–255) so no square edge shows; the badge sits well inside. */
const EDGE_FADE: React.CSSProperties = {
  WebkitMaskImage: 'linear-gradient(90deg, transparent 0, #000 3%, #000 97%, transparent 100%), linear-gradient(180deg, transparent 0, #000 3%, #000 97%, transparent 100%)',
  WebkitMaskComposite: 'source-in',
  maskComposite: 'intersect',
};

/** The supplied logo on the bright field (its own white canvas blends into the white top of the field). */
const Logo: React.FC<{at: number; size: number; top: number}> = ({at, size, top}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 15, stiffness: 150, mass: 0.8}});
  const breathe = 1 + Math.sin(Math.max(0, f - at - 20) / 22) * 0.008;
  const ring = prog(f, at + 2, 24, easeOut);
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', top, left: 540 - size / 2, width: size, height: size}}>
      <div style={{position: 'absolute', inset: size * 0.06, borderRadius: '50%', border: `6px solid ${H.cyan}`, opacity: (1 - ring) * 0.8, transform: `scale(${mix(0.8, 1.25, ring)})`}} />
      <Img src={staticFile(LOGO_LIGHT)} style={{width: size, height: size, mixBlendMode: 'multiply', ...EDGE_FADE, transform: `scale(${mix(0.86, 1, s) * breathe})`, opacity: Math.min(1, s * 1.5)}} />
    </div>
  );
};

const Reveal: React.FC<{spec: NonNullable<MkSpec['reveal']>}> = ({spec}) => {
  const len = spec.to - spec.from;
  return (
    <AbsoluteFill>
      <BrightField />
      <Logo at={2} size={spec.lines.length ? 720 : 900} top={spec.lines.length ? 180 : 420} />
      {spec.lines.length > 0 && (
        <div style={{position: 'absolute', top: 920, left: 50, right: 50, display: 'flex', flexDirection: 'column', gap: 12}}>
          {spec.lines.map((l, i) => (
            <Line key={i} words={l.map(([t, at, hi]) => ({t, at: at - spec.from, hi: !!hi}) as Word)} size={92} dark exitAt={len - 5} />
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{card: Card}> = ({card}) => {
  const f = useCurrentFrame();
  const url = prog(f, card.urlAt, 12, easeOut);
  if (card.plain) {
    return (
      <AbsoluteFill>
        <BrightField />
        <div style={{position: 'absolute', top: 560, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 18}}>
          {card.lines.map((l, i) => (
            <Line key={i} words={l.map(([t, at, hi]) => ({t, at, hi: !!hi}) as Word)} size={card.size ?? 130} dark />
          ))}
        </div>
        <CtaPill at={card.ctaAt} text={card.cta} top={1000} variant="navy" size={card.cta.length > 22 ? 48 : 56} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <BrightField />
      <Logo at={0} size={780} top={90} />
      <div style={{position: 'absolute', top: 860, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 16}}>
        {card.lines.map((l, i) => (
          <Line key={i} words={l.map(([t, at, hi]) => ({t, at, hi: !!hi}) as Word)} size={card.size ?? 120} dark />
        ))}
      </div>
      <CtaPill at={card.ctaAt} text={card.cta} top={1190} variant="navy" size={card.cta.length > 22 ? 46 : 54} />
      <div style={{position: 'absolute', top: 1370, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 48, letterSpacing: '0.06em', color: H.navy, opacity: url, transform: `translateY(${(1 - url) * 14}px)`}}>
        {URL}
      </div>
    </AbsoluteFill>
  );
};

const FlashShake: React.FC<{flashes: number[]; shakes: number[]; children: React.ReactNode}> = ({flashes, shakes, children}) => {
  const f = useCurrentFrame();
  const sh = shakes.reduce((a, s) => a + (f >= s && f < s + 9 ? 1 - (f - s) / 9 : 0), 0);
  const dx = Math.sin(f * 2.3) * 14 * sh;
  const dy = Math.cos(f * 3.1) * 10 * sh;
  const fl = flashes.reduce((a, s) => Math.max(a, f >= s && f < s + 5 ? 0.55 * (1 - (f - s) / 5) : 0), 0);
  return (
    <>
      <AbsoluteFill style={{transform: sh > 0 ? `translate(${dx}px, ${dy}px) scale(${1 + sh * 0.02})` : undefined}}>{children}</AbsoluteFill>
      {fl > 0 && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #FFFFFF, #BDEBFF 70%)', opacity: fl, mixBlendMode: 'screen'}} />}
    </>
  );
};

/* ------------------------------------------------------------------ composition */

export const makeMarkhorAd = (spec: MkSpec, dir: string, vo: {phrases: VoPhrase[]} | null = null) => {
  const Comp: React.FC = () => (
    <BrandProvider value={MARKHOR_BRAND}>
      <Themed theme={THEME}>
        <AbsoluteFill style={{background: DEEP}}>
          <FlashShake flashes={spec.flashes} shakes={spec.shakes}>
            {spec.shots.map((s, i) => {
              const nx = spec.shots[i + 1];
              const next = nx && nx.from === s.from + s.frames ? nx : undefined;
              return (
                <Sequence key={s.id} from={s.from} durationInFrames={s.frames + 8} name={s.id}>
                  <ShotLayer s={s} next={next} dir={dir} id={dir.replace(/\//g, '-')} shade={0.45} />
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
                  {t.type === 'material' && <MaterialTag text={t.text} idx={t.idx} of={t.of ?? 5} len={len} />}
                </Sequence>
              );
            })}
          </FlashShake>
          {spec.reveal && (
            <Sequence from={spec.reveal.from} durationInFrames={spec.reveal.to - spec.reveal.from + 2} name="brand reveal">
              <Wipe dur={6}>
                <Reveal spec={spec.reveal} />
              </Wipe>
            </Sequence>
          )}
          <Sequence from={spec.card.from} name="end card">
            <Wipe dur={7}>
              <EndCard card={spec.card} />
            </Wipe>
          </Sequence>
          {vo && <Captions phrases={vo.phrases} off={spec.capsOff ?? []} top={1400} />}
          <FilmGrain opacity={0.03} />
          <Audio src={staticFile(`audio/${spec.voFile}-mix.wav`)} />
        </AbsoluteFill>
      </Themed>
    </BrandProvider>
  );
  return Comp;
};
