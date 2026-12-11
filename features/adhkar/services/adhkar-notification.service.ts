import { browser } from 'wxt/browser';

import {
  PRAYER_DETAILS,
} from '../../../constants';

import type {
  ScheduledAdhkarReminder,
} from '../../../types';

interface AdhkarNotificationContent {
  title: string;
  message: string;
}

// ==================== Notification content ====================

export function buildAdhkarNotificationContent(
  reminder: ScheduledAdhkarReminder,
): AdhkarNotificationContent {
  switch (reminder.category) {
    case 'morning':
      return {
        title: 'Sakina · أذكار الصباح',

        message:
          'Prends un instant pour lire tes Adhkar du matin.',
      };

    case 'evening':
      return {
        title: 'Sakina · أذكار المساء',

        message:
          'Prends un instant pour lire tes Adhkar du soir.',
      };

    case 'after-prayer': {
      const prayer =
        PRAYER_DETAILS[reminder.prayer];

      return {
        title: 'Sakina · أذكار بعد الصلاة',

        message:
          `Pense aux Adhkar après la prière de ${prayer.label}.`,
      };
    }
  }
}

export async function showAdhkarNotification(
  reminder: ScheduledAdhkarReminder,
): Promise<void> {
  if (
    typeof browser.notifications?.create !==
    'function'
  ) {
    throw new Error(
      'Les notifications ne sont pas disponibles.',
    );
  }

  const content =
    buildAdhkarNotificationContent(reminder);

  await browser.notifications.create(
    reminder.id,
    {
      type: 'basic',

      iconUrl: browser.runtime.getURL(
        '/icon/128.png',
      ),

      title: content.title,

      message: content.message,
    },
  );
}