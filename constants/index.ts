
import {
  Clock3,
  BookOpen,
  Heart,
  Sunrise,
  Sun,
  CloudSun,
  Sunset,
  MoonStar,
  Bell,
  BellOff,
  Volume2,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import type {
  NavigationTab,
  PrayerName,
  PrayerCalculationSettings,
  PrayerCalculationMethod,
  PrayerCalculationPreferences,
  PrayerPreference,
  AudioSettings,
} from '../types';

// ==================== Navigation ====================

export const TABS = [
  {
    id: 'salat',
    label: 'Salat',
    icon: Clock3,
  },
  {
    id: 'quran',
    label: 'Quran',
    icon: BookOpen,
  },
  {
    id: 'adhkar',
    label: 'Adhkar',
    icon: Heart,
  },
] as const satisfies readonly {
  id: NavigationTab;
  label: string;
  icon: LucideIcon;
}[];

// ==================== Prayer names ====================

export const PRAYER_NAMES: PrayerName[] = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

// ==================== Prayer details ====================

export const PRAYER_DETAILS = {
  fajr: {
    label: 'Fajr',
    arabic: 'الفجر',
    icon: Sunrise,
  },

  dhuhr: {
    label: 'Dhuhr',
    arabic: 'الظهر',
    icon: Sun,
  },

  asr: {
    label: 'Asr',
    arabic: 'العصر',
    icon: CloudSun,
  },

  maghrib: {
    label: 'Maghrib',
    arabic: 'المغرب',
    icon: Sunset,
  },

  isha: {
    label: 'Isha',
    arabic: 'العشاء',
    icon: MoonStar,
  },
} satisfies Record<
  PrayerName,
  {
    label: string;
    arabic: string;
    icon: LucideIcon;
  }
>;

// ==================== Prayer scenes ====================

export const PRAYER_SCENES = {
  fajr: {
    gradient:
      'linear-gradient(160deg, #243C49, #B89379)',
  },

  dhuhr: {
    gradient:
      'linear-gradient(160deg, #355D50, #829D87)',
  },

  asr: {
    gradient:
      'linear-gradient(160deg, #435C47, #93865E)',
  },

  maghrib: {
    gradient:
      'linear-gradient(160deg, #503F43, #B47C59)',
  },

  isha: {
    gradient:
      'linear-gradient(160deg, #14201C, #173D32)',
  },
} satisfies Record<
  PrayerName,
  { gradient: string }
>;

// ==================== Prayer calculation ====================

export const DEFAULT_PRAYER_SETTINGS:
  PrayerCalculationSettings = {
    method: 'muslim-world-league',

    madhab: 'standard',

    adjustments: {
      fajr: 0,
      dhuhr: 0,
      asr: 0,
      maghrib: 0,
      isha: 0,
    },
  };

export const DEFAULT_CALCULATION_PREFERENCES:
  PrayerCalculationPreferences = {
    ...DEFAULT_PRAYER_SETTINGS,

    mode: 'auto',

    adjustments: {
      ...DEFAULT_PRAYER_SETTINGS.adjustments,
    },
  };

// ==================== Calculation methods ====================

export const CALCULATION_METHODS = {
  'muslim-world-league': 'Muslim World League',

  egyptian: 'Egyptian General Authority',

  karachi: 'University of Islamic Sciences, Karachi',

  'umm-al-qura': 'Umm Al-Qura',

  'north-america': 'North America (ISNA)',

  dubai: 'Dubai',

  kuwait: 'Kuwait',

  qatar: 'Qatar',

  singapore: 'Singapore',

  turkey: 'Turkey',
} satisfies Record<
  PrayerCalculationMethod,
  string
>;

// ==================== Country calculation methods ====================

export const COUNTRY_CALCULATION_METHODS:
  Partial<Record<string, PrayerCalculationMethod>> = {
    EG: 'egyptian',
    SA: 'umm-al-qura',
    PK: 'karachi',
    AE: 'dubai',
    KW: 'kuwait',
    QA: 'qatar',
    SG: 'singapore',
    TR: 'turkey',
    US: 'north-america',
    CA: 'north-america',
  };

// ==================== City search ====================

export const CITY_SEARCH_CONFIG = {
  MIN_QUERY_LENGTH: 3,

  MAX_RESULTS: 10,

  DEBOUNCE_DELAY: 400,
} as const;

// ==================== Prayer preferences ====================

export const DEFAULT_PRAYER_PREFERENCES:
  PrayerPreference[] = PRAYER_NAMES.map((prayer) => ({
    prayer,

    reminderMode: 'disabled',

    reminderBeforeMinutes: 0,
  }));

// ==================== Reminder modes ====================

export const REMINDER_MODES = [
  {
    value: 'disabled',
    label: 'Silence',
    icon: BellOff,
  },

  {
    value: 'notification',
    label: 'Notification',
    icon: Bell,
  },

  {
    value: 'adhan',
    label: 'Adhan',
    icon: Volume2,
  },
] as const satisfies readonly {
  value: PrayerPreference['reminderMode'];
  label: string;
  icon: LucideIcon;
}[];

// ==================== Reminder scheduler ====================

export const REMINDER_CONFIG = {
  ALARM_PREFIX: 'sakina:prayer:',

  REFRESH_ALARM_NAME: 'sakina:refresh',

  MAX_BEFORE_MINUTES: 60,

  SCHEDULE_DAYS: 2,

  REFRESH_INTERVAL_MINUTES: 60,

  MAX_LATE_MINUTES: 2,
} as const;

// ==================== Reminder delays ====================

export const REMINDER_DELAYS = [
  0,
  5,
  10,
  15,
  20,
  30,
  45,
  REMINDER_CONFIG.MAX_BEFORE_MINUTES,
] as const;

// ==================== Adhan audio ====================

export const AUDIO_CONFIG = {
  DEFAULT_VOLUME: 0.7,

  MIN_VOLUME: 0,

  MAX_VOLUME: 1,

  OFFSCREEN_URL: '/offscreen.html',

  MESSAGE_TARGET: 'sakina-audio',

  FILES: {
    DEFAULT: '/audio/adhan.mp3',
    FAJR: '/audio/adhan-fajr.mp3',
  },
} as const;

export const DEFAULT_AUDIO_SETTINGS:
  AudioSettings = {
    volume: AUDIO_CONFIG.DEFAULT_VOLUME,
  };
