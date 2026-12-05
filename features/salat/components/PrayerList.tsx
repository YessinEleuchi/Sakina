
import { Bell, BellOff } from 'lucide-react';

import { PRAYER_DETAILS } from '../../../constants';
import type { PrayerListProps } from '../../../types';

export function PrayerList({
  prayers,
  nextPrayer,
  preferences,
  onToggleReminder,
}: PrayerListProps) {
  return (
    <ul className="space-y-1">
      {prayers.map((prayer) => {
        const details = PRAYER_DETAILS[prayer.name];
        const Icon = details.icon;

        const isNext = prayer.name === nextPrayer;

        const preference = preferences.find(
          (item) => item.prayer === prayer.name,
        );

        const isEnabled =
          preference !== undefined &&
          preference.reminderMode !== 'disabled';

        return (
          <li
            key={prayer.name}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5
              ${isNext ? 'bg-sage/15' : ''}`}
          >
            <Icon
              size={21}
              strokeWidth={1.5}
              className="shrink-0 text-[var(--muted)]"
              aria-hidden="true"
            />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                {details.label}
              </p>

              <p
                lang="ar"
                className="text-xs text-[var(--muted)]"
              >
                {details.arabic}
              </p>
            </div>

            <time
              dir="ltr"
              dateTime={prayer.time.toISOString()}
              className="text-sm font-medium tabular-nums"
            >
              {prayer.time.toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </time>

            <button
              type="button"
              aria-label={`Rappel ${details.label}`}
              aria-pressed={isEnabled}
              onClick={() => onToggleReminder(prayer.name)}
              className="rounded-lg p-2 text-[var(--muted)]
                         transition-colors hover:bg-sage/15"
            >
              {isEnabled ? (
                <Bell size={16} strokeWidth={1.6} />
              ) : (
                <BellOff size={16} strokeWidth={1.6} />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
