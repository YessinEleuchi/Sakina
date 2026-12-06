
import { useEffect, useRef, useState } from 'react';

import { getCurrentLocation } from
  '../features/location/services/location.service';

import { reverseGeocode } from
  '../features/location/services/geocoding.service';

import { locationStorage } from '../lib/storage/location';

import type {
  City,
  LocationStatus,
  UserLocation,
} from '../types';

export function useLocation() {
  const [location, setLocation] =
    useState<UserLocation | null>(null);

  const [status, setStatus] =
    useState<LocationStatus>('idle');

  const [error, setError] =
    useState<string | null>(null);

  const [isReady, setIsReady] = useState(false);

  const [isResolvingCity, setIsResolvingCity] =
    useState(false);

  const [cityError, setCityError] =
    useState<string | null>(null);

  const busy = useRef(false);

  // ==================== Initialization ====================

  useEffect(() => {
    let active = true;

    locationStorage
      .getValue()
      .then((savedLocation) => {
        if (!active) return;

        setLocation(savedLocation);

        if (savedLocation) {
          setStatus('success');
        }
      })
      .catch(() => {
        if (!active) return;

        setError(
          'Impossible de charger la localisation.',
        );

        setStatus('error');
      })
      .finally(() => {
        if (active) {
          setIsReady(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // ==================== Save location ====================

  const saveLocation = async (
    currentLocation: UserLocation,
  ) => {
    await locationStorage.setValue(currentLocation);

    setLocation(currentLocation);
    setStatus('success');
  };

  // ==================== Reverse geocoding ====================

  const enrichLocation = async (
    currentLocation: UserLocation,
  ) => {
    setIsResolvingCity(true);
    setCityError(null);

    try {
      const result = await reverseGeocode(
        currentLocation.latitude,
        currentLocation.longitude,
      );

      const enrichedLocation: UserLocation = {
        ...currentLocation,
        ...result,
      };

      await saveLocation(enrichedLocation);

      if (!result.city) {
        setCityError('Ville non identifiée.');
      }
    } catch (error) {
      setCityError(
        error instanceof Error
          ? error.message
          : 'Impossible de récupérer le nom de la ville.',
      );
    } finally {
      setIsResolvingCity(false);
    }
  };

  // ==================== Automatic location ====================

  const detectLocation = async (
    identifyCity = false,
  ) => {
    if (!isReady || busy.current) return;

    busy.current = true;

    setStatus('loading');
    setError(null);
    setCityError(null);

    try {
      const currentLocation =
        await getCurrentLocation();

      await saveLocation(currentLocation);

      if (identifyCity) {
        await enrichLocation(currentLocation);
      }
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Impossible de récupérer la localisation.',
      );

      setStatus('error');
    } finally {
      busy.current = false;
    }
  };

  // ==================== City selection ====================

  const selectCity = async (city: City) => {
    if (!isReady || busy.current) {
      throw new Error(
        'La localisation est actuellement indisponible.',
      );
    }

    busy.current = true;

    setStatus('loading');
    setError(null);
    setCityError(null);

    try {
      const selectedLocation: UserLocation = {
        latitude: city.latitude,
        longitude: city.longitude,

        timezone: city.timezone,

        city: city.name,
        country: city.country,
        countryCode: city.countryCode,

        accuracy: null,

        updatedAt: Date.now(),
      };

      await saveLocation(selectedLocation);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Impossible d’enregistrer la ville.';

      setError(message);
      setStatus('error');

      throw new Error(message);
    } finally {
      busy.current = false;
    }
  };

  // ==================== Identify city ====================

  const resolveCity = async () => {
    if (!isReady || busy.current) return;

    if (!location) {
      await detectLocation(true);
      return;
    }

    busy.current = true;
    setError(null);

    try {
      await enrichLocation(location);
    } finally {
      busy.current = false;
    }
  };

  return {
    location,
    status,
    error,
    isReady,

    detectLocation,
    selectCity,
    resolveCity,

    cityError,
    isResolvingCity,

    isLoading: status === 'loading',
  };
}
