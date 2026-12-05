
export type PrayerName =
  | 'fajr'
  | 'dhuhr'
  | 'asr'
  | 'maghrib'
  | 'isha';

export type ReminderMode =
  | 'adhan'
  | 'notification'
  | 'disabled';

export interface Prayer {
  name: PrayerName;
  time: Date;
}

export interface PrayerPreference {
  prayer: PrayerName;
  reminderMode: ReminderMode;
  reminderBeforeMinutes: number;
}

export type NavigationTab = 'salat' | 'quran' | 'adhkar';

export interface BottomNavigationProps {
  activeTab: NavigationTab;
  onChange: (tab: NavigationTab) => void;
}

export interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
}

export interface PrayerHeroProps {
  prayer: PrayerName;
  time: string;
  countdown: string;
}

export interface PrayerListProps {
  prayers: Prayer[];
  nextPrayer: PrayerName;
  preferences: PrayerPreference[];
  onToggleReminder: (name: PrayerName) => void;
}

export interface SalatViewProps {
  prayers: Prayer[];
  nextPrayer: PrayerName;
  preferences: PrayerPreference[];
  countdown: string;
  nextPrayerTime: string;
  onToggleReminder: (name: PrayerName) => void;
}
export type Theme = 'light' | 'dark';

export interface SettingsViewProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onBack: () => void;
}