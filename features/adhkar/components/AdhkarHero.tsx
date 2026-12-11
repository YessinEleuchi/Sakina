export function AdhkarHero() {
  return (
    <section
      className="
        relative isolate shrink-0 overflow-hidden
        rounded-[24px] px-4 py-4
        text-center text-ivory
      "
      style={{
        background:
          'linear-gradient(145deg, #173D32, #849B85)',
      }}
    >
      {/* Decorative architecture */}

      <svg
        viewBox="0 0 340 160"
        preserveAspectRatio="none"
        className="
          pointer-events-none absolute inset-0
          -z-10 h-full w-full
        "
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="#F5F1E8"
          strokeOpacity=".16"
        >
          <path d="M42 160 V70 Q42 35 170 5 Q298 35 298 70 V160" />
          <path d="M55 160 V70 Q55 40 170 20 Q285 40 285 70 V160" />
          <path d="M68 160 V70 Q68 45 170 35 Q272 45 272 70 V160" />
        </g>

        <path
          d="M0 135 Q70 105 170 138 T340 128 V160 H0Z"
          fill="#14201C"
          opacity=".25"
        />

        <path
          d="M0 150 Q110 160 205 138 T340 145 V160 H0Z"
          fill="#14201C"
          opacity=".3"
        />
      </svg>

      <p
        className="
          text-[10px] font-medium uppercase
          tracking-[0.2em] text-[#F2D5AD]
        "
      >
        Un instant de paix
      </p>

      <p
        lang="ar"
        dir="rtl"
        className="quran-text mt-2 text-2xl"
      >
        أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
      </p>

      <p className="mt-1 text-xs opacity-80">
        الرعد · ٢٨
      </p>
    </section>
  );
}