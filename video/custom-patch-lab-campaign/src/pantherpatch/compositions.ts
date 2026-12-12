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

import {makePpMetaAd, type PpMetaSpec} from './PpMetaAd';
import mWolfLong from './meta-wolf-long.json';
import mWolfShort from './meta-wolf-short.json';
import mBullLong from './meta-bull-long.json';
import mBullShort from './meta-bull-short.json';
import mTigerLong from './meta-tiger-long.json';
import mTigerShort from './meta-tiger-short.json';
import voML from './vo-meta-long-placed.json';
import voMS from './vo-meta-short-placed.json';

/** Panther Patch Meta ads — classic CPL / FPP format, every patch type + the real funnel (spec: scripts/pp-meta-specs.py). */
export const PP_META = [
  {id: 'PpMetaWolf43', spec: mWolfLong, dir: 'pantherpatch/meta-wolf-long', vo: voML},
  {id: 'PpMetaWolf20', spec: mWolfShort, dir: 'pantherpatch/meta-wolf-short', vo: voMS},
  {id: 'PpMetaBull43', spec: mBullLong, dir: 'pantherpatch/meta-bull-long', vo: voML},
  {id: 'PpMetaBull20', spec: mBullShort, dir: 'pantherpatch/meta-bull-short', vo: voMS},
  {id: 'PpMetaTiger43', spec: mTigerLong, dir: 'pantherpatch/meta-tiger-long', vo: voML},
  {id: 'PpMetaTiger20', spec: mTigerShort, dir: 'pantherpatch/meta-tiger-short', vo: voMS},
].map((c) => ({id: c.id, durationInFrames: c.spec.durationInFrames, Comp: makePpMetaAd(c.spec as unknown as PpMetaSpec, c.dir, c.vo)}));
