
import { browser } from 'wxt/browser';

import { REMINDER_CONFIG } from '../../../constants';

import { locationStorage } from
  '../../../lib/storage/location';

import { calculationSettingsStorage } from
  '../../../lib/storage/calculationSettings';

import { prayerPreferencesStorage } from
  '../../../lib/storage/prayerPreferences';

import { scheduledRemindersStorage } from
  '../../../lib/storage/scheduledReminders';

import {
  calculatePrayerSchedule,
} from './prayer.service';

import {
  resolveCalculationSettings,
} from './calculation.service';

import {
  buildScheduledReminders,
  isReminderExpired,
} from './reminder.service';

import type {
  Prayer,
  ScheduledReminder,
} from '../../../types';


let synchronizationQueue: Promise<void> =
  Promise.resolve();

export async function buildReminderSchedule(
  now: Date = new Date(),
): Promise<ScheduledReminder[]> {
  const [
    location,
    calculationPreferences,
    prayerPreferences,
  ] = await Promise.all([
    locationStorage.getValue(),
    calculationSettingsStorage.getValue(),
    prayerPreferencesStorage.getValue(),
  ]);

  if (!location) {
    return [];
  }

  const calculationSettings =
    resolveCalculationSettings(
      location,
      calculationPreferences,
    );

  const prayers: Prayer[] = [];

  for (
    let dayOffset = 0;
    dayOffset < REMINDER_CONFIG.SCHEDULE_DAYS;
    dayOffset++
  ) {
    const schedule = calculatePrayerSchedule(
      location,
      now,
      calculationSettings,
      dayOffset,
    );

    prayers.push(...schedule.prayers);
  }

  return buildScheduledReminders(
    prayers,
    prayerPreferences,
    now,
  );
}

// ==================== Synchronize alarms ====================

async function synchronizeAlarms(): Promise<void> {
  const reminders = await buildReminderSchedule();

  const existingAlarms =
    await browser.alarms.getAll();

  const prayerAlarms = existingAlarms.filter(
    (alarm) =>
      alarm.name.startsWith(
        REMINDER_CONFIG.ALARM_PREFIX,
      ),
  );

  const remindersById = new Map(
    reminders.map((reminder) => [
      reminder.id,
      reminder,
    ]),
  );

  const existingAlarmsById = new Map(
    prayerAlarms.map((alarm) => [
      alarm.name,
      alarm,
    ]),
  );

  // Remove alarms that are no longer required.

  for (const alarm of prayerAlarms) {
    if (!remindersById.has(alarm.name)) {
      await browser.alarms.clear(alarm.name);
    }
  }

  // Save reminder metadata before creating alarms.

  await scheduledRemindersStorage.setValue(
    reminders,
  );

  // Create missing alarms or update modified alarms.

  for (const reminder of reminders) {
    const existingAlarm =
      existingAlarmsById.get(reminder.id);

    if (
      existingAlarm &&
      existingAlarm.scheduledTime ===
        reminder.scheduledAt
    ) {
      continue;
    }

    if (reminder.scheduledAt <= Date.now()) {
      continue;
    }

    await browser.alarms.create(reminder.id, {
      when: reminder.scheduledAt,
    });
  }
}

// ==================== Public synchronization ====================

export function synchronizeReminderAlarms():
  Promise<void> {
  const operation = synchronizationQueue.then(
    () => synchronizeAlarms(),
  );

  synchronizationQueue = operation.catch(
    () => undefined,
  );

  return operation;
}

// ==================== Refresh alarm ====================

export async function ensureRefreshAlarm():
  Promise<void> {
  const existingAlarm = await browser.alarms.get(
    REMINDER_CONFIG.REFRESH_ALARM_NAME,
  );

  if (
    existingAlarm &&
    existingAlarm.periodInMinutes ===
      REMINDER_CONFIG.REFRESH_INTERVAL_MINUTES
  ) {
    return;
  }

  await browser.alarms.create(
    REMINDER_CONFIG.REFRESH_ALARM_NAME,
    {
      periodInMinutes:
        REMINDER_CONFIG.REFRESH_INTERVAL_MINUTES,
    },
  );
}

// ==================== Find reminder ====================

export async function getScheduledReminder(
  alarmName: string,
): Promise<ScheduledReminder | null> {
  if (
    !alarmName.startsWith(
      REMINDER_CONFIG.ALARM_PREFIX,
    )
  ) {
    return null;
  }

  const reminders =
    await scheduledRemindersStorage.getValue();

  const reminder = reminders.find(
    (item) => item.id === alarmName,
  );

  if (!reminder || isReminderExpired(reminder)) {
    return null;
  }

  return reminder;
}

// ==================== Remove prayer alarms ====================

export async function clearPrayerAlarms():
  Promise<void> {
  const alarms = await browser.alarms.getAll();

  for (const alarm of alarms) {
    if (
      alarm.name.startsWith(
        REMINDER_CONFIG.ALARM_PREFIX,
      )
    ) {
      await browser.alarms.clear(alarm.name);
    }
  }

  await scheduledRemindersStorage.setValue([]);
}
