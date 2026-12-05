
import {
  Clock3,
  BookOpen,
  Heart,
  Sunrise,
  Sun,
  CloudSun,
  Sunset,
  MoonStar,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { NavigationTab, PrayerName } from '../types';

export const TABS = [
  { id: 'salat', label: 'Salat', icon: Clock3 },
  { id: 'quran', label: 'Quran', icon: BookOpen },
  { id: 'adhkar', label: 'Adhkar', icon: Heart },
] as const satisfies readonly {
  id: NavigationTab;
  label: string;
  icon: LucideIcon;
}[];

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

export const PRAYER_SCENES = {
  fajr: {
    gradient: 'linear-gradient(160deg, #243C49, #B89379)',
  },
  dhuhr: {
    gradient: 'linear-gradient(160deg, #355D50, #829D87)',
  },
  asr: {
    gradient: 'linear-gradient(160deg, #435C47, #93865E)',
  },
  maghrib: {
    gradient: 'linear-gradient(160deg, #503F43, #B47C59)',
  },
  isha: {
    gradient: 'linear-gradient(160deg, #14201C, #173D32)',
  },
} satisfies Record<PrayerName, { gradient: string }>;
