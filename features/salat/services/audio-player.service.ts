
import { browser } from 'wxt/browser';

import { AUDIO_CONFIG } from '../../../constants';

import type {
  PrayerName,
  AudioPlaybackState,
} from '../../../types';

let currentAudio: HTMLAudioElement | null = null;
let currentPrayer: PrayerName | null = null;

// ==================== Audio file ====================

export function getAdhanFile(
  prayer: PrayerName,
) {
  return prayer === 'fajr'
    ? AUDIO_CONFIG.FILES.FAJR
    : AUDIO_CONFIG.FILES.DEFAULT;
}

// ==================== Normalize volume ====================

export function normalizeVolume(
  volume: number,
): number {
  if (!Number.isFinite(volume)) {
    return AUDIO_CONFIG.DEFAULT_VOLUME;
  }

  return Math.max(
    AUDIO_CONFIG.MIN_VOLUME,
    Math.min(
      AUDIO_CONFIG.MAX_VOLUME,
      volume,
    ),
  );
}

// ==================== Update volume ====================

export function setAdhanAudioVolume(
  volume: number,
): void {
  if (currentAudio) {
    currentAudio.volume = normalizeVolume(volume);
  }
}

// ==================== Stop audio ====================

export function stopAdhanAudio(): void {
  if (currentAudio) {
    const audio = currentAudio;

    currentAudio = null;
    currentPrayer = null;

    audio.pause();
    audio.currentTime = 0;

    audio.removeAttribute('src');
    audio.load();
  }

  currentPrayer = null;
}

// ==================== Play audio ====================

export async function playAdhanAudio(
  prayer: PrayerName,
  volume: number = AUDIO_CONFIG.DEFAULT_VOLUME,
): Promise<void> {
  stopAdhanAudio();

  const file = getAdhanFile(prayer);

  const audio = new Audio(
    browser.runtime.getURL(file),
  );

  audio.volume = normalizeVolume(volume);
  audio.loop = false;

  currentAudio = audio;
  currentPrayer = prayer;

  audio.addEventListener(
    'ended',
    () => {
      if (currentAudio === audio) {
        stopAdhanAudio();
      }
    },
    { once: true },
  );

  audio.addEventListener(
    'error',
    () => {
      if (currentAudio === audio) {
        stopAdhanAudio();
      }
    },
    { once: true },
  );

  try {
    await audio.play();
  } catch (error) {
    if (currentAudio === audio) {
      stopAdhanAudio();
    }

    throw error;
  }
}

// ==================== Playback status ====================

export function getAudioPlaybackState():
  AudioPlaybackState {
  const isPlaying = Boolean(
    currentAudio &&
    !currentAudio.paused &&
    !currentAudio.ended,
  );

  return {
    isPlaying,
    prayer: isPlaying ? currentPrayer : null,
  };
}
