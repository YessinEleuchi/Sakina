
import { browser } from 'wxt/browser';

import { REMINDER_CONFIG } from '../constants';

import { locationStorage } from
  '../lib/storage/location';

import { calculationSettingsStorage } from
  '../lib/storage/calculationSettings';

import { prayerPreferencesStorage } from
  '../lib/storage/prayerPreferences';

import { audioSettingsStorage } from
  '../lib/storage/audioSettings';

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

export default defineBackground(() => {

  // ==================== Audio commands ====================

  registerAudioMessageListener();

  // ==================== Synchronization ====================

  const synchronize = async (
    reason: string,
  ): Promise<void> => {
    try {
      await ensureRefreshAlarm();

      await synchronizeReminderAlarms();

      console.info(
        `[Sakina] Alarms synchronized: ${reason}`,
      );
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

  // ==================== Alarm handling ====================

  const handleAlarm = async (
    alarmName: string,
  ): Promise<void> => {
    try {
      if (
        alarmName ===
        REMINDER_CONFIG.REFRESH_ALARM_NAME
      ) {
        await synchronize('periodic refresh');

        return;
      }

      if (
        !alarmName.startsWith(
          REMINDER_CONFIG.ALARM_PREFIX,
        )
      ) {
        return;
      }

      const reminder =
        await getScheduledReminder(alarmName);

      if (!reminder) {
        console.info(
          '[Sakina] Reminder ignored:',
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

      await synchronize('reminder triggered');

    } catch (error) {
      console.error(
        '[Sakina] Alarm execution failed:',
        error,
      );
    }
  };

  browser.alarms.onAlarm.addListener((alarm) => {
    void handleAlarm(alarm.name);
  });

  // ==================== Location changes ====================

  locationStorage.watch(() => {
    void synchronize('location changed');
  });

  // ==================== Calculation changes ====================

  calculationSettingsStorage.watch(() => {
    void synchronize('calculation settings changed');
  });

  // ==================== Reminder preferences ====================

  prayerPreferencesStorage.watch(() => {
    void synchronize('prayer preferences changed');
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

  void ensureRefreshAlarm().catch((error) => {
    console.error(
      '[Sakina] Refresh alarm initialization failed:',
      error,
    );
  });
});
