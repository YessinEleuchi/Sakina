import {
  Sunrise,
  Sunset,
  Clock3,
} from 'lucide-react';
import type { AdhkarCategory , AdhkarPreferences} from '../types';

export const ADHKAR_CATEGORIES = [
  {
    id: 'morning',
    label: 'Matin',
    arabic: 'أذكار الصباح',
    icon: Sunrise,
  },
  {
    id: 'evening',
    label: 'Soir',
    arabic: 'أذكار المساء',
    icon: Sunset,
  },
  {
    id: 'after-prayer',
    label: 'Après Salat',
    arabic: 'أذكار بعد الصلاة',
    icon: Clock3,
  },
] as const satisfies readonly {
  id: AdhkarCategory;
  label: string;
  arabic: string;
  icon: typeof Sunrise;
}[];


export const DEFAULT_ADHKAR_PREFERENCES:
  AdhkarPreferences = {
    morning: {
      enabled: true,
      delayMinutes: 15,
    },

    evening: {
      enabled: true,
      delayMinutes: 15,
    },

    'after-prayer': {
      enabled: false,
      delayMinutes: 10,
    },
  };

export const ADHKAR_REMINDER_DELAYS = [
  5,
  10,
  15,
  20,
  30,
  45,
  60,
] as const;

export const ADHKAR_REMINDER_CONFIG = {
  ALARM_PREFIX: 'sakina-adhkar:',
  NOTIFICATION_PREFIX: 'sakina-adhkar:',
  MAX_LATENESS_MINUTES: 15,
} as const;