
import {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  DEFAULT_CALCULATION_PREFERENCES,
} from '../constants';

import {
  calculationSettingsStorage,
} from '../lib/storage/calculationSettings';

import type {
  AsrMethod,
  CalculationMode,
  PrayerName,
  PrayerCalculationMethod,
  PrayerCalculationPreferences,
} from '../types';

export function useCalculationSettings() {
  const [preferences, setPreferences] =
    useState<PrayerCalculationPreferences>(
      DEFAULT_CALCULATION_PREFERENCES,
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

    const unwatch = calculationSettingsStorage.watch(
      (value) => {
        storageChanged = true;

        if (!active) return;

        setPreferences(
          value ?? DEFAULT_CALCULATION_PREFERENCES,
        );
      },
    );

    calculationSettingsStorage
      .getValue()
      .then((savedPreferences) => {
        if (!active || storageChanged) return;

        setPreferences(savedPreferences);
      })
      .catch(() => {
        if (!active) return;

        setError(
          'Impossible de charger les paramètres de calcul.',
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
      current: PrayerCalculationPreferences,
    ) => PrayerCalculationPreferences,
  ) => {
    if (!isReady || busy.current) return;

    busy.current = true;

    setIsSaving(true);
    setError(null);

    try {
      const current =
        await calculationSettingsStorage.getValue();

      const updated = updater(current);

      await calculationSettingsStorage.setValue(
        updated,
      );

      setPreferences(updated);
    } catch {
      setError(
        'Impossible d’enregistrer les paramètres.',
      );
    } finally {
      busy.current = false;
      setIsSaving(false);
    }
  };

  // ==================== Calculation mode ====================

  const setMode = (mode: CalculationMode) =>
    updatePreferences((current) => ({
      ...current,
      mode,
    }));

  // ==================== Calculation method ====================

  const setMethod = (
    method: PrayerCalculationMethod,
  ) =>
    updatePreferences((current) => ({
      ...current,
      mode: 'manual',
      method,
    }));

  // ==================== Asr method ====================

  const setMadhab = (madhab: AsrMethod) =>
    updatePreferences((current) => ({
      ...current,
      madhab,
    }));

  // ==================== Prayer adjustments ====================

  const setAdjustment = (
    prayer: PrayerName,
    minutes: number,
  ) => {
    if (!Number.isFinite(minutes)) return;

    const adjustment = Math.max(
      -30,
      Math.min(30, Math.round(minutes)),
    );

    return updatePreferences((current) => ({
      ...current,

      adjustments: {
        ...current.adjustments,
        [prayer]: adjustment,
      },
    }));
  };

  // ==================== Reset adjustments ====================

  const resetAdjustments = () =>
    updatePreferences((current) => ({
      ...current,

      adjustments: {
        ...DEFAULT_CALCULATION_PREFERENCES.adjustments,
      },
    }));

  // ==================== Reset settings ====================

  const resetSettings = () =>
    updatePreferences(() => ({
      ...DEFAULT_CALCULATION_PREFERENCES,

      adjustments: {
        ...DEFAULT_CALCULATION_PREFERENCES.adjustments,
      },
    }));

  return {
    preferences,

    isReady,
    isSaving,
    error,

    setMode,
    setMethod,
    setMadhab,
    setAdjustment,

    resetAdjustments,
    resetSettings,
  };
}
