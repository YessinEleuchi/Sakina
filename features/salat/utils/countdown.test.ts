
import { describe, expect, it } from 'vitest';

import { formatCountdown } from './countdown';

describe('formatCountdown', () => {
  const now = new Date(
    '2026-12-06T10:00:00Z',
  );

  it('should format hours, minutes and seconds', () => {
    const target = new Date(
      '2026-12-06T12:30:45Z',
    );

    expect(
      formatCountdown(target, now),
    ).toBe('02:30:45');
  });

  it('should pad single digit values', () => {
    const target = new Date(
      '2026-12-06T10:05:09Z',
    );

    expect(
      formatCountdown(target, now),
    ).toBe('00:05:09');
  });

  it('should return zero when target is reached', () => {
    expect(
      formatCountdown(now, now),
    ).toBe('00:00:00');
  });

  it('should never return negative values', () => {
    const target = new Date(
      '2026-12-06T09:00:00Z',
    );

    expect(
      formatCountdown(target, now),
    ).toBe('00:00:00');
  });

  it('should handle countdown across midnight', () => {
    const current = new Date(
      '2026-12-06T23:00:00Z',
    );

    const target = new Date(
      '2026-12-07T05:30:00Z',
    );

    expect(
      formatCountdown(target, current),
    ).toBe('06:30:00');
  });

  it('should round remaining fractions of a second up', () => {
    const target = new Date(
      now.getTime() + 500,
    );

    expect(
      formatCountdown(target, now),
    ).toBe('00:00:01');
  });

  it('should handle durations greater than 24 hours', () => {
    const target = new Date(
      '2026-12-07T12:00:00Z',
    );

    expect(
      formatCountdown(target, now),
    ).toBe('26:00:00');
  });
});
