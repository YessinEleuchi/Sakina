
import { useState } from 'react';

import {
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  RotateCcw,
  LoaderCircle,
} from 'lucide-react';

import {
  CALCULATION_METHODS,
  COUNTRY_CALCULATION_METHODS,
  PRAYER_NAMES,
  PRAYER_DETAILS,
} from '../../../constants';

import {
  getRecommendedMethod,
} from '../../salat/services/calculation.service';

import type {
  CalculationSettingsProps,
  PrayerCalculationMethod,
  AsrMethod,
} from '../../../types';

export function CalculationSettings({
  calculationState,
  countryCode,
}: CalculationSettingsProps) {
  const [showAdvanced, setShowAdvanced] =
    useState(false);

  const {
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
  } = calculationState;

  const isDisabled = !isReady || isSaving;

  const recommendedMethod =
    getRecommendedMethod(countryCode);

  const normalizedCountryCode =
    countryCode?.trim().toUpperCase();

  const hasCountryMethod = Boolean(
    normalizedCountryCode &&
    COUNTRY_CALCULATION_METHODS[normalizedCountryCode],
  );

  return (
    <section className="space-y-4 border-t border-[var(--border)] pt-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">
          Horaires de prière
        </h3>

        {isSaving && (
          <LoaderCircle
            size={14}
            className="animate-spin text-[var(--muted)]"
          />
        )}
      </div>

      {/* Calculation mode */}

      <div className="space-y-2">
        <p className="text-xs font-medium">
          Mode de calcul
        </p>

        <div className="grid grid-cols-2 gap-1 rounded-xl bg-sage/10 p-1">
          <button
            type="button"
            disabled={isDisabled}
            aria-pressed={preferences.mode === 'auto'}
            onClick={() => setMode('auto')}
            className={`rounded-lg px-3 py-2 text-xs
              disabled:opacity-50
              ${
                preferences.mode === 'auto'
                  ? 'bg-[var(--surface)] font-semibold shadow-sm'
                  : 'text-[var(--muted)]'
              }`}
          >
            Automatique
          </button>

          <button
            type="button"
            disabled={isDisabled}
            aria-pressed={preferences.mode === 'manual'}
            onClick={() => setMode('manual')}
            className={`rounded-lg px-3 py-2 text-xs
              disabled:opacity-50
              ${
                preferences.mode === 'manual'
                  ? 'bg-[var(--surface)] font-semibold shadow-sm'
                  : 'text-[var(--muted)]'
              }`}
          >
            Manuel
          </button>
        </div>
      </div>

      {/* Calculation method */}

      {preferences.mode === 'auto' ? (
        <div className="space-y-1 rounded-xl bg-sage/10 p-3">
          <p className="text-xs text-[var(--muted)]">
            Méthode utilisée
          </p>

          <p className="text-sm font-medium">
            {CALCULATION_METHODS[recommendedMethod]}
          </p>

          <p className="text-[11px] text-[var(--muted)]">
            {hasCountryMethod
              ? 'Méthode recommandée selon votre pays.'
              : 'Méthode de secours utilisée.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <label
            htmlFor="calculation-method"
            className="text-xs font-medium"
          >
            Méthode de calcul
          </label>

          <select
            id="calculation-method"
            value={preferences.method}
            disabled={isDisabled}
            onChange={(event) =>
              setMethod(
                event.target.value as PrayerCalculationMethod,
              )
            }
            className="w-full rounded-xl border
                       border-[var(--border)]
                       bg-[var(--surface)] p-3
                       text-xs text-[var(--foreground)]
                       disabled:opacity-50"
          >
            {Object.entries(CALCULATION_METHODS).map(
              ([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ),
            )}
          </select>
        </div>
      )}

      {/* Asr method */}

      <div className="space-y-2">
        <label
          htmlFor="asr-method"
          className="text-xs font-medium"
        >
          Calcul de l'Asr
        </label>

        <select
          id="asr-method"
          value={preferences.madhab}
          disabled={isDisabled}
          onChange={(event) =>
            setMadhab(event.target.value as AsrMethod)
          }
          className="w-full rounded-xl border
                     border-[var(--border)]
                     bg-[var(--surface)] p-3
                     text-xs text-[var(--foreground)]
                     disabled:opacity-50"
        >
          <option value="standard">
            Standard (Maliki, Shafi'i, Hanbali)
          </option>

          <option value="hanafi">
            Hanafi
          </option>
        </select>
      </div>

      {/* Advanced adjustments */}

      <div className="space-y-3">
        <button
          type="button"
          aria-expanded={showAdvanced}
          onClick={() =>
            setShowAdvanced((previous) => !previous)
          }
          className="flex w-full items-center justify-between
                     rounded-xl bg-sage/10 p-3 text-xs"
        >
          Ajustements avancés

          {showAdvanced ? (
            <ChevronUp size={16} />
          ) : (
            <ChevronDown size={16} />
          )}
        </button>

        {showAdvanced && (
          <div className="space-y-2">
            {PRAYER_NAMES.map((prayer) => {
              const minutes =
                preferences.adjustments[prayer];

              return (
                <div
                  key={prayer}
                  className="flex items-center justify-between
                             rounded-lg px-2 py-1"
                >
                  <span className="text-xs font-medium">
                    {PRAYER_DETAILS[prayer].label}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Réduire ${prayer} d'une minute`}
                      disabled={isDisabled || minutes <= -30}
                      onClick={() =>
                        setAdjustment(prayer, minutes - 1)
                      }
                      className="rounded-lg bg-sage/15 p-2
                                 disabled:opacity-40"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="w-14 text-center text-xs tabular-nums">
                      {minutes > 0 ? '+' : ''}
                      {minutes} min
                    </span>

                    <button
                      type="button"
                      aria-label={`Augmenter ${prayer} d'une minute`}
                      disabled={isDisabled || minutes >= 30}
                      onClick={() =>
                        setAdjustment(prayer, minutes + 1)
                      }
                      className="rounded-lg bg-sage/15 p-2
                                 disabled:opacity-40"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              disabled={isDisabled}
              onClick={resetAdjustments}
              className="w-full rounded-lg p-2 text-xs
                         text-[var(--muted)]
                         hover:bg-sage/10
                         disabled:opacity-50"
            >
              Réinitialiser les ajustements
            </button>
          </div>
        )}
      </div>

      {/* Reset settings */}

      <button
        type="button"
        disabled={isDisabled}
        onClick={resetSettings}
        className="flex w-full items-center justify-center
                   gap-2 rounded-xl border border-[var(--border)]
                   p-3 text-xs disabled:opacity-50"
      >
        <RotateCcw size={14} />

        Restaurer les paramètres par défaut
      </button>

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}

      <p className="text-center text-[11px] text-[var(--muted)]">
        Vos paramètres sont enregistrés localement.
      </p>
    </section>
  );
}
