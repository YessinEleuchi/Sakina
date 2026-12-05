import { storage } from 'wxt/utils/storage';
import type { Theme } from '../../types';

export const themeStorage = storage.defineItem<Theme>(
  'local:theme',
  {
    fallback: 'light',
  },
);