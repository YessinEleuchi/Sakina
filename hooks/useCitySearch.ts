
import { useEffect, useState } from 'react';
import { CITY_SEARCH_CONFIG } from '../constants';

import { searchCities } from
  '../features/location/services/city.service';

import type {
  City,
  CitySearchStatus,
} from '../types';


export function useCitySearch(language = 'fr') {
  const [query, setQuery] = useState('');

  const [cities, setCities] = useState<City[]>([]);

  const [status, setStatus] =
    useState<CitySearchStatus>('idle');

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    const normalizedQuery = query.trim();

    if (normalizedQuery.length < CITY_SEARCH_CONFIG.MIN_QUERY_LENGTH) {
      setCities([]);
      setStatus('idle');
      setError(null);

      return;
    }

    const controller = new AbortController();

    setStatus('loading');
    setError(null);
    setCities([]);

    const timer = setTimeout(async () => {
      try {
        const results = await searchCities(
          normalizedQuery,
          language,
          controller.signal,
        );

        if (controller.signal.aborted) return;

        setCities(results);
        setStatus('success');
      } catch {
        if (controller.signal.aborted) return;

        setCities([]);

        setError(
          'Impossible de rechercher les villes. Vérifiez votre connexion Internet.',
        );

        setStatus('error');
      }
    }, CITY_SEARCH_CONFIG.DEBOUNCE_DELAY);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, language]);

  const reset = () => {
    setQuery('');
    setCities([]);
    setStatus('idle');
    setError(null);
  };

  return {
    query,
    setQuery,

    cities,
    status,
    error,

    reset,

    isLoading: status === 'loading',

    hasResults: cities.length > 0,

    isEmpty:
      status === 'success' &&
      cities.length === 0,
  };
}
