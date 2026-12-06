
import {
  Bell,
  Clock,
  ShieldCheck,
} from 'lucide-react';

import {
  PRAYER_NAMES,
  PRAYER_DETAILS,
  REMINDER_MODES,
  REMINDER_DELAYS,
} from '../../../constants';

import type {
  PrayerReminderSettingsProps,
} from '../../../types';

export default function PrayerReminderSettings({
  preferences,
  isSaving,
  error,
  onSetReminderMode,
  onSetReminderBeforeMinutes,
}: PrayerReminderSettingsProps) {
  return (
    <section className="space-y-4">

      {/* Header */}

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Bell size={18} />

          <h3 className="text-sm font-semibold">
            Rappels de prière
          </h3>
        </div>

        <p className="text-xs opacity-60">
          À votre rythme, selon vos préférences.
        </p>
      </div>

      {/* Prayer settings */}

      <div className="space-y-3">
        {PRAYER_NAMES.map((prayerName) => {
          const prayer = PRAYER_DETAILS[prayerName];

          const preference = preferences.find(
            (item) => item.prayer === prayerName,
          );

          if (!preference) {
            return null;
          }

          const PrayerIcon = prayer.icon;

          // Preserve a previously saved custom delay.

          const delays = REMINDER_DELAYS.some(
            (minutes) =>
              minutes === preference.reminderBeforeMinutes,
          )
            ? REMINDER_DELAYS
            : [
                ...REMINDER_DELAYS,
                preference.reminderBeforeMinutes,
              ].sort((a, b) => a - b);

          return (
            <div
              key={prayerName}
              className="
                space-y-3 rounded-xl
                border border-current/10 p-3
              "
            >

              {/* Prayer header */}

              <div className="flex items-center gap-2">
                <PrayerIcon
                  size={17}
                  className="text-[#849B85]"
                />

                <span className="flex-1 text-sm font-medium">
                  {prayer.label}
                </span>

                <span
                  lang="ar"
                  dir="rtl"
                  className="text-sm"
                >
                  {prayer.arabic}
                </span>
              </div>

              {/* Reminder modes */}

              <div
                role="group"
                aria-label={`Rappel ${prayer.label}`}
                className="grid grid-cols-3 gap-1.5"
              >
                {REMINDER_MODES.map((mode) => {
                  const Icon = mode.icon;

                  const isSelected =
                    preference.reminderMode ===
                    mode.value;

                  return (
                    <button
                      key={mode.value}
                      type="button"
                      disabled={isSaving}
                      aria-pressed={isSelected}
                      onClick={() => {
                        if (!isSelected) {
                          void onSetReminderMode(
                            prayerName,
                            mode.value,
                          );
                        }
                      }}
                      className={`
                        flex flex-col items-center
                        justify-center gap-1
                        rounded-lg px-1 py-2
                        text-[10px] font-medium
                        transition-colors
                        disabled:opacity-50
                        ${
                          isSelected
                            ? `
                              bg-[#173D32]
                              text-[#F5F1E8]
                              dark:bg-[#849B85]
                              dark:text-[#14201C]
                            `
                            : `
                              bg-current/5
                              hover:bg-current/10
                            `
                        }
                      `}
                    >
                      <Icon size={16} />

                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Reminder before prayer */}

              {preference.reminderMode !==
                'disabled' && (
                <div className="flex items-center gap-2">
                  <Clock
                    size={14}
                    className="shrink-0 opacity-60"
                  />

                  <label
                    htmlFor={`reminder-${prayerName}`}
                    className="flex-1 text-xs opacity-70"
                  >
                    Rappel anticipé
                  </label>

                  <select
                    id={`reminder-${prayerName}`}
                    value={
                      preference.reminderBeforeMinutes
                    }
                    disabled={isSaving}
                    onChange={(event) => {
                      void onSetReminderBeforeMinutes(
                        prayerName,
                        Number(
                          event.currentTarget.value,
                        ),
                      );
                    }}
                    className="
                      rounded-lg border
                      border-current/10
                      bg-transparent
                      px-2 py-1.5 text-xs
                      outline-none
                      transition-colors
                      focus:border-[#849B85]
                      disabled:opacity-50
                      dark:[color-scheme:dark]
                    "
                  >
                    {delays.map((minutes) => (
                      <option
                        key={minutes}
                        value={minutes}
                      >
                        {minutes === 0
                          ? 'Aucun'
                          : `${minutes} min`}
                      </option>
                    ))}
                  </select>
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Saving status */}

      {isSaving && (
        <p
          role="status"
          className="text-center text-[11px] opacity-60"
        >
          Enregistrement...
        </p>
      )}

      {/* Error */}

      {error && (
        <p
          role="alert"
          className="
            rounded-lg bg-red-500/10
            p-2 text-xs
            text-red-600 dark:text-red-400
          "
        >
          {error}
        </p>
      )}

      {/* Privacy information */}

      <div
        className="
          flex items-center justify-center gap-2
          border-t border-current/10 pt-3
          text-[11px] opacity-60
        "
      >
        <ShieldCheck
          size={14}
          className="shrink-0"
        />

        <span>
          Vos préférences restent sur votre appareil.
        </span>
      </div>

    </section>
  );
}
