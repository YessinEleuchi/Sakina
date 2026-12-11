
// ==================== Navigation ====================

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

// ==================== Theme ====================

export type Theme = 'light' | 'dark';

export interface ThemeSettingsProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

// ==================== Prayer ====================

export type PrayerName =
  | 'fajr'
  | 'dhuhr'
  | 'asr'
  | 'maghrib'
  | 'isha';

export interface Prayer {
  name: PrayerName;
  time: Date;
}

export interface DailyPrayerSchedule {
  date: string;
  prayers: Prayer[];
}

// ==================== Prayer preferences ====================

export type ReminderMode =
  | 'adhan'
  | 'notification'
  | 'disabled';

export interface PrayerPreference {
  prayer: PrayerName;
  reminderMode: ReminderMode;
  reminderBeforeMinutes: number;
}

export interface PrayerPreferencesState {
  preferences: PrayerPreference[];

  isReady: boolean;
  isSaving: boolean;
  error: string | null;

  toggleReminder: (
    prayer: PrayerName,
  ) => Promise<void>;

  setReminderMode: (
    prayer: PrayerName,
    mode: ReminderMode,
  ) => Promise<void>;

  setReminderBeforeMinutes: (
    prayer: PrayerName,
    minutes: number,
  ) => Promise<void> | undefined;
}

// ==================== Reminder scheduler ====================

export type ReminderKind =
  | 'before-prayer'
  | 'prayer-time';

export type ReminderAction =
  | 'notification'
  | 'adhan';

export interface ScheduledReminder {
  id: string;

  prayer: PrayerName;

  kind: ReminderKind;
  action: ReminderAction;

  scheduledAt: number;
  prayerTime: number;

  minutesBefore: number;
}

// ==================== Location ====================

export interface UserLocation {
  latitude: number;
  longitude: number;

  timezone: string;
  accuracy: number | null;

  updatedAt: number;

  city?: string;
  country?: string;
  countryCode?: string;
}

export type LocationStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'error';

// ==================== Reverse geocoding ====================

export interface GeocodingResult {
  city?: string;
  country?: string;
  countryCode?: string;
}

export interface ReverseGeocodingResponse {
  city?: string;
  locality?: string;
  countryName?: string;
  countryCode?: string;
}

// ==================== City search ====================

export interface City {
  id: number;
  name: string;

  latitude: number;
  longitude: number;

  timezone: string;

  country: string;
  countryCode: string;

  region?: string;
}

export interface CitySearchResult {
  id: number;
  name: string;

  latitude: number;
  longitude: number;

  timezone?: string;

  country?: string;
  country_code?: string;

  admin1?: string;
}

export interface CitySearchResponse {
  results?: CitySearchResult[];
}

export type CitySearchStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'error';

// ==================== Location components ====================

export interface LocationSetupProps {
  isLoading: boolean;
  error: string | null;

  onDetect: () => Promise<void>;
  onSelectCity: (city: City) => Promise<void>;
}

export interface LocationIndicatorProps {
  location: UserLocation;

  isLoading: boolean;
  error: string | null;

  onDetect: () => Promise<void>;
}

export interface LocationProps
  extends LocationSetupProps {
  location: UserLocation | null;

  isResolvingCity: boolean;
  cityError: string | null;
}

export interface CitySelectorProps {
  onSelect: (city: City) => Promise<void>;
  onCancel: () => void;
}

// ==================== Prayer calculation ====================

export type PrayerCalculationMethod =
  | 'muslim-world-league'
  | 'egyptian'
  | 'karachi'
  | 'umm-al-qura'
  | 'north-america'
  | 'dubai'
  | 'kuwait'
  | 'qatar'
  | 'singapore'
  | 'turkey';

export type AsrMethod =
  | 'standard'
  | 'hanafi';

export type CalculationMode =
  | 'auto'
  | 'manual';

export interface PrayerCalculationSettings {
  method: PrayerCalculationMethod;
  madhab: AsrMethod;

  adjustments: Record<PrayerName, number>;
}

export interface PrayerCalculationPreferences
  extends PrayerCalculationSettings {
  mode: CalculationMode;
}

