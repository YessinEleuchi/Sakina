
import { browser } from 'wxt/browser';

import { PRAYER_NAMES } from '../../../constants';

import {
  playAdhan,
  stopAdhan,
  getAdhanStatus,
} from './audio.service';

import type {
  AudioControlMessage,
  AudioResponse,
} from '../../../types';

// ==================== Validation ====================

function isAudioControlMessage(
  message: unknown,
): message is AudioControlMessage {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const data = message as Record<string, unknown>;

  if (data.target !== 'sakina-background') {
    return false;
  }

  switch (data.type) {
    case 'PREVIEW_ADHAN':
      return PRAYER_NAMES.some(
        (prayer) => prayer === data.prayer,
      );

    case 'STOP_ADHAN':
    case 'GET_AUDIO_STATUS':
      return true;

    default:
      return false;
  }
}

// ==================== Command handling ====================

async function handleAudioControlMessage(
  message: AudioControlMessage,
): Promise<AudioResponse> {
  try {
    switch (message.type) {
      case 'PREVIEW_ADHAN':
        await playAdhan(message.prayer);
        break;

      case 'STOP_ADHAN':
        await stopAdhan();
        break;

      case 'GET_AUDIO_STATUS':
        break;
    }

    return {
      success: true,
      state: await getAdhanStatus(),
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

// ==================== Registration ====================

export function registerAudioMessageListener(): void {
  browser.runtime.onMessage.addListener(
    (message, sender, sendResponse) => {
      if (
        sender.id !== browser.runtime.id ||
        !isAudioControlMessage(message)
      ) {
        return;
      }

      void handleAudioControlMessage(message)
        .then(sendResponse);

      return true;
    },
  );
}
