import {makeMarkhorAd, type MkSpec} from '../markhor/drops/MarkhorAd';
import securityLong from './security-long.json';
import securityShort from './security-short.json';
import horseLong from './horse-long.json';
import horseShort from './horse-short.json';
import bearLong from './bear-long.json';
import bearShort from './bear-short.json';
import voSL from './vo-security-long-placed.json';
import voSS from './vo-security-short-placed.json';
import voHL from './vo-horse-long-placed.json';
import voHS from './vo-horse-short-placed.json';
import voBL from './vo-bear-long-placed.json';
import voBS from './vo-bear-short-placed.json';

/** Three patch sets (Security, Horse, Bear), ~40 s + ~20 s with voiceover, unbranded for now (spec: scripts/sets3-specs.py). */
export const SETS3 = [
  {id: 'SetSecurity40', spec: securityLong, dir: 'sets3/security-long', vo: voSL},
  {id: 'SetSecurity20', spec: securityShort, dir: 'sets3/security-short', vo: voSS},
  {id: 'SetHorse40', spec: horseLong, dir: 'sets3/horse-long', vo: voHL},
  {id: 'SetHorse20', spec: horseShort, dir: 'sets3/horse-short', vo: voHS},
  {id: 'SetBear40', spec: bearLong, dir: 'sets3/bear-long', vo: voBL},
  {id: 'SetBear20', spec: bearShort, dir: 'sets3/bear-short', vo: voBS},
].map((c) => ({id: c.id, durationInFrames: c.spec.durationInFrames, Comp: makeMarkhorAd(c.spec as unknown as MkSpec, c.dir, c.vo)}));
