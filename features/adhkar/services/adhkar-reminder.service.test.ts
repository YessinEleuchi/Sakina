import { describe, expect, it } from 'vitest';

import {
  buildAdhkarReminders,
  isAdhkarReminderExpired,
} from '../services/adhkar-reminder.service';

import type { Prayer, AdhkarPreferences } from '../../../types';

const now = new Date('2026-12-11T00:00:00Z');
const prayers: Prayer[] = [
  { name: 'fajr', time: new Date('2026-12-11T05:00:00Z') },
  { name: 'dhuhr', time: new Date('2026-12-11T12:00:00Z') },
  { name: 'asr', time: new Date('2026-12-11T15:00:00Z') },
  { name: 'maghrib', time: new Date('2026-12-11T17:00:00Z') },
  { name: 'isha', time: new Date('2026-12-11T19:00:00Z') },
];

const preferences: AdhkarPreferences = {
  morning: { enabled: true, delayMinutes: 15 },
  evening: { enabled: true, delayMinutes: 15 },
  'after-prayer': { enabled: true, delayMinutes: 10 },
};

const build = (prefs = preferences, date = now, schedule = prayers) =>
  buildAdhkarReminders(schedule, prefs, date);

const timestamp = (iso: string) => new Date(iso).getTime();

describe('Adhkar reminder service', () => {
  it('generates seven daily reminders with unique IDs', () => {
    const reminders = build();
    expect(reminders).toHaveLength(7);
    expect(new Set(reminders.map(r => r.id)).size).toBe(7);
    expect(reminders.every(r => r.id.startsWith('sakina-adhkar:'))).toBe(true);
  });

  it('schedules morning adhkar 15 minutes after Fajr', () => {
    expect(build().find(r => r.category === 'morning')).toMatchObject({
      prayer: 'fajr', delayMinutes: 15,
      prayerTime: timestamp('2026-12-11T05:00:00Z'),
      scheduledAt: timestamp('2026-12-11T05:15:00Z'),
    });
  });

  it('schedules evening adhkar 15 minutes after Asr', () => {
    expect(build().find(r => r.category === 'evening')).toMatchObject({
      prayer: 'asr', delayMinutes: 15,
      scheduledAt: timestamp('2026-12-11T15:15:00Z'),
    });
  });

  it('schedules one after-prayer reminder for each prayer', () => {
    const reminders = build().filter(r => r.category === 'after-prayer');
    expect(reminders.map(r => r.prayer)).toEqual(prayers.map(p => p.name));
    for (const reminder of reminders) {
      expect(reminder.scheduledAt - reminder.prayerTime).toBe(600_000);
    }
  });

  it('honors a custom delay', () => {
    const reminders = build({ ...preferences, morning: { enabled: true, delayMinutes: 30 } });
    expect(reminders.find(r => r.category === 'morning')?.scheduledAt)
      .toBe(timestamp('2026-12-11T05:30:00Z'));
  });

  it('ignores disabled morning reminders', () => {
    const reminders = build({ ...preferences, morning: { enabled: false, delayMinutes: 15 } });
    expect(reminders).toHaveLength(6);
    expect(reminders.some(r => r.category === 'morning')).toBe(false);
  });

  it('returns no reminders when all categories are disabled', () => {
    expect(build({
      morning: { enabled: false, delayMinutes: 15 },
      evening: { enabled: false, delayMinutes: 15 },
      'after-prayer': { enabled: false, delayMinutes: 10 },
    })).toEqual([]);
  });

  it('keeps a future reminder after its prayer has passed', () => {
    expect(build(preferences, new Date('2026-12-11T05:05:00Z'))
      .some(r => r.category === 'morning')).toBe(true);
  });

  it('keeps a late reminder within the grace period', () => {
    expect(build(preferences, new Date('2026-12-11T05:25:00Z'))
      .some(r => r.category === 'morning')).toBe(true);
  });

  it('removes expired reminders', () => {
    expect(build(preferences, new Date('2026-12-11T06:00:00Z'))
      .some(r => r.category === 'morning')).toBe(false);
  });

  it('expires only beyond the 15-minute grace period', () => {
    const reminder = build()[0]!;
    expect(isAdhkarReminderExpired(reminder, new Date(reminder.scheduledAt + 900_000))).toBe(false);
    expect(isAdhkarReminderExpired(reminder, new Date(reminder.scheduledAt + 900_001))).toBe(true);
  });

  it('deduplicates identical reminders', () => {
    expect(build(preferences, now, [...prayers, ...prayers])).toEqual(build());
  });

  it('sorts reminders chronologically even when prayers are unordered', () => {
    expect(build(preferences, now, [...prayers].reverse())).toEqual(build());
  });

  it.each([-10, 7, 1.5, NaN, Infinity])('rejects invalid delay %s', (delayMinutes) => {
    expect(build({ ...preferences, morning: { enabled: true, delayMinutes } })
      .some(r => r.category === 'morning')).toBe(false);
  });

  it('ignores invalid prayer dates', () => {
    expect(build(preferences, now, [{ name: 'fajr', time: new Date(NaN) }])).toEqual([]);
  });

  it('returns no reminders for an invalid current date', () => {
    expect(build(preferences, new Date(NaN))).toEqual([]);
  });

  it('returns no reminders for an empty prayer schedule', () => {
    expect(build(preferences, now, [])).toEqual([]);
  });

  it('supports reminders crossing midnight', () => {
    const reminders = build(
      { ...preferences, 'after-prayer': { enabled: true, delayMinutes: 30 } },
      new Date('2026-12-12T00:05:00Z'),
      [{ name: 'isha', time: new Date('2026-12-11T23:45:00Z') }],
    );
    expect(reminders).toHaveLength(1);
    expect(reminders[0]?.scheduledAt).toBe(timestamp('2026-12-12T00:15:00Z'));
  });
});
