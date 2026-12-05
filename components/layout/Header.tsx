
import { Moon, Sun, Settings } from 'lucide-react';

import type { HeaderProps } from '../../types';

export function Header({
  isDark,
  onToggleTheme,
  onOpenSettings,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img
          src="/images/logo.png"
          alt="Sakina"
          className="h-11 w-11 object-contain"
        />

        <div>
          <h1 lang="ar" className="text-2xl font-semibold">
            سكينة
          </h1>

          <p className="text-[10px] tracking-[0.3em] text-[var(--muted)]">
            SAKINA
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Toggle theme"
          onClick={onToggleTheme}
          className="rounded-xl p-2 hover:bg-sage/15"
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button
          type="button"
          aria-label="Settings"
          onClick={onOpenSettings}
          className="rounded-xl p-2 hover:bg-sage/15"
        >
          <Settings size={19} />
        </button>
      </div>
    </header>
  );
}
