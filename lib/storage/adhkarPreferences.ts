import { storage } from 'wxt/utils/storage';

import {
  DEFAULT_ADHKAR_PREFERENCES,
} from '../../constants';

import type {
  AdhkarPreferences,
} from '../../types';

export const adhkarPreferencesStorage =
  storage.defineItem<AdhkarPreferences>(
    'local:adhkarPreferences',
    {
      fallback: DEFAULT_ADHKAR_PREFERENCES,
    },
  );