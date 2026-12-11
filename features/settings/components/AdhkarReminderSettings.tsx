import {
  Bell,
  Info,
} from 'lucide-react';

import {
  ADHKAR_CATEGORIES,
  ADHKAR_REMINDER_DELAYS,
} from '../../../constants';

import type {
  AdhkarCategory,
  AdhkarReminderSettingsProps,
} from '../../../types';

const REMINDER_LABELS: Record<
  AdhkarCategory,
  string
> = {
  morning: 'Adhkar du matin',
  evening: 'Adhkar du soir',
  'after-prayer': 'Après la prière',
};

const REMINDER_ANCHORS: Record<
  AdhkarCategory,
  string
> = {
  morning: 'Après Fajr',
  evening: 'Après Asr',
  'after-prayer': 'Après chaque prière',
};

export function AdhkarReminderSettings({
  adhkarState,
}: AdhkarReminderSettingsProps) {
  const {
    preferences,
    isReady,
    isSaving,
    error,
    setEnabled,
    setDelay,
  } = adhkarState;

  return (
    <section
      className="
        space-y-4 rounded-2xl border
        border-[var(--border)]
        bg-[var(--surface)] p-4
      "
    >
      {/* Header */}

      <div className="flex items-center gap-2">
        <Bell
          size={18}
          className="text-sage"
          aria-hidden="true"
        />

        <h3 className="text-sm font-semibold">
          Rappels Adhkar
        </h3>
      </div>

      <p className="text-xs text-[var(--muted)]">
        Un rappel discret pour prendre un instant
        de paix dans ta journée.
      </p>

      {/* Preferences */}

      <div className="divide-y divide-[var(--border)]">

        {ADHKAR_CATEGORIES.map(
          ({ id, arabic, icon: Icon }) => {
            const preference = preferences[id];

            const disabled =
              !isReady || isSaving;

            return (
              <div
                key={id}
                className="space-y-3 py-3"
              >
                <div className="flex items-center gap-3">

                  <span
                    className="
                      flex size-9 shrink-0
                      items-center justify-center
                      rounded-xl bg-sage/10
                      text-[var(--muted)]
                    "
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">
                      {REMINDER_LABELS[id]}
                    </p>

                    <p
                      lang="ar"
                      dir="rtl"
                      className="
                        text-left text-xs
                        text-[var(--muted)]
                      "
                    >
                      {arabic}
                    </p>
                  </div>

                  {/* Toggle */}

                  <button
                    type="button"
                    role="switch"
                    aria-checked={preference.enabled}
                    aria-label={REMINDER_LABELS[id]}
                    disabled={disabled}
                    onClick={() =>
                      void setEnabled(
                        id,
                        !preference.enabled,
                      )
                    }
                    className={`
                      relative h-6 w-10 shrink-0
                      rounded-full transition-colors
                      disabled:opacity-50
                      ${
                        preference.enabled
                          ? 'bg-[var(--primary)]'
                          : 'bg-sage/25'
                      }
                    `}
                  >
                    <span
                      className={`
                        absolute left-1 top-1
                        size-4 rounded-full
                        bg-[var(--surface)]
                        transition-transform
                        ${
                          preference.enabled
                            ? 'translate-x-4'
                            : 'translate-x-0'
                        }
                      `}
                    />
                  </button>

                </div>

                {/* Delay configuration */}

                {preference.enabled && (
                  <div
                    className="
                      flex items-center
                      justify-between gap-2 pl-12
                    "
                  >
                    <label
                      htmlFor={`adhkar-delay-${id}`}
                      className="
                        text-xs text-[var(--muted)]
                      "
                    >
                      {REMINDER_ANCHORS[id]}
                    </label>

                    <select
                      id={`adhkar-delay-${id}`}
                      disabled={disabled}
                      value={preference.delayMinutes}
                      onChange={(event) =>
                        void setDelay(
                          id,
                          Number(event.target.value),
                        )
                      }
                      className="
                        rounded-lg border
                        border-[var(--border)]
                        bg-[var(--background)]
                        px-2 py-1.5 text-xs
                      "
                    >
                      {ADHKAR_REMINDER_DELAYS.map(
                        (minutes) => (
                          <option
                            key={minutes}
                            value={minutes}
                          >
                            {minutes} min
                          </option>
                        ),
                      )}
                    </select>

                  </div>
                )}

              </div>
            );
          },
        )}

      </div>

      {/* Information */}

      <div
        className="
          flex items-start gap-2
          border-t border-[var(--border)] pt-3
          text-[var(--muted)]
        "
      >
        <Info
          size={15}
          className="shrink-0"
          aria-hidden="true"
        />

        <p className="text-[11px]">
          Les rappels suivent automatiquement les
          horaires de prière de ta localisation.
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="text-xs text-red-500"
        >
          {error}
        </p>
      )}
    </section>
  );
}