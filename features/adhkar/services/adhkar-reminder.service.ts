import {
  ADHKAR_REMINDER_CONFIG,
  ADHKAR_REMINDER_DELAYS,
} from '../../../constants';

import type {
  Prayer,
  AdhkarCategory,
  AdhkarPreferences,
  ScheduledAdhkarReminder,
} from '../../../types';

const MINUTE_MS = 60_000;

// ==================== Reminder ID ====================

export function createAdhkarReminderId(
  category: AdhkarCategory,
  prayer: Prayer,
  scheduledAt: number,
): string {
  return (
    `${ADHKAR_REMINDER_CONFIG.ALARM_PREFIX}` +
    `${category}:${prayer.name}:${scheduledAt}`
  );
}

// ==================== Category matching ====================

export function getPrayerAdhkarCategories(
  prayer: Prayer,
): AdhkarCategory[] {
  const categories: AdhkarCategory[] = [
    'after-prayer',
  ];

  if (prayer.name === 'fajr') {
    categories.push('morning');
  }

  if (prayer.name === 'asr') {
    categories.push('evening');
  }

  return categories;
}

// ==================== Expiration ====================

export function isAdhkarReminderExpired(
  reminder: ScheduledAdhkarReminder,
  now: Date = new Date(),
): boolean {
  const maxLateness =
    ADHKAR_REMINDER_CONFIG.MAX_LATENESS_MINUTES *
    MINUTE_MS;

  return (
    now.getTime() - reminder.scheduledAt >
    maxLateness
  );
}

// ==================== Build reminders ====================

export function buildAdhkarReminders(
  prayers: Prayer[],
  preferences: AdhkarPreferences,
  now: Date = new Date(),
): ScheduledAdhkarReminder[] {
  const reminders: ScheduledAdhkarReminder[] = [];

  const nowTime = now.getTime();

  if (!Number.isFinite(nowTime)) {
    return [];
  }

  for (const prayer of prayers) {
    const prayerTime = prayer.time.getTime();

    if (!Number.isFinite(prayerTime)) {
      continue;
    }

    const categories =
      getPrayerAdhkarCategories(prayer);

    for (const category of categories) {
      const preference = preferences[category];

      if (!preference?.enabled) {
        continue;
      }

      const delayMinutes =
        preference.delayMinutes;

      const isValidDelay =
        ADHKAR_REMINDER_DELAYS.some(
          (delay) => delay === delayMinutes,
        );

      if (!isValidDelay) {
        continue;
      }

      const scheduledAt =
        prayerTime + delayMinutes * MINUTE_MS;

      const reminder: ScheduledAdhkarReminder = {
        id: createAdhkarReminderId(
          category,
          prayer,
          scheduledAt,
        ),

        category,
        prayer: prayer.name,
        prayerTime,
        scheduledAt,
        delayMinutes,
      };

      if (
        isAdhkarReminderExpired(reminder, now)
      ) {
        continue;
      }

      reminders.push(reminder);
    }
  }

  // ==================== Deduplication ====================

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