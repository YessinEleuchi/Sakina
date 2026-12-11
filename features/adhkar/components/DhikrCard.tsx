import { BookOpen } from 'lucide-react';

import type {
  DhikrCardProps,
} from '../../../types';

export function DhikrCard({
  dhikr,
}: DhikrCardProps) {
  const {
    arabic,
    repetitions,
    source,
  } = dhikr;

  return (
    <article
      className="
        rounded-2xl border
        border-[var(--border)]
        bg-[var(--surface)]
        p-4
      "
    >
      {/* Arabic text */}

      <p
        lang="ar"
        dir="rtl"
        className="
          quran-text whitespace-pre-line
          break-words text-center
          text-2xl leading-[1.9]
        "
      >
        {arabic}
      </p>

      {/* Reference and repetitions */}

      <footer
        className="
          mt-3 flex flex-wrap items-center
          justify-between gap-2
          border-t border-[var(--border)]
          pt-3
        "
      >
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex min-w-0 items-center
            gap-1.5 text-[11px]
            text-[var(--muted)]
            transition-colors
            hover:text-[var(--primary)]
          "
        >
          <BookOpen
            size={13}
            className="shrink-0"
            aria-hidden="true"
          />

          <span>
            {source.collection} · {source.reference}
          </span>
        </a>

        <span
          className="
            shrink-0 rounded-full
            bg-sage/15 px-3 py-1
            text-xs font-medium
            text-[var(--primary)]
          "
        >
          {repetitions} fois
        </span>
      </footer>
    </article>
  );
}