import {makeQbAd, type QbSpec} from './QbAd';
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

/** Quality Badges — Security / Horse / Bear, ~40 s + ~20 s (spec: scripts/qb-sets-specs.py; footage segments shared with sets3). */
export const QB_ADS = [
  {id: 'QbSecurity40', spec: securityLong, dir: 'sets3/security-long', vo: voSL},
  {id: 'QbSecurity20', spec: securityShort, dir: 'sets3/security-short', vo: voSS},
  {id: 'QbHorse40', spec: horseLong, dir: 'sets3/horse-long', vo: voHL},
  {id: 'QbHorse20', spec: horseShort, dir: 'sets3/horse-short', vo: voHS},
  {id: 'QbBear40', spec: bearLong, dir: 'sets3/bear-long', vo: voBL},
  {id: 'QbBear20', spec: bearShort, dir: 'sets3/bear-short', vo: voBS},
].map((c) => ({id: c.id, durationInFrames: c.spec.durationInFrames, Comp: makeQbAd(c.spec as unknown as QbSpec, c.dir, c.vo)}));
