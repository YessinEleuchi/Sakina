
import { describe, expect, it } from 'vitest';

import {
  calculatePrayerSchedule,
  findNextPrayer,
  getLocalDateKey,
} from './prayer.service';

import {
  DEFAULT_PRAYER_SETTINGS,
  PRAYER_NAMES,
} from '../../../constants';

import type {
  UserLocation,
  PrayerCalculationSettings,
} from '../../../types';

const SFAX: UserLocation = {
  latitude: 34.7406,
  longitude: 10.7603,
  timezone: 'Africa/Tunis',
  accuracy: 100,
  updatedAt: 0,
};

const TUNIS: UserLocation = {
  ...SFAX,
  latitude: 36.8065,
  longitude: 10.1815,
};

const SOUSSE: UserLocation = {
  ...SFAX,
  latitude: 35.8256,
  longitude: 10.6369,
};

const TEST_DATE = new Date(
  '2026-12-06T10:00:00Z',
);

describe('Prayer Service', () => {
  describe('calculatePrayerSchedule', () => {
    it('should calculate five daily prayers', () => {
      const schedule = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      expect(schedule.prayers).toHaveLength(5);

      expect(
        schedule.prayers.map((prayer) => prayer.name),
      ).toEqual(PRAYER_NAMES);
    });

    it('should return valid dates', () => {
      const schedule = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      for (const prayer of schedule.prayers) {
        expect(prayer.time).toBeInstanceOf(Date);

        expect(
          Number.isFinite(prayer.time.getTime()),
        ).toBe(true);
      }
    });

    it('should return prayers in chronological order', () => {
      const schedule = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      const timestamps = schedule.prayers.map(
        (prayer) => prayer.time.getTime(),
      );

      expect(timestamps).toEqual(
        [...timestamps].sort((a, b) => a - b),
      );

      expect(new Set(timestamps).size).toBe(5);
    });

    it('should calculate different times for different cities', () => {
      const sfax = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      const tunis = calculatePrayerSchedule(
        TUNIS,
        TEST_DATE,
      );

      const sousse = calculatePrayerSchedule(
        SOUSSE,
        TEST_DATE,
      );

      const timestamps = (
        schedule: typeof sfax,
      ) =>
        schedule.prayers.map(
          (prayer) => prayer.time.getTime(),
        );

      expect(timestamps(sfax))
        .not.toEqual(timestamps(tunis));

      expect(timestamps(sfax))
        .not.toEqual(timestamps(sousse));

      expect(timestamps(tunis))
        .not.toEqual(timestamps(sousse));
    });

    it('should calculate tomorrow schedule', () => {
      const tomorrow = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
        DEFAULT_PRAYER_SETTINGS,
        1,
      );

      expect(tomorrow.date).toBe('2026-12-07');
      expect(tomorrow.prayers).toHaveLength(5);
    });

    it('should handle month transitions', () => {
      const schedule = calculatePrayerSchedule(
        SFAX,
        new Date('2026-12-31T12:00:00Z'),
        DEFAULT_PRAYER_SETTINGS,
        1,
      );

      expect(schedule.date).toBe('2027-01-01');
    });

    it('should apply manual adjustments', () => {
      const original = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      const settings: PrayerCalculationSettings = {
        ...DEFAULT_PRAYER_SETTINGS,
        adjustments: {
          ...DEFAULT_PRAYER_SETTINGS.adjustments,
          fajr: 5,
        },
      };

      const adjusted = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
        settings,
      );

      const originalFajr = original.prayers.find(
        (prayer) => prayer.name === 'fajr',
      );

      const adjustedFajr = adjusted.prayers.find(
        (prayer) => prayer.name === 'fajr',
      );

      expect(originalFajr).toBeDefined();
      expect(adjustedFajr).toBeDefined();

      if (!originalFajr || !adjustedFajr) {
        throw new Error('Fajr not found');
      }

      expect(
        adjustedFajr.time.getTime() -
        originalFajr.time.getTime(),
      ).toBe(5 * 60 * 1000);
    });
  });

  describe('findNextPrayer', () => {
    it('should return Fajr before the first prayer', () => {
      const schedule = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      const now = new Date(
        '2026-12-06T00:00:00Z',
      );

      const next = findNextPrayer(
        schedule.prayers,
        now,
      );

      expect(next?.name).toBe('fajr');
    });

    it('should return Dhuhr after Fajr', () => {
      const schedule = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      const fajr = schedule.prayers.find(
        (prayer) => prayer.name === 'fajr',
      );

      if (!fajr) {
        throw new Error('Fajr not found');
      }

      const now = new Date(
        fajr.time.getTime() + 1000,
      );

      const next = findNextPrayer(
        schedule.prayers,
        now,
      );

      expect(next?.name).toBe('dhuhr');
    });

    it('should return null after Isha', () => {
      const schedule = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      const isha = schedule.prayers.find(
        (prayer) => prayer.name === 'isha',
      );

      if (!isha) {
        throw new Error('Isha not found');
      }

      const now = new Date(
        isha.time.getTime() + 1000,
      );

      expect(
        findNextPrayer(schedule.prayers, now),
      ).toBeNull();
    });

    it('should find tomorrow Fajr after Isha', () => {
      const today = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
      );

      const tomorrow = calculatePrayerSchedule(
        SFAX,
        TEST_DATE,
        DEFAULT_PRAYER_SETTINGS,
        1,
      );

      const isha = today.prayers.find(
        (prayer) => prayer.name === 'isha',
      );

      if (!isha) {
        throw new Error('Isha not found');
      }

      const now = new Date(
        isha.time.getTime() + 1000,
      );

      const next =
        findNextPrayer(today.prayers, now) ??
        findNextPrayer(tomorrow.prayers, now);

      expect(next?.name).toBe('fajr');

      expect(next).toEqual(
        tomorrow.prayers.find(
          (prayer) => prayer.name === 'fajr',
        ),
      );
    });

    it('should return null for an empty schedule', () => {
      expect(
        findNextPrayer([], TEST_DATE),
      ).toBeNull();
    });
  });

  describe('getLocalDateKey', () => {
    it('should return the local date in Tunisia', () => {
      expect(
        getLocalDateKey(
          TEST_DATE,
          'Africa/Tunis',
        ),
      ).toBe('2026-12-06');
    });

    it('should handle timezone date differences', () => {
      const date = new Date(
        '2026-12-06T23:30:00Z',
      );

      expect(
        getLocalDateKey(date, 'Africa/Tunis'),
      ).toBe('2026-12-07');

      expect(
        getLocalDateKey(date, 'America/New_York'),
      ).toBe('2026-12-06');
    });
  });
});
