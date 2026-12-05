
import type {
  Prayer,
  PrayerPreference,
} from '../../types';

function mockTime(hour: number, minute: number): Date {
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date;
}

export function createMockPrayers(): Prayer[] {
  return [
    { name: 'fajr', time: mockTime(5, 42) },
    { name: 'dhuhr', time: mockTime(12, 9) },
    { name: 'asr', time: mockTime(14, 46) },
    { name: 'maghrib', time: mockTime(17, 6) },
    { name: 'isha', time: mockTime(18, 32) },
  ];
}

export function createMockPreferences(): PrayerPreference[] {
  return createMockPrayers().map(({ name }) => ({
    prayer: name,
    reminderMode: 'adhan',
    reminderBeforeMinutes: 0,
  }));
}
