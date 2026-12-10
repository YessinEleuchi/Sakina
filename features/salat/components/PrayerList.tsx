import {
  PRAYER_DETAILS,
  REMINDER_MODES,
} from '../../../constants';

import { formatTime } from '../utils/formatTime';
import type { PrayerListProps } from '../../../types';

export function PrayerList({
  prayers,
  nextPrayer,
  preferences,
  timezone,
  onToggleReminder,
}: PrayerListProps) {
  return (
    <ul className="space-y-0.5">
      {prayers.map((prayer) => {
        const details =
          PRAYER_DETAILS[prayer.name];

        const Icon = details.icon;

        const isNext =
          prayer.name === nextPrayer;

        const preference = preferences.find(
          (item) => item.prayer === prayer.name,
        );

        const reminderMode =
          preference?.reminderMode ?? 'disabled';

        const currentMode =
          REMINDER_MODES.find(
            (mode) => mode.value === reminderMode,
          ) ?? REMINDER_MODES[0];

        const ReminderIcon = currentMode.icon;

        const isEnabled =
          reminderMode !== 'disabled';

        const reminderBeforeMinutes =
          preference?.reminderBeforeMinutes ?? 0;

        const hasBeforeReminder =
          isEnabled && reminderBeforeMinutes > 0;

        return (
          <li
            key={prayer.name}
            className={`
              flex min-h-10 items-center gap-2.5
              rounded-xl px-2.5 py-1
              ${isNext ? 'bg-sage/15' : ''}
            `}
          >
            {/* Prayer icon */}

            <Icon
              size={19}
              strokeWidth={1.5}
              className="shrink-0 text-[var(--muted)]"
              aria-hidden="true"
            />

            {/* Prayer details */}

            <div className="flex min-w-0 flex-1 items-center gap-2">
              <p className="text-sm font-semibold">
                {details.label}
              </p>

              <p
                lang="ar"
                dir="rtl"
                className="text-xs text-[var(--muted)]"
              >
                {details.arabic}
              </p>
            </div>

            {/* Prayer time */}

            <time
              dir="ltr"
              dateTime={prayer.time.toISOString()}
              className="shrink-0 text-sm font-medium tabular-nums"
            >
              {formatTime(prayer.time, timezone)}
            </time>

            {/* Reminder mode */}

            <button
              type="button"
              aria-label={
                `${details.label} : ${currentMode.label}. ` +
                'Changer le mode de rappel.'
              }
              title={
                hasBeforeReminder
                  ? `${currentMode.label} · Rappel ${reminderBeforeMinutes} min avant`
                  : currentMode.label
              }
              onClick={() =>
                onToggleReminder(prayer.name)
              }
              className={`
                relative flex size-8 shrink-0
                items-center justify-center rounded-lg
                transition-colors hover:bg-sage/15
                focus-visible:outline-2
                focus-visible:outline-sage
                ${
                  isEnabled
                    ? 'text-sage'
                    : 'text-[var(--muted)]'
                }
              `}
            >
              <ReminderIcon
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
              />

              {hasBeforeReminder && (
                <span
                  aria-hidden="true"
                  className="
                    absolute right-1 top-1
                    size-1.5 rounded-full bg-sage
                  "
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}