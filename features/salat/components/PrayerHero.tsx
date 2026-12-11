import { PRAYER_DETAILS, PRAYER_SCENES } from '../../../constants';
import type { PrayerHeroProps } from '../../../types';

export function PrayerHero({
  prayer,
  time,
  countdown,
  isTomorrow = false,
}: PrayerHeroProps) {
  const details = PRAYER_DETAILS[prayer];
  const scene = PRAYER_SCENES[prayer];
  const Icon = details.icon;

  return (
    <section
      className="relative isolate shrink-0 overflow-hidden
                 rounded-[24px] px-5 py-4
                 text-center text-ivory"
      style={{ background: scene.gradient }}
    >
      {/* Decorative architecture */}

      <svg
        viewBox="0 0 340 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0
                   -z-10 h-full w-full"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="#F5F1E8"
          strokeOpacity=".16"
        >
          <path d="M42 260 V110 Q42 65 170 9 Q298 65 298 110 V260" />
          <path d="M55 260 V110 Q55 70 170 24 Q285 70 285 110 V260" />
          <path d="M68 260 V110 Q68 75 170 39 Q272 75 272 110 V260" />
        </g>

        <path
          d="M0 224 Q70 182 170 225 T340 212 V260 H0Z"
          fill="#173D32"
          opacity=".3"
        />

        <path
          d="M0 245 Q110 260 205 225 T340 235 V260 H0Z"
          fill="#14201C"
          opacity=".4"
        />
      </svg>

      <Icon
        size={28}
        strokeWidth={1.3}
        className="mx-auto mb-2 text-[#F2D5AD]"
        aria-hidden="true"
      />

      <p className="text-[10px] font-medium uppercase tracking-[0.2em]">
        Prochaine prière
      </p>

      <h2
        lang="ar"
        dir="rtl"
        className="mt-2 font-quran text-3xl"
      >
        صلاة {details.arabic}
      </h2>

      <p
        dir="ltr"
        className="mt-2 text-4xl font-light
                   tabular-nums tracking-tight"
      >
        {countdown}
      </p>

      <p className="mt-1 text-xs">
        {details.label} · {isTomorrow ? `Demain à ${time}` : time}
      </p>
    </section>
  );
}