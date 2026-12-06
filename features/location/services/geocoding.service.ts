
import type {
    GeocodingResult,
    ReverseGeocodingResponse,
} from '../../../types';

const GEOCODING_URL =
  'https://api.bigdatacloud.net/data/reverse-geocode-client';

export async function reverseGeocode(
  latitude: number,
  longitude: number,
  language = 'fr',
): Promise<GeocodingResult> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: language,
  });

  const controller = new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    5000,
  );

  try {
    const response = await fetch(
      `${GEOCODING_URL}?${params}`,
      {
        signal: controller.signal,
        credentials: 'omit',
      },
    );

    if (!response.ok) {
      throw new Error(
        `Geocoding error: ${response.status}`,
      );
    }

    const data: ReverseGeocodingResponse =
      await response.json();

    return {
      city: data.city || data.locality || undefined,
      country: data.countryName || undefined,
      countryCode: data.countryCode || undefined,
    };
  } finally {
    clearTimeout(timeout);
  }
}
