
import { ArrowLeft } from 'lucide-react';

import { ThemeSettings } from
  './components/ThemeSettings';

import { CalculationSettings } from
  './components/CalculationSettings';

import { LocationSettings } from
  '../location/components/LocationSettings';

import AudioSettings from
  './components/AudioSettings';

import PrayerReminderSettings from
  './components/PrayerReminderSettings';

import type { SettingsViewProps } from '../../types';

export function SettingsView({
  isDark,
  onToggleTheme,
  locationState,
  calculationState,
  prayerPreferencesState,
  audioState,
  onBack,
}: SettingsViewProps) {
  return (
    <section className="space-y-5">

      {/* Back navigation */}

      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm"
      >
        <ArrowLeft size={18} />

        Retour
      </button>

      {/* Header */}

      <h2 className="text-xl font-semibold">
        Paramètres
      </h2>

      {/* Theme */}

      <ThemeSettings
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      {/* Location */}

      <LocationSettings {...locationState} />

      {/* Prayer calculation */}

      <CalculationSettings
        calculationState={calculationState}
        countryCode={
          locationState.location?.countryCode
        }
      />

      {/* Prayer reminders */}

      <PrayerReminderSettings
        preferences={
          prayerPreferencesState.preferences
        }
        isSaving={
          prayerPreferencesState.isSaving
        }
        error={
          prayerPreferencesState.error
        }
        onSetReminderMode={
          prayerPreferencesState.setReminderMode
        }
        onSetReminderBeforeMinutes={
          prayerPreferencesState.setReminderBeforeMinutes
        }
      />

      <AudioSettings
        audioState={audioState}
      />

    </section>
  );
}
