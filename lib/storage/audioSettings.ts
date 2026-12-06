
import { storage } from 'wxt/utils/storage';

import {
  DEFAULT_AUDIO_SETTINGS,
} from '../../constants';

import type {
  AudioSettings,
} from '../../types';

export const audioSettingsStorage =
  storage.defineItem<AudioSettings>(
    'local:audioSettings',
    {
      fallback: DEFAULT_AUDIO_SETTINGS,
    },
  );
