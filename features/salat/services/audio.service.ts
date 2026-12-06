
import { browser } from 'wxt/browser';

import { AUDIO_CONFIG } from '../../../constants';

import { audioSettingsStorage } from
  '../../../lib/storage/audioSettings';

import {
  playAdhanAudio,
  stopAdhanAudio,
  getAudioPlaybackState,
  normalizeVolume,
  setAdhanAudioVolume,
} from './audio-player.service';

import type {
  PrayerName,
  AudioMessage,
  AudioResponse,
  AudioPlaybackState,
} from '../../../types';

let creatingDocument: Promise<void> | null = null;

// ==================== Environment ====================

function hasDirectAudioSupport(): boolean {
  return typeof Audio !== 'undefined';
}

function hasOffscreenSupport(): boolean {
  return (
    typeof browser.offscreen?.createDocument ===
    'function'
  );
}

// ==================== Offscreen document ====================

async function hasOffscreenDocument():
  Promise<boolean> {
  if (!hasOffscreenSupport()) {
    return false;
  }

  return browser.offscreen.hasDocument();
}

async function ensureOffscreenDocument():
  Promise<void> {
  if (!hasOffscreenSupport()) {
    throw new Error(
      'La lecture audio en arrière-plan est indisponible.',
    );
  }

  if (creatingDocument) {
    await creatingDocument;
    return;
  }

  creatingDocument = (async () => {
    if (await hasOffscreenDocument()) {
      return;
    }

    await browser.offscreen.createDocument({
      url: AUDIO_CONFIG.OFFSCREEN_URL,

      reasons: [
        browser.offscreen.Reason.AUDIO_PLAYBACK,
      ],

      justification:
        'Play the Adhan at scheduled prayer times.',
    });
  })();

  try {
    await creatingDocument;
  } finally {
    creatingDocument = null;
  }
}

// ==================== Communication ====================

async function sendAudioMessage(
  message: AudioMessage,
): Promise<AudioResponse> {
  const response: AudioResponse | undefined =
    await browser.runtime.sendMessage(message);

  if (!response?.success) {
    throw new Error(
      response?.error ??
        'Le lecteur audio ne répond pas.',
    );
  }

  return response;
}

// ==================== Play Adhan ====================

export async function playAdhan(
  prayer: PrayerName,
): Promise<void> {
  if (hasDirectAudioSupport()) {
    const settings =
      await audioSettingsStorage.getValue();

    await playAdhanAudio(
      prayer,
      normalizeVolume(settings.volume),
    );

    return;
  }

  await ensureOffscreenDocument();

  const settings =
    await audioSettingsStorage.getValue();

  await sendAudioMessage({
    target: AUDIO_CONFIG.MESSAGE_TARGET,
    type: 'PLAY_ADHAN',
    prayer,
    volume: normalizeVolume(settings.volume),
  });
}

// ==================== Stop Adhan ====================

export async function stopAdhan():
  Promise<void> {
  if (hasDirectAudioSupport()) {
    stopAdhanAudio();
    return;
  }

  if (!(await hasOffscreenDocument())) {
    return;
  }

  await sendAudioMessage({
    target: AUDIO_CONFIG.MESSAGE_TARGET,
    type: 'STOP_ADHAN',
  });
}

// ==================== Update volume ====================

export async function updateAdhanVolume(
  volume: number,
): Promise<void> {
  const normalizedVolume =
    normalizeVolume(volume);

  if (hasDirectAudioSupport()) {
    setAdhanAudioVolume(normalizedVolume);
    return;
  }

  if (!(await hasOffscreenDocument())) {
    return;
  }

  await sendAudioMessage({
    target: AUDIO_CONFIG.MESSAGE_TARGET,
    type: 'SET_VOLUME',
    volume: normalizedVolume,
  });
}

// ==================== Playback status ====================

export async function getAdhanStatus():
  Promise<AudioPlaybackState> {
  if (hasDirectAudioSupport()) {
    return getAudioPlaybackState();
  }

  if (!(await hasOffscreenDocument())) {
    return {
      isPlaying: false,
      prayer: null,
    };
  }

  const response = await sendAudioMessage({
    target: AUDIO_CONFIG.MESSAGE_TARGET,
    type: 'GET_AUDIO_STATUS',
  });

  return response.state ?? {
    isPlaying: false,
    prayer: null,
  };
}
