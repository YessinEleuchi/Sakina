import { browser } from 'wxt/browser';

import {
  REMINDER_CONFIG,
  ADHKAR_REMINDER_CONFIG,
} from '../constants';

// ==================== Storage ====================

import { locationStorage } from
  '../lib/storage/location';

import { calculationSettingsStorage } from
  '../lib/storage/calculationSettings';

import { prayerPreferencesStorage } from
  '../lib/storage/prayerPreferences';

import { audioSettingsStorage } from
  '../lib/storage/audioSettings';

import { adhkarPreferencesStorage } from
  '../lib/storage/adhkarPreferences';

// ==================== Salat services ====================

import {
  ensureRefreshAlarm,
  synchronizeReminderAlarms,
  getScheduledReminder,
} from '../features/salat/services/scheduler.service';

import { showPrayerNotification } from
  '../features/salat/services/notification.service';

import {
  playAdhan,
  updateAdhanVolume,
} from '../features/salat/services/audio.service';

import { registerAudioMessageListener } from
  '../features/salat/services/audio-message.service';

// ==================== Adhkar services ====================

import {
  synchronizeAdhkarAlarms,
  getScheduledAdhkarReminder,
} from '../features/adhkar/services/adhkar-scheduler.service';

import { showAdhkarNotification } from
  '../features/adhkar/services/adhkar-notification.service';

export default defineBackground(() => {

  // ==================== Audio commands ====================

  registerAudioMessageListener();

  // ==================== Synchronization ====================

  const synchronize = async (
    reason: string,
  ): Promise<void> => {
    try {
      await ensureRefreshAlarm();

      const [
        salatResult,
        adhkarResult,
      ] = await Promise.allSettled([
        synchronizeReminderAlarms(),
        synchronizeAdhkarAlarms(),
      ]);

      if (salatResult.status === 'rejected') {
        console.error(
          '[Sakina] Salat synchronization failed:',
          salatResult.reason,
        );
      }

      if (adhkarResult.status === 'rejected') {
        console.error(
          '[Sakina] Adhkar synchronization failed:',
          adhkarResult.reason,
        );
      }

      if (
        salatResult.status === 'fulfilled' &&
        adhkarResult.status === 'fulfilled'
      ) {
        console.info(
          `[Sakina] Alarms synchronized: ${reason}`,
        );
      }

    } catch (error) {
      console.error(
        `[Sakina] Synchronization failed: ${reason}`,
        error,
      );
    }
  };

  // ==================== Installation ====================

  browser.runtime.onInstalled.addListener(
    (details) => {
      void synchronize(
        `installation: ${details.reason}`,
      );
    },
  );

  // ==================== Browser startup ====================

  browser.runtime.onStartup.addListener(() => {
    void synchronize('browser startup');
  });

  // ==================== Adhkar alarm handling ====================

  const handleAdhkarAlarm = async (
    alarmName: string,
  ): Promise<void> => {
    const reminder =
      await getScheduledAdhkarReminder(
        alarmName,
      );

    if (!reminder) {
      console.info(
        '[Sakina] Adhkar reminder ignored:',
        alarmName,
      );

      return;
    }

    console.info(
      '[Sakina] Adhkar reminder triggered:',
      {
        category: reminder.category,
        prayer: reminder.prayer,
        scheduledAt: reminder.scheduledAt,
        triggeredAt: Date.now(),
      },
    );

    try {
      await showAdhkarNotification(reminder);

      console.info(
        '[Sakina] Adhkar notification displayed:',
        reminder.category,
      );

    } catch (error) {
      console.error(
        '[Sakina] Adhkar notification failed:',
        error,
      );
    }

    await synchronizeAdhkarAlarms();
  };

  // ==================== Salat alarm handling ====================

  const handlePrayerAlarm = async (
    alarmName: string,
  ): Promise<void> => {
    const reminder =
      await getScheduledReminder(alarmName);

    if (!reminder) {
      console.info(
        '[Sakina] Prayer reminder ignored:',
        alarmName,
      );

      return;
    }

    console.info(
      '[Sakina] Prayer reminder triggered:',
      {
        prayer: reminder.prayer,
        kind: reminder.kind,
        action: reminder.action,
        scheduledAt: reminder.scheduledAt,
        triggeredAt: Date.now(),
      },
    );

    // ==================== Notification ====================

    try {
      await showPrayerNotification(reminder);

      console.info(
        '[Sakina] Notification displayed:',
        reminder.prayer,
      );

    } catch (error) {
      console.error(
        '[Sakina] Notification failed:',
        error,
      );
    }

    // ==================== Adhan playback ====================

    if (
      reminder.kind === 'prayer-time' &&
      reminder.action === 'adhan'
    ) {
      try {
        await playAdhan(reminder.prayer);

        console.info(
          '[Sakina] Adhan started:',
          reminder.prayer,
        );

      } catch (error) {
        console.error(
          '[Sakina] Adhan playback failed:',
          error,
        );
      }
    }

    // ==================== Refresh schedule ====================

    await synchronize('prayer reminder triggered');
  };

  // ==================== Alarm dispatcher ====================

  const handleAlarm = async (
    alarmName: string,
  ): Promise<void> => {
    try {
      // Periodic refresh

      if (
        alarmName ===
        REMINDER_CONFIG.REFRESH_ALARM_NAME
      ) {
        await synchronize('periodic refresh');

        return;
      }

      // Adhkar alarm

      if (
        alarmName.startsWith(
          ADHKAR_REMINDER_CONFIG.ALARM_PREFIX,
        )
      ) {
        await handleAdhkarAlarm(alarmName);

        return;
      }

      // Salat alarm

      if (
        alarmName.startsWith(
          REMINDER_CONFIG.ALARM_PREFIX,
        )
      ) {
        await handlePrayerAlarm(alarmName);
      }

    } catch (error) {
      console.error(
        '[Sakina] Alarm execution failed:',
        alarmName,
        error,
      );
    }
  };

  browser.alarms.onAlarm.addListener(
    (alarm) => {
      void handleAlarm(alarm.name);
    },
  );

  // ==================== Location changes ====================

  locationStorage.watch(() => {
    void synchronize('location changed');
  });

  // ==================== Calculation changes ====================

  calculationSettingsStorage.watch(() => {
    void synchronize(
      'calculation settings changed',
    );
  });

  // ==================== Prayer preferences ====================

  prayerPreferencesStorage.watch(() => {
    void synchronize(
      'prayer preferences changed',
    );
  });

  // ==================== Adhkar preferences ====================

  adhkarPreferencesStorage.watch(() => {
    void synchronize(
      'adhkar preferences changed',
    );
  });

  // ==================== Audio settings ====================

  let volumeUpdateQueue = Promise.resolve();

  audioSettingsStorage.watch(() => {
    volumeUpdateQueue = volumeUpdateQueue
      .then(async () => {
        const latestSettings =
          await audioSettingsStorage.getValue();

        await updateAdhanVolume(
          latestSettings.volume,
        );
      })
      .catch((error: unknown) => {
        console.error(
          '[Sakina] Audio volume update failed:',
          error,
        );
      });
  });

  // ==================== Initialization ====================

  console.info('[Sakina] Background initialized');

  void synchronize('background initialization');
});