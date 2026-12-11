import { browser } from 'wxt/browser';

import {
  ADHKAR_REMINDER_CONFIG,
  REMINDER_CONFIG,
} from '../../../constants';

import { locationStorage } from
  '../../../lib/storage/location';

import { calculationSettingsStorage } from
  '../../../lib/storage/calculationSettings';

import { adhkarPreferencesStorage } from
  '../../../lib/storage/adhkarPreferences';

import { calculatePrayerSchedule } from
  '../../salat/services/prayer.service';

import { resolveCalculationSettings } from
  '../../salat/services/calculation.service';

import {
  buildAdhkarReminders,
  isAdhkarReminderExpired,
} from './adhkar-reminder.service';

import type {
  Prayer,
  ScheduledAdhkarReminder,
} from '../../../types';

let synchronizationQueue: Promise<void> =
  Promise.resolve();

// ==================== Build schedule ====================

export async function buildAdhkarReminderSchedule(
  now: Date = new Date(),
): Promise<ScheduledAdhkarReminder[]> {
  const [
    location,
    calculationPreferences,
    adhkarPreferences,
  ] = await Promise.all([
    locationStorage.getValue(),
    calculationSettingsStorage.getValue(),
    adhkarPreferencesStorage.getValue(),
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
    let dayOffset = -1;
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

  return buildAdhkarReminders(
    prayers,
    adhkarPreferences,
    now,
  );
}

// ==================== Synchronize alarms ====================

async function synchronizeAlarms(): Promise<void> {
  const reminders =
    await buildAdhkarReminderSchedule();

  const existingAlarms =
    await browser.alarms.getAll();

  const adhkarAlarms = existingAlarms.filter(
    (alarm) =>
      alarm.name.startsWith(
        ADHKAR_REMINDER_CONFIG.ALARM_PREFIX,
      ),
  );

  const remindersById = new Map(
    reminders.map((reminder) => [
      reminder.id,
      reminder,
    ]),
  );

  const alarmsById = new Map(
    adhkarAlarms.map((alarm) => [
      alarm.name,
      alarm,
    ]),
  );

  // Remove obsolete alarms.

  for (const alarm of adhkarAlarms) {
    if (!remindersById.has(alarm.name)) {
      await browser.alarms.clear(alarm.name);
    }
  }

  // Create missing future alarms.

  for (const reminder of reminders) {
    const existingAlarm =
      alarmsById.get(reminder.id);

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

    await browser.alarms.create(
      reminder.id,
      {
        when: reminder.scheduledAt,
      },
    );
  }
}

// ==================== Public synchronization ====================

export function synchronizeAdhkarAlarms():
  Promise<void> {
  const operation =
    synchronizationQueue.then(
      () => synchronizeAlarms(),
    );

  synchronizationQueue = operation.catch(
    () => undefined,
  );

  return operation;
}

// ==================== Find reminder ====================

export async function getScheduledAdhkarReminder(
  alarmName: string,
): Promise<ScheduledAdhkarReminder | null> {
  if (
    !alarmName.startsWith(
      ADHKAR_REMINDER_CONFIG.ALARM_PREFIX,
    )
  ) {
    return null;
  }

  const reminders =
    await buildAdhkarReminderSchedule();

  const reminder = reminders.find(
    (item) => item.id === alarmName,
  );

  if (!reminder) {
    return null;
  }

  const now = new Date();

  if (
    reminder.scheduledAt > now.getTime() ||
    isAdhkarReminderExpired(reminder, now)
  ) {
    return null;
  }

  return reminder;
}

// ==================== Clear Adhkar alarms ====================

export async function clearAdhkarAlarms():
  Promise<void> {
  const alarms = await browser.alarms.getAll();

  for (const alarm of alarms) {
    if (
      alarm.name.startsWith(
        ADHKAR_REMINDER_CONFIG.ALARM_PREFIX,
      )
    ) {
      await browser.alarms.clear(alarm.name);
    }
  }
}