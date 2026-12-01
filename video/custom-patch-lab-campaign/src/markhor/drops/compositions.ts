import {makeMarkhorAd, type MkSpec} from './MarkhorAd';
import brand40 from './brand40.json';
import fast25 from './fast25.json';
import panther18 from './panther18.json';
import racing18 from './racing18.json';
import voBrand from './vo-brand.json';
import voFast from './vo-fast.json';

/** Markhor Patches — Meta ads, Dec 2026 (spec: scripts/mk-drops-specs.py). */
export const MK_ADS = [
  {id: 'MarkhorBrand40', durationInFrames: brand40.durationInFrames, Comp: makeMarkhorAd(brand40 as unknown as MkSpec, 'markhor/drops/brand40', voBrand)},
  {id: 'MarkhorFast25', durationInFrames: fast25.durationInFrames, Comp: makeMarkhorAd(fast25 as unknown as MkSpec, 'markhor/drops/fast25', voFast)},
  {id: 'MarkhorPanther18', durationInFrames: panther18.durationInFrames, Comp: makeMarkhorAd(panther18 as unknown as MkSpec, 'markhor/drops/panther18')},
  {id: 'MarkhorRacing18', durationInFrames: racing18.durationInFrames, Comp: makeMarkhorAd(racing18 as unknown as MkSpec, 'markhor/drops/racing18')},
];
