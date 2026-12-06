import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],

  vite: () => ({
    plugins: [tailwindcss()],
  }),

  manifest: ({ browser, manifestVersion }) => ({
    name: 'Sakina',

    description:
      'A little peace in your digital world.',

    version: '0.1.0',

    action: {
      default_title: 'Sakina',
    },

    // ==================== Permissions ====================

    permissions: [
      'storage',
      'alarms',
      'notifications',
      'geolocation',

      ...(browser !== 'firefox' &&
      manifestVersion === 3
        ? ['offscreen' as const]
        : []),
    ],

    // ==================== External APIs ====================

    host_permissions: [
      'https://api.bigdatacloud.net/*',
      'https://geocoding-api.open-meteo.com/*',
    ],

    // ==================== Firefox ====================

    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              id: 'sakina-browser@users.noreply.github.com',

              strict_min_version: '140.0',

              data_collection_permissions: {
                required: ['none' as const],

                optional: [
                  'locationInfo' as const,
                  'searchTerms' as const,
                ],
              },
            },
          },
        }
      : {}),
  }),
});