export interface CalculationSettingsState {
  preferences: PrayerCalculationPreferences;

  isReady: boolean;
  isSaving: boolean;
  error: string | null;

  setMode: (
    mode: CalculationMode,
  ) => Promise<void>;

  setMethod: (
    method: PrayerCalculationMethod,
  ) => Promise<void>;

  setMadhab: (
    madhab: AsrMethod,
  ) => Promise<void>;

  setAdjustment: (
    prayer: PrayerName,
    minutes: number,
  ) => Promise<void> | undefined;

  resetAdjustments: () => Promise<void>;

  resetSettings: () => Promise<void>;
}

// ==================== Adhan audio settings ====================

export interface AudioSettings {
  volume: number;
}

export interface AudioPlaybackState {
  isPlaying: boolean;
  prayer: PrayerName | null;
}

// ==================== Audio messages ====================

export interface PlayAdhanMessage {
  target: 'sakina-audio';
  type: 'PLAY_ADHAN';

  prayer: PrayerName;
  volume: number;
}

export interface StopAdhanMessage {
  target: 'sakina-audio';
  type: 'STOP_ADHAN';
}

export interface GetAudioStatusMessage {
  target: 'sakina-audio';
  type: 'GET_AUDIO_STATUS';
}

export interface SetAudioVolumeMessage {
  target: 'sakina-audio';
  type: 'SET_VOLUME';

  volume: number;
}

export type AudioMessage =
  | PlayAdhanMessage
  | StopAdhanMessage
  | GetAudioStatusMessage
  | SetAudioVolumeMessage;

export interface AudioResponse {
  success: boolean;

  error?: string;
  state?: AudioPlaybackState;
}

// ==================== Audio control messages ====================

export type AudioControlMessage =
  | {
      target: 'sakina-background';
      type: 'PREVIEW_ADHAN';

      prayer: PrayerName;
    }
  | {
      target: 'sakina-background';
      type: 'STOP_ADHAN';
    }
  | {
      target: 'sakina-background';
      type: 'GET_AUDIO_STATUS';
    };

// ==================== Salat components ====================

export interface PrayerHeroProps {
  prayer: PrayerName;
  time: string;
  countdown: string;
  isTomorrow?: boolean;
}

export interface PrayerListProps {
  prayers: Prayer[];

  nextPrayer: PrayerName | null;

  preferences: PrayerPreference[];

  timezone: string;

  onToggleReminder: (
    name: PrayerName,
  ) => void;
}

export interface SalatGreetingProps {
  timezone?: string;
}

export interface SalatViewProps {
  locationState: LocationProps;

  calculationPreferences: PrayerCalculationPreferences;

  preferences: PrayerPreference[];

  audioState: AudioSettingsState;

  onToggleReminder: (name: PrayerName) => void;
}

// ==================== Settings components ====================

export interface CalculationSettingsProps {
  calculationState: CalculationSettingsState;
  countryCode?: string;
}

export interface PrayerReminderSettingsProps {
  preferences: PrayerPreference[];

  isSaving: boolean;
  error?: string | null;

  onSetReminderMode:
    PrayerPreferencesState['setReminderMode'];

  onSetReminderBeforeMinutes:
    PrayerPreferencesState['setReminderBeforeMinutes'];
}

export interface SettingsViewProps
  extends ThemeSettingsProps {
  locationState: LocationProps;

  calculationState: CalculationSettingsState;

  prayerPreferencesState: PrayerPreferencesState;

  audioState: AudioSettingsState;

  onBack: () => void;
}
export interface AdhanPlaybackBarProps {
  playback: AudioPlaybackState;
  isBusy: boolean;
  error: string | null;
  onStop: () => Promise<void>;
}

export interface AudioSettingsState {
  settings: AudioSettings;
  playback: AudioPlaybackState;

  isReady: boolean;
  isSaving: boolean;
  isBusy: boolean;

  error: string | null;

  setVolume: (volume: number) => Promise<void>;

  preview: (prayer: PrayerName) => Promise<void>;

  stop: () => Promise<void>;

  reset: () => Promise<void>;
}

export interface AudioSettingsProps {
  audioState: AudioSettingsState;
}