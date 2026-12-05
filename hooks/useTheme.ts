
import { useEffect, useState } from 'react';

import { themeStorage } from '../lib/storage/theme';
import type { Theme } from '../types';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('light');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;

    const unwatch = themeStorage.watch((value) => {
      if (active) {
        setTheme(value ?? 'light');
      }
    });

    themeStorage.getValue()
      .then((value) => {
        if (active) {
          setTheme(value);
        }
      })
      .catch(console.error)
      .finally(() => {
        if (active) {
          setIsReady(true);
        }
      });

    return () => {
      active = false;
      unwatch();
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = async () => {
    if (!isReady) return;

    const nextTheme: Theme =
      theme === 'dark' ? 'light' : 'dark';

    try {
      await themeStorage.setValue(nextTheme);
      setTheme(nextTheme);
    } catch (error) {
      console.error('Unable to save theme', error);
    }
  };

  return {
    theme,
    isDark: theme === 'dark',
    isReady,
    toggleTheme,
  };
}
