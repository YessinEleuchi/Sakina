
import type { ThemeSettingsProps } from '../../../types';

export function ThemeSettings({
  isDark,
  onToggleTheme,
}: ThemeSettingsProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">
        Mode sombre
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Mode sombre"
        onClick={onToggleTheme}
        className="rounded-lg bg-sage/20 px-3 py-2 text-xs"
      >
        {isDark ? 'Activé' : 'Désactivé'}
      </button>
    </div>
  );
}
