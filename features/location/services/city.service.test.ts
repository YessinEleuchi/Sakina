
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { searchCities } from './city.service';

const SFAX_RESULT = {
  id: 2467454,
  name: 'Sfax',
  latitude: 34.7406,
  longitude: 10.7603,
  timezone: 'Africa/Tunis',
  country: 'Tunisie',
  country_code: 'TN',
  admin1: 'Sfax',
};

function mockResponse(data: unknown) {
  return vi.fn().mockResolvedValue({
    ok: true,
    json: async () => data,
  });
}

describe('City Service', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should not fetch for short queries', async () => {
    const fetchMock = vi.fn();

    vi.stubGlobal('fetch', fetchMock);

    expect(await searchCities('Sf')).toEqual([]);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('should map a valid city', async () => {
    vi.stubGlobal(
      'fetch',
      mockResponse({
        results: [SFAX_RESULT],
      }),
    );

    const cities = await searchCities('Sfax');

    expect(cities).toEqual([
      {
        id: SFAX_RESULT.id,
        name: 'Sfax',
        latitude: 34.7406,
        longitude: 10.7603,
        timezone: 'Africa/Tunis',
        country: 'Tunisie',
        countryCode: 'TN',
        region: 'Sfax',
      },
    ]);
  });

  it('should return an empty array without results', async () => {
    vi.stubGlobal('fetch', mockResponse({}));

    expect(
      await searchCities('Unknown City'),
    ).toEqual([]);
  });

  it('should ignore cities without timezone', async () => {
    vi.stubGlobal(
      'fetch',
      mockResponse({
        results: [
          {
            ...SFAX_RESULT,
            timezone: undefined,
          },
        ],
      }),
    );

    expect(await searchCities('Sfax')).toEqual([]);
  });

  it('should ignore invalid timezones', async () => {
    vi.stubGlobal(
      'fetch',
      mockResponse({
        results: [
          {
            ...SFAX_RESULT,
            timezone: 'Invalid/Timezone',
          },
        ],
      }),
    );

    expect(await searchCities('Sfax')).toEqual([]);
  });

  it('should ignore invalid coordinates', async () => {
    vi.stubGlobal(
      'fetch',
      mockResponse({
        results: [
          {
            ...SFAX_RESULT,
            latitude: 150,
          },
        ],
      }),
    );

    expect(await searchCities('Sfax')).toEqual([]);
  });

  it('should trim the query and set language', async () => {
    const fetchMock = mockResponse({});

    vi.stubGlobal('fetch', fetchMock);

    await searchCities('  Sfax  ', 'ar');

    const requestUrl = new URL(
      fetchMock.mock.calls[0]?.[0],
    );

    expect(requestUrl.searchParams.get('name'))
      .toBe('Sfax');

    expect(requestUrl.searchParams.get('language'))
      .toBe('ar');

    expect(requestUrl.searchParams.get('count'))
      .toBe('10');
  });

  it('should throw on HTTP errors', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await expect(
      searchCities('Sfax'),
    ).rejects.toThrow(
      'Impossible de rechercher les villes.',
    );
  });

  it('should propagate network errors', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(
        new Error('Network error'),
      ),
    );

    await expect(
      searchCities('Sfax'),
    ).rejects.toThrow('Network error');
  });

  it('should forward the abort signal', async () => {
    const fetchMock = mockResponse({});

    vi.stubGlobal('fetch', fetchMock);

    const controller = new AbortController();

    await searchCities(
      'Sfax',
      'fr',
      controller.signal,
    );

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      {
        signal: controller.signal,
      },
    );
  });
});
