import type { PrayerName } from './salat.types';

export type AdhkarCategory =
  | 'morning'
  | 'evening'
  | 'after-prayer';

// ==================== Dhikr source ====================

export interface DhikrSource {
  collection: string;
  reference: string;
  url: string;
}

// ==================== Dhikr ====================

export interface Dhikr {
  id: string;

  arabic: string;

  repetitions: number;

  source: DhikrSource;
}

// ==================== Adhkar components ====================

export interface AdhkarTabsProps {
  activeCategory: AdhkarCategory;

  onChange: (category: AdhkarCategory) => void;
}

export interface DhikrCardProps {
  dhikr: Dhikr;
}

export interface AdhkarListProps {
  adhkar: readonly Dhikr[];
}

// ==================== Adhkar reminders ====================

export interface AdhkarReminderPreference {
  enabled: boolean;
  delayMinutes: number;
}

export type AdhkarPreferences = Record<
  AdhkarCategory,
  AdhkarReminderPreference
>;

export interface AdhkarPreferencesState {
  preferences: AdhkarPreferences;

  isReady: boolean;
  isSaving: boolean;
  error: string | null;

  setEnabled: (
    category: AdhkarCategory,
    enabled: boolean,
  ) => Promise<void>;

  setDelay: (
    category: AdhkarCategory,
    minutes: number,
  ) => Promise<void>;
}

export interface AdhkarReminderSettingsProps {
  adhkarState: AdhkarPreferencesState;
}

// ==================== Scheduled Adhkar reminder ====================

export interface ScheduledAdhkarReminder {
  id: string;

  category: AdhkarCategory;

  prayer: PrayerName;

  prayerTime: number;

  scheduledAt: number;

  delayMinutes: number;
}