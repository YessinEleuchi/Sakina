
import {
  Play,
  Square,
  Volume1,
  Volume2,
  VolumeX,
  WifiOff,
  LoaderCircle,
} from 'lucide-react';

import type {
  PrayerName,
  AudioSettingsProps,
} from '../../../types';

const TRACKS: {
  prayer: PrayerName;
  title: string;
  description: string;
}[] = [
  {
    prayer: 'maghrib',
    title: 'Adhan classique',
    description: 'Dhuhr, Asr, Maghrib et Isha',
  },
  {
    prayer: 'fajr',
    title: 'Adhan du Fajr',
    description: 'La prière de l’aube',
  },
];

export default function AudioSettings({
  audioState,
}: AudioSettingsProps) {
  const {
    settings,
    playback,
    isReady,
    isBusy,
    error,
    setVolume,
    preview,
    stop,
  } = audioState;

  const volumePercent =
    Math.round(settings.volume * 100);

  if (!isReady) {
    return (
      <div className="flex justify-center py-6">
        <LoaderCircle
          size={20}
          className="animate-spin text-sage"
        />
      </div>
    );
  }

  const isTrackPlaying = (
    prayer: PrayerName,
  ): boolean => {
    if (
      !playback.isPlaying ||
      playback.prayer === null
    ) {
      return false;
    }

    return prayer === 'fajr'
      ? playback.prayer === 'fajr'
      : playback.prayer !== 'fajr';
  };

  const togglePlayback = (
    prayer: PrayerName,
  ) => {
    if (isTrackPlaying(prayer)) {
      void stop();

      return;
    }

    void preview(prayer);
  };

  return (
    <section className="space-y-4">

      {/* Header */}

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Volume2 size={18} />

          <h3 className="text-sm font-semibold">
            Adhan
          </h3>
        </div>

        <p className="text-xs opacity-60">
          Un appel à la prière, en toute sérénité.
        </p>
      </div>

      {/* Audio tracks */}

      <div className="space-y-2">
        {TRACKS.map((track) => {
          const isPlaying =
            isTrackPlaying(track.prayer);

          return (
            <button
              key={track.prayer}
              type="button"
              disabled={isBusy}
              onClick={() =>
                togglePlayback(track.prayer)
              }
              aria-label={
                isPlaying
                  ? `Arrêter ${track.title}`
                  : `Écouter ${track.title}`
              }
              className={`
                flex w-full items-center gap-3
                rounded-xl border p-3 text-left
                transition-colors
                disabled:opacity-50
                ${
                  isPlaying
                    ? 'border-sage bg-sage/15'
                    : 'border-current/10 hover:bg-current/5'
                }
              `}
            >
              <span
                className="
                  flex size-9 shrink-0 items-center
                  justify-center rounded-full
                  bg-[#173D32] text-[#F5F1E8]
                "
              >
                {isPlaying ? (
                  <Square
                    size={13}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ) : (
                  <Play
                    size={15}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium">
                  {track.title}
                </span>

                <span className="block text-[11px] opacity-60">
                  {track.description}
                </span>
              </span>

              {isPlaying && (
                <span
                  aria-hidden="true"
                  className="
                    size-2 rounded-full bg-sage
                    motion-safe:animate-pulse
                  "
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Volume */}

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label
            htmlFor="adhan-volume"
            className="text-xs font-medium"
          >
            Volume
          </label>

          <span className="text-xs tabular-nums">
            {volumePercent} %
          </span>
        </div>

        <div className="flex items-center gap-3">
          {volumePercent === 0 ? (
            <VolumeX
              size={15}
              aria-hidden="true"
            />
          ) : (
            <Volume1
              size={15}
              aria-hidden="true"
            />
          )}

          <input
            id="adhan-volume"
            type="range"
            min={0}
            max={100}
            step={5}
            value={volumePercent}
            aria-valuetext={`${volumePercent} %`}
            onChange={(event) => {
              void setVolume(
                Number(event.currentTarget.value) / 100,
              );
            }}
            className="
              w-full cursor-pointer accent-sage
            "
          />

          <Volume2
            size={15}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Error */}

      {error && (
        <p
          role="alert"
          className="
            rounded-lg bg-red-500/10
            p-2 text-xs text-red-600
            dark:text-red-400
          "
        >
          {error}
        </p>
      )}

      {/* Offline information */}

      <div
        className="
          flex items-center justify-center gap-2
          border-t border-current/10 pt-3
          text-[11px] opacity-60
        "
      >
        <WifiOff
          size={13}
          aria-hidden="true"
        />

        <span>
          Disponible hors ligne
        </span>
      </div>

    </section>
  );
}
