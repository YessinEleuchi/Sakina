
import { describe, expect, it } from 'vitest';

import {
  getRecommendedMethod,
  resolveCalculationSettings,
} from './calculation.service';

import {
  DEFAULT_CALCULATION_PREFERENCES,
  DEFAULT_PRAYER_SETTINGS,
} from '../../../constants';

import type {
  UserLocation,
  PrayerCalculationPreferences,
} from '../../../types';

const LOCATION: UserLocation = {
  latitude: 34.7406,
  longitude: 10.7603,
  timezone: 'Africa/Tunis',
  accuracy: 100,
  updatedAt: 0,
  countryCode: 'TN',
};

describe('Calculation Service', () => {
  describe('getRecommendedMethod', () => {
    it('should recommend Egyptian for Egypt', () => {
      expect(
        getRecommendedMethod('EG'),
      ).toBe('egyptian');
    });

    it('should recommend Umm Al-Qura for Saudi Arabia', () => {
      expect(
        getRecommendedMethod('SA'),
      ).toBe('umm-al-qura');
    });

    it('should recommend Karachi for Pakistan', () => {
      expect(
        getRecommendedMethod('PK'),
      ).toBe('karachi');
    });

    it('should normalize country codes', () => {
      expect(
        getRecommendedMethod(' eg '),
      ).toBe('egyptian');
    });

    it('should use fallback for unknown countries', () => {
      expect(
        getRecommendedMethod('XX'),
      ).toBe(DEFAULT_PRAYER_SETTINGS.method);
    });

    it('should use fallback without country code', () => {
      expect(
        getRecommendedMethod(),
      ).toBe(DEFAULT_PRAYER_SETTINGS.method);
    });

    it('should use fallback for Tunisia until validated', () => {
      expect(
        getRecommendedMethod('TN'),
      ).toBe('muslim-world-league');
    });
  });

  describe('resolveCalculationSettings', () => {
    it('should use recommended method in auto mode', () => {
      const settings = resolveCalculationSettings({
        ...LOCATION,
        countryCode: 'EG',
      });

      expect(settings.method).toBe('egyptian');
    });

    it('should respect manual method', () => {
      const preferences: PrayerCalculationPreferences = {
        ...DEFAULT_CALCULATION_PREFERENCES,
        mode: 'manual',
        method: 'karachi',
      };

      const settings = resolveCalculationSettings(
        LOCATION,
        preferences,
      );

      expect(settings.method).toBe('karachi');
    });

    it('should preserve Asr method', () => {
      const settings = resolveCalculationSettings(
        LOCATION,
        {
          ...DEFAULT_CALCULATION_PREFERENCES,
          madhab: 'hanafi',
        },
      );

      expect(settings.madhab).toBe('hanafi');
    });

    it('should preserve manual adjustments', () => {
      const settings = resolveCalculationSettings(
        LOCATION,
        {
          ...DEFAULT_CALCULATION_PREFERENCES,

          adjustments: {
            ...DEFAULT_CALCULATION_PREFERENCES.adjustments,
            fajr: 5,
            isha: -3,
          },
        },
      );

      expect(settings.adjustments.fajr).toBe(5);
      expect(settings.adjustments.isha).toBe(-3);
    });

    it('should work without location', () => {
      const settings =
        resolveCalculationSettings(null);

      expect(settings).toEqual(
        DEFAULT_PRAYER_SETTINGS,
      );
    });

    it('should not mutate preferences', () => {
      const preferences = {
        ...DEFAULT_CALCULATION_PREFERENCES,

        adjustments: {
          ...DEFAULT_CALCULATION_PREFERENCES.adjustments,
        },
      };

      const settings = resolveCalculationSettings(
        LOCATION,
        preferences,
      );

      settings.adjustments.fajr = 10;

      expect(preferences.adjustments.fajr).toBe(0);
    });
  });
});
