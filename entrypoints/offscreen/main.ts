
import { browser } from 'wxt/browser';

import {
  AUDIO_CONFIG,
  PRAYER_NAMES,
} from '../../constants';

import {
  playAdhanAudio,
  stopAdhanAudio,
  getAudioPlaybackState,
  setAdhanAudioVolume,
} from '../../features/salat/services/audio-player.service';

import type {
  AudioMessage,
  AudioResponse,
} from '../../types';

// ==================== Message validation ====================

function isAudioMessage(
  message: unknown,
): message is AudioMessage {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const data = message as Record<string, unknown>;

  if (data.target !== AUDIO_CONFIG.MESSAGE_TARGET) {
    return false;
  }

  switch (data.type) {
    case 'PLAY_ADHAN':
      return (
        PRAYER_NAMES.some(
          (prayer) => prayer === data.prayer,
        ) &&
        typeof data.volume === 'number' &&
        Number.isFinite(data.volume)
      );

    case 'SET_VOLUME':
      return (
        typeof data.volume === 'number' &&
        Number.isFinite(data.volume)
      );

    case 'STOP_ADHAN':
    case 'GET_AUDIO_STATUS':
      return true;

    default:
      return false;
  }
}

// ==================== Audio commands ====================

async function handleAudioMessage(
  message: AudioMessage,
): Promise<AudioResponse> {
  try {
    switch (message.type) {
      case 'PLAY_ADHAN':
        await playAdhanAudio(
          message.prayer,
          message.volume,
        );
        break;

      case 'STOP_ADHAN':
        stopAdhanAudio();
        break;

      case 'SET_VOLUME':
        setAdhanAudioVolume(message.volume);
        break;

      case 'GET_AUDIO_STATUS':
        break;
    }

    return {
      success: true,
      state: getAudioPlaybackState(),
    };
  } catch (error) {
    return {
      success: false,

      error:
        error instanceof Error
          ? error.message
          : 'Une erreur audio est survenue.',
    };
  }
}

// ==================== Message listener ====================

browser.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {
    if (
      sender.id !== browser.runtime.id ||
      !isAudioMessage(message)
    ) {
      return;
    }

    void handleAudioMessage(message)
      .then(sendResponse);

    return true;
  },
);

console.info('[Sakina] Audio document initialized');
