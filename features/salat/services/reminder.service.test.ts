
import { describe, expect, it } from 'vitest';

import {
  createReminderId,
  buildPrayerReminders,
  buildScheduledReminders,
  isReminderExpired,
} from './reminder.service';

import type {
  Prayer,
  PrayerPreference,
} from '../../../types';

const PRAYER: Prayer = {
  name: 'maghrib',
  time: new Date('2026-12-06T17:00:00Z'),
};

const NOW = new Date('2026-12-06T16:00:00Z');

const PREFERENCE: PrayerPreference = {
  prayer: 'maghrib',
  reminderMode: 'adhan',
  reminderBeforeMinutes: 0,
};

describe('Reminder Service', () => {
  it('should create a unique reminder ID', () => {
    const id = createReminderId(
      'maghrib',
      'prayer-time',
      PRAYER.time.getTime(),
    );

    expect(id).toBe(
      `sakina:prayer:maghrib:prayer-time:${PRAYER.time.getTime()}`,
    );
  });

  it('should ignore disabled reminders', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        reminderMode: 'disabled',
      },
      NOW,
    );

    expect(reminders).toEqual([]);
  });

  it('should ignore mismatched preferences', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        prayer: 'fajr',
      },
      NOW,
    );

    expect(reminders).toEqual([]);
  });

  it('should schedule Adhan at prayer time', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      PREFERENCE,
      NOW,
    );

    expect(reminders).toHaveLength(1);

    expect(reminders[0]).toMatchObject({
      prayer: 'maghrib',
      action: 'adhan',
      kind: 'prayer-time',
      scheduledAt: PRAYER.time.getTime(),
    });
  });

  it('should schedule a notification', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        reminderMode: 'notification',
      },
      NOW,
    );

    expect(reminders[0]?.action)
      .toBe('notification');
  });

  it('should schedule an early notification and Adhan', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        reminderBeforeMinutes: 10,
      },
      NOW,
    );

    expect(reminders).toHaveLength(2);

    expect(reminders[0]).toMatchObject({
      kind: 'before-prayer',
      action: 'notification',
      minutesBefore: 10,

      scheduledAt:
        PRAYER.time.getTime() - 600_000,
    });

    expect(reminders[1]).toMatchObject({
      kind: 'prayer-time',
      action: 'adhan',

      scheduledAt: PRAYER.time.getTime(),
    });
  });

  it('should ignore an expired early reminder', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        reminderBeforeMinutes: 10,
      },
      new Date('2026-12-06T16:55:00Z'),
    );

    expect(reminders).toHaveLength(1);

    expect(reminders[0]?.kind)
      .toBe('prayer-time');
  });

  it('should ignore past prayers', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      PREFERENCE,
      new Date('2026-12-06T17:30:00Z'),
    );

    expect(reminders).toEqual([]);
  });

  it('should ignore prayers without preferences', () => {
    expect(
      buildScheduledReminders(
        [PRAYER],
        [],
        NOW,
      ),
    ).toEqual([]);
  });

  it('should normalize negative before minutes', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        reminderBeforeMinutes: -15,
      },
      NOW,
    );

    expect(reminders).toHaveLength(1);
  });

  it('should limit before minutes to 60', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        reminderBeforeMinutes: 120,
      },
      new Date('2026-12-06T15:00:00Z'),
    );

    expect(reminders[0]?.minutesBefore)
      .toBe(60);
  });

  it('should sort reminders chronologically', () => {
    const fajr: Prayer = {
      name: 'fajr',
      time: new Date('2026-12-07T06:00:00Z'),
    };

    const reminders = buildScheduledReminders(
      [fajr, PRAYER],
      [
        PREFERENCE,
        {
          ...PREFERENCE,
          prayer: 'fajr',
        },
      ],
      NOW,
    );

    expect(reminders[0]?.prayer)
      .toBe('maghrib');

    expect(reminders[1]?.prayer)
      .toBe('fajr');
  });

  it('should prevent duplicate reminders', () => {
    const reminders = buildScheduledReminders(
      [PRAYER, PRAYER],
      [PREFERENCE],
      NOW,
    );

    expect(reminders).toHaveLength(1);
  });

  it('should ignore invalid prayer dates', () => {
    const reminders = buildPrayerReminders(
      {
        ...PRAYER,
        time: new Date('invalid'),
      },
      PREFERENCE,
      NOW,
    );

    expect(reminders).toEqual([]);
  });

  it('should accept a slightly delayed reminder', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      PREFERENCE,
      NOW,
    );

    const reminder = reminders[0]!;

    expect(
      isReminderExpired(
        reminder,
        new Date('2026-12-06T17:01:00Z'),
      ),
    ).toBe(false);
  });

  it('should expire a late reminder', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      PREFERENCE,
      NOW,
    );

    const reminder = reminders[0]!;

    expect(
      isReminderExpired(
        reminder,
        new Date('2026-12-06T17:10:00Z'),
      ),
    ).toBe(true);
  });

  it('should expire an early reminder at prayer time', () => {
    const reminders = buildPrayerReminders(
      PRAYER,
      {
        ...PREFERENCE,
        reminderBeforeMinutes: 1,
      },
      NOW,
    );

    expect(
      isReminderExpired(
        reminders[0]!,
        PRAYER.time,
      ),
    ).toBe(true);
  });
});
