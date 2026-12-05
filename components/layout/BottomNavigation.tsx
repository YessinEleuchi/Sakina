
import { TABS } from '../../constants';
import type { BottomNavigationProps } from '../../types';

export function BottomNavigation({
  activeTab,
  onChange,
}: BottomNavigationProps) {
  return (
    <nav
      aria-label="Navigation principale"
      className="grid grid-cols-3 border-t border-[var(--border)] pt-3"
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;

        return (
          <button
            key={id}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onChange(id)}
            className="flex flex-col items-center gap-1"
          >
            <span
              className={`rounded-xl px-5 py-2 transition-colors ${
                isActive
                  ? 'bg-[var(--primary)] text-[var(--background)]'
                  : 'text-[var(--muted)] hover:bg-sage/15'
              }`}
            >
              <Icon size={21} strokeWidth={1.6} />
            </span>

            <span
              className={`text-[11px] ${
                isActive
                  ? 'font-semibold'
                  : 'text-[var(--muted)]'
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
