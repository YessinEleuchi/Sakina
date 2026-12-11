import type {
  LocationProps,
  CalculationSettingsState,
  PrayerPreferencesState,
  AudioSettingsState,
} from './salat.types';

import type {
  AdhkarPreferencesState,
} from './adhkar.types';

export type NavigationTab =
  | 'salat'
  | 'adhkar';

export interface BottomNavigationProps {
  activeTab: NavigationTab;
  onChange: (tab: NavigationTab) => void;
}

export interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
}

export type Theme = 'light' | 'dark';

export interface ThemeSettingsProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export interface SettingsViewProps
  extends ThemeSettingsProps {
  locationState: LocationProps;

  calculationState: CalculationSettingsState;

  prayerPreferencesState: PrayerPreferencesState;

  audioState: AudioSettingsState;

  adhkarState: AdhkarPreferencesState;

  onBack: () => void;
}