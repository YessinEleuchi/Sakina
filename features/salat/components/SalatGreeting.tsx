
import type { SalatGreetingProps } from '../../../types';

export function SalatGreeting({
  timezone,
}: SalatGreetingProps) {
  const dateLabel = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: timezone,
  }).format(new Date());

  return (
    <section className="space-y-1 text-center">
      <h2
        lang="ar"
        dir="rtl"
        className="font-quran text-2xl"
      >
        السلام عليكم
      </h2>

      <p className="text-xs capitalize text-[var(--muted)]">
        {dateLabel}
      </p>
    </section>
  );
}
