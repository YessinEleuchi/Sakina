import { useState } from 'react';

import { AdhkarHero } from
  './components/AdhkarHero';

import { AdhkarTabs } from
  './components/AdhkarTabs';

import { AdhkarList } from
  './components/AdhkarList';

import { getAdhkar } from
  './services/adhkar.service';

import { ADHKAR_CATEGORIES } from
  '../../constants';

import type { AdhkarCategory } from
  '../../types';

export function AdhkarView() {

  // ==================== Category ====================

  const [activeCategory, setActiveCategory] =
    useState<AdhkarCategory>('morning');

  // ==================== Data ====================

  const adhkar = getAdhkar(activeCategory);

  const category = ADHKAR_CATEGORIES.find(
    (item) => item.id === activeCategory,
  );

  // ==================== Render ====================

  return (
    <section className="flex min-w-0 flex-col gap-3">

      <AdhkarHero />

      <AdhkarTabs
        activeCategory={activeCategory}
        onChange={setActiveCategory}
      />

      {/* Category heading */}

      <div className="shrink-0 text-center">
        <h2
          lang="ar"
          dir="rtl"
          className="font-quran text-2xl"
        >
          {category?.arabic}
        </h2>

        <p className="text-xs text-[var(--muted)]">
          {adhkar.length} invocations
        </p>
      </div>

      {/* Adhkar content */}

      <div
        key={activeCategory}
        className="
          max-h-[280px]
          overflow-y-auto
          overscroll-contain
          pr-1
        "
      >
        <AdhkarList adhkar={adhkar} />
      </div>

    </section>
  );
}