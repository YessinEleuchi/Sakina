import morning from '../data/morning.json';
import evening from '../data/evening.json';
import afterPrayer from '../data/after-prayer.json';

import type {
  AdhkarCategory,
  Dhikr,
} from '../../../types';

const ADHKAR: Record<
  AdhkarCategory,
  readonly Dhikr[]
> = {
  morning,
  evening,
  'after-prayer': afterPrayer,
};

export function getAdhkar(
  category: AdhkarCategory,
): readonly Dhikr[] {
  return ADHKAR[category];
}