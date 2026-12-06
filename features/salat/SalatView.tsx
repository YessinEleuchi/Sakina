
import { useMemo } from 'react';

import { PrayerHero } from
  '../../components/ui/PrayerHero';

import { PrayerList } from
  './components/PrayerList';

import { PrayerVerse } from
  './components/PrayerVerse';

import { SalatGreeting } from
  './components/SalatGreeting';

import { AdhanPlaybackBar } from
  './components/AdhanPlaybackBar';

import { LocationSetup } from
  '../location/components/LocationSetup';

import { LocationIndicator } from
  '../location/components/LocationIndicator';

import { usePrayerTimes } from
  '../../hooks/usePrayerTimes';

import {
  resolveCalculationSettings,
} from './services/calculation.service';

import type { SalatViewProps } from '../../types';

export function SalatView({
  locationState,
  calculationPreferences,
  preferences,
  audioState,
  onToggleReminder,
}: SalatViewProps) {
  const {
    location,
    isLoading,
    error,
    onDetect,
    onSelectCity,
    isResolvingCity,
  } = locationState;

  // ==================== Calculation settings ====================

  const calculationSettings = useMemo(
    () =>
      resolveCalculationSettings(
        location,
        calculationPreferences,
      ),
    [location, calculationPreferences],
  );

  // ==================== Prayer times ====================

  const {
    prayers,
    nextPrayer,
    nextPrayerTime,
    countdown,
    isNextPrayerTomorrow,
    error: prayerError,
  } = usePrayerTimes(
    location,
    calculationSettings,
  );

  // ==================== Render ====================

  return (
    <>
      <SalatGreeting
        timezone={location?.timezone}
      />

      {/* Audio playback */}

      <AdhanPlaybackBar
        playback={audioState.playback}
        isBusy={audioState.isBusy}
        error={audioState.error}
        onStop={audioState.stop}
      />

      {/* Location */}

      {!location ? (
        <LocationSetup
          isLoading={isLoading}
          error={error}
          onDetect={onDetect}
          onSelectCity={onSelectCity}
        />
      ) : (
        <>
          <LocationIndicator
            location={location}
            isLoading={
              isLoading || isResolvingCity
            }
            error={error}
            onDetect={onDetect}
          />

          {/* Prayer calculation error */}

          {prayerError ? (
            <p
              role="alert"
              className="
                rounded-xl bg-red-500/10
                p-3 text-center text-xs
                text-red-600 dark:text-red-400
              "
            >
              {prayerError}
            </p>
          ) : (
            <>
              {/* Next prayer */}

              {nextPrayer && (
                <PrayerHero
                  prayer={nextPrayer.name}
                  time={nextPrayerTime}
                  countdown={countdown}
                />
              )}

              {isNextPrayerTomorrow && (
                <p
                  className="
                    text-center text-xs
                    text-[var(--muted)]
                  "
                >
                  Prochaine prière demain
                </p>
              )}

              {/* Daily prayer schedule */}

              <PrayerList
                prayers={prayers}
                nextPrayer={
                  isNextPrayerTomorrow
                    ? null
                    : nextPrayer?.name ?? null
                }
                preferences={preferences}
                timezone={location.timezone}
                onToggleReminder={onToggleReminder}
              />
            </>
          )}
        </>
      )}

      <PrayerVerse />
    </>
  );
}
