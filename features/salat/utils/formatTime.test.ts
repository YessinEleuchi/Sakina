
import { describe, expect, it } from 'vitest';

import { formatTime } from './formatTime';

const TEST_DATE = new Date(
  '2026-12-06T12:00:00Z',
);

describe('formatTime', () => {
  it('should format time in Tunisia', () => {
    expect(
      formatTime(TEST_DATE, 'Africa/Tunis'),
    ).toBe('13:00');
  });

  it('should format time in UTC', () => {
    expect(
      formatTime(TEST_DATE, 'UTC'),
    ).toBe('12:00');
  });

  it('should format time in New York', () => {
    expect(
      formatTime(TEST_DATE, 'America/New_York'),
    ).toBe('07:00');
  });

  it('should format time in Tokyo', () => {
    expect(
      formatTime(TEST_DATE, 'Asia/Tokyo'),
    ).toBe('21:00');
  });

  it('should handle daylight saving time', () => {
    const summer = new Date(
      '2026-07-06T12:00:00Z',
    );

    expect(
      formatTime(summer, 'Europe/Paris'),
    ).toBe('14:00');

    expect(
      formatTime(TEST_DATE, 'Europe/Paris'),
    ).toBe('13:00');
  });

  it('should format midnight as 00:00', () => {
    const midnight = new Date(
      '2026-12-06T00:00:00Z',
    );

    expect(
      formatTime(midnight, 'UTC'),
    ).toBe('00:00');
  });
});
