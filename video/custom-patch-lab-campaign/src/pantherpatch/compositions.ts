import {makePpAd, type PpSpec} from './PpAd';
import wolfLong from './wolf-long.json';
import wolfShort from './wolf-short.json';
import bullLong from './bull-long.json';
import bullShort from './bull-short.json';
import tigerLong from './tiger-long.json';
import tigerShort from './tiger-short.json';
import voWL from './vo-wolf-long-placed.json';
import voWS from './vo-wolf-short-placed.json';
import voBL from './vo-bull-long-placed.json';
import voBS from './vo-bull-short-placed.json';
import voTL from './vo-tiger-long-placed.json';
import voTS from './vo-tiger-short-placed.json';

/** Panther Patch — Wolf / Bull / Tiger, ~40 s + ~20 s with the real quote funnel (spec: scripts/pp-sets-specs.py). */
export const PP_ADS = [
  {id: 'PpWolf40', spec: wolfLong, dir: 'pantherpatch/wolf-long', vo: voWL},
  {id: 'PpWolf20', spec: wolfShort, dir: 'pantherpatch/wolf-short', vo: voWS},
  {id: 'PpBull40', spec: bullLong, dir: 'pantherpatch/bull-long', vo: voBL},
  {id: 'PpBull20', spec: bullShort, dir: 'pantherpatch/bull-short', vo: voBS},
  {id: 'PpTiger40', spec: tigerLong, dir: 'pantherpatch/tiger-long', vo: voTL},
  {id: 'PpTiger20', spec: tigerShort, dir: 'pantherpatch/tiger-short', vo: voTS},
].map((c) => ({id: c.id, durationInFrames: c.spec.durationInFrames, Comp: makePpAd(c.spec as unknown as PpSpec, c.dir, c.vo)}));
