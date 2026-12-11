import { ADHKAR_CATEGORIES } from '../../../constants';

import type {
  AdhkarTabsProps,
} from '../../../types';

export function AdhkarTabs({
  activeCategory,
  onChange,
}: AdhkarTabsProps) {
  return (
    <nav
      aria-label="Catégories des Adhkar"
      className="
        grid shrink-0 grid-cols-3 gap-1
        rounded-2xl bg-sage/10 p-1
      "
    >
      {ADHKAR_CATEGORIES.map(
        ({ id, label, icon: Icon }) => {
          const isActive = activeCategory === id;

          return (
            <button
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(id)}
              className={`
                flex flex-col items-center
                justify-center gap-1
                rounded-xl px-2 py-2
                transition-colors duration-200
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
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span className="text-[11px] font-medium">
                {label}
              </span>
            </button>
          );
        },
      )}
    </nav>
  );
}