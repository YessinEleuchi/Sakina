import type { UserLocation } from '../../../types';

export function formatLocation(
  location: UserLocation,
): string {
  return (
    [location.city, location.country]
      .filter(Boolean)
      .join(', ') || location.timezone
  );
}