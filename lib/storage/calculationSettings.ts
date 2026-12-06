
import { storage } from 'wxt/utils/storage';

import {
  DEFAULT_CALCULATION_PREFERENCES,
} from '../../constants';

import type {
  PrayerCalculationPreferences,
} from '../../types';

export const calculationSettingsStorage =
  storage.defineItem<PrayerCalculationPreferences>(
    'local:calculationSettings',
    {
      fallback: DEFAULT_CALCULATION_PREFERENCES,
    },
  );
