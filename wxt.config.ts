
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

    host_permissions: [
      'https://api.bigdatacloud.net/*',
      'https://geocoding-api.open-meteo.com/*',
    ],
  }),
});
