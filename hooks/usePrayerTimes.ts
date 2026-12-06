
import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  calculatePrayerSchedule,
  findNextPrayer,
  getLocalDateKey,
} from '../features/salat/services/prayer.service';

import { formatTime } from
  '../features/salat/utils/formatTime';

import { formatCountdown } from
  '../features/salat/utils/countdown';

import { DEFAULT_PRAYER_SETTINGS } from '../constants';

import type {
  UserLocation,
  PrayerCalculationSettings,
} from '../types';

export function usePrayerTimes(
  location: UserLocation | null,
  settings: PrayerCalculationSettings =
    DEFAULT_PRAYER_SETTINGS,
) {
  const [now, setNow] = useState(
    () => new Date(),
  );

  useEffect(() => {
    if (!location) return;

    const updateTime = () => {
      setNow(new Date());
    };

    updateTime();

    const timer = setInterval(
      updateTime,
      1000,
    );

    return () => clearInterval(timer);
  }, [location]);

  const dateKey = location
    ? getLocalDateKey(now, location.timezone)
    : null;

  const result = useMemo(() => {
    if (!location || !dateKey) {
      return {
        today: null,
        tomorrow: null,
        error: null,
      };
    }

    try {
      const referenceDate = new Date();

      const today = calculatePrayerSchedule(
        location,
        referenceDate,
        settings,
      );

      const tomorrow = calculatePrayerSchedule(
        location,
        referenceDate,
        settings,
        1,
      );

      return {
        today,
        tomorrow,
        error: null,
      };
    } catch (error) {
      return {
        today: null,
        tomorrow: null,

        error:
          error instanceof Error
            ? error.message
            : 'Impossible de calculer les horaires.',
      };
    }
  }, [location, dateKey, settings]);

  const prayers = result.today?.prayers ?? [];

  const nextPrayerToday = findNextPrayer(
    prayers,
    now,
  );

  const nextPrayerTomorrow = findNextPrayer(
    result.tomorrow?.prayers ?? [],
    now,
  );

  const nextPrayer =
    nextPrayerToday ?? nextPrayerTomorrow;

  const isNextPrayerTomorrow =
    nextPrayerToday === null &&
    nextPrayerTomorrow !== null;


  const countdown = nextPrayer
    ? formatCountdown(nextPrayer.time, now)
    : '00:00:00';

  const nextPrayerTime =
    nextPrayer && location
      ? formatTime(
          nextPrayer.time,
          location.timezone,
        )
      : '';

  return {
    prayers,
    nextPrayer,
    nextPrayerTime,
    countdown,
    isNextPrayerTomorrow,
    error: result.error,
  };
}
