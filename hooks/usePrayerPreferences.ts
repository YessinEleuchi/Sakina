
import { useEffect, useRef, useState } from 'react';

import {
  DEFAULT_PRAYER_PREFERENCES,
  REMINDER_CONFIG,
  REMINDER_MODES,
} from '../constants';

import {
  prayerPreferencesStorage,
} from '../lib/storage/prayerPreferences';

import type {
  PrayerName,
  PrayerPreference,
  ReminderMode,
} from '../types';

export function usePrayerPreferences() {
  const [preferences, setPreferences] =
    useState<PrayerPreference[]>(
      DEFAULT_PRAYER_PREFERENCES,
    );

  const [isReady, setIsReady] = useState(false);

  const [isSaving, setIsSaving] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const busy = useRef(false);

  // ==================== Initialization ====================

  useEffect(() => {
    let active = true;
    let storageChanged = false;

    const unwatch = prayerPreferencesStorage.watch(
      (value) => {
        storageChanged = true;

        if (!active) return;

        setPreferences(
          value ?? DEFAULT_PRAYER_PREFERENCES,
        );
      },
    );

    prayerPreferencesStorage
      .getValue()
      .then((savedPreferences) => {
        if (!active || storageChanged) return;

        setPreferences(savedPreferences);
      })
      .catch(() => {
        if (!active) return;

        setError(
          'Impossible de charger les préférences de rappel.',
        );
      })
      .finally(() => {
        if (active) {
          setIsReady(true);
        }
      });

    return () => {
      active = false;
      unwatch();
    };
  }, []);

  // ==================== Persistence ====================

  const updatePreferences = async (
    updater: (
      current: PrayerPreference[],
    ) => PrayerPreference[],
  ): Promise<void> => {
    if (!isReady || busy.current) return;

    busy.current = true;

    setIsSaving(true);
    setError(null);

    try {
      const current =
        await prayerPreferencesStorage.getValue();

      const updated = updater(current);

      await prayerPreferencesStorage.setValue(updated);

      setPreferences(updated);
    } catch {
      setError(
        'Impossible d’enregistrer les préférences de rappel.',
      );
    } finally {
      busy.current = false;
      setIsSaving(false);
    }
  };



const toggleReminder = (
  name: PrayerName,
): Promise<void> =>
  updatePreferences((current) =>
    current.map((preference) => {
      if (preference.prayer !== name) {
        return preference;
      }

      const currentIndex = REMINDER_MODES.findIndex(
        (mode) => mode.value === preference.reminderMode,
      );

      const nextIndex =
        (currentIndex + 1) % REMINDER_MODES.length;

      const nextMode =
        REMINDER_MODES[nextIndex]?.value ?? 'disabled';

      return {
        ...preference,
        reminderMode: nextMode,
      };
    }),
  );

  // ==================== Reminder mode ====================

  const setReminderMode = (
    name: PrayerName,
    reminderMode: ReminderMode,
  ): Promise<void> =>
    updatePreferences((current) =>
      current.map((preference) =>
        preference.prayer === name
          ? {
              ...preference,
              reminderMode,
            }
          : preference,
      ),
    );

  // ==================== Reminder delay ====================

  const setReminderBeforeMinutes = async (
    name: PrayerName,
    minutes: number,
  ): Promise<void> => {
    if (!Number.isFinite(minutes)) return;

    const reminderBeforeMinutes = Math.max(
      0,
      Math.min(
        REMINDER_CONFIG.MAX_BEFORE_MINUTES,
        Math.round(minutes),
      ),
    );

    await updatePreferences((current) =>
      current.map((preference) =>
        preference.prayer === name
          ? {
              ...preference,
              reminderBeforeMinutes,
            }
          : preference,
      ),
    );
  };

  // ==================== Reset ====================

  const resetPreferences = (): Promise<void> =>
    updatePreferences(() =>
      DEFAULT_PRAYER_PREFERENCES.map(
        (preference) => ({ ...preference }),
      ),
    );

  return {
    preferences,

    isReady,
    isSaving,
    error,

    toggleReminder,
    setReminderMode,
    setReminderBeforeMinutes,

    resetPreferences,
  };
}
