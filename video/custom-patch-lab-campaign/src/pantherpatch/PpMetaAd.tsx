/**
 * Panther Patch — Meta ads in the classic CPL / American Custom / FPP format: hook on footage, every
 * patch type on its own beat (the client's own type photos from pantherpatch.com: embroidered,
 * chenille, PVC, woven, leather, printed), quick product cuts, the real desktop quote funnel
 * (their screen recording, clean steps only), offer slams, end card. Brand pieces from ./PpAd.
 */
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FilmGrain} from '../shared/components/FilmGrain';
import {easeIn, easeInOut, easeOut, mix, prog} from '../shared/motion';
import {Themed} from '../shared/theme';
import {ShotLayer, segPath} from '../markhor/commercial';
import {BrandProvider, Headline, type Word} from '../markhor/hyper';
import {
  Captions, DarkField, EndCard, FlashShake, FONT, INK, PP_BRAND, Slam, THEME, TopLabel, VOLT, WHITE, Wipe,
  type Card, type Shot, type Text, type VoPhrase,
} from './PpAd';

type TypeBeat = {from: number; to: number; img: string; title: string; idx: number; of: number; chips: [string, number][]; fast?: boolean};
type Desk = {id: string; from: number; frames: number; step: number; title: string; w: number; h: number; taps: [number, number, number][]};
export type PpMetaSpec = {
  durationInFrames: number;
  voFile: string;
  shots: Shot[];
  text: Text[];
  types: TypeBeat[];
  desk: Desk[];
  card: Card;
  capsOff?: [number, number][];
  flashes: number[];
  shakes: number[];
};

/* ---------------------------------------------------------------- patch type beat */

