import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],

  vite: () => ({
    plugins: [tailwindcss()],
  }),

  manifest: {
    name: 'Sakina',

    description:
      'A little peace in your digital world. Prayer times, Quran and Adhkar.',

    version: '0.1.0',

    permissions: ['storage', 'alarms', 'notifications'],
  },
});
