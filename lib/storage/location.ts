import { storage } from 'wxt/utils/storage';

import type { UserLocation } from '../../types';

export const locationStorage =
  storage.defineItem<UserLocation | null>(
    'local:location',
    {
      fallback: null,
    },
  );