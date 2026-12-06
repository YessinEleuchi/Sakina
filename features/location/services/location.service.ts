
import type { UserLocation } from '../../../types';

export function getCurrentLocation(): Promise<UserLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(
        new Error('La géolocalisation est indisponible.'),
      );

      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,

          timezone:
            Intl.DateTimeFormat().resolvedOptions().timeZone,

          updatedAt: position.timestamp,
        });
      },

      (error) => {
        switch (error.code) {
          case 1:
            reject(new Error('Accès à la localisation refusé.'));
            break;

          case 2:
            reject(new Error('Position indisponible.'));
            break;

          case 3:
            reject(new Error('Délai de localisation dépassé.'));
            break;

          default:
            reject(new Error('Erreur de géolocalisation.'));
        }
      },

      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 300000,
      },
    );
  });
}
