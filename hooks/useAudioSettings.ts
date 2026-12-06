
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { DEFAULT_AUDIO_SETTINGS } from '../constants';

import { audioSettingsStorage } from
  '../lib/storage/audioSettings';

import {
  previewAdhan,
  stopAdhanPlayback,
  getAdhanPlaybackStatus,
} from '../features/salat/services/audio-client.service';

import { normalizeVolume } from
  '../features/salat/services/audio-player.service';

import type {
  AudioSettings,
  AudioPlaybackState,
  AudioSettingsState,
  PrayerName,
} from '../types';

const IDLE_STATE: AudioPlaybackState = {
  isPlaying: false,
  prayer: null,
};

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Une erreur audio est survenue.';
}

export function useAudioSettings(): AudioSettingsState {
  const [settings, setSettings] =
    useState<AudioSettings>(DEFAULT_AUDIO_SETTINGS);

  const [playback, setPlayback] =
    useState<AudioPlaybackState>(IDLE_STATE);

  const [isReady, setIsReady] = useState(false);

  const [isSaving, setIsSaving] = useState(false);

  const [isBusy, setIsBusy] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const busyRef = useRef(false);

  const savingRef = useRef(false);

  const pendingVolumeRef =
    useRef<number | null>(null);

  const savePromiseRef =
    useRef<Promise<void> | null>(null);

  // ==================== Storage ====================

  useEffect(() => {
    let active = true;

    const unwatch = audioSettingsStorage.watch(
      (value) => {
        if (active && !savingRef.current) {
          setSettings(value);
        }
      },
    );

    void audioSettingsStorage.getValue()
      .then((value) => {
        if (active && !savingRef.current) {
          setSettings(value);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setError(getErrorMessage(error));
        }
      })
      .finally(() => {
        if (active) {
          setIsReady(true);
        }
      });

    return () => {
      active = false;
      unwatch();
    };
  }, []);

  // ==================== Playback status ====================

  useEffect(() => {
    let active = true;
    let pending = false;

    const synchronizePlayback = async () => {
      if (pending || busyRef.current) {
        return;
      }

      pending = true;

      try {
        const state =
          await getAdhanPlaybackStatus();

        if (active && !busyRef.current) {
          setPlayback(state);
        }
      } catch {
        // Playback status unavailable.
      } finally {
        pending = false;
      }
    };

    void synchronizePlayback();

    const timer = window.setInterval(() => {
      void synchronizePlayback();
    }, 2000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  // ==================== Volume ====================

  const setVolume = useCallback(
    (volume: number): Promise<void> => {
      const normalizedVolume =
        normalizeVolume(volume);

      pendingVolumeRef.current =
        normalizedVolume;

      setSettings((previous) => ({
        ...previous,
        volume: normalizedVolume,
      }));

      setError(null);

      if (savePromiseRef.current) {
        return savePromiseRef.current;
      }

      savingRef.current = true;

      setIsSaving(true);

      const save = async () => {
        try {
          while (
            pendingVolumeRef.current !== null
          ) {
            const nextVolume =
              pendingVolumeRef.current;

            pendingVolumeRef.current = null;

            try {
              await audioSettingsStorage.setValue({
                volume: nextVolume,
              });
            } catch (error) {
              setError(getErrorMessage(error));

              if (
                pendingVolumeRef.current === null
              ) {
                try {
                  const savedSettings =
                    await audioSettingsStorage.getValue();

                  if (
                    pendingVolumeRef.current === null
                  ) {
                    setSettings(savedSettings);
                  }
                } catch {
                  // Keep the current UI state.
                }
              }
            }
          }
        } finally {
          savingRef.current = false;

          savePromiseRef.current = null;

          setIsSaving(false);
        }
      };

      savePromiseRef.current = save();

      return savePromiseRef.current;
    },
    [],
  );

  // ==================== Playback commands ====================

  const execute = useCallback(
    async (
      command: () => Promise<AudioPlaybackState>,
    ): Promise<void> => {
      if (busyRef.current) {
        return;
      }

      busyRef.current = true;

      setIsBusy(true);
      setError(null);

      try {
        const state = await command();

        setPlayback(state);
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        busyRef.current = false;

        setIsBusy(false);
      }
    },
    [],
  );

  // ==================== Preview ====================

  const preview = useCallback(
    (prayer: PrayerName) =>
      execute(async () => {
        if (savePromiseRef.current) {
          await savePromiseRef.current;
        }

        return previewAdhan(prayer);
      }),
    [execute],
  );

  // ==================== Stop ====================

  const stop = useCallback(
    () => execute(stopAdhanPlayback),
    [execute],
  );

  // ==================== Reset ====================

  const reset = useCallback(
    () => setVolume(DEFAULT_AUDIO_SETTINGS.volume),
    [setVolume],
  );

  return {
    settings,
    playback,

    isReady,
    isSaving,
    isBusy,

    error,

    setVolume,
    preview,
    stop,
    reset,
  };
}
