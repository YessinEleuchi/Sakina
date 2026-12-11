import { useEffect, useRef, useState } from 'react';

import {
  DEFAULT_ADHKAR_PREFERENCES,
  ADHKAR_REMINDER_DELAYS,
} from '../constants';

import {
  adhkarPreferencesStorage,
} from '../lib/storage/adhkarPreferences';

import type {
  AdhkarCategory,
  AdhkarPreferences,
  AdhkarPreferencesState,
  AdhkarReminderPreference,
} from '../types';

export function useAdhkarPreferences():
  AdhkarPreferencesState {

  const [preferences, setPreferences] =
    useState<AdhkarPreferences>(
      DEFAULT_ADHKAR_PREFERENCES,
    );

  const [isReady, setIsReady] =
    useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const savingRef = useRef(false);

  // ==================== Initialization ====================

  useEffect(() => {
    let active = true;
    let changed = false;

    const unwatch =
      adhkarPreferencesStorage.watch((value) => {
        changed = true;

        if (active) {
          setPreferences(value);
        }
      });

    void adhkarPreferencesStorage
      .getValue()
      .then((value) => {
        if (active) {
          if (!changed) {
            setPreferences(value);
          }

          setIsReady(true);
        }
      })
      .catch(() => {
        if (active) {
          setError(
            'Impossible de charger les préférences Adhkar.',
          );
        }
      });

    return () => {
      active = false;
      unwatch();
    };
  }, []);

  // ==================== Update preferences ====================

  const updatePreference = async (
    category: AdhkarCategory,
    changes: Partial<AdhkarReminderPreference>,
  ): Promise<void> => {
    if (!isReady || savingRef.current) return;

    savingRef.current = true;

    setIsSaving(true);
    setError(null);

    try {
      const current =
        await adhkarPreferencesStorage.getValue();

      const updated: AdhkarPreferences = {
        ...current,

        [category]: {
          ...current[category],
          ...changes,
        },
      };

      await adhkarPreferencesStorage.setValue(
        updated,
      );

      setPreferences(updated);

    } catch {
      setError(
        'Impossible de sauvegarder les préférences Adhkar.',
      );

    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  };

  // ==================== Enable / Disable ====================

  const setEnabled = async (
    category: AdhkarCategory,
    enabled: boolean,
  ): Promise<void> => {
    await updatePreference(category, {
      enabled,
    });
  };

  // ==================== Reminder delay ====================

  const setDelay = async (
    category: AdhkarCategory,
    minutes: number,
  ): Promise<void> => {
    const isValid =
      ADHKAR_REMINDER_DELAYS.some(
        (delay) => delay === minutes,
      );

    if (!isValid) return;

    await updatePreference(category, {
      delayMinutes: minutes,
    });
  };

  return {
    preferences,

    isReady,
    isSaving,
    error,

    setEnabled,
    setDelay,
  };
}