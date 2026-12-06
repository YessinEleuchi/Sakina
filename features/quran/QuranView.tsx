
import { BookOpen } from 'lucide-react';

export function QuranView() {
  return (
    <section
      className="flex flex-1 flex-col items-center
                 justify-center gap-4 py-12 text-center"
    >
      <BookOpen
        size={42}
        strokeWidth={1.2}
        className="text-sage"
        aria-hidden="true"
      />

      <h2
        lang="ar"
        dir="rtl"
        className="font-quran text-3xl"
      >
        القرآن الكريم
      </h2>

      <p className="text-sm text-[var(--muted)]">
        Un moment avec le Coran.
      </p>
    </section>
  );
}
