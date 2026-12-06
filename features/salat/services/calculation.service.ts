
import {
  COUNTRY_CALCULATION_METHODS,
  DEFAULT_PRAYER_SETTINGS,
  DEFAULT_CALCULATION_PREFERENCES,
} from '../../../constants';

import type {
  UserLocation,
  PrayerCalculationMethod,
  PrayerCalculationSettings,
  PrayerCalculationPreferences,
} from '../../../types';

export function getRecommendedMethod(
  countryCode?: string,
): PrayerCalculationMethod {
  const normalizedCode =
    countryCode?.trim().toUpperCase();

  if (!normalizedCode) {
    return DEFAULT_PRAYER_SETTINGS.method;
  }

  return (
    COUNTRY_CALCULATION_METHODS[normalizedCode] ??
    DEFAULT_PRAYER_SETTINGS.method
  );
}

export function resolveCalculationSettings(
  location: UserLocation | null,
  preferences: PrayerCalculationPreferences =
    DEFAULT_CALCULATION_PREFERENCES,
): PrayerCalculationSettings {
  const method =
    preferences.mode === 'auto'
      ? getRecommendedMethod(location?.countryCode)
      : preferences.method;

  return {
    method,
    madhab: preferences.madhab,

    adjustments: {
      ...preferences.adjustments,
    },
  };
}
