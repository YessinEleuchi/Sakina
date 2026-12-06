
import { storage } from 'wxt/utils/storage';

import {
  DEFAULT_PRAYER_PREFERENCES,
} from '../../constants';

import type {
  PrayerPreference,
} from '../../types';

export const prayerPreferencesStorage =
  storage.defineItem<PrayerPreference[]>(
    'local:prayerPreferences',
    {
      fallback: DEFAULT_PRAYER_PREFERENCES,
    },
  );
