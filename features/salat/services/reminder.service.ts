
import { REMINDER_CONFIG } from '../../../constants';

import type {
  Prayer,
  PrayerName,
  PrayerPreference,
  ReminderKind,
  ScheduledReminder,
} from '../../../types';

const MINUTE_MS = 60_000;

// ==================== Reminder ID ====================

export function createReminderId(
  prayer: PrayerName,
  kind: ReminderKind,
  prayerTime: number,
): string {
  return (
    `${REMINDER_CONFIG.ALARM_PREFIX}` +
    `${prayer}:${kind}:${prayerTime}`
  );
}

// ==================== Before minutes ====================

function normalizeBeforeMinutes(
  minutes: number,
): number {
  if (!Number.isFinite(minutes)) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(
      REMINDER_CONFIG.MAX_BEFORE_MINUTES,
      Math.round(minutes),
    ),
  );
}

// ==================== Single prayer ====================

export function buildPrayerReminders(
  prayer: Prayer,
  preference: PrayerPreference,
  now: Date = new Date(),
): ScheduledReminder[] {
  if (
    preference.prayer !== prayer.name ||
    preference.reminderMode === 'disabled'
  ) {
    return [];
  }

  const prayerTime = prayer.time.getTime();
  const nowTime = now.getTime();

  if (
    !Number.isFinite(prayerTime) ||
    !Number.isFinite(nowTime) ||
    prayerTime <= nowTime
  ) {
    return [];
  }

  const reminders: ScheduledReminder[] = [];

  const minutesBefore = normalizeBeforeMinutes(
    preference.reminderBeforeMinutes,
  );

  // ==================== Before prayer ====================

  if (minutesBefore > 0) {
    const scheduledAt =
      prayerTime - minutesBefore * MINUTE_MS;

    if (scheduledAt > nowTime) {
      reminders.push({
        id: createReminderId(
          prayer.name,
          'before-prayer',
          prayerTime,
        ),

        prayer: prayer.name,

        kind: 'before-prayer',
        action: 'notification',

        scheduledAt,
        prayerTime,
        minutesBefore,
      });
    }
  }

  // ==================== Prayer time ====================

  reminders.push({
    id: createReminderId(
      prayer.name,
      'prayer-time',
      prayerTime,
    ),

    prayer: prayer.name,

    kind: 'prayer-time',

    action:
      preference.reminderMode === 'adhan'
        ? 'adhan'
        : 'notification',

    scheduledAt: prayerTime,
    prayerTime,

    minutesBefore: 0,
  });

  return reminders;
}

// ==================== Multiple prayers ====================

export function buildScheduledReminders(
  prayers: Prayer[],
  preferences: PrayerPreference[],
  now: Date = new Date(),
): ScheduledReminder[] {
  const preferencesByPrayer = new Map(
    preferences.map((preference) => [
      preference.prayer,
      preference,
    ]),
  );

  const reminders = prayers.flatMap((prayer) => {
    const preference =
      preferencesByPrayer.get(prayer.name);

    if (!preference) {
      return [];
    }

    return buildPrayerReminders(
      prayer,
      preference,
      now,
    );
  });

  const uniqueReminders = new Map(
    reminders.map((reminder) => [
      reminder.id,
      reminder,
    ]),
  );

  return [...uniqueReminders.values()].sort(
    (first, second) =>
      first.scheduledAt - second.scheduledAt,
  );
}

// ==================== Reminder expiration ====================

export function isReminderExpired(
  reminder: ScheduledReminder,
  now: Date = new Date(),
): boolean {
  const nowTime = now.getTime();

  const maxLateMs =
    REMINDER_CONFIG.MAX_LATE_MINUTES * MINUTE_MS;

  if (
    reminder.kind === 'before-prayer' &&
    nowTime >= reminder.prayerTime
  ) {
    return true;
  }

  return (
    nowTime - reminder.scheduledAt > maxLateMs
  );
}
