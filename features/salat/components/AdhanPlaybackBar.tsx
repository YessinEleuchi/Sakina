
import {
  Volume2,
  Square,
  LoaderCircle,
} from 'lucide-react';

import {
  PRAYER_DETAILS,
} from '../../../constants';

import type {
  AdhanPlaybackBarProps,
} from '../../../types';

export function AdhanPlaybackBar({
  playback,
  isBusy,
  error,
  onStop,
}: AdhanPlaybackBarProps) {
  if (!playback.isPlaying) {
    return null;
  }

  const prayer = playback.prayer
    ? PRAYER_DETAILS[playback.prayer]
    : null;

  return (
    <section
      aria-label="Lecteur Adhan"
      className="
        space-y-2 rounded-xl
        border border-sage/20
        bg-sage/10 p-3
      "
    >
      <div className="flex items-center gap-3">

        {/* Audio indicator */}

        <div
          className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-full bg-sage/15
            text-sage
          "
        >
          <Volume2
            size={20}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        {/* Playback information */}

        <div className="min-w-0 flex-1">
          <p
            role="status"
            className="text-sm font-semibold"
          >
            Adhan en cours
          </p>

          {prayer && (
            <p
              className="
                mt-0.5 text-xs
                text-[var(--muted)]
              "
            >
              {prayer.label}

              <span className="mx-1.5">
                ·
              </span>

              <span lang="ar" dir="rtl">
                {prayer.arabic}
              </span>
            </p>
          )}

          {/* Audio animation */}

          <div
            aria-hidden="true"
            className="
              mt-2 flex h-3 items-center gap-1
            "
          >
            {Array.from(
              { length: 12 },
              (_, index) => (
                <span
                  key={index}
                  className="
                    w-0.5 rounded-full bg-sage
                    motion-safe:animate-pulse
                  "
                  style={{
                    height: `${4 + (index % 4) * 3}px`,

                    animationDelay:
                      `${index * 100}ms`,
                  }}
                />
              ),
            )}
          </div>
        </div>

        {/* Stop button */}

        <button
          type="button"
          disabled={isBusy}
          aria-label="Arrêter l’Adhan"
          title="Arrêter l’Adhan"
          onClick={() => {
            void onStop();
          }}
          className="
            flex size-9 shrink-0
            items-center justify-center
            rounded-full bg-sage/20
            transition-colors
            hover:bg-sage/30
            disabled:opacity-50
            focus-visible:outline-2
            focus-visible:outline-sage
          "
        >
          {isBusy ? (
            <LoaderCircle
              size={16}
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Square
              size={14}
              fill="currentColor"
              aria-hidden="true"
            />
          )}
        </button>

      </div>

      {error && (
        <p
          role="alert"
          className="
            text-xs text-red-600
            dark:text-red-400
          "
        >
          {error}
        </p>
      )}
    </section>
  );
}