const TypeCard: React.FC<{b: TypeBeat}> = ({b}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const len = b.to - b.from;
  const s = spring({frame: f, fps, config: {damping: 13, stiffness: 260, mass: 0.6}});
  const push = 1 + prog(f, 0, len, easeOut) * 0.07;
  const q = prog(f, len - 3, 3, easeIn);
  const W = b.fast ? 900 : 860;
  const H = Math.round((W * 384) / 480);
  const top = b.fast ? 560 : 520;
  const tSize = Math.min(170, Math.floor(1000 / (b.title.length * 0.66)));
  return (
    <AbsoluteFill>
      <DarkField />
      {/* volt sweep behind the card */}
      <div style={{position: 'absolute', left: -200, right: -200, top: top + H * 0.35, height: H * 0.3, background: 'linear-gradient(100deg, rgba(227,255,21,0), rgba(227,255,21,0.18), rgba(13,148,136,0.18), rgba(13,148,136,0))', transform: `skewY(-8deg) translateX(${(1 - s) * -400}px)`}} />
      <div style={{position: 'absolute', top: 236, left: 0, right: 0, textAlign: 'center', opacity: 1 - q}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: '0.4em', color: VOLT, opacity: s}}>
          {String(b.idx).padStart(2, '0')} / {String(b.of).padStart(2, '0')}
        </div>
        <div style={{marginTop: 4, fontFamily: FONT, fontWeight: 800, fontSize: tSize, lineHeight: 1.02, color: WHITE, transform: `skewX(-6deg) scale(${mix(1.5, 1, s)})`, textShadow: `0 10px 40px rgba(0,0,0,0.8), 5px 5px 0 ${INK}`}}>
          {b.title}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 540 - W / 2,
          top,
          width: W,
          height: H,
          borderRadius: 44,
          overflow: 'hidden',
          background: '#F2F2EE',
          boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 0 4px rgba(227,255,21,${0.25 + 0.5 * (1 - s)}), 0 0 80px rgba(227,255,21,0.18)`,
          transform: `translateY(${(1 - s) * 160}px) scale(${mix(0.8, 1, s)}) rotate(${(1 - s) * -4}deg)`,
          opacity: Math.min(1, s * 1.8) * (1 - q),
        }}
      >
        <Img src={staticFile(b.img)} style={{width: W, height: H, display: 'block', transform: `scale(${push})`}} />
      </div>
      <div style={{position: 'absolute', top: top + H + 56, left: 40, right: 40, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18, opacity: 1 - q}}>
        {b.chips.map(([t, at], i) => {
          const c = spring({frame: f - at, fps, config: {damping: 14, stiffness: 300, mass: 0.5}});
          if (f < at) return null;
          return (
            <div key={i} style={{padding: '14px 30px', borderRadius: 999, background: i % 2 ? 'rgba(255,255,255,0.1)' : VOLT, border: i % 2 ? '2px solid rgba(255,255,255,0.35)' : undefined, fontFamily: FONT, fontWeight: 800, fontSize: 48, letterSpacing: '0.02em', color: i % 2 ? WHITE : INK, transform: `translateY(${(1 - c) * 40}px) scale(${mix(0.7, 1, c)})`, opacity: Math.min(1, c * 2), whiteSpace: 'nowrap'}}>
              {t}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- the real quote funnel (desktop) */

const WIN = {w: 980, top: 560, maxH: 780, bar: 56};
const fit = (d: Desk) => {
  const sc = Math.min(WIN.w / d.w, WIN.maxH / d.h);
  return {sc, w: d.w * sc, h: d.h * sc};
};

const TapRing: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const f = useCurrentFrame();
  if (f < at - 6 || f > at + 20) return null;
  const pre = prog(f, at - 6, 6, easeOut);
  const ring = prog(f, at, 16, easeOut);
  return (
    <>
      <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(227,255,21,0.35)', border: `6px solid ${INK}`, opacity: pre * (1 - prog(f, at + 6, 10)), transform: `scale(${f < at ? mix(1.4, 1, pre) : mix(1, 0.85, prog(f, at, 4))})`}} />
      <div style={{position: 'absolute', left: x - 110 * ring, top: y - 110 * ring, width: 220 * ring, height: 220 * ring, borderRadius: '50%', border: `8px solid ${VOLT}`, opacity: f >= at ? 1 - ring : 0}} />
    </>
  );
};

const DeskBlock: React.FC<{items: Desk[]; start: number; dir: string}> = ({items, start, dir}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rise = spring({frame: f - 1, fps, config: {damping: 18, stiffness: 160, mass: 0.7}});
  const ci = items.reduce((a, w, i) => (f >= w.from - start ? i : a), 0);
  const cur = items[ci];
  const prev = items[Math.max(0, ci - 1)];
  const k = ci === 0 ? 1 : prog(f, cur.from - start, 8, easeInOut);
  const A = fit(prev);
  const B = fit(cur);
  const ww = mix(A.w, B.w, k);
  const hh = mix(A.h, B.h, k);
  const stepIn = prog(f, cur.from - start, 7, easeOut);
  const steps = [...new Set(items.map((w) => w.step))];
  const tSize = Math.min(92, Math.floor(1000 / (cur.title.length * 0.6)));
  return (
    <AbsoluteFill>
      <DarkField />
      <div style={{position: 'absolute', top: 236, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: prog(f, 2, 8, easeOut), fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: '0.2em', color: VOLT}}>
          <span style={{width: 50, height: 4, background: VOLT}} />
          GET YOUR FREE QUOTE
          <span style={{width: 50, height: 4, background: VOLT}} />
        </div>
        <div style={{display: 'flex', gap: 14, margin: '20px 0 16px'}}>
          {steps.map((s) => (
            <div key={s} style={{width: s === cur.step ? 76 : 22, height: 14, borderRadius: 7, background: s <= cur.step ? VOLT : 'rgba(255,255,255,0.18)'}} />
          ))}
        </div>
        <div key={cur.step} style={{fontFamily: FONT, fontWeight: 800, fontSize: tSize, lineHeight: 1, color: WHITE, opacity: stepIn, transform: `translateY(${(1 - stepIn) * 26}px) skewX(-6deg)`, whiteSpace: 'nowrap'}}>
          {cur.title}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 540 - ww / 2,
          top: WIN.top,
          width: ww,
          height: hh + WIN.bar,
          borderRadius: 26,
          overflow: 'hidden',
          background: WHITE,
          boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 3px rgba(255,255,255,0.14), 0 0 90px rgba(227,255,21,0.14)',
          transform: `translateY(${(1 - rise) * 260}px) scale(${mix(0.92, 1, rise)})`,
          opacity: Math.min(1, rise * 1.5),
        }}
      >
        <div style={{height: WIN.bar, background: '#F1F2F6', display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', borderBottom: '1px solid #E0E2EA'}}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <span key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />
          ))}
          <div style={{marginLeft: 18, flex: 1, height: 36, borderRadius: 18, background: WHITE, border: '1px solid #E0E2EA', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', fontFamily: FONT, fontWeight: 600, fontSize: 22, color: '#4A5568'}}>
            <svg width={16} height={18} viewBox="0 0 16 18">
              <rect x={2} y={8} width={12} height={9} rx={2} fill="#7A869A" />
              <path d="M5 8 V5 a3 3 0 0 1 6 0 V8" fill="none" stroke="#7A869A" strokeWidth={2} />
            </svg>
            pantherpatch.com
          </div>
        </div>
        <div style={{position: 'relative', width: ww, height: hh, overflow: 'hidden', background: WHITE}}>
          {items.map((w) => {
            const g = fit(w);
            const local = f - (w.from - start);
            const z = 1 + prog(local, 0, w.frames, easeInOut) * 0.035;
            return (
              <Sequence key={w.id} from={w.from - start} durationInFrames={w.frames} name={w.id}>
                <div style={{position: 'absolute', left: (ww - g.w) / 2, top: (hh - g.h) / 2, width: g.w, height: g.h, transform: `scale(${z})`}}>
                  <OffthreadVideo muted src={staticFile(segPath(dir, w.id))} style={{width: g.w, height: g.h, display: 'block'}} />
                  {w.taps.map(([at, x, y], i) => (
                    <TapRing key={i} at={at} x={x * g.sc} y={y * g.sc} />
                  ))}
                </div>
              </Sequence>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- composition */

export const makePpMetaAd = (spec: PpMetaSpec, dir: string, vo: {phrases: VoPhrase[]} | null = null) => {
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
            {spec.types.map((b, i) => (
              <Sequence key={`t${i}`} from={b.from} durationInFrames={b.to - b.from} name={`type ${b.title}`}>
                <TypeCard b={b} />
              </Sequence>
            ))}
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
              <Wipe dur={6}>
                <DeskBlock items={spec.desk} start={deskFrom} dir={dir} />
              </Wipe>
            </Sequence>
          )}
          <Sequence from={spec.card.from} name="end card">
            <Wipe dur={6}>
              <EndCard card={spec.card} />
            </Wipe>
          </Sequence>
          {vo && <Captions phrases={vo.phrases} off={spec.capsOff ?? []} top={1400} low={spec.desk.length ? [[deskFrom, deskFrom + deskLen]] : []} lowTop={1500} />}
          <FilmGrain opacity={0.03} />
          <Audio src={staticFile(`audio/${spec.voFile}-mix.wav`)} />
        </AbsoluteFill>
      </Themed>
    </BrandProvider>
  );
  return Comp;
};

