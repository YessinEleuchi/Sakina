
import type {
  City,
  CitySearchResult,
  CitySearchResponse,
} from '../../../types';
import { CITY_SEARCH_CONFIG } from '../../../constants';

const GEOCODING_URL =
  'https://geocoding-api.open-meteo.com/v1/search';


// ==================== Validation ====================

function isValidTimezone(timezone: string): boolean {
  try {
    new Intl.DateTimeFormat('en', {
      timeZone: timezone,
    });

    return true;
  } catch {
    return false;
  }
}

// ==================== Mapping ====================

function mapCity(
  result: CitySearchResult,
): City | null {
  if (
    !Number.isInteger(result.id) ||
    !result.name ||
    !Number.isFinite(result.latitude) ||
    !Number.isFinite(result.longitude) ||
    Math.abs(result.latitude) > 90 ||
    Math.abs(result.longitude) > 180 ||
    !result.timezone ||
    !isValidTimezone(result.timezone) ||
    !result.country ||
    !result.country_code
  ) {
    return null;
  }

  return {
    id: result.id,
    name: result.name,

    latitude: result.latitude,
    longitude: result.longitude,

    timezone: result.timezone,

    country: result.country,
    countryCode: result.country_code.toUpperCase(),

    ...(result.admin1
      ? { region: result.admin1 }
      : {}),
  };
}

// ==================== City search ====================

export async function searchCities(
  query: string,
  language = 'fr',
  signal?: AbortSignal,
): Promise<City[]> {
  const normalizedQuery = query.trim();

  if (normalizedQuery.length < CITY_SEARCH_CONFIG.MIN_QUERY_LENGTH) {
    return [];
  }

  const params = new URLSearchParams({
    name: normalizedQuery,
    count: String(CITY_SEARCH_CONFIG.MAX_RESULTS),
    language,
    format: 'json',
  });

  const response = await fetch(
    `${GEOCODING_URL}?${params.toString()}`,
    {
      ...(signal ? { signal } : {}),
    },
  );

  if (!response.ok) {
    throw new Error(
      'Impossible de rechercher les villes.',
    );
  }

  const data: CitySearchResponse =
    await response.json();

  return (data.results ?? [])
    .map(mapCity)
    .filter((city): city is City => city !== null);
}
