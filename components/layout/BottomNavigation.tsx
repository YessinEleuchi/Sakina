import { TABS } from '../../constants';
import type { BottomNavigationProps } from '../../types';

export function BottomNavigation({
  activeTab,
  onChange,
}: BottomNavigationProps) {
  return (
    <nav
      aria-label="Navigation principale"
      className="shrink-0"
    >
      <div
        className="
          grid grid-cols-2 gap-1
          rounded-2xl bg-sage/10 p-1
        "
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              aria-current={
                isActive ? 'page' : undefined
              }
              onClick={() => onChange(id)}
              className={`
                flex items-center justify-center
                gap-2 rounded-xl px-3 py-2.5
                transition-colors duration-200
                focus-visible:outline-2
                focus-visible:outline-sage
                ${
                  isActive
                    ? `
                      bg-[var(--primary)]
                      text-[var(--background)]
                      shadow-sm
                    `
                    : `
                      text-[var(--muted)]
                      hover:bg-sage/15
                    `
                }
              `}
            >
              <Icon
                size={19}
                strokeWidth={1.6}
                aria-hidden="true"
              />

              <span
                className={`
                  text-xs
                  ${
                    isActive
                      ? 'font-semibold'
                      : 'font-medium'
                  }
                `}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}