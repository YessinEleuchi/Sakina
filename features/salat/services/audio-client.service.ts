
import { browser } from 'wxt/browser';

import type {
  PrayerName,
  AudioControlMessage,
  AudioResponse,
  AudioPlaybackState,
} from '../../../types';

// ==================== Communication ====================

async function sendCommand(
  message: AudioControlMessage,
): Promise<AudioPlaybackState> {
  const response: AudioResponse | undefined =
    await browser.runtime.sendMessage(message);

  if (!response?.success) {
    throw new Error(
      response?.error ??
        'Le moteur audio ne répond pas.',
    );
  }

  return response.state ?? {
    isPlaying: false,
    prayer: null,
  };
}

// ==================== Preview ====================

export function previewAdhan(
  prayer: PrayerName,
): Promise<AudioPlaybackState> {
  return sendCommand({
    target: 'sakina-background',
    type: 'PREVIEW_ADHAN',
    prayer,
  });
}

// ==================== Stop ====================

export function stopAdhanPlayback():
  Promise<AudioPlaybackState> {
  return sendCommand({
    target: 'sakina-background',
    type: 'STOP_ADHAN',
  });
}

// ==================== Status ====================

export function getAdhanPlaybackStatus():
  Promise<AudioPlaybackState> {
  return sendCommand({
    target: 'sakina-background',
    type: 'GET_AUDIO_STATUS',
  });
}
